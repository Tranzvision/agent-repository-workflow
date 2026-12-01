# Skill mechanics

The branch in `./SKILL.md` for skills: what differs when the document is a skill, namely frontmatter, the choice of invocation, and routing skills. The rest of the guidance on writing is the general reference in `SKILL.md`.

## Invocation

Two choices, trading one load against the other:

- **Model-invoked** skills keep a `description`, so the agent can trigger them on its own and other skills can reach them. A person can still type the skill's name: model invocation always _includes_ user reach, and the description only adds ways for the agent to discover the skill; it never removes the person's way in. The description is the skill's top-level context pointer, and it is forced to stay loaded, trading a permanent context load for discoverability. A model-invoked skill whose content is all reference is also a landing place for shared reference: another skill can invoke it, so reference that several skills need lives in one place. How to do it: leave out `disable-model-invocation`, and write a model-facing description that carries the trigger branches (the pointer rules in `SKILL.md` apply in full).
- **User-invoked** skills take the description out of the agent's reach: they can be invoked only when a person types their name, and no other skill can invoke them either. Context load is zero, but it spends cognitive load, since you are the index that must remember the skill exists. How to do it: set `disable-model-invocation: true`; the `description` becomes a one-line summary for people and drops the trigger list.

Choose model invocation only when the agent must reach the skill on its own, or another skill must reach it. If it will only ever be triggered by hand, make it user-invoked and pay no context load.

Shared reference needed by two user-invoked skills cannot sit inside either one: with no description, neither can trigger the other. Put it in an ordinary file outside the skill system, an external reference that any skill can point to.

## Splitting by invocation

The invocation cut (the sequence cut is in `SKILL.md`): when a distinct leading word should trigger the material on its own, meaning a trigger word you actually use in prompts, or when another skill must reach it, split out a model-invoked skill. You pay context load for the new always-loaded description, so this separate reachability has to be worth it.

## Router skills

When user-invoked skills pile up until you cannot remember them, the accumulated cognitive load is solved by a **router skill**: a user-invoked skill that lists the other skills and when to use each, so a person has to remember one skill instead of many. It can only suggest, not trigger them: user-invoked skills have no description, so nothing but a person can reach them.
