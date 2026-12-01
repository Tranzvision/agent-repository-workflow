<!-- arw:managed:start -->
# Specification Presentation

This document applies to effort specs and long-term specifications. A specification is written for readers who understand the project's basic concepts but did not take part in forming the design discussion. The body must include the premises needed to understand the current contract, and must not depend on the original conversation to supply key causes or behaviour boundaries.

For an important or non-obvious rule, explain the situation that triggers the rule, the problem or risk it prevents, the required behaviour, the observable result, and the reasoning needed to understand why the current choice was made. Organise these explanations by how the content relates to itself; they may sit in one paragraph or scenario, and no fixed fields are required. The reasoning explains why the constraint or boundary is needed and must not merely restate the requirement.

Present every design dimension the reader needs in order to understand the design. When the design contains relationships between objects, handovers of responsibility, change over time, state transitions, data flow, branches, or interaction among participants, these dimensions must be presented; each element must not be described only as an isolated static statement that leaves the reader to rebuild the design alone.

When a scenario expression covers stages, branches or recovery, explain how the normal stages connect. For a failure scenario, explain at which stage the failure occurs, what effects have and have not already been produced, and from which contract boundary correction of input, retry or stopping continues. The scenario should remove these behavioural ambiguities; do not invent stages or failure paths for a simple rule that carries no corresponding risk.

Choose the form that expresses each dimension most clearly and concisely. Usable forms include natural-language paragraphs, ordered or unordered lists, tables, timelines, scenario sequences and Mermaid diagrams, though this list is not exhaustive. An ordered list usually suits a linear process, a table suits comparison or responsibility mapping, a flowchart suits branches or data flow, and a sequence diagram suits several interactions among a few participants.

When one form is sufficient, use only that form. When prose, a list or a table is clearer, do not force a diagram, and do not repeat the same design in several forms. Independent facts without a relationship or time dimension, local attributes and simple constraints may remain concise static statements, with no added reasons or scenarios that do not apply.

Test design in a specification must state the situation the test creates, the public result it observes, and the error that the observation prevents. The background shared by several tests may be explained once, but implementation navigation, lists of internal helpers, or exhaustive test tables must not replace observable behaviour.

Lists and tables may state normative requirements. A Mermaid diagram must accurately present the relationship or process it covers and must agree with the surrounding text. Use it to clarify the design; it must not be the only source of a normative requirement. State precise boundaries, failure behaviour and exceptions in text.

Before delivering a specification, check the complete body from the reader's perspective above. For each applicable design, the reader should be able to answer why it is needed, how it runs normally, how failure is handled, and how its effectiveness is proven. If an answer still depends on the original conversation, supplement the document. For a simple rule, check only the questions that apply and keep its expression concise.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
