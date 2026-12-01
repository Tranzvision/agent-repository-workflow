# Deepening

How to deepen a cluster of shallow modules safely, given their dependencies. Assumes the vocabulary in `./SKILL.md`: **module**, **interface**, **seam**, **adapter**.

## Dependency categories

When assessing a deepening candidate, classify its dependencies first. The category determines how the deepened module is tested across its seam.

### 1. In-process

Pure computation, in-memory state, no I/O. Always deepenable: merge the modules and test through the new interface directly. No adapter needed.

### 2. Local-substitutable

Dependencies that have local test stand-ins (for example PGLite for Postgres, or an in-memory file system). Deepenable when the stand-in exists. The deepened module is tested with the stand-in running in the test suite. The seam is internal; the external interface of the module has no port.

### 3. Remote but owned (Ports & Adapters)

Your own services, across a network boundary (microservices, internal APIs). Define a **port** (an interface) at the seam. The deep module owns the logic, and the transport is injected as an **adapter**. Tests use an in-memory adapter; production uses the HTTP/gRPC/queue adapter.

Suggested wording: _"Define a port at the seam, implement an HTTP adapter for production and an in-memory adapter for tests, so the logic stays in one deep module even though it is deployed across the network."_

### 4. True external (Mock)

Third-party services you do not control (Stripe, Twilio, etc.). The deepened module receives the external dependency as an injected port, and tests provide a mock adapter.

## Seam discipline

- **One adapter means a hypothetical seam; two adapters make a real seam.** Do not introduce a port unless at least two adapters are justified (usually production plus test). A seam with one adapter is just an extra layer of indirection.
- **Internal seams versus external seams** (defined in `./SKILL.md`). Do not expose an internal seam through the interface just because tests need to reach it.

## Testing strategy: replace, don't layer

- Once the deepened module's interface has tests, the old unit tests on the shallow modules are waste and should be deleted.
- Write the new tests at the deepened module's interface. **The interface is the test surface.**
- Tests assert on outcomes observable through the interface, not on internal state.
- Tests should survive internal refactors: they describe behaviour, not implementation. If a change to the implementation forces a test change, the test reached past the interface.
