# Logic Prototype

A self-contained single HTML file, a **shareable demo** that lets anyone operate the state model by clicking buttons. Use it when the question concerns **business logic, state transitions or data shape**, which looks plausible on paper but reveals problems only once real cases are run through it.

It is one file that needs nothing installed. It can be handed to non-developers (designers, product managers, domain experts) so they can feel the model for themselves. For that reason it uses their language, not the language of code.

## When this is the right shape

- "I'm not sure this state machine can handle the edge case where X comes before Y."
- "Can this data model really express this situation..."
- "I want to feel what this should be like before writing the API."
- Any situation where you want people to **press buttons and watch the state change**.

If the question is "how should it be presented", you picked the wrong branch: use `./UI.md`.

## Process

### 1. State the question

Before writing code, write down the state model being prototyped and the question it must answer. One paragraph, placed at the top of the demo (in a visible introduction, not only in a comment). A logic prototype that answers the wrong question is wasted effort, so write the question down for later checking, whether the user is present now or comes back to it after stepping away from the keyboard.

### 2. Isolate the logic in a portable module

Put the real logic, the part that answers the question, in a `<script>` block, written as a small pure module that can later be lifted out whole into production code. The page around it is disposable; this module is not.

The right shape depends on the question:

- **Pure reducer**: `(state, action) => state`. Suits discrete events where the state is a single value.
- **State machine**: explicit states and transitions. Suits cases where "which actions are legal right now" is itself part of the question.
- **A small set of pure functions** over plain data. Suits cases with no implicit current state, only data transformations.
- **A class or module with a clear method surface**, only when the logic truly owns persistent internal state.

Choose the shape that best fits the question asked, *not* the shape that is easiest to hook to a page. Keep it pure: no DOM, no `document`, no button handlers reaching into the module. The page calls the module; nothing flows the other way. This keeps the prototype valuable beyond its own lifetime: once the question is answered, the validated reducer, state machine or function set can be moved into the production module unchanged.

### 3. Build the shareable HTML file

A single file, plain HTML/CSS/JS, no framework, no bundler, no server, everything inline, so that it opens by double-clicking and does not break when forwarded by email. Anyone can open it and run it.

Write it for non-developers. Every label uses **domain language** rather than code language; buttons and states read like the business, not like a reducer. Explain in plain words what is happening.

Use a clear top-down layout:

1. **Title and a one-sentence description** of what this demo lets you explore (the question from step 1).
2. **Current state**: the full relevant state, rendered as a readable panel (labelled fields, not a raw JSON dump), re-rendered after every click so changes are visible. Where it helps a non-developer understand, point out what just changed.
3. **Free-action buttons**: one button per action, always available, so anyone can operate the model in any order. Each click dispatches its action and re-renders the state.
4. **Guided scenarios**: a set of **scenarios**, one tab per scenario. Each tab holds a short plain description of the scenario (the situation it sets up and what to watch for), followed by the **buttons to press** in order for that scenario. Each step is a real button: clicking it performs the action and moves to the next step. Starting a guide resets to a known initial state, so the scenario runs the same way every time.

Choose scenarios that show tricky cases: the normal path, awkward edge cases, and attempts to do something that should be illegal. These are the cases that are hard to work out on paper.

Keep it attractive but restrained: clear typography, generous spacing, one accent colour. No animation, no decoration, nothing that competes with the state and the buttons for attention.

### 4. Hand it over

Send the file to them, or open it for them. They will go through the guides at their own pace and operate the model freely; the valuable moments are when they say "wait, this shouldn't be possible" or "huh, I expected X to be different". Those are bugs in the *idea*, which is the whole point of prototyping. If they want new actions or new scenarios, add them. The prototype evolves.

### 5. Capture the answer and the prototype

Once the prototype has answered the question, record the answer first, then keep the prototype as described in `./SKILL.md`. For a logic prototype that means: the validated reducer, state machine or function set moves into the production module (the decision is absorbed); the HTML shell is kept as a primary source, and because it is a single self-contained file, it can be re-run easily.

## Anti-patterns

- **Do not add tests.** A prototype that needs tests has stopped being a prototype.
- **Do not generalise.** Do not write "what if we later want to support X". The prototype answers one question only.
- **Do not mix logic and page.** If the pure module references the DOM, `document` or button handlers, it can no longer be lifted out. Keep the page as a thin shell over the pure module.
- **Do not introduce a framework, bundler or server.** The recipient double-clicks one file; a React app or dev server breaks "shareable".
- **Do not publish the HTML shell to production.** The page is optimised for manual clicking; the logic module behind it is what is worth keeping.
