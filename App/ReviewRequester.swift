import StoreKit
import SwiftUI

/// Local-only review prompt coordinator for the containing app.
/// Never runs inside the keyboard extension and never sends network requests.
@MainActor
final class ReviewRequester {
    static let shared = ReviewRequester()

    private enum Key {
        static let firstLaunchDate = "ortholinear.review.firstLaunchDate"
        static let openCount = "ortholinear.review.openCount"
        static let lastPromptDate = "ortholinear.review.lastPromptDate"
        static let lastReviewedVersion = "ortholinear.review.lastReviewedVersion"
    }

    private let defaults: UserDefaults
    private let sessionStart = Date()
    private var didRecordSessionOpen = false

    private init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
    }

    private var isAutomatedTest: Bool {
        let env = ProcessInfo.processInfo.environment
        if env["XCTestConfigurationFilePath"] != nil || env["XCTestSessionIdentifier"] != nil {
            return true
        }
        let args = ProcessInfo.processInfo.arguments
        return args.contains("-suggestion-ui-tests")
            || args.contains("-no-auto-capitals")
            || args.contains("-field-types")
    }

    private var currentVersion: String {
        Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "0.0.0"
    }

    func recordAppOpen(now: Date = Date()) {
        guard !didRecordSessionOpen else { return }
        didRecordSessionOpen = true
        if defaults.object(forKey: Key.firstLaunchDate) == nil {
            defaults.set(now, forKey: Key.firstLaunchDate)
        }
        let nextCount = defaults.integer(forKey: Key.openCount) + 1
        defaults.set(nextCount, forKey: Key.openCount)
    }

    func maybeRequest(
        _ trigger: ReviewTrigger,
        using requestReview: RequestReviewAction,
        now: Date = Date()
    ) {
        guard !isAutomatedTest else { return }
        // Avoid firing on launch-time entitlement restoration or initial state sync.
        guard now.timeIntervalSince(sessionStart) >= 5 else { return }

        let firstLaunch = (defaults.object(forKey: Key.firstLaunchDate) as? Date) ?? now
        if defaults.object(forKey: Key.firstLaunchDate) == nil {
            defaults.set(firstLaunch, forKey: Key.firstLaunchDate)
        }
        var policy = ReviewPromptPolicy(
            firstLaunchDate: firstLaunch,
            openCount: max(1, defaults.integer(forKey: Key.openCount)),
            lastPromptDate: defaults.object(forKey: Key.lastPromptDate) as? Date,
            lastReviewedVersion: defaults.string(forKey: Key.lastReviewedVersion)
        )
        guard policy.shouldPrompt(for: trigger, now: now, currentVersion: currentVersion) else {
            return
        }
        policy.recordPrompt(at: now, version: currentVersion)
        defaults.set(policy.lastPromptDate, forKey: Key.lastPromptDate)
        defaults.set(policy.lastReviewedVersion, forKey: Key.lastReviewedVersion)
        requestReview()
    }
}
