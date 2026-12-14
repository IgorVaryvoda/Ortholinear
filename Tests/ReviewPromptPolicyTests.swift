import Foundation
import Testing
@testable import OrtholinearCore

@Suite("ReviewPromptPolicy")
struct ReviewPromptPolicyTests {
    private let baseDate = Date(timeIntervalSince1970: 1_760_000_000)

    @Test("Pro unlock prompts immediately when not throttled")
    func proUnlockPromptsImmediately() {
        let policy = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 1)
        #expect(policy.shouldPrompt(for: .proUnlocked, now: baseDate.addingTimeInterval(60), currentVersion: "0.8.0"))
    }

    @Test("Returning customizer requires 2+ opens and 3+ days")
    func returningCustomizerGating() {
        let dayTwo = baseDate.addingTimeInterval(2 * 86_400)
        let dayThree = baseDate.addingTimeInterval(3 * 86_400)

        let singleOpen = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 1)
        #expect(!singleOpen.shouldPrompt(for: .returningCustomizer, now: dayThree, currentVersion: "0.8.0"))

        let twoOpensEarly = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 2)
        #expect(!twoOpensEarly.shouldPrompt(for: .returningCustomizer, now: dayTwo, currentVersion: "0.8.0"))
        #expect(twoOpensEarly.shouldPrompt(for: .returningCustomizer, now: dayThree, currentVersion: "0.8.0"))
    }

    @Test("Layout Workshop apply requires 1+ day since install")
    func workshopApplyGating() {
        let policy = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 1)
        #expect(!policy.shouldPrompt(for: .workshopApplied, now: baseDate.addingTimeInterval(3_600), currentVersion: "0.8.0"))
        #expect(policy.shouldPrompt(for: .workshopApplied, now: baseDate.addingTimeInterval(86_400), currentVersion: "0.8.0"))
    }

    @Test("System test requires 15+ typed characters on 2nd+ open")
    func systemTestGating() {
        let firstOpen = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 1)
        #expect(!firstOpen.shouldPrompt(for: .systemTestTyped(characterCount: 30), now: baseDate, currentVersion: "0.8.0"))

        let secondOpen = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 2)
        #expect(!secondOpen.shouldPrompt(for: .systemTestTyped(characterCount: 14), now: baseDate, currentVersion: "0.8.0"))
        #expect(secondOpen.shouldPrompt(for: .systemTestTyped(characterCount: 15), now: baseDate, currentVersion: "0.8.0"))
    }

    @Test("Same version and 120-day cooldown block repeat prompts")
    func versionAndCooldownThrottle() {
        var policy = ReviewPromptPolicy(firstLaunchDate: baseDate, openCount: 4)
        let promptTime = baseDate.addingTimeInterval(5 * 86_400)
        policy.recordPrompt(at: promptTime, version: "0.8.0")

        // Same version blocked even a year later.
        #expect(!policy.shouldPrompt(for: .proUnlocked, now: promptTime.addingTimeInterval(365 * 86_400), currentVersion: "0.8.0"))
        // Newer version still blocked inside 120-day cooldown.
        #expect(!policy.shouldPrompt(for: .proUnlocked, now: promptTime.addingTimeInterval(119 * 86_400), currentVersion: "0.9.0"))
        // Newer version allowed after 120-day cooldown.
        #expect(policy.shouldPrompt(for: .proUnlocked, now: promptTime.addingTimeInterval(120 * 86_400), currentVersion: "0.9.0"))
    }
}
