---
name: to-questionnaire
description: Turn a decision the user cannot answer alone into a questionnaire for another person to fill in.
disable-model-invocation: true
---

Turn the matters the user cannot settle alone into a **questionnaire**: a Markdown document that one person fills in asynchronously, or that a group fills in together in a meeting. The recipient holds the knowledge the user lacks; the questionnaire asks for it. Before writing, follow `docs/agents/agent-writes.md`.

**Ask about the sending, not the subject.** Interview the user only about _sending_ the questionnaire, which the user can always answer: who receives it, and what must come back. The questions inside the document target the **gap** between what the recipient knows and what the user needs.

1. **Establish the recipient and the needed content.** In one round, clarify: the recipient's role, expertise and relationship to the user (this sets the tone and how much background to include); and the specific decision or fact that only this person can provide and the user cannot resolve alone. Done when: you know who the recipient is, what they know that the user does not, and which decisions the user can make once the answers come back.

2. **Write the questionnaire.** Draft the questions for the gaps above using the structure below. The document language follows the recipient. Location: when a current effort exists, write to `.scratch/<NNNN>-<effort-slug>/research/<slug>/questionnaire.md`; without an effort, write to the session workspace (see `docs/agents/environment.md`). Report the path. Done when: the file exists and every item the user described in the previous step has a matching question.

## Document structure

A questionnaire is an **exploratory questionnaire**: the user lacks background, and the recipient has it. Order the questions by importance, highest first, since an asynchronous recipient may get only one chance to answer. When there are more than a few questions, group them by topic under `##` headings. Use the template below.

```markdown
# <Questionnaire title>

**Purpose:** why the questionnaire exists, and which decision depends on it.

**From:** <user> **To:** <recipient> **Use of the answers:** <where they go>

## Background

One paragraph that orients a recipient who did not take part in the user's thinking. Enough is enough; no more than one page.

## How to answer

The deadline and the rough effort involved. Partial answers and "don't know" are both useful; mark uncertain points instead of skipping them.

## <Topic heading>

One `##` section per topic, with questions in order of importance beneath it. Each question holds one idea and is not compound; leave an answer space directly below the question; add a single _Why it matters_ line only when the question could be misread or invites a perfunctory answer.

### What load should the system expect at launch?

_Why it matters: it decides whether to provision for burst traffic now or defer the work._

>

## Anything else?

A closing catch-all question: is there anything we did not ask but should know?
```
