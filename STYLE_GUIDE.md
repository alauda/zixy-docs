# Alauda Data Services Cache Proxy Documentation Style Guide

This guide defines the authoring conventions for the standalone `zixy-docs`
repository (sibling to `../zixy-operator`), derived from `valkey-docs`
(`@alauda/doom` `1.12.1`) and `redis-docs`.

## 1. Repository Layout and Language

- Published documentation lives under `docs/en/` as English MDX (`.mdx`) files.
- Authoring metadata (`STYLE_GUIDE.md`, `OUTLINE.md`, `README.md`) lives at the
  `zixy-docs` repository root, outside `docs/`. Doom renders Markdown and MDX
  files under `docs/` as routes, except excluded paths such as `docs/shared/`
  and `docs/public/`.
- Custom resource definition (CRD) schemas live verbatim under
  `docs/shared/crds/` (copied byte-for-byte from
  `../zixy-operator/config/crd/bases/*.yaml`) and are wired through
  `doom.config.yml`.

## 2. Frontmatter Rules

Every `.mdx` file under `docs/en/` must start with YAML frontmatter.

### Content pages

```yaml
---
weight: 10
i18n:
  title:
    zh: 介绍
title: Introduction
---
```

- `weight`: integer controlling sidebar ordering within its directory (follow
  `OUTLINE.md` exactly; no duplicate weights in the same directory).
- `title`: concise English title matching the page's single `#` H1 heading. Use
  title case for top-level overview/reference pages (`Introduction`,
  `Architecture`, `Current Limitations`, `API Reference`) and sentence-case
  imperatives for task guides (`Create a gateway`, `Configure authentication`,
  `Run manual switchover operations`, `Diagnose gateway and switchover issues`).
- `i18n.title.zh`: concise Chinese title retained as a repository convention
  (matching `valkey-docs` and `redis-docs`; Doom's own translator reads
  `i18n.additionalPrompts` and `i18n.disableAutoTranslation`).

### Index pages

- Root navigation (`docs/en/index.mdx`) omits `weight`, sets `i18n.title.en`
  and `i18n.title.zh`, and renders `<Overview overviewHeaders={[]} />`.
- Feature, how-to, and troubleshooting directory indexes (`functions/index.mdx`,
  `functions/95-multi-site-dr/index.mdx`, `how_to/index.mdx`,
  `trouble_shooting/index.mdx`) include
  `weight`, `title`, `i18n.title.zh`, and `<Overview />` (no H1 required,
  matching `valkey-docs`).
- Top-level API section index (`apis/index.mdx`) sets `weight`, `title`,
  `i18n.title.zh`, and `<Overview overviewHeaders={[]} />`.

### API reference pages

Matching `valkey-docs/docs/en/apis/kubernetes_apis/**` (which Doom copies
without automatic translation):

- Sub-section index pages (`apis/kubernetes_apis/index.mdx`,
  `apis/kubernetes_apis/zixy/index.mdx`) set `weight` and `i18n.title.en` (no
  `zh` and no top-level `title`), carry a matching `#` H1 heading, and render
  `<Overview overviewHeaders={[]} />`.
- CRD reference pages (`apis/kubernetes_apis/zixy/zixygateway.mdx`,
  `apis/kubernetes_apis/zixy/zixygatewayoperation.mdx`) set `weight`,
  `i18n.title.en`, and `title` (no `zh`; `title` is a `zixy-docs` addition that
  `valkey-docs` CRD pages omit), carry a matching `#` H1 heading, summarize key
  specification/status fields and runtime boundaries, and end with
  `<K8sCrd name="..." />`.

## 3. MDX Components and Directives

Use only Doom-supported MDX components verified in `valkey-docs` or
`redis-docs`:

- `<Overview />` or `<Overview overviewHeaders={[]} />` — section index listings
  (both repositories).
- `<K8sCrd name="zixygateways.gateway.middleware.alauda.io" />` and
  `<K8sCrd name="zixygatewayoperations.gateway.middleware.alauda.io" />` —
  generated CRD schema reference tables (both repositories).
- `<Directive type="info" title="...">...</Directive>` and
  `<Directive type="warning" title="...">...</Directive>` — `redis-docs` pattern
  (not used in `valkey-docs`); use sparingly for critical safety boundaries,
  alpha maturity notices, or destructive caveats. Do **not** use `:::` container
  syntax, although Rspress supports it; use `<Directive>` for consistency.
- `<Tabs>` with `<Tab label="...">` — `redis-docs` pattern (not used in
  `valkey-docs`); use when presenting mutually exclusive workflows — for
  example, **Web Console** vs **CLI** for Alauda Container Platform OperatorHub
  installation (`installation.mdx`), or mutually exclusive CLI patterns
  (`ActiveActive` vs `HotStandby` vs `orchestration: None`). Do not add a Web
  Console tab for `ZixyGateway` or `ZixyGatewayOperation` operations until a
  dedicated Console UI exists.
- `<ExternalSiteLink name="acp" href="..." children="..." />` — links to Alauda
  Container Platform documentation defined in `sites.yaml`.
- Static vector SVG diagrams under `docs/en/assets/*.svg` (matching
  `redis-docs/docs/en/assets/`) embedded with descriptive Markdown alt text
  (`![...](./assets/<name>.svg)`). Do **not** use fenced `mermaid` code blocks;
  provide rich, high-resolution, Alauda-palette vector illustrations covering
  architecture, control/data flows, sequence diagrams, and state transitions,
  with every component, phase, timeout, and field name verified against source
  code.
- Explicit heading anchors use escaped braces:
  `## Section Title \{#section-anchor}`.
- Escape angle-bracket placeholders in prose by putting them in backticks
  (for example `` `<namespace>` ``, `` `<name>-admin` ``). Bare `<name>` outside
  code spans or fences is parsed as JSX and breaks MDX compilation.
- Optional spell-check hint comments use MDX comment syntax:
  `{/* cspell:ignore zixy zixygateway */}`.

## 4. Heading Depth and Page Structure

- Every content page has exactly one `#` (H1) heading matching `title` (or
  `i18n.title.en` on API reference index pages).
- Keep headings to H2 (`##`) and H3 (`###`). Avoid H4 unless a large reference
  section genuinely needs sub-grouping.
- Recommended cadence for task guides (modelled on
  `valkey-docs/docs/en/functions/10-create-instance.mdx`; include
  `## Before you begin` when there are prerequisites):
  1. Concise lead paragraph stating what the procedure accomplishes and which
     CRD/fields control it.
  2. `## Before you begin` (prerequisites, safety caveats, dependencies).
  3. Main configuration decision table or conceptual breakdown.
  4. Complete YAML manifests and `kubectl` commands.
  5. `## Verify ...` section with `kubectl` / `redis-cli` / `curl` commands and
     expected status columns, Conditions, or metrics.

## 5. Audience, Tone, and Interface Policy

- Audience: Kubernetes administrators, site reliability engineers, and
  application operators on Alauda Container Platform.
- Tone: direct, technical, factual, plain English. Use imperative verbs for
  procedures. Avoid marketing adjectives ("seamless", "effortless", "zero
  downtime") unless describing an exact verified mechanism and its caveats.
- **Supported backend prerequisite**: state clearly that Alauda Data Services
  Cache Proxy is
  designed and supported exclusively for **Alauda Data Services Cache E1** and
  **Alauda Data Services Cache E2** on Alauda Container Platform.
- **Web Console vs CLI scope**: Operator installation documents both **Alauda
  Container Platform Web Console** (`Marketplace` > `OperatorHub`) and **CLI**
  paths (matching `redis-docs`). Gateway creation, configuration, and
  multi-site switchover operations remain CLI-based (`kubectl`, `redis-cli`,
  `valkey-cli`, `curl`).
- Always state operational boundaries explicitly:
  - Availability impact (for example, `zixy` performs ordered cleanup on
    `SIGTERM` and does not drain in-flight requests; rollouts rely on multiple
    replicas and the 5-second `preStop` sleep).
  - Safety posture (`--enable-auto-failover` is `false` by default; `HotStandby`
    is manual-only; `Failover` does not drain in-flight writes).
  - Maturity status (`zixy-operator` is currently **alpha / pre-GA**).

## 6. Terminology and Naming Conventions

| Canonical term | API literal / code identifier | Usage rule |
| --- | --- | --- |
| Alauda Data Services Cache Proxy | — | Product / plugin display name (matches `.artifact/metadata.yaml` and CSV `displayName`). |
| `zixy-operator` | `zixy-operator` | The Kubernetes operator managing `ZixyGateway` and `ZixyGatewayOperation`. |
| `zixy` | `zixy` | The data-plane proxy binary deployed in gateway Pods. |
| `ZixyGateway` | `ZixyGateway`, `zixygateways`, `zgw` | Namespaced gateway custom resource in `gateway.middleware.alauda.io/v1alpha1`. |
| `ZixyGatewayOperation` | `ZixyGatewayOperation`, `zixygatewayoperations`, `zgwop` | Namespaced manual switchover operation resource in `gateway.middleware.alauda.io/v1alpha1`. |
| Alauda Container Platform | — | Always write the full name in published prose; do not abbreviate to `ACP` in `.mdx` prose. |
| Alauda Data Services Cache E1 | `redis-operator`, `Redis` (`middleware.alauda.io/v1`), `ActiveRedisMesh` (`redis.middleware.alauda.io`) | Platform caching service built on Redis® OSS and its CRDs. Do not list former names in general prose; note earlier OperatorHub display names once in `installation.mdx` only. |
| Alauda Data Services Cache E2 | `valkey-operator`, `Valkey` (`rds.valkey.buf.red/v1alpha1`), `User` (`valkey.buf.red/v1alpha1`) | Platform caching service built on Valkey® technology and its CRDs. Do not list former names in general prose; note earlier OperatorHub display names once in `installation.mdx` only. |
| primary / replica | `masterName`, `mymaster` | Use **primary** and **replica** in prose (never "slave"). Preserve exact API literals such as `masterName` or `mymaster` in code spans. |
| owner (owner site) | `status.switchover.owner`, `staticOwner` | The single site currently receiving client traffic in a multi-site gateway. |
| generation | `status.switchover.generation`, `expectedGeneration` | Monotonically increasing routing epoch; every switch attempt consumes one generation. |
| decision record | `status.switchover` | Authoritative compare-and-swap (CAS) state stored in `ZixyGateway.status.switchover`. |
| startup intent | `<name>-startup-intent`, `startup-intent.json` | Separate ConfigMap excluded from `config-checksum` carrying `generation`, `owner`, `policy_version`, and `policy`. |
| generation floor | `/var/run/zixy/generation-floor` | Pod-local disk-backed `emptyDir` file preserving monotonic generation across container restarts inside the same Pod. |
| Active-Active | `ActiveActive` (gateway API), `mesh` (Redis instance) | Multi-active replication architecture (`spec.switchover.architecture: ActiveActive`). |
| Hot Standby | `HotStandby` (gateway API), `peerof` (Redis instance) | Primary/standby replication architecture (`spec.switchover.architecture: HotStandby`); manual switchover only. |
| Static Owner | `orchestration: None`, `staticOwner` | Multi-site configuration without switchover orchestration. |

### Enum casing rule

For **`spec` enums**:

- **Data-plane `spec` enums** mirrored verbatim from `zixy` (`src/config.zig`
  and `src/cluster/topology.zig`) stay `snake_case`: `cluster`, `sentinel`,
  `standalone`, `primary_only`, `prefer_replica`, `replica_only`, `nearest`,
  `score_based`, `round_robin`, `least_in_flight`, `nearest_rtt`,
  `fallback_primary`, `error_reply`, `pooled_shared`, `pooled_dedicated`,
  `per_client`.
- **Operator-interpreted `spec` enums** stay `CamelCase`: `Redis`, `Valkey`,
  `Backend`, `Password`, `None`, `Operator`, `Manual`, `Auto`, `ActiveActive`,
  `HotStandby`, `Priority`, `Switchover`, `Failover`, `Failback`,
  `AcceptOwner`, `ClearIntegrityAlarm`.

For **`status` enums**, copy the exact literal from the generated CRD. Most
status enums are `CamelCase` (for example `Serving`, `Unconfirmed`, `Pending`,
`Active`, `Removing`), with three lowercase exceptions:

- `status.backend.engine` and `status.sites[].engine` (`BackendEngine`): `redis`
  or `valkey`.
- `status.backend.mode` and `status.sites[].mode` (`BackendMode`, the same
  values as the `spec` enum): `cluster`, `sentinel`, or `standalone`.
- `status.switchover.replicas[].state` (`ReplicaSwitchState`, mirroring
  `zixy/src/site_switch/participant.zig`): `closed`, `open`, `preparing`,
  `drained`, `quiescing`, or `quiesced`.

### Abbreviations and trademarks

- Expand domain abbreviations at first use on each page: custom resource
  definition (CRD), access control list (ACL), compare-and-swap (CAS),
  certificate authority (CA), Common Expression Language (CEL), high
  availability (HA), Operator Lifecycle Manager (OLM), PodDisruptionBudget
  (PDB), Redis Serialization Protocol (RESP), recovery time objective (RTO),
  recovery point objective (RPO).
- Do **not** expand standard computing/protocol proper names: `IP`, `IPv4`,
  `IPv6`, `TCP`, `TLS`, `DNS`, `HTTP`, `HTTPS`, `URL`, `JSON`, `YAML`, `CPU`,
  `CLI`, `API`, `UID`, `SHA-256`, `SIGTERM`, `SIGKILL`, `RBAC`.
- Code identifiers (`Redis`, `Valkey`, `redis-operator`, `valkey-operator`,
  `redis-cli`, `valkey-cli`) carry no trademark symbol.
- Use **Alauda Data Services Cache E1** and **Alauda Data Services Cache E2**
  whenever referring to the Alauda Container Platform caching products. When
  identifying the upstream open-source software in prose, use `Redis®` and
  `Valkey®` strictly as **adjectives modifying a generic noun** (for example,
  `Redis® OSS`, `Redis® server 7.2`, `Redis® Serialization Protocol (RESP)`,
  `Valkey® technology`, `Valkey® server`), never as standalone nouns or
  possessives, and include `®` on the **first** prose mention on each page
  (never upgrade `™` to `®`, and never add `®` inside code spans).
- The site theme (`theme/TrademarkFooter.tsx`, modelled on `redis-docs`) renders
  both verbatim attribution and non-endorsement notices in the footer of
  **every** page so every page carrying a third-party mark has same-page
  attribution. `intro.mdx` and `limitations.mdx` also include the same four
  paragraphs verbatim under `## Trademarks` and protect them from automatic
  translation with `i18n.additionalPrompts` in frontmatter.
- Every SVG diagram under `docs/en/assets/` must contain zero third-party logos;
  any SVG mentioning `Redis®` or `Valkey®` must embed the matching attribution
  and non-endorsement notice directly inside the SVG canvas so attribution
  travels with the graphic if exported.

  - **Redis® notice** (verbatim from `redis-docs/docs/en/intro.mdx` and the ACP compliance checklist):
    > Redis® is a registered trademark of Redis Ltd. Any rights therein are
    > reserved to Redis Ltd. Any use by Alauda is for referential purposes only
    > and does not indicate any sponsorship, endorsement or affiliation between
    > Redis Ltd. and Alauda.
    >
    > Alauda is an independent vendor. This product is not affiliated with,
    > endorsed by, or sponsored by Redis Ltd. All trademarks are the property of
    > their respective owners and are used here for identification purposes
    > only.

  - **Valkey® notice** (verbatim from `valkey-docs/docs/en/intro.mdx` and the ACP compliance checklist):
    > Valkey® is a registered trademark of LF Projects, LLC.
    >
    > Alauda is an independent vendor. This product is not affiliated with,
    > endorsed by, or sponsored by LF Projects, LLC. All trademarks are the
    > property of their respective owners and are used here for identification
    > purposes only.

## 7. YAML, Shell, and `kubectl` Formatting

- Fence shell blocks with `bash` (never `sh`) and standalone manifests with
  `yaml`.
- Inline apply snippets use quoted heredocs matching `valkey-docs`:

  ```bash
  kubectl apply -f - <<'EOF'
  apiVersion: gateway.middleware.alauda.io/v1alpha1
  kind: ZixyGateway
  ...
  EOF
  ```

- Never embed real passwords or bearer tokens. Use placeholder literals such as
  `'<backend-password>'` or `'<client-password>'`.
- Every example manifest must satisfy both the CRD schema and Common Expression
  Language (CEL) rules, plus the operator checks outside the CRD schema.

### CRD schema and CEL rules

The lists cover the cross-field rules and main limits; per-field duration and
quantity rules are in the CRD.

**`ZixyGateway` (`gateway.middleware.alauda.io_zixygateways.yaml`):**

- Exactly one of `spec.backend` and `spec.sites` is set.
- Each backend (`spec.backend` or `spec.sites[].backend`) sets either
  `instanceRef`, or both `mode` and `endpoints`.
- `mode: sentinel` with `endpoints` requires `masterName`.
- `spec.sites` has 2 to 16 entries, unique `priority >= 1`, and requires
  `spec.switchover` (`switchover: {}` for defaults).
- `spec.backend` forbids `spec.switchover`.
- `frontend.auth.credential` is set if and only if `frontend.auth.mode: Password`.
- `switchover.staticOwner` is set if and only if `switchover.orchestration: None`,
  and must name a site in `spec.sites`.
- `switchover.mode: Auto` requires `switchover.orchestration: Operator`.
- `timeouts.drain + timeouts.gate + timeouts.readBarrier < timeouts.hold <= timeouts.maxPrepare`.

**`ZixyGatewayOperation` (`gateway.middleware.alauda.io_zixygatewayoperations.yaml`):**

- `spec` is immutable after creation except `cancel`, which can only move from
  `false` to `true`.
- `from` is required for every operation type except `ClearIntegrityAlarm`,
  which forbids it.
- `to` is required for `Switchover` and `Failover`, optional for `Failback`, and
  forbidden for `AcceptOwner` and `ClearIntegrityAlarm`.
- `site` is required for `ClearIntegrityAlarm` and forbidden for all other
  types.
- `reason` is required (non-whitespace) for `ClearIntegrityAlarm` and whenever
  `force: true` on `Switchover`, `Failover`, or `Failback`.

### Operator checks outside the CRD schema

Some constraints live in `internal/speccheck/speccheck.go`, admission webhooks,
and the reconciler rather than CRD CEL rules:

- **`spec.resources.limits.memory >= 480Mi`** (when set): enforced by
  `speccheck.Resources`. With webhooks enabled, creation is refused while an
  update is admitted with a warning; during reconciliation, `SpecAccepted`
  becomes `False` and a running gateway keeps its last accepted spec.
- **`metadata.name` length <= 57 characters** (valid DNS-1035 label so
  `<name>-admin` fits within 63 characters): enforced by `speccheck.Name` on
  creation when webhooks are enabled, and otherwise surfaces when Service
  creation fails.

## 8. Source-of-Truth Verification and Cross-Links

- **Zero unverified claims**: every CRD field, default value, enum, CEL rule,
  CLI flag, environment variable, port, Pod/Service/ConfigMap/Secret naming
  convention, Condition type/reason, `effectiveModeReason`, `blockedBy` token,
  Prometheus metric, alert expression, and limitation must match actual source
  files in `../zixy-operator` (and `../zixy` for data-plane behavior).
- **Schema vs runtime distinction**: when a field or enum exists in the CRD
  schema but is restricted by runtime flags or backend capability (for example,
  `switchover.mode: Auto` with default `--enable-auto-failover=false`, or
  `Valkey` under `orchestration: Operator`), explicitly state both the schema
  value and the runtime restriction.
- **No broken relative links**: `.mdx` pages may link **only** to files
  published in the current tree (see `OUTLINE.md`). Do not link to uncreated
  planned files. Always include the `.mdx` extension in relative links:
  - From `docs/en/*.mdx`: `./architecture.mdx`, `./functions/10-create-gateway.mdx`, `./apis/kubernetes_apis/zixy/zixygateway.mdx`.
  - From `docs/en/functions/*.mdx`: `../limitations.mdx`, `./95-multi-site-dr/20-manual-operations.mdx`.
  - From `docs/en/how_to/*.mdx`: `../limitations.mdx`, `../functions/20-authentication.mdx`.
  - From `docs/en/trouble_shooting/*.mdx`: `../limitations.mdx`, `../functions/95-multi-site-dr/20-manual-operations.mdx`.
  - From `docs/en/functions/95-multi-site-dr/*.mdx`: `../../installation.mdx`, `../75-monitoring-and-alerts.mdx`, `../../trouble_shooting/10-switchover-and-gateway-issues.mdx`.
