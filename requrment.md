# Billoo — VS Code Break Reminder Extension

**Version:** 1.0
**Product Type:** Visual Studio Code Extension
**Development Approach:** Codex-assisted development
**Architecture:** MVC (Model–View–Controller)
**Primary Goal:** Remind developers to take short breaks during long coding sessions.

---

## 1. Product Overview

**Billoo** is a lightweight VS Code extension designed to help developers remember to take regular breaks while coding.

Developers often spend long periods working inside VS Code without realizing how much time has passed. Billoo monitors the active coding session and displays a friendly animated character when the configured work interval is completed.

The first version should remain **simple, lightweight, fast, and compatible with normal VS Code installations**.

### Important Product Definition

> **Billoo is a native VS Code Extension. It is NOT a website, web application, desktop application, or separate browser application.**

All functionality must be implemented using the **VS Code Extension API** and technologies appropriate for VS Code extensions.

---

# 2. Version 1 Objective

The primary objective of Version 1 is:

> Detect a developer's active VS Code session and remind them to take a break after a configurable period of coding.

The first version should focus only on the core experience.

### Version 1 Core Features

1. Track active coding time.
2. Default reminder interval of 60 minutes.
3. Allow users to configure the reminder interval.
4. Display Billoo from the bottom-right area of the VS Code window.
5. Show an animated Billoo character.
6. Billoo displays a friendly break reminder.
7. Billoo remains visible for approximately 15–20 seconds initially.
8. Billoo can be dismissed manually.
9. Billoo can automatically disappear after a short period.
10. Provide a simple 5-minute break timer.
11. Allow the user to start the break timer.
12. Allow the user to close/dismiss the timer.
13. Keep the extension lightweight and non-intrusive.

---

# 3. Target Users

Primary users:

* Software developers
* Students learning programming
* Developers working long coding sessions
* VS Code users
* Freelancers
* Engineers working remotely

---

# 4. User Experience

The experience should feel like a **small coding companion**, not an intrusive notification system.

Billoo should be:

* Friendly
* Minimal
* Lightweight
* Visually appealing
* Non-annoying
* Easy to understand
* Quick to dismiss

The user should be able to continue coding immediately if they do not want to take a break.

---

# 5. Main User Flow

## Flow A — Starting VS Code

1. User opens VS Code.
2. Billoo extension activates.
3. Extension starts tracking the active coding session.
4. The default reminder interval is 60 minutes.
5. The user continues coding normally.

---

## Flow B — One Hour Completed

After the configured coding interval is completed:

1. Billoo detects that the reminder interval has been reached.
2. Billoo appears from the **bottom-right area of the VS Code interface**.
3. Billoo uses a small entrance animation.
4. Billoo displays a friendly message.
5. Billoo remains visible for approximately 15–20 seconds.
6. The user can interact with Billoo.
7. The user can dismiss Billoo manually.
8. If the user does nothing, Billoo automatically disappears after the configured display period.

---

# 6. Billoo Character

Billoo is the visual identity of the extension.

The character should appear as a **small animated companion**.

### Design Requirements

Billoo should:

* Appear near the bottom-right corner.
* Not cover a large portion of the editor.
* Have a realistic/friendly appearance.
* Have subtle eye movement.
* Have a simple idle animation.
* Enter with a small upward animation.
* Exit with a downward animation.
* Avoid distracting the developer.
* Remain visually lightweight.

### Important

Do not create a large floating application window.

The character should feel like a **small assistant appearing inside VS Code**.

---

# 7. Billoo Animation

The initial animation should be simple.

### Entrance

Billoo should:

1. Start below/outside the visible area.
2. Move upward into the bottom-right area.
3. Stop at its designated position.
4. Start its idle animation.

### Idle Animation

Possible simple animations:

* Eye blinking
* Small eye movement
* Small breathing/body movement

Do not implement complex animation systems in Version 1.

### Exit

Billoo should:

1. Move downward.
2. Leave the visible area.
3. Hide completely.

The user should also be able to dismiss Billoo immediately.

---

# 8. Break Reminder Messages

Billoo should display friendly messages.

Example messages:

### Message 1

> "Hey! You've been coding for a while. How about taking a short break?"

### Message 2

> "You've been focused for a long time. Give your mind a 5-minute break."

### Message 3

> "Nice work! You've completed another coding session. Time for a quick break?"

### Message 4

> "Your code can wait for five minutes. Take a short break and come back refreshed."

### Message 5

> "Hey developer! You've been coding for a while. Stretch, relax, and come back stronger."

The message system should be designed so additional messages can easily be added later.

---

# 9. Billoo Actions

When Billoo appears, the user should have simple actions.

### Primary Action

**Take a 5-Minute Break**

When clicked:

1. Start a 5-minute countdown.
2. Display the countdown.
3. Allow the user to see the remaining time.
4. Allow the user to cancel/close the timer.
5. Notify the user when the break is completed.

### Secondary Action

**Dismiss**

When clicked:

* Close Billoo immediately.
* Stop the current reminder UI.
* Do not interrupt the user's coding session.

---

# 10. Five-Minute Break Timer

Version 1 should include a basic 5-minute break timer.

### Timer Flow

```text
Billoo appears
      ↓
"Take a 5-minute break?"
      ↓
User clicks "Start Break"
      ↓
5:00
      ↓
4:59
      ↓
...
      ↓
0:00
      ↓
Break completed
      ↓
Show "Welcome back!" message
```

### Timer Requirements

* Default duration: 5 minutes.
* Countdown should update every second.
* User can cancel the timer.
* Timer should not consume unnecessary resources.
* Timer should stop correctly when cancelled.
* Timer should not create multiple duplicate timers.

---

# 11. Reminder Interval

The default reminder interval should be:

**60 minutes**

However, the user should be able to change it.

Example configuration options:

* 30 minutes
* 45 minutes
* 60 minutes
* 90 minutes
* 120 minutes

The exact configuration implementation should use the standard VS Code configuration system.

Example:

```text
billoo.reminderInterval
```

The default value should be:

```text
60
```

---

# 12. VS Code Settings

Billoo should expose basic settings through VS Code's standard Settings UI.

Example settings:

```text
Billoo: Reminder Interval
Billoo: Enable Notifications
Billoo: Break Duration
```

For Version 1, keep configuration minimal.

Recommended defaults:

```text
Reminder Interval: 60 minutes
Break Duration: 5 minutes
Notifications: Enabled
```

---

# 13. Session Tracking

The extension should track the user's active VS Code session.

The implementation should avoid unnecessarily tracking every keystroke.

The extension should primarily determine whether VS Code is active and maintain the reminder timer accordingly.

### Important

Do not collect:

* Source code
* File contents
* Passwords
* Personal information
* Project data
* Keystroke contents

Billoo does not need this information.

---

# 14. Reminder Timer Logic

Basic logic:

```text
Extension Activated
        ↓
Start Session Timer
        ↓
Wait Until Reminder Interval
        ↓
Reminder Interval Reached
        ↓
Show Billoo
        ↓
User Dismisses OR Billoo Times Out
        ↓
Reset Reminder Timer
        ↓
Continue Session
```

If the user takes a break:

```text
Billoo
  ↓
Start Break
  ↓
5-Minute Countdown
  ↓
Break Complete
  ↓
Show Completion Message
  ↓
Reset Coding Timer
```

---

# 15. MVC Architecture

Version 1 should follow a simple **MVC architecture**.

## Model

Responsible for application state and timer-related data.

Possible responsibilities:

* Reminder interval
* Break duration
* Current timer state
* Session state
* Timer state
* User configuration

Example:

```text
models/
    TimerModel
    SettingsModel
    SessionModel
```

---

## View

Responsible for Billoo's visual interface.

Possible responsibilities:

* Billoo UI
* Animation
* Message display
* Buttons
* Countdown display

Example:

```text
views/
    BillooView
    TimerView
```

---

## Controller

Responsible for connecting user actions, timers, models, and VS Code APIs.

Possible responsibilities:

* Start/stop reminder timer
* Show Billoo
* Hide Billoo
* Start break timer
* Handle button actions
* Reset timers
* Communicate with VS Code Extension API

Example:

```text
controllers/
    BillooController
    TimerController
```

---

# 16. Suggested Project Structure

Use a clean and simple structure.

```text
billoo/
│
├── src/
│   ├── extension.ts
│   │
│   ├── controllers/
│   │   ├── BillooController.ts
│   │   └── TimerController.ts
│   │
│   ├── models/
│   │   ├── TimerModel.ts
│   │   ├── SettingsModel.ts
│   │   └── SessionModel.ts
│   │
│   ├── views/
│   │   ├── BillooView.ts
│   │   └── TimerView.ts
│   │
│   └── services/
│       └── TimerService.ts
│
├── media/
│   ├── billoo/
│   │   ├── billoo.png
│   │   └── ...
│   │
│   └── styles/
│       └── billoo.css
│
├── package.json
├── tsconfig.json
├── README.md
├── CHANGELOG.md
├── .gitignore
└── LICENSE
```

Codex may modify this structure when technically necessary, but it must maintain a clear MVC separation.

---

# 17. VS Code Extension Technology

Use technologies appropriate for a VS Code extension.

Recommended stack:

* TypeScript
* VS Code Extension API
* Node.js runtime provided by VS Code
* HTML/CSS only where required for extension UI
* VS Code Webview API where custom Billoo UI is required

Do NOT build:

* React website
* Next.js website
* Express server
* Separate frontend application
* Standalone desktop application

These are unnecessary for Version 1.

---

# 18. Billoo UI Implementation

Because Billoo requires a custom animated character, use a suitable VS Code extension UI mechanism.

A **Webview-based UI** can be considered for rendering the Billoo character and animation.

The Webview should:

* Be lightweight.
* Use local extension resources.
* Avoid unnecessary external network requests.
* Follow VS Code Webview security practices.
* Communicate with the extension using VS Code's Webview messaging API.

The UI should remain small and unobtrusive.

---

# 19. Commands

Version 1 should provide useful VS Code commands.

Recommended commands:

```text
Billoo: Start Break
Billoo: Stop Break
Billoo: Show Billoo
Billoo: Reset Timer
```

Commands should be available through the VS Code Command Palette.

---

# 20. Status Bar

A small status bar item may be used to show Billoo's current state.

Example:

```text
☕ Billoo: 42m
```

or:

```text
☕ Billoo: Break
```

The status bar should remain minimal.

Clicking the status bar item can open relevant Billoo actions.

---

# 21. Notification Behavior

Billoo should not continuously interrupt the developer.

Default behavior:

```text
60 minutes coding
       ↓
One reminder
       ↓
Billoo appears
       ↓
Dismiss / Start Break
       ↓
Timer resets
```

Avoid repeated notifications every few seconds.

---

# 22. Error Handling

The extension must handle:

* Timer errors
* Invalid configuration
* Webview errors
* Extension activation errors
* Multiple timer creation
* Timer cancellation
* Unexpected extension deactivation

The extension should fail gracefully without affecting VS Code.

---

# 23. Performance Requirements

Billoo should be extremely lightweight.

Requirements:

* Minimal CPU usage.
* Minimal memory usage.
* No unnecessary background processes.
* No external server required.
* No database required.
* No network dependency required for core functionality.
* No continuous polling when unnecessary.

Billoo should not slow down VS Code.

---

# 24. Privacy

Version 1 should be privacy-friendly.

The extension should NOT collect or send:

* Source code
* File contents
* Keystrokes
* Project files
* Passwords
* Personal information

The core reminder functionality should work completely locally.

---

# 25. Cross-Platform Compatibility

The extension should work on commonly used VS Code environments:

* Windows
* macOS
* Linux

Avoid OS-specific implementation wherever possible.

Use VS Code APIs instead of platform-specific APIs whenever possible.

---

# 26. AI

**AI is NOT required in Version 1.**

Do not add OpenAI API, Gemini API, LangChain, or another AI service to the first version unless specifically requested later.

The architecture should remain extensible so AI features can be added in a future version.

Potential future AI capabilities may include:

* Context-aware break messages
* Personalized reminders
* Smart work/break recommendations
* Coding-session analysis
* Personalized productivity insights

These are explicitly outside Version 1 scope.

---

# 27. Out of Scope for Version 1

Do NOT implement the following in Version 1:

* User accounts
* Login/signup
* Backend server
* Database
* Cloud synchronization
* AI API
* Analytics dashboard
* Social features
* Team features
* Payment system
* Subscription system
* Mobile application
* Website
* Complex productivity analytics
* Complex health tracking
* External authentication

Keep Version 1 focused.

---

# 28. Version 1 Acceptance Criteria

The project is considered complete when:

### Extension

* [ ] Billoo can be installed as a VS Code extension.
* [ ] Extension activates correctly.
* [ ] Extension works without a backend.
* [ ] Extension works on Windows, macOS, and Linux as far as VS Code APIs permit.

### Timer

* [ ] Default reminder interval is 60 minutes.
* [ ] User can configure the reminder interval.
* [ ] Timer starts correctly.
* [ ] Timer resets correctly.
* [ ] Duplicate timers are prevented.

### Billoo

* [ ] Billoo appears from the bottom-right area.
* [ ] Billoo is visually small.
* [ ] Billoo has a simple entrance animation.
* [ ] Billoo has basic idle animation.
* [ ] Billoo can display reminder messages.
* [ ] Billoo automatically hides after the configured display period.
* [ ] User can manually dismiss Billoo.

### Break Timer

* [ ] User can start a 5-minute break.
* [ ] Countdown works correctly.
* [ ] User can cancel the break.
* [ ] Completion message appears when the timer reaches zero.
* [ ] Coding reminder timer resets appropriately.

### Quality

* [ ] No unnecessary external dependencies.
* [ ] No backend required.
* [ ] No source-code collection.
* [ ] No major VS Code performance impact.
* [ ] Code follows the MVC architecture.
* [ ] Code is clean and maintainable.

---

# 29. Testing Requirements

Codex should create appropriate tests for the core logic.

At minimum, test:

1. Timer initialization.
2. Timer countdown.
3. Timer reset.
4. Timer cancellation.
5. Reminder interval configuration.
6. Break timer.
7. Prevention of duplicate timers.
8. Billoo show/hide state.
9. Extension activation.
10. Command registration.

Manual testing should also be performed inside the VS Code Extension Development Host.

---

# 30. Development Workflow for Codex

Codex should build the project incrementally.

### Phase 1

Create the basic VS Code extension.

### Phase 2

Implement MVC architecture.

### Phase 3

Implement session/reminder timer.

### Phase 4

Implement Billoo UI.

### Phase 5

Implement Billoo animation.

### Phase 6

Implement break timer.

### Phase 7

Implement VS Code settings.

### Phase 8

Implement commands and status bar.

### Phase 9

Add error handling.

### Phase 10

Add tests.

### Phase 11

Test the extension inside VS Code Extension Development Host.

### Phase 12

Package the extension as a `.vsix`.

### Phase 13

Prepare the project for VS Code Marketplace publication.

---

# 31. Codex Instructions

When implementing this PRD, Codex must follow these rules:

1. This project is a **VS Code Extension**.
2. Do not accidentally create a website.
3. Do not create a Next.js application.
4. Do not create an Express backend.
5. Do not create a separate web application.
6. Use TypeScript.
7. Use the VS Code Extension API.
8. Follow MVC architecture.
9. Keep Version 1 simple.
10. Avoid unnecessary dependencies.
11. Keep the extension lightweight.
12. Keep the core functionality local.
13. Do not add AI in Version 1.
14. Do not add authentication.
15. Do not add a database.
16. Do not add a backend.
17. Do not implement features that are outside the Version 1 scope without explicit approval.
18. Before making major architectural changes, explain why the change is necessary.
19. Keep code modular so future features can be added.
20. Test every major feature before moving to the next phase.

---

# 32. Definition of Done

Billoo Version 1 is complete when a developer can:

```text
Install Billoo
      ↓
Open VS Code
      ↓
Start coding
      ↓
Work for the configured interval
      ↓
Billoo appears from the bottom-right
      ↓
Billoo displays a friendly message
      ↓
User can dismiss Billoo
              OR
      ↓
User starts a 5-minute break
      ↓
Countdown runs
      ↓
Break finishes
      ↓
Billoo informs the developer
      ↓
Coding session continues
```

The final result must feel like a **small, friendly coding-break companion built directly into VS Code**.

---

# 33. Future Roadmap

Future versions may introduce:

### Version 2

* Better animations
* More Billoo personalities
* Custom break durations
* Daily coding statistics
* More reminder types
* Sound notifications
* Custom messages

### Version 3

* AI-powered personalized reminders
* Smart break recommendations
* Coding-session insights
* Personalized Billoo behavior

These features should NOT be implemented in Version 1.

---

# Final Product Principle

**Keep Billoo simple.**

The goal of Version 1 is not to build a large productivity platform.

The goal is to build one polished VS Code extension that does one thing well:

> **Help developers remember to take breaks during long coding sessions — with a friendly little companion named Billoo.**
