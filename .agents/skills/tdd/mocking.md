# When to mock

Mock only at **system boundaries**:

- External APIs (payments, email, etc.)
- Databases (sometimes; prefer a test database where possible)
- Time and randomness
- The file system (sometimes)

Do not mock:

- Your own classes/modules
- Internal collaborators
- Anything you control

## Designing for mockability

At system boundaries, design Interfaces that are easy to mock:

**1. Use dependency injection**

Pass external dependencies in, rather than creating them inside (see point 1 of the Designing for testability section of `../codebase-design/SKILL.md`).

**2. Prefer SDK-style Interfaces over a generic fetcher**

Create a dedicated function for each external operation, rather than one generic function with conditional logic:

```typescript
// GOOD: each function can be mocked independently
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: data }),
};

// BAD: the mock needs conditional logic inside it
const api = {
  fetch: (endpoint, options) => fetch(endpoint, options),
};
```

The SDK style means:
- Each mock returns one specific shape
- No conditional logic in test setup
- Easier to see which endpoints a test uses
- Each endpoint is individually type-safe
