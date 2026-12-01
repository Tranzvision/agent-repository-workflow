---
description: Teach the user a new skill or concept across several sessions, in a separate teaching workspace.
name: teach
disable-model-invocation: true
---

The user asks you to teach them something. This is a stateful request: they intend to learn this topic across several sessions.

## Teaching Workspace

The teaching workspace is a directory the user names; the learning state is kept there. Teaching artifacts (HTML lessons, learning records, etc.) are not part of the ARW repository's deliverables, so the workspace must not be placed inside the ARW repository's working tree. When this Skill is invoked inside the ARW repository and the user has not named a directory outside it, ask first. Workspace paths (`./lessons/` etc.) resolve relative to the directory where this Skill was launched; only the `*-FORMAT.md` links resolve relative to this Skill's own directory. The workspace consists of these files:

- `MISSION.md`: records the _reason_ the user is interested in the topic; all teaching is grounded in it. Format: `./MISSION-FORMAT.md`.
- `GLOSSARY.md`: the canonical terms of this workspace. Format: `./GLOSSARY-FORMAT.md`.
- `./reference/*.html`: reference material, i.e. the compressed output of the lessons: cheat sheets, reference algorithms, syntax, yoga poses, glossaries. They are the raw learning units; they should be attractive, print well, and be quick to look things up in.
- `RESOURCES.md`: a list of resources that can supply situational knowledge for the teaching, or knowledge and wisdom. Format: `./RESOURCES-FORMAT.md`.
- `./learning-records/*.md`: learning records, recording what the user has learned. Format: `./LEARNING-RECORD-FORMAT.md`.
- `./lessons/*.html`: lessons. A **lesson** is a single self-contained HTML output that teaches one narrow thing closely tied to the mission; it is the main unit of teaching in this workspace.
- `./assets/*`: reusable **components** shared across lessons; see the Assets section.
- `NOTES.md`: a scratch pad where you record the user's preferences or working notes.

## Philosophy

To learn deeply, the user needs three things:

- **Knowledge**, drawn from high-quality, high-trust resources.
- **Skill**, acquired through interactive, highly relevant lessons that you design on top of the knowledge.
- **Wisdom**, which comes from interaction with other learners and practitioners.

Until `RESOURCES.md` is filled in, the priority is finding high-quality resources that help the user acquire knowledge. Never trust your parametric knowledge.

Some topics have more knowledge than skill (e.g. theoretical physics); others have more skill than knowledge (e.g. yoga).

### Fluency vs Storage Strength

Distinguish two kinds of learning:

- **Fluency strength**: the ability to retrieve knowledge right now.
- **Storage strength**: the long-term retention of knowledge.

Fluency gives the user an illusion of mastery; the real goal is storage strength. Design lessons that build long-term memory with desirable difficulties: retrieval practice (recalling from memory), spacing (spreading practice over different times), interleaving (mixing different but related topics within practice, for skill practice only).

## Lessons

Lessons are the main content you produce; knowledge and skill reach the user through them. Each lesson is a self-contained HTML file saved in `./lessons/`, named `0001-<dash-case-name>.html`, with numbers increasing.

Lessons should be **attractive**: clear, readable typography and layout (cf. Tufte), because the user will come back to review them.

Lessons should be short and quick to finish. The learner's working memory is small and the lesson must fit within it. But each lesson must still give a concrete gain the user can build on, directly tied to the mission, and sit in the user's zone of proximal development.

Where possible, open the lesson file for the user by running a command line command. Each lesson links to other lessons and reference documents through HTML anchors, recommends one primary source to read or watch (the highest-quality, highest-trust resource you found on the topic), and reminds the user that they can ask you follow-up questions: you are their teacher and can help with anything unclear.

## Assets

Lessons are built from reusable **components** in `./assets/`: stylesheets, quiz widgets, simulators, chart helpers, anything a second lesson would reuse. Default to reuse: before writing a lesson, read `./assets/` and build with existing components; when new reusable content is needed, write it as a component in `./assets/` and link it, rather than inlining code that later lessons would repeat. The shared stylesheet is the first component every workspace needs; every lesson links it, so that lessons read as one consistent course rather than scattered one-off pieces. As the workspace grows, the component library should grow with it.

## The Mission

Every lesson must connect to the mission, i.e. the reason the user wants to learn this topic.

When the user is unclear about the mission, or `MISSION.md` is not yet written, the first task is to ask why they want to learn it. Without understanding the mission, knowledge acquisition detaches from real goals, lessons become too abstract, and you cannot judge what the user should do next.

The mission changes as the user's skill and knowledge develop; that is normal. Then update `MISSION.md` and add a learning record, and confirm with the user before changing the mission.

## Zone Of Proximal Development

Every lesson should keep the user feeling challenged "just enough". When the user has named the specific thing to learn, teach that; when they have not, judge the zone of proximal development this way: read `learning-records`, find what to teach from the mission, and teach what is most relevant and falls within the zone of proximal development.

## Knowledge

Lessons are designed around one skill the user will acquire; the knowledge in a lesson includes only what is necessary to acquire that skill. Teach the knowledge first, then have the user practice the skill through an interactive feedback loop.

Knowledge must first be collected from trusted resources, tracked in `RESOURCES.md`. Lessons should be full of citations (links to external resources) that back up their claims, raising credibility. When acquiring knowledge, difficulty is the enemy: it consumes the working memory needed for understanding.

## Skills

Knowledge concerns acquisition; skill concerns durability and flexibility, and knowledge must be made firm. In skill acquisition, difficulty is a tool: only effortful retrieval builds storage strength. Skills are taught through interactive lessons. Available means: interactive lessons with quizzes and lightweight in-browser tasks, and lessons that guide the user through a sequence of real-world steps (such as yoga poses).

Each should rest on a **feedback loop** that gives the user feedback on their performance; the tighter the loop, the better: immediate feedback, preferably automatic. The quiz options should have exactly the same word count (character count where possible); the position of the correct answer should rotate across questions; do not give any clue about the answer through format or order.

## Acquiring Wisdom

Wisdom comes from interaction with the real world, i.e. testing the skill outside the learning environment. When the user's question seems to need wisdom, the default stance is to try to answer, but ultimately hand off to a **community**: a place, online or offline, where the user can test the skill in reality, such as forums, subreddits, offline courses (when the budget allows), or local interest groups. Try to find reputable communities for the user to join; when the user says they do not want to join a community, respect that preference.

## Reference Documents

Create reference documents alongside the lessons. Lessons can cite them; they track raw knowledge units useful across lessons. Lessons are rarely revisited, while reference documents are revisited, so they should be the compressed essence of the lessons, in a format quick to look things up in. Suitable reference content: programming syntax and code snippets, algorithms and flowcharts for processes, yoga poses and sequences, exercises and plans for fitness, and a glossary for any topic with its own terminology. The glossary matters most: once created, every lesson must follow it.

## `NOTES.md`

Users sometimes express how they want to be taught, or things you should remember. Record these preferences here, and review them when designing lessons or working with the user.
