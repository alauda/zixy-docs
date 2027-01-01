# Alauda Data Services Cache Proxy Documentation Outline (`zixy-docs`)

This outline defines the complete `@alauda/doom` documentation structure for
the standalone `zixy-docs` repository, maintained as a sibling directory next
to `../zixy-operator` (matching `redis-docs` next to `redis-operator` and
`valkey-docs` next to `valkey-operator`). It mirrors the `valkey-docs` layout,
frontmatter `weight` numbering, and CRD API reference pattern.

Owner legend: `core-editor` (repository scaffolding, core overview/release/
lifecycle/install/upgrade/architecture/limitations, and API pages),
`single-editor` (single-backend feature guides, monitoring/alerting, and
how-to guides), and `dr-editor` (multi-site disaster recovery guides and
troubleshooting).

## 1. Repository Root & Scaffolding Files

| Path | Status | Owner | Purpose |
| --- | --- | --- | --- |
| `README.md` | Published | `core-editor` | Standalone repository overview and local `yarn dev` / `yarn build` / `yarn lint` usage. |
| `STYLE_GUIDE.md` | Published | `core-editor` | Authoring rules, MDX/Doom conventions, terminology, and accuracy standards (outside `docs/`). |
| `OUTLINE.md` | Published | `core-editor` | Complete tree, published navigation map, link allowlist rule, and sibling-repo cross-link stub specs (outside `docs/`). |
| `doom.config.yml` | Published | `core-editor` | Doom site title (`Alauda Data Services Cache Proxy`), `lang: en`, and CRD glob `docs/shared/crds/*.yaml`. |
| `sites.yaml` | Published | `core-editor` | External Alauda Container Platform docs site entry (`/container_platform`, version `"4.5"`; confirm against supported ACP docs version before each Alauda Data Services Cache Proxy release). |
| `docs/shared/crds/gateway.middleware.alauda.io_zixygateways.yaml` | Published | `core-editor` | Verbatim copy of `../zixy-operator/config/crd/bases/gateway.middleware.alauda.io_zixygateways.yaml`. |
| `docs/shared/crds/gateway.middleware.alauda.io_zixygatewayoperations.yaml` | Published | `core-editor` | Verbatim copy of `../zixy-operator/config/crd/bases/gateway.middleware.alauda.io_zixygatewayoperations.yaml`. |
| `theme/index.tsx`, `theme/TrademarkFooter.tsx`, `theme/trademark-footer.css` | Published | `core-editor` | Doom theme wrapper rendering the verbatim Redis Ltd. and LF Projects, LLC trademark footer on every documentation page (matching `redis-docs`). |
| `package.json`, `tsconfig.json`, `cspell.config.mjs`, `eslint.config.mjs`, `global.d.ts`, `.editorconfig`, `.env.yarn`, `.yarnrc.yml`, `.yarn/releases/yarn-4.9.4.cjs`, `yarn.lock`, `.gitignore`, `docs/public/logo.svg`, `docs/i18n.json`, `.tekton/doc-build.yaml`, `.tekton/doc-pr-build.yaml` | Published | `core-editor` | Standard standalone `@alauda/doom` build, lint, and Tekton PaC pipeline scaffolding matching `valkey-docs` and `redis-docs`. |

## 2. Published Documentation Tree (`docs/en/`)

### Published Documentation (Aligned 1:1 with `valkey-docs` Navigation)

Every file listed below is published in `docs/en/`. Pages may cross-link
**only** within this verified set so that zero relative links are broken.

| Path | Weight | Title (`en`) | Title (`zh`) | Owner | Scope |
| --- | :---: | --- | --- | --- | --- |
| `docs/en/index.mdx` | — | `Navigation` | `导航` | `core-editor` | Root `<Overview overviewHeaders={[]} />`. |
| `docs/en/intro.mdx` | `10` | `Introduction` | `介绍` | `core-editor` | Overview of Alauda Data Services Cache Proxy, alpha maturity, core capabilities, supported backends (`Alauda Data Services Cache E1` and `Alauda Data Services Cache E2`) and operator version summary, common use cases, operator responsibilities, and trademarks. |
| `docs/en/release_notes.mdx` | `11` | `Release Notes` | `发版说明` | `core-editor` | Current `v1.0.0` (`v1alpha1`) baseline, platform and Cache E1/E2 operator compatibility matrix, key capabilities, defaults, and known issues (`ECO-2547`, `ECO-2548`, `auto_failback_unsupported`). |
| `docs/en/lifecycle_policy.mdx` | `12` | `Lifecycle Policy` | `生命周期策略` | `core-editor` | Pre-GA `alpha` lifecycle status (no GA release or EOS dates yet), alpha schema/upgrade expectations, version dimensions, inventory commands, and pre-upgrade checklist. |
| `docs/en/installation.mdx` | `15` | `Install` | `安装` | `core-editor` | Prerequisites (backend operators first, 5-tier operator version compatibility matrix, Web Console Sentinel-password note, CRD startup probe, Kubernetes 1.30+ or 1.29 with `PodLifecycleSleepAction`), OperatorHub Web Console and CLI OLM install, Kustomize source paths, operator flags, environment variables, RBAC ClusterRoles, and verification. |
| `docs/en/upgrade.mdx` | `16` | `Upgrade` | `升级` | `core-editor` | OLM manual `InstallPlan` upgrade workflow (Web Console and CLI), pre-GA breaking-change backup/delete/recreate migration, Deployment selector change, `frontend.auth.mode` default note, multi-site owner history reset, verification, and rollback constraints. |
| `docs/en/architecture.mdx` | `20` | `Architecture` | `架构` | `core-editor` | Control plane (`zixy-operator`, reconciler turn, admission webhooks) vs data plane (`zixy`), topology hiding, tmpfs credential isolation (`render-config` init container + `config-checksum`/`credential-checksum`), single-backend vs multi-site ownership, CAS decision record, `startup-intent.json`, `/var/run/zixy/generation-floor`, admin token SHA-256 isolation, and dual-stack networking. |
| `docs/en/limitations.mdx` | `30` | `Current Limitations` | `当前限制` | `core-editor` | Strictly code-verified limits: platform scope, CLI-based operations, RESP command/protocol limits, observability, TLS/Sentinel/backend refusals, Valkey `replica` and orchestration limits, Redis 7.2 and ECO-1119 requirements, `HotStandby` manual-only, `ECO-2547`/`ECO-2548`, `480Mi` memory floor, non-draining `SIGTERM`, 57-char name limit, and trademarks. |
| `docs/en/functions/index.mdx` | `50` | `Feature guides` | `功能指南` | `single-editor` | Section overview (`<Overview />`). |
| `docs/en/functions/10-create-gateway.mdx` | `10` | `Create a gateway` | `创建网关` | `single-editor` | Single-backend `ZixyGateway` over `instanceRef` (`Redis`, `Valkey`) and unmanaged `endpoints` (`standalone`, `sentinel`, `cluster`), replicas, resource floor (`480Mi`), status phases, and Conditions. |
| `docs/en/functions/20-authentication.mdx` | `20` | `Configure authentication` | `配置认证` | `single-editor` | `frontend.auth.mode` (`Backend` default, `Password`, `None`), backend `credential` Secret keys/ACL user, zero-ConfigMap-leak tmpfs rendering, `credential-checksum` vs `config-checksum`, live password rotation, and auth mode transitions. |
| `docs/en/functions/30-access-and-routing.mdx` | `30` | `Configure access, routing, and pooling` | `配置访问、路由与连接池` | `single-editor` | `access.serviceType` (`ClusterIP`, `NodePort`, `LoadBalancer`) + annotations while `<name>-admin` stays `ClusterIP`, `routing` (`readFrom`, `replicaSelector`, `maxReplicaLag`, `onNoReplica`), `pool` (`pooled_shared`, `pooled_dedicated`, `per_client`, timeouts), `frontend.maxClients` / `clientIdleTimeout`, and live update/rollout semantics. |
| `docs/en/functions/50-lifecycle-and-scheduling.mdx` | `50` | `Manage lifecycle, scaling, and scheduling` | `生命周期、扩缩容与调度` | `single-editor` | Replica scaling, `PodDisruptionBudget` (`replicas > 1`), `affinity` (default cross-node anti-affinity), `nodeSelector`, `tolerations`, `securityContext`, `podAnnotations`, rolling updates, and safe deletion (including multi-site owner record loss warning). |
| `docs/en/functions/75-monitoring-and-alerts.mdx` | `75` | `Monitor and alert on gateways` | `监控与告警` | `single-editor` | `observability.port` (default `9736`), `/healthz`, `/readyz`, `/metrics`, cluster-wide vs per-gateway `ServiceMonitor` (`honorLabels: true`), `PrometheusRule/zixy-switchover` (all 16 rules), embedded `MonitorDashboard` resources, and key `zixy_*` / `zixy_operator_*` metrics. |
| `docs/en/functions/95-multi-site-dr/index.mdx` | `95` | `Multi-site disaster recovery` | `多站点容灾` | `dr-editor` | Section overview (`<Overview />`; weight `95` matches `redis-docs` `95-disaster-recovery`). |
| `docs/en/functions/95-multi-site-dr/10-concepts-and-architectures.mdx` | `10` | `Multi-site concepts and architectures` | `多站点概念与架构` | `dr-editor` | 2 to 16 sites, `ActiveActive` mesh vs `HotStandby` peerof vs `orchestration: None` static owner, auto-detection of `serviceID` and `architecture`, `owner`, `generation`, `startup-intent.json`, `/var/run/zixy/generation-floor`, single-writer ownership mechanisms, Cache E1 operator/Redis 7.2 prerequisites vs Cache E2 static-only support. |
| `docs/en/functions/95-multi-site-dr/15-switchover-mechanics.mdx` | `15` | `Switchover mechanics and decision logic` | `切换机制与决策逻辑` | `dr-editor` | Deep dive into control-plane/data-plane CAS authority, active/passive probe boundaries (`max_primaries = 32`), matched per-shard peer corroboration (`ECO-2648`), multi-Pod quorum + HA scheduling (`replicas >= 3` + hard anti-affinity) + bounded escape hatch (`ECO-2647`), planned vs emergency state machines + Rule 2 (`ECO-2547`/`ECO-2649`), automatic failback circuit breakers, persistent `IntegrityAlarm` + 25-alert runbook + `suspend: true` freeze rule (`ECO-2650`), and production edge-case matrix. |
| `docs/en/functions/95-multi-site-dr/20-manual-operations.mdx` | `20` | `Run manual switchover operations` | `执行手动切换操作` | `dr-editor` | `ZixyGatewayOperation` RBAC separation & lifecycle, `Switchover`, `Failover`, `Failback`, `AcceptOwner`, `ClearIntegrityAlarm`, `expectedGeneration`, `cancel`, convergence precheck & `watermark`, `postCommitCheck`, failover `episode`, and `FailbackReady`. |
| `docs/en/functions/95-multi-site-dr/30-automatic-switchover.mdx` | `30` | `Configure automatic switchover and failback` | `配置自动切换与回切` | `dr-editor` | Default Manual mode, `--enable-auto-failover=true` gate, Cache E1 operator/ECO-1119 version rules, 2-operator-replica requirement for auto-failback, multi-pod recommendation quorum & `quorumHold`, `requirePeerCorroboration`, `minDwell`, `maxSwitchesPerHour`, `suspend`, `maintenance`, `failback` policy/mode/stablePeriod/window/probation/maxPerSitePerDay, and `HotStandby` `effectiveModeReason` table. |
| `docs/en/functions/95-multi-site-dr/40-site-lifecycle.mdx` | `40` | `Manage site topology changes` | `管理站点拓扑变更` | `dr-editor` | Adding sites mid-flight, removing idle vs active owner sites, `1 <-> 2 <-> 3` site transitions (`spec.backend` <-> `spec.sites`), `HotStandby` owner-removal human gate, priority/order changes, renaming/replacing sites, unreachable replacement hold without rollout, and mixed-architecture admission webhook guard. |
| `docs/en/how_to/index.mdx` | `60` | `How-to guides` | `实用指南` | `single-editor` | Section overview (`<Overview />`). |
| `docs/en/how_to/10-connect-clients.mdx` | `10` | `Connect applications to a gateway` | `连接应用至网关` | `single-editor` | Standalone client setup against `<name>:6379`, RESP2 & RESP3 (`HELLO 3`), `AUTH`, `READONLY` / read-routing behavior, and timeouts + idempotent retries across rollouts and failovers (`ECO-2548`). |
| `docs/en/how_to/20-rbac-separation.mdx` | `20` | `Separate gateway editing and switchover permissions` | `分离网关编辑与切换权限` | `single-editor` | Explicit bindings for `zixy-operator-zixygateway-viewer-role`, `zixy-operator-zixygateway-editor-role`, and `zixy-operator-zixygatewayoperation-operator-role`, and why Alauda Container Platform admin aggregation grants both write roles. |
| `docs/en/how_to/30-network-policy-hardening.mdx` | `30` | `Restrict admin endpoint access with NetworkPolicy` | `使用 NetworkPolicy 限制管理端口访问` | `single-editor` | Restricting Pod port `9736` (`spec.observability.port`) to Prometheus, `zixy-operator`, and kubelet probes while exposing `6379` to application clients. |
| `docs/en/trouble_shooting/index.mdx` | `70` | `Troubleshooting` | `故障排查` | `dr-editor` | Section overview (`<Overview />`). |
| `docs/en/trouble_shooting/10-switchover-and-gateway-issues.mdx` | `10` | `Diagnose gateway and switchover issues` | `排查网关与切换问题` | `dr-editor` | Actionable playbook for `ZixyGateway` Conditions, `ZixyGatewayOperation` `status.phase` / `status.reason`, `effectiveModeReason`, `failback.blockedBy`, `RecommendationsDiverge`, `SwitchStuck`, `UnknownWriter`, `SitesInSync=False`, `SpecAccepted=False`, webhook rejections, and Pod diagnostics. |
| `docs/en/trouble_shooting/20-credential-and-backend-resolution.mdx` | `20` | `Diagnose backend resolution and credential issues` | `排查后端解析与凭据问题` | `dr-editor` | Actionable playbook for `BackendResolved=False`, `SpecAccepted=False` (`CredentialMissing`, `InvalidSpec`, `RenderFailed`), `ClientAuthDisabled=True`, `render-config` init container failures, `Valkey` default `User` / `passwordSecrets` lookup, and TLS / Sentinel-password / `sentinelReference` / `Valkey` `replica` refusals. |
| `docs/en/apis/index.mdx` | `110` | `API Reference` | `API 文档` | `core-editor` | Section overview (`<Overview overviewHeaders={[]} />`). |
| `docs/en/apis/kubernetes_apis/index.mdx` | `30` | `Kubernetes APIs` | — (`en` only) | `core-editor` | Section overview (`<Overview overviewHeaders={[]} />`). |
| `docs/en/apis/kubernetes_apis/zixy/index.mdx` | `10` | `Cache Proxy APIs` | — (`en` only) | `core-editor` | Section overview (`<Overview overviewHeaders={[]} />`). |
| `docs/en/apis/kubernetes_apis/zixy/zixygateway.mdx` | `10` | `ZixyGateway` | — (`en` only) | `core-editor` | Field summary tables + `<K8sCrd name="zixygateways.gateway.middleware.alauda.io" />`. |
| `docs/en/apis/kubernetes_apis/zixy/zixygatewayoperation.mdx` | `20` | `ZixyGatewayOperation` | — (`en` only) | `core-editor` | Field summary tables + `<K8sCrd name="zixygatewayoperations.gateway.middleware.alauda.io" />`. |

### Future Planned Pages (Not Created Yet; Do Not Link)

| Path | Planned Weight | Planned Title | Notes |
| --- | :---: | --- | --- |
| `docs/en/how_to/40-migrate-from-predixy.mdx` | `40` | `Migrate from redis-proxy-operator (Predixy)` | Side-by-side migration checklist, CRD mapping differences, and remaining zixy release-gate checklist (`WATCH`, multi-node `KEYS`, Cluster `SCAN` at any shard count, non-zero db multi-node `DBSIZE`/`FLUSHDB`, structured logging). |

## 3. Lightweight Cross-Link Entry Stubs for Sibling Doc Repos

Because Alauda Data Services Cache Proxy is documented in this standalone
`zixy-docs` repository, `redis-docs` and `valkey-docs` should **not** duplicate
Alauda Data Services Cache Proxy guides.
Instead, add lightweight cross-link entry stubs in follow-up PRs to those two
repositories once the `zixy-docs` site URL and version are published.

Each follow-up PR must first register a named `zixy` external site entry in that
repository's `sites.yaml` (so Doom's `ExternalSiteLink` component resolves it
without emitting a missing-site error), and then link out with
`<ExternalSiteLink name="zixy" href="/<path>" children="<Link Text>" />`.

### 3.1 `redis-docs` Entry Stubs (Follow-up PR in `redis-docs`)

1. **Register external site** in `redis-docs/sites.yaml` (add `- name: zixy`
   with its published `base` and `version`).
2. **New lightweight entry page**: `redis-docs/docs/en/how_to/50-zixy-gateway.mdx`
   - Frontmatter:
     ```yaml
     ---
     weight: 50
     i18n:
       title:
         zh: 使用 Alauda Data Services Cache Proxy 接入与多站点切换
     title: Access and multi-site switchover with Alauda Data Services Cache Proxy
     ---
     ```
   - Content outline (max ~45 lines):
     - Explain when to place `ZixyGateway` in front of an Alauda Data Services
       Cache E1 `Redis` instance (`middleware.alauda.io/v1`): presenting a
       single standalone-looking RESP endpoint over Cluster or Sentinel
       topologies, or orchestrating switchover across 2 to 16 Redis 7.2
       active-redis sites configured for Active-Active (`mesh`, `ActiveActive`
       in the gateway API) or Disaster Recovery (`peerof`, `HotStandby` in the
       gateway API).
     - List prerequisites and verified boundaries explicitly so readers are
       never misled:
       - Install `redis-operator` before `zixy-operator` (or restart
         `zixy-operator` afterward).
       - Referenced instances must disable TLS (`spec.enableTLS: false`) and
         must not set `spec.sentinel.passwordSecret` or
         `spec.sentinel.sentinelReference` (for external Sentinels, configure
         `mode: sentinel`, `endpoints`, and `masterName` instead).
       - Alauda Data Services Cache Proxy is currently `alpha`; Disaster Recovery (`peerof` /
         `HotStandby`) pairs are manual-only with replication reversal outside
         the gateway; automatic failover is disabled by default
         (`--enable-auto-failover=false`).
     - Link out via `<ExternalSiteLink name="zixy" ... />` to `Introduction`,
       `Create a gateway`, `Multi-site disaster recovery`, and `Current
       Limitations`.
3. **Short cross-link callout** in
   `redis-docs/docs/en/functions/95-disaster-recovery/10-intro.mdx`:
   - Add a brief `<Directive type="info" title="Client routing and switchover gateway">`
     pointing readers who want a unified client endpoint and coordinated
     switchover over Redis 7.2 Active-Active (`mesh`, `ActiveActive` in the
     gateway API) or Disaster Recovery (`peerof`, `HotStandby` in the gateway
     API) sites to Alauda Data Services Cache Proxy via `<ExternalSiteLink name="zixy" ... />`,
     noting alpha maturity, manual-only `HotStandby` switching with external
     link reversal, and automatic failover closed by default.

### 3.2 `valkey-docs` Entry Stubs (Follow-up PR in `valkey-docs`)

1. **Register external site** in `valkey-docs/sites.yaml` (add `- name: zixy`
   with its published `base` and `version`).
2. **New lightweight entry page**: `valkey-docs/docs/en/how_to/60-zixy-gateway.mdx`
   - Frontmatter:
     ```yaml
     ---
     weight: 60
     i18n:
       title:
         zh: 通过 Alauda Data Services Cache Proxy 访问实例
     title: Access Alauda Data Services Cache E2 through Alauda Data Services Cache Proxy
     ---
     ```
   - Content outline (max ~45 lines):
     - Explain that `ZixyGateway` can front an Alauda Data Services Cache E2 `Valkey`
       instance (`rds.valkey.buf.red/v1alpha1`) via `spec.backend.instanceRef`
       to expose a single standalone-looking RESP endpoint that hides Cluster
       slot routing or Failover Sentinel discovery.
     - Explicitly state the verified prerequisites and boundaries from
       `zixy-operator` so readers are never misled:
       - Install `valkey-operator` before `zixy-operator`, or restart
         `zixy-operator` afterward so it discovers the `Valkey` and `User` CRDs.
       - Supported `Valkey` architectures: `cluster` and `failover` only
         (`replica` is rejected because it has no Sentinel).
       - Backend TLS, Sentinel TLS, and Sentinel password are not supported;
         external Sentinels are refused through `instanceRef` (describe such a
         backend with `mode`, `endpoints`, and `masterName` instead).
       - Multi-site orchestrated switchover is **not** available for `Valkey`
         (Valkey has no active-redis replication); multi-site Valkey gateways
         require `spec.switchover.orchestration: None` with a fixed
         `staticOwner`.
     - Link out via `<ExternalSiteLink name="zixy" ... />` to `Introduction`,
       `Create a gateway`, and `Current Limitations`.
3. **Short cross-link note** in `valkey-docs/docs/en/how_to/access/index.mdx`:
   - One-sentence pointer to `../60-zixy-gateway.mdx` for applications that
     cannot use a Cluster-aware or Sentinel-aware client library.
