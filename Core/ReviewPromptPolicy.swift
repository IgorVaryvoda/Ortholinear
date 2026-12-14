import Foundation

/// High-delight moments in the containing app where asking for an App Store rating is appropriate.
public enum ReviewTrigger: Equatable, Sendable {
    case proUnlocked
    case returningCustomizer
    case workshopApplied
    case systemTestTyped(characterCount: Int)
}

/// Pure, local-only gating policy for App Store review prompts.
/// Never reads system keyboard defaults or network state.
public struct ReviewPromptPolicy: Equatable, Sendable {
    public var firstLaunchDate: Date
    public var openCount: Int
    public var lastPromptDate: Date?
    public var lastReviewedVersion: String?

    public static let minimumCooldownDays = 120
    public static let returningCustomizerMinDays = 3
    public static let returningCustomizerMinOpens = 2
    public static let workshopMinDays = 1
    public static let systemTestMinCharacters = 15
    public static let systemTestMinOpens = 2

    public init(
        firstLaunchDate: Date,
        openCount: Int = 1,
        lastPromptDate: Date? = nil,
        lastReviewedVersion: String? = nil
    ) {
        self.firstLaunchDate = firstLaunchDate
        self.openCount = openCount
        self.lastPromptDate = lastPromptDate
        self.lastReviewedVersion = lastReviewedVersion
    }

    public func shouldPrompt(
        for trigger: ReviewTrigger,
        now: Date,
        currentVersion: String
    ) -> Bool {
        if lastReviewedVersion == currentVersion {
            return false
        }
        if let lastPromptDate {
            let cooldownSeconds = TimeInterval(Self.minimumCooldownDays * 86_400)
            if now.timeIntervalSince(lastPromptDate) < cooldownSeconds {
                return false
            }
        }
        let elapsedDays = now.timeIntervalSince(firstLaunchDate) / 86_400
        switch trigger {
        case .proUnlocked:
            return true
        case .returningCustomizer:
            return openCount >= Self.returningCustomizerMinOpens
                && elapsedDays >= Double(Self.returningCustomizerMinDays)
        case .workshopApplied:
            return elapsedDays >= Double(Self.workshopMinDays)
        case .systemTestTyped(let count):
            return count >= Self.systemTestMinCharacters
                && openCount >= Self.systemTestMinOpens
        }
    }

    public mutating func recordPrompt(at now: Date, version: String) {
        lastPromptDate = now
        lastReviewedVersion = version
    }
}
