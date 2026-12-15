# brainstorm — examples

Real runs of the skill. Each is unedited output from a single session.
Use these to calibrate the expected shape and density of output.

---

## Example 1: Per-agent context gate enforcement

**Prompt:** `brainstorm how to enforce a per-agent context gate, so each AI
agent a person uses sees only the organizational, team and personal context
it is allowed to see`

**Model:** claude-sonnet-4-6
**Date:** 2026-12-14
**Unedited output of a single run.**

---

# Brainstorm — per-agent context gate: enforcing what each AI agent is
allowed to see across org / team / personal tiers

## A) Capability tokens & scoped credentials

- **Macaroon-style contextual caveats** — issue tokens that carry
  first-party caveats ("org=acme, team=platform, no personal tier") and
  third-party caveats discharged by the identity provider; agents can only
  attenuate downward, never amplify
- **OAuth 2.0 Token Exchange (RFC 8693)** — user holds a subject token;
  when spawning an agent, the authorization server mints a constrained
  actor token with an explicit scope ceiling the agent can't exceed
- **JWT context-allowlist claims** — custom claims carry `org_id`,
  `team_ids[]`, `context_tier`, and `agent_role`; every context-serving
  API validates claims before returning any payload — no special trust in
  the agent process itself
- **Per-agent ephemeral API keys** — auto-rotated at spawn time, each key
  pre-bound to a scope set in a central secrets manager (Vault, AWS
  Secrets Manager); the key literally cannot authenticate against
  out-of-scope context endpoints
- **Object-capability URIs** — each context item is a URI; the agent
  receives only the URIs it may access at spawn time — no URI means no
  fetch path exists, not just an HTTP 403 to reason around

## B) Data-layer isolation

- **Row-level security on the context store** — every row tagged
  `(org_id, team_id, visibility_level)`; Postgres RLS (or equivalent)
  enforces reads based on the agent's session role before the query result
  leaves the DB, so no application-layer mistake leaks rows
- **Separate vector indexes per tier** — org knowledge, team knowledge,
  and personal knowledge live in independent indexes; agents receive a
  retriever handle only over their allowed indexes — a misconfigured RAG
  pipeline can't cross a physical boundary it doesn't know about
- **Envelope encryption with per-tier keys** — org context encrypted with
  K_org, team with K_team, personal with K_personal; the agent process is
  never handed keys outside its tier, so a prompt-injection exploit that
  exfiltrates ciphertext yields nothing
- **Permission-labeled knowledge graph** — edges in the context graph carry
  visibility labels; a query planner trims any node reachable only via
  disallowed edges before materializing the subgraph for the agent
- **Scoped materialized views from an event log** — context is an
  append-only log; each event tagged with its visibility scope; per-
  agent-type materialized views are rebuilt including only events within
  that tier — a new agent type gets a new view, not a new policy sprinkled
  through application code

## C) Mediated context delivery (gateway / broker pattern)

- **MCP server as the sole context surface** — every agent retrieves
  context through an MCP tool call; the MCP server enforces scope before
  returning any resource; the agent never holds a direct DB connection or
  index handle — the chokepoint is architectural, not advisory
- **Context proxy sidecar** — a sidecar process deployed alongside the
  agent runtime intercepts all outbound context-retrieval calls and redacts
  or nullifies any response field not in the agent's declared schema; even
  a fully compromised agent prompt can't route around it
- **Retrieval-time ACL filter in the RAG pipeline** — the retriever returns
  candidate chunks; a mandatory policy step drops any chunk whose metadata
  scope exceeds the requesting agent's identity before the chunks enter the
  context window
- **Sealed context bag at spawn time** — a central broker assembles and
  seals a context parcel for each agent session; the agent cannot request
  more context mid-session without a fresh broker handshake that re-checks
  permissions — prevents incremental scope expansion within a long session
- **Differential-privacy aggregation for cross-tier signals** — when an
  agent legitimately needs an org-level aggregate (e.g., team sentiment
  trend) but must not reconstruct individual personal data, the broker adds
  calibrated noise before returning the statistic; signal preserved,
  reconstruction blocked

## D) Declarative policy engines

- **Open Policy Agent + Rego** — every context-read triggers an OPA query;
  Rego rules encode "agent-type X may read context tagged Y only if
  relationship Z holds"; policy lives in its own repo, versioned, tested,
  deployed independently of the agent code
- **Cedar policy language** — type-safe, formally verifiable policies
  modeling `Agent`, `ContextItem`, `Team`, `Org` as principal/resource/
  action; Cedar's formal analysis lets you prove there is no policy gap
  before deployment, not just test for known cases
- **ReBAC / Zanzibar-style tuple store** — a tuple store
  (`agent_id → has_role → team_id → member_of → org_id`) drives context
  access; adding an agent to a team automatically unlocks exactly that
  team's context tier — Google Zanzibar, SpiceDB, or OpenFGA
- **ABAC with structured tags** — context items carry attributes
  (`sensitivity=high`, `owner=personal`, `project=alpha`); ABAC policies
  match on attribute combinations; adding a new context type means tagging
  it, not patching policy code
- **Policy-as-code in CI** — scope rules live in the repository; CI runs
  the policy engine against a test matrix of access scenarios (agent type ×
  context tier × action) before merge — policy regression is caught the
  same way a test regression is

## E) Structural enforcement at the agent-system layer

- **System prompt scoping through a trusted orchestrator** — context is
  injected into the agent's system prompt only by an orchestrator that has
  already applied tier filtering; the LLM never sees raw context store
  output, only pre-filtered summaries — no prompt injection can request
  more than what the orchestrator already stripped
- **Tool permission manifests at spawn time** — each agent receives a tool
  manifest listing exactly which context-retrieval tools it may invoke;
  tools outside the manifest are simply not registered in the session —
  there is no function to call, no error to reason around
- **Agent identity certificates (SPIFFE/SPIRE SVIDs)** — each agent process
  receives a short-lived X.509 SVID with an OID extension encoding its
  context scope; every context service validates the cert before serving —
  identity is cryptographically bound to the process, not passed as a
  header the agent can forge
- **Network-egress sandboxing** — agents run in containers with egress rules
  (iptables, Cilium network policy, AWS Security Groups) that allow only
  the context endpoints matching their scope; OS-level enforcement survives
  any application-layer bug or prompt injection
- **Context window provenance log** — every token entering an agent's
  context window is logged with its source tag; a post-hoc auditor flags
  any token whose provenance exceeds the agent's declared scope; this
  closes the detection gap that pure prevention leaves open

## Bonus — A → B → C chains

1. **per-agent context gate** → passport (agent carries its identity) →
   customs inspection (a checkpoint enforcing what you're allowed to carry
   in) → **border-control microservice**: a stateless "customs" service
   every agent must pass through at session start; it validates identity,
   stamps an approved context manifest, and downstream services accept that
   stamp without re-checking — enforcement is centralized at the border,
   not duplicated in every service

2. **per-agent context gate** → hotel key card (access scoped to one room)
   → master key (what admin holds, used to mint room keys) →
   **HMAC-chained key attenuation**: mint a master context credential for
   the org admin, then derive attenuated child credentials per team and
   per-agent using HMAC chaining; revoking any child credential doesn't
   touch the parent chain — scope can only narrow as you descend

3. **per-agent context gate** → firewall (blocks unauthorized traffic by
   default) → DMZ (a sanitized zone exposed to untrusted parties) →
   **context DMZ layer**: maintain a narrow, read-only context mirror where
   PII is stripped, personal fields are nullified, and sensitivity-high
   records are replaced with synthetic summaries; agents with restricted
   scope only ever query the DMZ, never the live store

4. **per-agent context gate** → library card (authorizes borrowing from
   specific shelves) → catalog record (describes what's borrowable and why)
   → **intent-token retrieval contract**: agents don't request raw data;
   they declare an intent ("I need team meeting history to draft a status
   update") and a context catalog returns a filtered, purpose-bound parcel
   — purpose limitation is baked into the retrieval contract, making it
   auditable and enforceable rather than advisory

5. **per-agent context gate** → bank vault (some compartments require two
   keys) → dual-control → **split-knowledge gate for personal context**:
   sensitive personal context requires two-party approval — the agent
   declares a request, the user (or a second independent service) provides
   a one-time unlock token; no single party can open the vault alone, and
   the access event is logged against both parties

## Pick

The **MCP server as sole context surface** (C) combined with **ReBAC tuple
store** (D) is the strongest pairing here. The MCP gateway gives you a
single architectural chokepoint that is hard to route around by accident or
by prompt injection; ReBAC gives you a data model where permission follows
organizational structure naturally (agent → role → team → org) so new
agents, new teams, and new context tiers don't require policy code changes
— just new tuples. The bonus **border-control microservice** (chain 1) is
the cleanest way to implement the MCP layer in a multi-service environment:
stateless, auditable, and decoupled from the context stores themselves.

---

## Example 2: Naming a personal-memory assistant repo

**Prompt:** `brainstorm names for a repo for a personal-memory assistant
that every agent reads through a permission gate the person controls`
_(prompt shown paraphrased; output unedited)_

**Model:** claude-sonnet-4-6
**Date:** 2026-12-14
**Unedited output of a single run.**

---

# Brainstorm — names for a personal-context-store + governed-agent-gate repo

## A) Self-sovereignty / ownership names
- Steward
- Folio
- Groundwork
- Charter
- Meridian

## B) Memory / continuity names
- Palimpsest
- Throughline
- Threadline
- Locus
- Marrow

## C) Gate / access-control names
- Keystone
- Threshold
- Atrium
- Aperture
- Passage

## D) Ambient / dreaming / background-process names
- Tidemark
- Sediment
- Eventide
- Groundswell
- Drift

## E) Companion / attendant names
- Chamberlain
- Familiar
- Retainer
- Second
- Aide

---

## Bonus — A → B → C chains

1. **personal context store** → filing cabinet → card catalog → *Stacks*
   _(the deep library archive: navigable, owned, indexed)_
2. **personal context store** → guardian → lighthouse keeper → *Keeper*
   _(one-word, owns the stewardship angle; `keeper sync`, `keeper dream`
   work naturally as CLI commands)_
3. **personal context store** → markdown files → field researcher's notes
   → *Fieldbook* _(a scientist's field notebook: local, authoritative,
   carried everywhere)_
4. **personal context store** → memory → sleep consolidation → *Overnight*
   _(names the dreams process front-and-center; what happens while you're
   away is the product's magic)_
5. **personal context store** → single gate → drawbridge → *Causeway* _(a
   controlled passage between two domains — personal and agent-land — with
   you holding the lever)_

---

## Pick

**Keeper** (chain 2) — it's a one-word repo name that works at every
layer: you are the keeper of your own context, it keeps things for you, it
keeps agents in their lane. `keeper dream`, `keeper sync`, `keeper gate`
read like natural subcommands. It's short enough to type constantly, clear
enough that a stranger understands the posture immediately, and unique
enough to own. *Chamberlain* (E) is a strong second if you want something
with more gravity and historical resonance — a chamberlain was literally
the person who managed the household's access to the lord — but it's
harder to type.
