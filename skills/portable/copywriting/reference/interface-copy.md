# Interface copy

The words on controls, in messages, and in the gaps between screens. Everything here assumes the rules in `SKILL.md`. How much text a screen gets at all is `figma-design-system`'s `reference/screen-composition.md`. Which empty and error states a component needs is its `reference/component-architecture.md`. This file is what those states say.

## Contents

- [Buttons and links](#buttons-and-links)
- [Labels and forms](#labels-and-forms)
- [Errors](#errors)
- [Empty states](#empty-states)
- [Confirmations](#confirmations)
- [Success and toasts](#success-and-toasts)
- [Notifications](#notifications)
- [Onboarding and permission prompts](#onboarding-and-permission-prompts)
- [Loading and progress](#loading-and-progress)
- [Accessible strings](#accessible-strings)
- [Strings that get translated](#strings-that-get-translated)
- [Before and after](#before-and-after)

## Buttons and links

- **A verb and its object.** "Save changes," "Send invoice," "Delete account." The label says what happens when it's pressed. "OK," "Submit," "Yes," and "Continue" say nothing on their own.
- **The confirm button repeats the verb in the question.** "Delete 3 photos?" gets a "Delete" button, not "OK." The reader can press it without rereading the question.
- **Use the word for what actually happens.** Delete when it's gone for good. Remove when it comes out of a list but still exists. Archive when it can come back. Cancel stops something in progress, and it can't also mean "close this dialog" on the same screen as a destructive action.
- **One primary action per view.** Secondary actions are worded as alternatives: "Not now," "Skip," "Go back." Never two buttons that mean the same thing.
- **Link text names the destination.** "View pricing," "Read the migration guide." Not "click here," "learn more," or "this link." A screen reader can list every link on a page, and each one has to make sense alone.
- **Follow the platform's verbs.** Tap on touch, click with a pointer, select when the input could be either. Use the platform's own names for its controls and settings, spelled the way the system spells them.

## Labels and forms

- **Labels are short noun phrases, always visible.** "Email address," "Billing ZIP code." A placeholder is never the label: it disappears on the first keystroke and fails contrast.
- **Say why when it isn't obvious.** "Phone number (for delivery updates only)." People abandon a form over a field they don't understand the reason for.
- **Instructions go before the field, not after the error.** "Use 8 or more characters" under the password label, visible from the start.
- **Mark the exception.** If most fields are required, mark the optional ones "(optional)." If most are optional, mark the required ones "(required)." Never color or an asterisk alone.
- **Validate at the right moment.**
  - A field checks itself when the person leaves it, not while they type.
  - Live checking is only for format rules the person is working toward, like password requirements turning green as they're met.
  - On submit, list what's missing at the top, move focus to the first problem field, and keep every error until it's fixed.
- **Positive framing in hints.** "Use 8 or more characters," not "Password can't be shorter than 8 characters." "Remember to save," not "Don't forget to save." 
- **Toggles and checkboxes describe the on state.** "Email me when someone comments," not "Don't email me" or "Email notifications off."

## Errors

An error message answers three questions, in order: what happened, why (if it's known and useful), and what to do now.

> We couldn't save your changes. You're offline. They'll save when you reconnect.

- **Say what happened in the reader's terms.** "We couldn't send your message," not "Request failed" or "Error 500." Keep codes out of the message; put them where support can find them.
- **Never blame the reader.** No "invalid," "illegal," "incorrect," or "you failed to." Describe what the input needs: "Enter a date in the future," "Email addresses need an @."
- **Give the fix, not just the fault.** If there's an action, name it and offer it as a button. If there's nothing the reader can do, say what happens next ("We're retrying automatically").
- **Put it next to the problem.** A field error sits under its field, stays until it's fixed, and doesn't appear while the person is still typing.
- **Keep what they entered.** An error that clears the form makes the person do everything again.
- **No exclamation marks, no jokes, no "Oops."** The reader is already annoyed. Cuteness reads as not taking the problem seriously, and it's worse the tenth time they see it.
- **High stakes get reassurance first.** Money, security, data loss: say what didn't happen before what did. "Your card wasn't charged."

Errors come in four kinds, and each has its own shape:

| Kind | Where it appears | Pattern | Example |
| --- | --- | --- | --- |
| Field | Under the field, once the person leaves it | What the input needs | "Enter a date after today" |
| System | Banner or dialog, after an action fails | What failed. Why, if known. What to do | "Upload failed. The file is over 10 MB. Choose a smaller file." |
| Blocking | Full screen, nothing works until it's resolved | What's blocked. Why. The one action that unblocks it | "Update required. This version no longer connects. Update to keep going." |
| Permission | Where the missing permission stops a feature | What they'd get. What to allow | "Get alerts when a deploy fails. Turn on notifications." |

Match the tone to the stakes, not just the mood:
- **High:** payment, security, data loss, anything legal or medical. Serious, specific, reassuring. No softening words that blur what happened.
- **Low:** a preview that didn't load, a draft that didn't autosave once. Short and plain: "Couldn't load the preview. Try again." Still no jokes.

## Empty states

An empty state is a screen with nothing in it yet. It says why it's empty and what to do about it.

| Kind | What it says | Example |
| --- | --- | --- |
| First use | What will be here, and the one action that puts something here | "No invoices yet. Create one to bill a client." with a "Create invoice" button |
| Cleared by the reader | That they're done, and when more appears | "You're all caught up." |
| No results | What didn't match, and a way to widen it | "No orders match "red sweater." Try fewer words or clear the filters." |
| No access | Why it's unavailable, and how to get access | "Only workspace admins can see billing. Ask an admin for access." |

"Yet" tells the reader the state is temporary. Don't write "You have no...", "Nothing to see here," or "No records found."

## Confirmations

Ask before anything that's destructive, costly, or hard to undo, and only then. A confirmation on every action trains people to press through it.

- **The title is the question, with the specific object:** "Delete "Q3 report"?" "Cancel your subscription?"
- **The body states the consequence once:** "It'll be removed for everyone in the workspace. This can't be undone." If it can be undone, say how instead, and consider skipping the dialog for an undo toast.
- **Buttons repeat the verb and offer a clear exit:** "Delete" and "Cancel." The destructive button uses the platform's destructive style.
- Not "Are you sure you want to...?" The question is the action.

## Success and toasts

- **Say what happened, specifically.** "Invoice sent to Ana," not "Success!" or "Done!"
- **Proportional.** Saving a draft gets a one-word confirmation or none. Finishing setup can get a sentence.
- **Offer the undo when there is one.** "Message archived. Undo."
- **No toast when the change is already visible.** If the item moved to the archive on screen, the screen already said it.

## Notifications

A notification interrupts someone, so it has to be worth it and readable without opening the app.

- **The title is the event; the body is the detail they need to act.** "Your order shipped" / "Arriving Thursday. Tap to track."
- **Front-load the name or number that makes it theirs:** "Ana commented on Q3 report," not "New comment on a document you follow."
- **Two kinds, two weights.** Notifications that need action ("Approve the invoice from Harbor Co.") get the action as a button and can interrupt. Ones that are only information ("Route 15 is running 5 minutes late") are quieter: grouped, no sound, and never worded as if they need action.
- **No marketing in a transactional notification.** One that tells them their package shipped doesn't also sell them something.

## Onboarding and permission prompts

- **Each step answers four questions:** where am I, what do I do here, why does it matter, can I skip it.
- **Get to the first useful moment fast.** Ask only for what's needed now. Explain the rest when it's needed.
- **Permission prompts lead with the benefit, in the app's own words, before the system dialog:** "Allow location to see stores near you." The system dialog's purpose string says the same thing, specifically. A vague purpose string is a common review rejection on Apple platforms.
- **"Not now" is always an option** unless the app can't work at all without the permission, and then say so.

## Loading and progress

- **Say what's happening to what:** "Uploading report.pdf," "Importing 240 contacts." Not "Loading..." or "Please wait."
- **Give a number when you have one:** "3 of 12 files," "About 2 minutes left."
- **No fake progress.** A bar that moves on a timer is a lie that's found out the first time it stalls.

## Accessible strings

- **Every label makes sense read alone.** A screen reader announces the control type, then its label, then its state. "Delete" next to ten rows is ten identical buttons; "Delete Q3 report" is one.
- **Icon-only buttons get a label that names the action:** "Close," "Search," "More options." Not "X," "Icon," or the file name.
- **Alt text conveys what the image is for.** A chart's alt text carries its data or its conclusion. A decorative image gets empty alt text, not "image."
- **No directions by position or color alone.** "Select from the options below" is fine; "use the button on the right" and "fields in red are required" aren't.
- **Expand abbreviations** the first time, and don't abbreviate in a label to save space.

## Strings that get translated

- **Leave room.** German and Finnish text often runs 30 to 40 percent longer than English, and short strings grow the most. A label that fits exactly in English won't fit translated.
- **Whole sentences only.** Never build a string from fragments ("You have " + n + " new " + noun). Word order changes between languages. Use the platform's pluralization and formatting APIs for counts, dates, numbers, and currency.
- **No idioms or wordplay** in anything that ships in more than one language. "Ballpark figure" and "touch base" don't survive translation.
- **Gender-neutral by default.** "They" for a person whose gender you don't know, and role words without gender: firefighter, flight attendant, chair. Don't build "he/she" or "(s)he" into a string.
- **One string per meaning.** "Open" the verb and "Open" the status are two strings with two keys, even in English.

## Before and after

| Before | After | What changed |
| --- | --- | --- |
| "An error has occurred. Please try again later." | "We couldn't save your changes. Check your connection and try again." | Says what failed and what to do |
| "Invalid input" | "Enter a phone number with the area code" | Says what the field needs, without blame |
| "Are you sure you want to delete this item? This action cannot be undone." / OK, Cancel | "Delete "Q3 report"?" / "It'll be deleted for everyone. This can't be undone." / Delete, Cancel | The question is the action, the button repeats the verb |
| "No data available" | "No invoices yet. Create one to bill a client." / Create invoice | Temporary, with the one action that fills it |
| "Success!" | "Invoice sent to Ana." | Says what happened, to what |
| "Loading..." | "Importing 240 contacts" | Says what's happening, with a number |
| "'Hexwatch' Would Like to Send You Notifications" with no context first | "Get an alert when a deploy fails." / Turn on notifications, Not now, then the system prompt | Benefit first, in the app's words, with an exit |
| "Click here to learn more about our pricing." | "View pricing" | The link names its destination |
| "You have successfully unsubscribed from all marketing emails and will no longer receive them." | "You're unsubscribed. You can sign up again in Settings." | Half the words, plus the way back |
