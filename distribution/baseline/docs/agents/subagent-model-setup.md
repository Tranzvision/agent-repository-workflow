<!-- arw:managed:start -->
# Subagent Model Setup

## Initial repository configuration

When the repository configuration is missing, the Main Agent of the owning runtime environment investigates the mainstream models currently available and the reasoning efforts each supports, and drafts a mapping from intellectual tier to model and from effort tier to the reasoning effort of the selected model. Before submitting the plan, it may ask the user for preferences. This investigation is triggered by the configuration check before creating a non-predefined subagent, and is completed by the Main Agent of the owning runtime environment.

Submit to the user the specific model and the reasoning efforts for its low, medium and high effort tiers. After the user approves, write these settings into the repository-owned section of `./subagent-allocation.md`, and then continue creating the originally planned subagent. Do not use the candidate mapping before approval.
<!-- arw:managed:end -->
<!-- arw:repository-owned:start -->
None.
<!-- arw:repository-owned:end -->
