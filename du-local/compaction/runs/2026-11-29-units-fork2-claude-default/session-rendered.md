# Session 87fda514-6024-4958-a10b-f04645e93f63

Messages are numbered [i]. The CUT is before [80]: everything before it gets summarized; [80] onward is kept verbatim.


[0] USER:
Below is a description of a kind of unit. Read it first.

Then work really hard on the T3 Code codebase, which is this repository, all of it. Map it out, understand it and conceptualize it really well, and come up with a proposal of what these units should be for T3 Code: the conceptualized units, or mechanisms, that someone can be taught from start to finish, from an example down to understanding the lines of code.

How you work and what form the proposal takes are up to you.

When you split the work among agents, use T3 Code delegates (the `delegate_task` tool), not native subagents.

Write the proposal as Markdown in `units-proposal.md` at the top of this checkout. If you need more files, put them in a folder `units-proposal/` beside it. Change no other file. Do not commit and do not push.

---

# What units are we looking for?

**What we are looking for**

- **A unit of understanding, not of construction.** The question is how to cut a system so a person can learn it piece by piece, then in combination.
- **The unit is a concept.** As built in a particular codebase, I have been calling it a mechanism.

**What makes something such a unit**

- **It does one clear job for the rest of the system.** The engine turns a shaft.
- **It has few inputs and outputs.**
- **Its parts make sense only together.** The cylinder is not a unit; the engine is.
- **It is self-contained.** You can take it out, understand it whole, and put it back.
- **Afterwards it is one thing.** You reason with it and no longer open it.
- **It repeats.** It appears many times here and in other systems, so learning it once pays again.
- **It joins parts and behaviour.** Neither a list of components nor a data path shows it.

**What it is not**

- **Not the code's modules.** Code is split one way, and these units often cut across files. Perhaps half the system's behaviour sits in such cross-cutting units.
- **Not exact.** It is an ideal. Real systems have stray connections, which are exceptions to note, not reasons to drop the unit.

**Why it matters**

- **It removes the n² problem.** You learn the inside once, then deal only with the boundary, level after level.

**The whole**

- **A toy ideal system assembled from concepts.** It is a model of the real one, in the sense that physics has models. This is the theory in the authors' heads, of which the code is one expression.
- **Its natural drawing is the whiteboard one.** Things in their places, and what happens between them. The zoom runs from ideal to real, ending in the code.
- **Three parts:** concepts, each taught on its own; the model in which they are assembled; stories that use them as words.

[2] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; ls; ls apps packages docs docs/internals; cat .t3/setup-* 2>/dev/null | head; git ls-files | wc -l; git ls-files | grep -v '^\\.repos' | cut -d/ -f1-3 | sort | uniq -c | sort -rn | head -60"}

[3] TOOL RESULT: AGENTS.md
apps
assets
CLAUDE.md
CONTRIBUTING.md
docs
evals
infra
knip.jsonc
LICENSE
native
oxlint-plugin-t3code
package.json
packages
packaging
patches
pnpm-lock.yaml
pnpm-workspace.yaml
README.md
scripts
t3.json
third-party-licenses
third-party-licenses.config.json
tsconfig.base.json
tsconfig.effect.json
vite.config.ts
apps:
desktop
marketing
mobile
server
web

docs:
internals
operations
orchestration-v2
README.md
user

docs/internals:
adding-a-provider.md
assistant-citations.md
composer-context-references.md
composer-editors.md
connection-runtime.md
consistency-action-names.md
context-handoffs.md
devcontainer.md
devices.md
effect-services.md
environment-auth.md
glossary.md
images
legacy-orchestration-migration.md
linux-snap-shot.md
mobile-development.md
mobile-layout.md
mobile-navigation.md
model-manifest.md
open-source-licenses.md
overview.md
performance-regressions.md
product-analytics.md
providers.md
pull-request-file-revisions.md
remote.md
resource-telemetry.md
server-updates.md
t3-connect.md
terminal-runtime.md
testing.md
voice-input.md
web-ui.md

packages:
client-runtime
contracts
effect-acp
effect-codex-app-server
provider-acp
provider-acp-registry
provider-core
provider-cursor
provider-fx
provider-grok
provider-kiro
provider-muse
provider-opencode
provider-pi
provider-testing
secret-provider-core
secret-provider-definitions
secret-provider-onepassword
shared
source-control-azure-devops
source-control-bitbucket
source-control-core
source-control-definitions
source-control-forgejo
source-control-gitcafe
source-control-github
source-control-gitlab
source-control-testing
ssh
tailscale
   31789
1896 apps/web/src
1546 apps/server/src
1319 apps/mobile/src
 394 packages/client-runtime/src
 265 apps/desktop/src
 235 packages/shared/src
 223 apps/mobile/modules
 108 packages/contracts/src
  97 infra/relay/src
  97 apps/mobile/assets
  68 packages/provider-core/src
  58 packages/source-control-github/src
  56 apps/marketing/public
  38 packages/provider-opencode/src
  38 packages/provider-cursor/src
  33 infra/task-cache/src
  32 apps/server/scripts
  30 native/libghostty-vt/include
  28 infra/relay/migrations
  27 apps/marketing/src
  26 packages/provider-muse/src
  23 packages/source-control-gitlab/src
  22 packages/provider-acp-registry/src
  21 packages/provider-pi/src
  19 packages/provider-grok/src
  18 packages/provider-acp/src
  18 packages/effect-acp/src
  17 packages/source-control-core/src
  17 packages/source-control-azure-devops/src
  17 infra/
…[975 more chars]

[5] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; wc -l docs/internals/*.md docs/orchestration-v2/* | tail -1; cat docs/internals/overview.md; ls docs/orchestration-v2; ls apps/server/src apps/server/src/orchestration-v2 | head -150"}

[6] TOOL RESULT:     6427 total
# Architecture

T3 Code keeps execution in the environment that owns the workspace. Web, desktop, and mobile
clients control it over authenticated RPC. A remote client must never substitute its own filesystem,
provider credentials, or machine state for the environment's. The desktop app bundles a server,
but its renderer follows the same boundary.

## Ownership boundaries

Provider processes, terminals, Git, and project files belong to the server. Shared connection and
domain state belongs in `packages/client-runtime`; clients supply platform services and UI.
Keeping that logic shared prevents reconnect and multi-environment behavior from diverging between
web and mobile. See [connection runtime](./connection-runtime.md) and
[remote environments](./remote.md).

The [RPC contract](../../packages/contracts/src/rpc.ts) is the boundary between independently
versioned clients and servers. Subscriptions send the state a client needs, so a client viewing one
thread does not pay for every thread's history. Authentication of a socket does not authorize every
method on it. See [environment auth](./environment-auth.md).

### Pull request linking compatibility

Every protocol-2 environment advertises `threadPullRequests`. Once an environment's server config
has loaded, clients use persisted `pullRequests[]`, multi-link commands, stack UI, and reverse thread
lookup. Before that, they hide linking actions.

Environments keep advertising `threadPullRequestLinking`, accepting legacy metadata commands, and
emitting the derived `linkedPullRequest` field, because older clients still read them. That
hostless field includes only links in the thread project's own repository. Retain the legacy wire
fields, projection column, and replay support.

Provider-specific behavior belongs behind an adapter. Orchestration works with normalized commands
and events, so adding a provider should not require branches throughout the domain or clients.
See [provider constraints](./providers.md).

## Settings ownership

Client preferences stay in the current client; environment defaults and project overrides stay
on their owning server. The web and desktop settings target is URL state, resolved against current
connections and project membership. An unavailable target must not fall back to another environment.
**All environments** is an explicit bulk edit of connected, loaded servers, not a durable global
default or a promise to synchronize offline or future environments. Project-gr
…[9416 more chars]

[7] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; cat docs/internals/glossary.md"}

[8] TOOL RESULT: # Glossary

Terms whose meaning matters across T3 Code. Architecture and lifecycle constraints belong in the
[overview](./overview.md), not in these definitions.

## Workspace and conversation

| Term           | Meaning                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------- |
| Environment    | One running server and the machine, credentials, workspace access, and state it owns.             |
| Client         | A web, desktop, or mobile UI connected to an environment. The desktop app can also host a server. |
| Project        | An environment-local workspace record rooted at a directory.                                      |
| Workspace root | The project's base filesystem directory on the environment.                                       |
| Worktree       | A separate Git checkout a thread can use instead of the project's main checkout.                  |
| Thread         | The durable conversation and work history for a project. It survives provider process exits.      |
| Turn           | One user-to-agent cycle, a V2 run. Provider work can end before checkpoint and diff work settles. |
| Activity       | A non-message timeline item, such as a tool action, approval, or failure.                         |
| T3 home        | The base data directory. Runtime state normally lives under its `userdata` directory.             |

## Orchestration

| Term                    | Meaning                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| Command                 | A request to change domain state. Accepting it does not mean its side effects have finished.              |
| Event                   | A persisted fact produced by a command.                                                                   |
| Orchestrator            | The service that serializes commands and decides their events from current state, without I/O.            |
| Projection / read model | A persisted view of current state, committed in the same transaction as the events that change it.        |
| Command receipt         | A durable record of a command's result, used to make retries idempotent.                                  |
| Outbox effect           
…[4052 more chars]

[10] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; for d in apps/server/src apps/web/src apps/mobile/src packages/client-runtime/src packages/shared/src packages/contracts/src apps/desktop/src infra/relay/src; do echo \"== $d\"; git ls-files $d | grep -v test | sed \"s|$d/||\" | awk -F/ '{print (NF>1?$1\"/\":$1)}' | sort | uniq -c | sort -rn | awk '{printf \"%s(%s) \", $2,$1}'; echo; done; ls docs/orchestration-v2 docs/user docs/operations; wc -l docs/orchestration-v2/*"}

[11] TOOL RESULT: == apps/server/src
persistence/(107) orchestration-v2/(87) provider/(83) mcp/(36) cli/(31) cloud/(24) device/(21) project/(17) auth/(16) speech/(15) preview/(12) pullRequest/(11) vcs/(10) observability/(10) usage/(9) sourceControl/(9) resourceTelemetry/(9) textGeneration/(8) scheduledTasks/(8) workspace/(7) assets/(7) telemetry/(6) policy/(6) git/(6) environment/(6) peer/(5) secrets/(4) guest/(4) checkpointing/(4) triage/(3) terminal/(3) relay/(3) process/(3) mcpApps/(3) htmlRender/(3) diagnostics/(3) scheduling/(2) background/(2) zipArchive.ts(1) ws.ts(1) worktreesDirectory.ts(1) utils/(1) storageCleanup.ts(1) startupAccess.ts(1) settingsSecrets.ts(1) serviceLauncher.ts(1) serverSettings.ts(1) serverRuntimeState.ts(1) serverRuntimeStartup.ts(1) serverOwnership.ts(1) serverLogger.ts(1) serverLifecycleEvents.ts(1) serverActivation.ts(1) server.ts(1) rpcInitialItems.ts(1) review/(1) requestUrl.ts(1) processRunner.ts(1) outboundHttp.ts(1) os-jank.ts(1) launcherWatch.ts(1) keybindings.ts(1) imageMime.ts(1) httpResponseErrorGuard.ts(1) httpCors.ts(1) http.ts(1) environmentTheme.ts(1) entrypoint.ts(1) desktopUpdate/(1) config.ts(1) compileCache.ts(1) codexModelOptions.ts(1) cliCompileCache.ts(1) cliAuthFormat.ts(1) claudeModelOptions.ts(1) claudeHistoryWorker.ts(1) claude-history-worker.ts(1) bootstrap.ts(1) binMain.ts(1) binCli.ts(1) bin.ts(1) attachmentStore.ts(1) attachmentPaths.ts(1) 
== apps/web/src
components/(935) lib/(74) state/(54) hooks/(54) routes/(43) browser/(30) speech/(12) cloud/(12) terminal/(10) connection/(8) assets/(7) onboarding/(6) environments/(6) shortcuts/(3) rpc/(2) observability/(2) wslPaths.ts(1) worktreeCleanup.ts(1) workspaceTitlebar.ts(1) vscodeThemeImport.ts(1) vite-env.d.ts(1) versionSkew.ts(1) uiStateStore.ts(1) types.ts(1) transcriptModeStore.ts(1) timestampFormat.ts(1) threadSync.ts(1) threadSelectionStore.ts(1) threadRoutes.ts(1) threadNotifications.ts(1) themePalette.ts(1) textDirection.ts(1) terminalUiStateStore.ts(1) terminal-links.ts(1) sourceControlPresentation.tsx(1) sidebarProjectGrouping.ts(1) sidebarPendingFileDropStore.ts(1) showThinkingStore.ts(1) shortcutModifierState.ts(1) settleAndAdvance.ts(1) session-logic.ts(1) routeTree.gen.ts(1) router.ts(1) rightPanelStore.ts(1) rightPanelLayout.ts(1) reviewCommentContext.ts(1) reopenClosedView.ts(1) remoteOpen.ts(1) questionAttachments.ts(1) providerSkillSearch.ts(1) providerModels.ts(1) providerInstances.ts(1) providerAuthDelivery.ts(1) proposedPlan.ts(1) promptStashStore
…[9804 more chars]

[13] TOOL CALL ToolSearch: {"query":"select:mcp__t3-code__orchestrator_capabilities,mcp__t3-code__delegate_task","max_results":2}

[14] TOOL RESULT: [tool_reference]
[tool_reference]

[15] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; sed -n 1,166p docs/orchestration-v2/README.md; ls apps/server/src/orchestration-v2 | sed -n 40,200p | tr '\\n' ' '; echo; ls apps/server/src/orchestration-v2/Adapters apps/server/src/provider apps/server/src/persistence | tr '\\n' ' '"}

[16] TOOL RESULT: # Orchestration V2

This document set describes the target architecture for the next orchestration model. It is not a patch plan for the current implementation and it intentionally ignores migration/backward compatibility. Those concerns should be handled after the target model is coherent.

V2 is an orchestrator rewrite, not a rewrite of the whole app domain platform. Existing non-orchestration domains, persistence/migration infrastructure, websocket/RPC infrastructure, and projection streaming semantics should be retained unless V2 exposes a concrete orchestration-specific gap.

V2 is designed around the real provider behavior observed in the Codex app-server probes, but it is not Codex-specific. Codex is treated as the richest protocol we currently have; weaker providers are adapted into the same model with app-owned ids and explicit capability flags.

## Documents

- [Core Graph And Data Model](./core-graph-and-data-model.md)
- [Entity IDs And Correlation](./entity-ids-and-correlation.md)
- [Feature Lifecycles](./feature-lifecycles.md)
- [Thread Lineage And Context Transfer](./thread-lineage-and-context-transfer.md)
- [Provider Switching And Context Handoff](./provider-switching-and-context.md)
- [Orchestrator MCP Server](./orchestrator-mcp-server.md)
- [Provider Capability System](./provider-capability-system.md)
- [Testing Strategy](./testing-strategy.md)

## Primary Goals

- Preserve provider-native lifecycle fidelity without leaking provider ids into app identity.
- Model root turns, subagents, tools, approvals, plans, and checkpoints as one execution graph.
- Make root-run completion the only event that completes a user-visible turn.
- Support forking from normal threads and completed subagent/provider threads.
- Support changing providers between runs as a first-class context handoff.
- Model forks, provider handoffs, merge-back, and subagents through shared thread lineage and context transfer primitives.
- Support providers with weak or missing ids through deterministic app-owned id allocation.
- Make feature behavior capability-driven, not provider-name-driven.

## Key Invariants

1. App ids are primary. Provider ids are refs.
2. Provider events are never rewritten to look like another provider event.
3. Child execution completion never closes the parent run.
4. Checkpoints attach to checkpointable execution scopes. Root-run checkpoints advance app run history; child/subagent checkpoints are nested and do not advance the parent run count.
5. Ro
…[14299 more chars]

[17] TOOL CALL mcp__t3-code__orchestrator_capabilities: {}

[18] TOOL RESULT: {"parentThreadId":"mcp:launch:c880fe00bf20da7064bef3e58d61ba5ac975046b81769ff47625952b176d8c92","inheritedProviderInstanceId":"claudeAgent","inheritedModel":"claude-opus-5-5","inheritedOptions":[{"id":"effort","value":"medium"}],"runtimeMode":"full-access","interactionMode":"default","providers":[{"providerInstanceId":"codex","driverKind":"codex","displayName":"Codex","models":[],"canRunChildTask":false,"canRunCrossProviderChildTask":false,"constraints":["Provider instance is disabled."]},{"providerInstanceId":"claudeAgent","driverKind":"claudeAgent","displayName":"Claude","models":[{"id":"claude-opus-5-5","label":"Claude Opus 5.5","options":[{"id":"effort","values":["low","medium","high","xhigh","max","ultrathink"],"default":"medium"},{"id":"ultracode","values":[false,true]},{"id":"fastMode","values":[false,true]}]},{"id":"claude-sonnet-5-5","label":"Claude Sonnet 5.5","options":[{"id":"effort","values":["low","medium","high","xhigh","max","ultrathink"],"default":"high"},{"id":"ultracode","values":[false,true]}]},{"id":"claude-fable-5-2","label":"Claude Fable 5.2","options":[{"id":"effort","values":["low","medium","high","xhigh","max","ultrathink"],"default":"medium"},{"id":"ultracode","values":[false,true]},{"id":"fastMode","values":[false,true]}]},{"id":"claude-haiku-5-5","label":"Claude Haiku 5.5","options":[{"id":"effort","values":["low","medium","high","xhigh","max","ultrathink"],"default":"medium"},{"id":"ultracode","values":[false,true]}]}],"omittedModels":10,"canRunChildTask":true,"canRunCrossProviderChildTask":true,"constraints":[]},{"providerInstanceId":"cursor","driverKind":"cursor","displayName":"Cursor","models":[],"canRunChildTask":false,"canRunCrossProviderChildTask":false,"constraints":["Provider instance is disabled."]},{"providerInstanceId":"grok","driverKind":"grok","displayName":"Grok","models":[{"id":"grok-build","label":"Grok Build"}],"runtimeModes":["approval-required","auto","full-access"],"canRunChildTask":false,"canRunCrossProviderChildTask":false,"constraints":["Provider instance is disabled."]},{"providerInstanceId":"opencode","driverKind":"opencode","displayName":"OpenCode","models":[],"canRunChildTask":false,"canRunCrossProviderChildTask":false,"constraints":["Provider instance is disabled."]},{"providerInstanceId":"antigravity","driverKind":"antigravity","displayName":"Antigravity","models":[],"runtimeModes":["approval-required","auto-accept-edits","full-access"],"canRunChildTask":false,"canRunCrossProviderChildTask":false,"
…[1655 more chars]

[20] ASSISTANT:
Mapping is done; now I'm handing area research to T3 delegates while I write the overall model.

[21] TOOL CALL Bash: {"command":"mkdir -p /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research; cat > /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md <<'EOF'\n# Brief: find the \"units of understanding\" (mechanisms) in one area of T3 Code\n\nRepo: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1 (read-only for you: change NO file in it,\nrun no dev server, no repo-wide checks; only read code/docs and git history).\n\n## What a unit is (the definition we are working from)\n- A unit of understanding, not of construction: how to cut the system so a person can learn it piece\n  by piece, then in combination. The unit is a concept; as built in this codebase, a \"mechanism\".\n- It does one clear job for the rest of the system (the engine turns a shaft).\n- Few inputs and outputs.\n- Its parts make sense only together (the cylinder is not a unit; the engine is).\n- Self-contained: take it out, understand it whole, put it back. Afterwards you reason with it and no\n  longer open it.\n- It repeats: appears many times here and in other systems (e.g. \"transactional outbox\",\n  \"snapshot + cursor subscription\", \"idempotent command with receipt\", \"adapter/normalizer\",\n  \"drainable worker\", \"keyed coalescing\", \"capability flags\"). Learning it once pays again.\n- It joins parts and behaviour; neither a compon
…[2190 more chars]

[22] TOOL RESULT: (Bash completed with no output)

[24] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: orchestration core","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: the server's durable orchestration core. apps/server/src/orchestration-v2: Orchestrator.ts, ThreadCommandExecutor, CommandPolicy, EventSink, EventStore, CommandReceiptStore, EffectOutbox, EffectWorker, ProjectionStore, WireProjection, ProjectionMaintenance, ProjectionRecovery, ThreadStream, ThreadLiveEventCoalescer, LiveStreamBudget, threadHistoryPaging, runtimeLayer; apps/server/src/persistence (event store, receipts, migrations); packages/contracts/src/orchestrationV2.ts and orchestrationDispatch.ts; packages/shared DrainableWorker, KeyedLock, KeyedCoalescingWorker, orchestrationV2BoundedSnapshot. Docs: docs/internals/overview.md, docs/orchestration-v2/*.md. Focus on how a command becomes events, projections, receipts, outbox effects, and how subscribers get snapshot + live events. Leave provider adapters and run-lifecycle features (checkpoints, forks, handoffs) to other researchers, but note where they plug in.\n\nOUTPUT: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/01-orchestration-core.md"}

[25] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A49635168-edb4-46a2-a50b-fc0e6ade3e80","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A49635168-edb4-46a2-a50b-fc0e6ade3e80","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A49635168-edb4-46a2-a50b-fc0e6ade3e80>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253A49635168-edb4-46a2-a50b-fc0e6ade3e80:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A49635168-edb4-46a2-a50b-fc0e6ade3e80","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[26] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: provider runtime","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: how T3 Code drives provider CLIs/agents. apps/server/src/orchestration-v2/Adapters/* (Codex, Claude, ACP, OpenCode, ...), ProviderAdapterRegistry, ProviderEventIngestor, ProviderCommitBatch, ProviderSessionManager, ProviderSessionTransitionPolicy, ProviderTurnStartService, ProviderTurnControlService, RuntimeRequestService (approvals/user input), RuntimePolicy, ProviderRuntimeRecoveryService, ProviderContinuationService, assistantStreaming, ProviderTextDeltaCoalescer, TurnItemPositionStore; apps/server/src/provider (drivers, ProviderInstanceRegistry, ProviderRegistry, model catalogs/manifest, auth, installation, usage limits); packages/provider-core, provider-acp, effect-acp, effect-codex-app-server, provider-opencode/cursor/grok/kiro/pi/fx/muse, provider-testing (replay). Docs: docs/internals/providers.md, adding-a-provider.md, model-manifest.md, docs/orchestration-v2/provider-capability-system.md, entity-ids-and-correlation.md, core-graph-and-data-model.md. Focus: the adapter/normalizer boundary, app ids vs provider refs, execution graph (runs, nodes, provider threads), capability flags, session lifecycle, approvals as provider-i
…[207 more chars]

[27] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A2769fe00-4924-4959-a8aa-e92ea63c430a","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A2769fe00-4924-4959-a8aa-e92ea63c430a","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A2769fe00-4924-4959-a8aa-e92ea63c430a>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253A2769fe00-4924-4959-a8aa-e92ea63c430a:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A2769fe00-4924-4959-a8aa-e92ea63c430a","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[28] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: run lifecycle","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: the life of a turn/run and the thread-level features built around it, on the server. apps/server/src/orchestration-v2: ThreadMessageIntake, QueuedRunOrder, DispatchModeLimit, RunExecutionService, RunFinalizationService (+queue), RunMetrics, SteeringCompletion, Checkpoint* services, CheckpointRestoreSafety, apps/server/src/checkpointing (hidden git refs), ThreadForkService, ContextHandoffService/Delivery, ProviderSwitchService, modelSwitch, IdleCompaction, ThreadSettlementService, PullRequestSyncReactor/WatchReactor, ThreadPullRequestService, DelegatedTaskQuestionReactor, NotificationMailbox, ThreadLaunchService, ThreadDeletion, ThreadStop, RestartContinuation, UsageLimitRecoveryWorker, WorktreeBranchSync, scheduledTasks/; apps/server/src/mcp (the orchestrator MCP server agents use to delegate/launch threads). Docs: docs/orchestration-v2/feature-lifecycles.md, thread-lineage-and-context-transfer.md, provider-switching-and-context.md, orchestrator-mcp-server.md, docs/internals/context-handoffs.md, overview.md (turn completion, settlement). Focus: run admission/queueing/steering, completion vs finalization, checkpoints and rollback, lin
…[303 more chars]

[29] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[30] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: transport and remote","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: how clients reach an environment, locally and remotely, and who may do what. apps/server/src/ws.ts, http.ts, server.ts, auth/, environment/, peer/, relay/, guest/, startupAccess, serverOwnership; packages/contracts/src/rpc.ts, clientRpcPermissions.ts, auth.ts, environment*.ts, relay*.ts, peerLink, guestShare; packages/client-runtime/src/connection, rpc, relay, environment, authorization, platform; apps/web/src/connection, rpc, environments, hostedPairing; apps/mobile/src/connection; infra/relay (T3 Connect tunnel, Cloudflare worker); packages/shared relay*, dpop*, connectAuth; packages/tailscale, packages/ssh. Docs: docs/internals/connection-runtime.md, remote.md, environment-auth.md, t3-connect.md, docs/user/remote-access.md, guest-links.md. Focus: typed RPC contract + versioning, pairing/session/scopes and guarded commands (createEnvironmentRpcCommand, CLIENT_GUARDED_RPC_SCOPES), connection lifecycle/reconnect/multi-environment, relay tunnel, guest links, subscription resume with cursors.\n\nOUTPUT: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad
…[34 more chars]

[31] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Abb1ecfe7-d911-4748-8857-00f0ba686fd9","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Abb1ecfe7-d911-4748-8857-00f0ba686fd9","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Abb1ecfe7-d911-4748-8857-00f0ba686fd9>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253Abb1ecfe7-d911-4748-8857-00f0ba686fd9:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Abb1ecfe7-d911-4748-8857-00f0ba686fd9","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[32] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: client state and UI","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: the client side: how server state becomes what users see and how user intent becomes commands, shared across web, desktop and mobile. packages/client-runtime/src/state, operations, work-log, and its top-level helpers; apps/web/src/state, hooks, lib, routes, components/chat (timeline, composer), composer*.ts, threadSync.ts, *Store.ts, keybindings/command palette; apps/mobile/src/state, features (thread/chat screens); packages/shared orchestrationV2Timeline, chatList, composerContext*, toolActivity, markdownPipeline. Docs: docs/internals/web-ui.md, composer-context-references.md, composer-editors.md, mobile-navigation.md, mobile-layout.md, performance-regressions.md, consistency-action-names.md. Focus: client-side thread store fed by snapshot+events, timeline derivation, optimistic/pending state, composer context records and references, command entry points (chat, palette, keybinding, settings) sharing one action, shared logic in client-runtime vs platform UI, performance disciplines (virtualized lists, coalescing, no repaint animations), and web vs mobile divergence.\n\nOUTPUT: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-workt
…[109 more chars]

[33] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Ad9e53b54-229c-4e7e-9d1a-df38372e6886","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Ad9e53b54-229c-4e7e-9d1a-df38372e6886","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Ad9e53b54-229c-4e7e-9d1a-df38372e6886>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253Ad9e53b54-229c-4e7e-9d1a-df38372e6886:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Ad9e53b54-229c-4e7e-9d1a-df38372e6886","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[34] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: environment tools","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: the environment-owned resources other than orchestration and the desktop shell. Server: terminal/ (PTY, packages/shared PtyAdapter, terminalOutput), preview/ + htmlRender + apps/desktop/src/preview (browser panel, preview automation), git/, vcs/, sourceControl/ + packages/source-control-* (forge definitions: GitHub, GitLab, ...), pullRequest/, review/, workspace/, project/, worktreesDirectory, secrets/ + packages/secret-provider-*, device/ (+ client-runtime/device), mcp/ and mcpApps/ (tools exposed to agents), speech/, usage/, scheduledTasks/ + scheduling/, background/, desktopUpdate. Desktop: apps/desktop/src (Electron main, backend bundling of the server, ipc, snapShot, updates, wsl). Docs: docs/internals/terminal-runtime.md, devices.md, pull-request-file-revisions.md, desktop/snap-shot related, server-updates.md, resource-telemetry.md, docs/user/source-control.md, terminal.md, secrets.md, devices.md. Focus: recurring patterns like \"definition + driver per vendor\" (forges, secret providers, providers), \"server-owned resource streamed to clients\", \"child process with a deadline\", \"capability exposed to users AND agents vi
…[250 more chars]

[35] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A47f79203-5cdb-46a1-855b-267ab1d8aaf1","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A47f79203-5cdb-46a1-855b-267ab1d8aaf1","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A47f79203-5cdb-46a1-855b-267ab1d8aaf1>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253A47f79203-5cdb-46a1-855b-267ab1d8aaf1:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A47f79203-5cdb-46a1-855b-267ab1d8aaf1","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[36] TOOL CALL mcp__t3-code__delegate_task: {"title":"Units: foundations and testing","role":"research","target":{"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":{"effort":"high"}},"task":"Read and follow the brief at /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md first.\n\nAREA: the platform foundations every feature stands on. Effect services and layers (docs/internals/effect-services.md, apps/server/src/server.ts, serverRuntimeStartup, runtimeLayer, bootstrap, entrypoint, bin*, config, serverSettings + settings ownership in contracts/settings.ts and web settings), persistence (Sqlite, Migrations, DatabaseMaintenance, initializeV2Database, the V1->V2 legacy importer in orchestration-v2/legacy), schema contracts in packages/contracts (Effect Schema, wire evolution, decodability of stored history), packages/shared workers (DrainableWorker, KeyedLock, KeyedCoalescingWorker), observability/ + telemetry/ + resourceTelemetry, testing (docs/internals/testing.md, docs/orchestration-v2/testing-strategy.md, orchestration-v2/testkit, provider-testing replay transport, oxlint-plugin-t3code rules for tests), dev runner and worktree-isolated state (scripts/, t3.json, docs/operations/development.md), managed policy (policy/, managedPolicy contracts). Focus: what a newcomer must internalize once to read any server feature — the service/layer pattern, schema-as-contract with stored-history compatibility, determini
…[317 more chars]

[37] TOOL RESULT: {"taskId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A6cd11dee-bd4b-4da5-b835-69a518a83a1f","childThreadId":"thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A6cd11dee-bd4b-4da5-b835-69a518a83a1f","link":"<t3-thread://v2/bc3eb311-fe7c-41b2-acec-8acc01e34e1c/thread:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A6cd11dee-bd4b-4da5-b835-69a518a83a1f>","childRunId":"run:thread:thread%3Adelegated-task%3Acommand%253Amcp%253Ad441c669-9ba1-417c-8e7a-ee3e371478cc%253Adelegate-task%253A6cd11dee-bd4b-4da5-b835-69a518a83a1f:ordinal:1","childNodeId":"node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A6cd11dee-bd4b-4da5-b835-69a518a83a1f","status":"running","workState":"working","hasPendingChildRuns":false,"latestTerminalRunId":null,"latestTerminalStatus":null,"latestTerminalSummary":null,"latestTerminalResultContextTransferId":null,"providerInstanceId":"claudeAgent","model":"claude-opus-5-5","options":[{"id":"effort","value":"high"}],"summary":null,"resultContextTransferId":null,"hasPendingQuestion":false,"pendingApproval":null,"waitTimedOut":false,"next":"Completion wakes this thread, so end your turn. Do not wait on it or poll it."}

[38] ASSISTANT:
I've started seven T3 delegates (Opus 5.5, high effort). Each is researching one area of T3 Code and looking for its mechanisms:

1. Orchestration core
2. Provider runtime
3. Run lifecycle
4. Transport and remote access
5. Client state and UI
6. Environment tools
7. Foundations and testing

They write their notes to my scratchpad, not to the repo. When they finish, I'll check their key claims against the code. Then I'll write `units-proposal.md`, with supporting files in `units-proposal/` only if I need them. I'll change no other file and won't commit.

[39] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A47f79203-5cdb-46a1-855b-267ab1d8aaf1 (Units: environment tools) [completed]:
The research file is written: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/06-environment-tools.md (707 lines). I read the service interfaces, registries, stream builders and loops in full. I only sampled the large vendor bodies (GitHub API, device hosts, ServerBrowser, desktop snapShot/WSL), so treat claims about those as less certain. I checked the anchors I cite against the code and fixed three that were off.

Summary:
1. **U1 Vendor plug-in (strong):** each vendor ships a shared *definition* for clients and a server *driver*, listed in one registry. It is used fully for forges and secret providers, and partly for AI providers (other area), VCS and device hosts. Optional parts of an instance (`signIn`, `fetchMedia`, `pullRequests: null`) act as the capability flags.
2. **U2 Resolve-once secret references (medium):** a setting holds a pointer to a secret, not the value. The value is read once in a batch, cached for the server's life, and only Refresh reads it again. It builds on U1.
3. **U3 Bounded child run (strong):** `ProcessRunner` (60 s timeout, kill 1 s after SIGTERM, 8 MiB output cap, typed errors) runs every short outside command. `VcsProcess` wraps it, and `spawnAndCollect` is a second primitive with no deadline of its own.
4. **U4 Snapshot then live tail (strong):** subscribe first, read the snapshot second, then send changes. This appears four times: devices, scheduled tasks, VCS status, and the terminal. The terminal adds sequence numbers, bounded history and a resync when a slow client's queue overflows. Preview events are the exception: no snapshot in the stream.
5. **U5 Demand-driven background work (strong):** clients report attention leases to `BackgroundPolicy`, and pollers only run while someone is looking. The VCS remote poller is shared per directory and counts its subscribers. Failures back off from 30 s to 15 min.
6. **U6 Shared tick plus due-hint (medium-strong):** one 5 s scheduler heartbeat, plus a hint of when work is next due, so idle ticks skip SQL. Used by scheduled tasks and usage-limit recovery.
7. **U7 One capability, two front doors (strong):** the user's RPC handler and the agent's MCP tool call the same service method, such as `DeviceService.open`. On the MCP side, `McpToolAccess` access classes check the caller and forward tools to linked environments.
8. **U8 Supervised long-lived child (medium):** start, probe for readiness, restart with backoff. Three instances share the idea but no code: the desktop backend, the device hub, and the service launcher's trial run.
9. **U9 Pinned, verified install (weak-medium):** headless Chrome, speech models and device tools are downloaded on demand at a pinned version, checked by sha256 where hashes exist, and published with one rename.
10. **Rejected or folded in:** the workspace lease (an instance of the generic keyed lock), the preview automation broker (the only host left is the server's own browser), the PR read cache and file-revisions note (parts of U1), and TerminalManager as a whole (its mechanism is U4). The file also has a connection map and a 10-step story: an agent opens a simulator while the user watches from their phone.

[40] ASSISTANT:
Environment tools finished. I'm waiting for the other six delegates.

[41] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Ad9e53b54-229c-4e7e-9d1a-df38372e6886 (Units: client state and UI) [completed]:
The research file is written: `/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/05-client-state-ui.md` (592 lines). I checked the anchors against the code by reading the cited lines, and fixed the five that had drifted.

Summary:
1. **Seven units.** Five are strong (U1–U5), one is weak-to-medium (U6) and one is weak (U7).
2. **U1, cached replica with snapshot and cursor.** Fed by `threads.ts` and the shell replica. It warm-starts from the cache, ignores events it has already applied, uses a five-state status that only turns `live` when the server confirms catch-up, and pages older history. It repeats for the shell and the server config, and the server runs the same visibility rule (`orchestrationV2Timeline`).
3. **U2, streaming-aware derivation.** Unchanged items keep the same object, so that sameness is the change signal. Thread structure is kept apart from streamed text, and only the changed tail is re-derived. It shows up in seven places: reducer index hints, the structure-only and per-message text atoms in `threadDetail`, web timeline entry reuse, the mobile `buildThreadFeed` cache, incremental markdown, and the shell's row-reuse helpers.
4. **U3, optimistic changes retired by commit sequence.** It has three forms: `createOptimisticThreadLifecycle`, web optimistic messages matched by message id, and the mobile outbox, which is durable and reuses its commandId on retry.
5. **U4, one command object per user intent.** Built on `createEnvironmentRpcCommand`. It brings a permission check, a per-thread serial lane and the optimistic wrap. Pin is the worked example: a keybinding, a palette row and the sidebar all reach the same `threadEnvironment.pin`.
6. **U5, context record plus inline reference.** A `t3-context://` link in the text points to a typed record. It covers the shared codecs, the provider envelope, the in-memory upgrade of old messages and the clipboard fragment.
7. **U6 and U7.** U6 is the anchored virtual transcript: LegendList on both clients, with two small shared helpers. U7 is the latest-wins cache writer (a sliding queue of one), used by the thread, shell and server-config replicas.
8. **Rejected candidates.** Packaging rules, history paging, the status machine, the work-log vocabulary, the draft store, the palette store, mobile select-vs-drill-in, and the React Compiler rules. Each comes with a one-line reason.
9. **How the units connect.** The file has a web-vs-mobile divergence table, for example web's split text atoms versus mobile's feed cache, and web's in-memory optimistic messages versus mobile's durable outbox. It also names what the units lean on from other areas: the resumable subscription, idempotent command receipts and permission scopes.
10. **The story.** A 10-step story covers pinning a thread and sending a message with context over a flaky connection, told only in unit names.

[42] ASSISTANT:
Client state and UI finished too, so two of seven are in. Five delegates are still running.

[43] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A2769fe00-4924-4959-a8aa-e92ea63c430a (Units: provider runtime) [completed]:
I wrote the research file for the provider area: 10 candidate units in 567 lines. I read the code and docs and changed nothing in the repo. I re-checked the line numbers I had estimated and fixed the ones that were off; I didn't re-check every other citation.

Output: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/02-provider-runtime.md

The design docs and the code disagree in two places. The "V2 normalizer" the docs describe is really the adapter itself: each adapter emits finished V2 records. The docs' identity mapping table doesn't exist; app ids are built directly from the provider's own ids.

1. **U1, one adapter contract (strong).** All 10 providers sit behind `ProviderAdapterV2` and emit the same set of records. Instances are created per configured account, not per provider.
2. **U2, app ids built from provider ids (strong).** The same provider id always gives the same app id, so receiving a provider message twice doesn't create duplicates. Each stored provider id is marked strong or weak, and native fork and rewind only trust strong ones.
3. **U3, a run's current attempt guards its writes (strong).** One user turn ("run") can have several attempts and several provider turns. Each write checks in the database that its attempt is still the current one, so a superseded attempt's late output is dropped.
4. **U4, live session lease (strong).** The session manager runs one live provider process per session and shares its event stream among threads. A busy turn blocks idle shutdown; pending background work delays it, up to a limit.
5. **U5, requests the provider sends to us (strong).** Approvals and questions are held open inside the adapter and stored as pending requests. The user's answer commits first, then is delivered back to the waiting call. When nothing can wait, it becomes an ordinary message, which is also how background wake-ups arrive.
6. **U6, capability flags drive policy (strong).** Orchestration and clients choose steering, fork, rollback and model-switch behaviour from declared flags, with a fallback for each missing one. About half the declared flags are never read anywhere.
7. **U7, streaming hot path (strong).** Text deltas are merged per item, released at paragraph boundaries, and written in shared batches. Intermediate updates can be dropped, but every item's final state is always written.
8. **U8, cleanup when a session or the server dies (moderate).** Anything left running or pending is closed out or converted to something that can resume. The idea is simple, but the server-restart code is about 670 lines of feature-specific cases.
9. **U9, provider instance reconciler (moderate).** Saved provider config is turned into live instances; only changed entries are rebuilt, and a failure shows up as an "unavailable" provider.
10. **U10, replay testing (strong).** Recorded transcripts stand in for the provider process only, and run through the real adapter and orchestrator.

The file also has 13 rejected candidates, how the units connect, and an 11-step story about approving a command mid-turn.

Two things in the code go against what the docs and repo rules say:
- **Polling in interrupts.** `ProviderTurnControlService` polls during interrupt and restart, which the repo's no-polling rule forbids.
- **Most provider events are written without the attempt check.** Only the root provider-thread update gets it; the rest rely on event routing plus that interrupt wait.

[44] ASSISTANT:
Provider runtime finished, so three of seven are in. It also found two places where the code goes against the docs and the repo rules. Four delegates are still running.

[45] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A6cd11dee-bd4b-4da5-b835-69a518a83a1f (Units: foundations and testing) [completed]:
I've written the report to `/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/07-foundations.md`. It runs 917 lines, over your ~700 target, mostly because the anchor lists put one item per line. I spot-checked the file:line anchors against the code and corrected the drifted ones.

Summary:
1. **U1 Service + Layer (strong).** Code asks for dependencies by type and one composition root (`server.ts`) wires them. Every test seam is a layer swap. Two small drifts: the services doc's handler example doesn't match `ws.ts`, and `EffectWorker` still has a `FooShape` type the conventions forbid.
2. **U2 Staged startup (strong).** The server binds HTTP early but queues commands until migrations, recovery and the update commit are done. About a dozen background loops (`forkParked`) wait for activation, so a failed update never runs a scheduler tick.
3. **U3 Copied store + migration ledger (strong).** First launch copies the V1 database read-only, then numbered migrations run forward, and a guard refuses a history that would silently skip V2 migrations. The lazy V1 transcript import is folded in here. Migrations run during layer build, before the U2 gate exists.
4. **U4 Tolerant-reader schemas (strong).** Missing fields get decode defaults, and unknown variants are skipped or mapped to a generic member. A malformed known variant still fails, and unknown values can never be encoded back out. The orchestration protocol version is the hard break.
5. **U5 Drainable background work (strong).** Reactors subscribe to event and settings streams and push work onto a serial worker, where a failing item is logged and skipped. Each exposes `drain`, which is how tests wait without sleeping. The keyed variant keeps only the latest value per key.
6. **U6 KeyedLock (strong but small).** Per-key locking, used 11 times, including serializing orchestrator commands per thread. It deadlocks if the same key is taken twice.
7. **U7 Deterministic test world (strong, spans contracts, provider-testing, the adapter testkits, the server testkit and lint).** Recorded provider transcripts replace only the provider process. Time is virtual and random values are seeded. Tests wait on stored events or `drain`.
8. **U8 Watched config file (medium-strong).** The settings file is watched and debounced, decoded with defaults, and published as a change stream. Writes strip defaults and are atomic, and managed-policy locks apply on read but are never written to the file. Keybindings repeat the same shape.
9. **Weak: U9 one home + single owner, and W1 ambient tracing.** Also 13 rejected candidates, how the units connect (to each other and to other areas), and a 10-step story of an update while a phone is connected.

The main stray connection: the replay test harness rebuilds about 30 layers by hand alongside `runtimeLayer.ts`, so the test and production wiring can drift apart.

[46] ASSISTANT:
Foundations and testing finished, so four of seven are in. Its main finding is that the replay test harness rebuilds its wiring by hand, so test and production setup can drift apart. Orchestration core, run lifecycle, and transport are still running.

[47] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Abb1ecfe7-d911-4748-8857-00f0ba686fd9 (Units: transport and remote) [completed]:
I wrote the research file: `/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/04-transport-remote.md` (604 lines). I checked every file:line anchor against the worktree and corrected about 30 that had shifted.

It proposes nine units:
1. **Narrowing delegation**: a pairing link is exchanged for a session whose scopes are what was requested intersected with what was granted. A link is spent only if the exchange succeeds. Scopes are read from the database row on every check. The same path serves MCP clients, peer links and T3 Connect.
2. **Every call declares its permission**: one table of required scopes per RPC. The server enforces it in middleware, and an RPC missing from the table is a type error. The client reads the same table to grey out buttons (`createEnvironmentRpcCommand`, `CLIENT_GUARDED_RPC_SCOPES`). By default the client refuses guarded methods unless they go through that command boundary.
3. **Session-bound socket**: a short-lived ticket, optionally tied to the client's DPoP key, opens the WebSocket. The socket closes the moment its session is revoked or expires, unless a renewed token (same key, same scopes or more) carries it over.
4. **One supervisor per environment**: a single loop owns reconnecting, with randomised backoff, liveness probes and wakeups that platforms report.
5. **Routes are hints, the descriptor proves identity**: the client tries an environment's saved and learned addresses, but sends no credential until the public descriptor reports the expected environment ID. It also switches back to a better route when one returns. The same identity check repeats in peer links and the relay.
6. **Snapshot + cursor subscription**: the server subscribes to new events before reading stored ones. It falls back to a fresh snapshot when the gap is too large or partly pruned, then sends a "synchronized" marker. The client follows each new session and resumes from its cursor, skipping sequences it already applied.
7. **Skew-tolerant wire contract**: a protocol version checked on both sides, capability flags in both directions, and schemas that drop unknown fields and values instead of failing.
8. **T3 Connect credential mint**: the relay gets a 2-minute single-use credential from the environment, bound to a nonce and the client's key, without ever holding a session.
9. **Guest link**: the token is an HMAC over the share ID, so nothing secret is stored. Closing, replacing or archiving the share in the thread revokes every token.

**Strength:** units 1–7 and 9 look strong; unit 8 is medium-strong, because its only real repetition is the matching health check.

The file also has the rejected candidates (DPoP, `ws.ts`, peer links, `serverOwnership`, relay webhook holding, among others), how the units connect, and a 12-step story told in unit names (the phone resumes over T3 Connect, comments on a PR, renews its token, and switches back to the home network).

[48] ASSISTANT:
Transport and remote finished, so five of seven are in. Orchestration core and run lifecycle are still running.

[49] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3A49635168-edb4-46a2-a50b-fc0e6ade3e80 (Units: orchestration core) [completed]:
The research file for the orchestration core is written: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/01-orchestration-core.md

It runs 792 lines, a bit over the ~700 asked for. I checked the file:line anchors against the code and fixed the ones that were off.

1. **Per-thread serialized decider (strong).** A per-thread lock plus a decision step that collects events and effects without writing anything. The same thread lock is also taken by provider ingestion, checkpoint rollback, project service and MCP.
2. **Idempotent command with receipt (strong).** A receipt slot is reserved inside the commit transaction, so a repeated `commandId` replays the stored events and never reruns effects. Server callers reuse stable `command:*` and `effect:*` ids so their retries collapse too.
3. **Atomic commit, then ordered publish (strong).** One transaction writes the event log, the projection, the receipt and the outbox rows. Publishing happens afterwards in sequence order, and it still happens if the writer is interrupted. It also covers guarded writes such as `writeIfRunCurrent`, used by writers that don't hold the thread lock, and grouped commits for provider event bursts.
4. **Durable effect outbox with leased worker (strong).** Effects run one at a time per thread, in order, with leases, backoff and cancellation. After a crash, effects tied to the dead provider process are cancelled and safe ones are requeued.
5. **Snapshot + cursor subscription over a bounded log (strong).** Clients subscribe before reading the high-water mark, then get either a replay or a fresh snapshot. A snapshot is forced when the log was pruned past the client's cursor. MCP and other services reuse the same pattern to wait for an event.
6. **Entity-snapshot events with three reducers (strong, foundational).** Each event carries the whole new entity. Three separate reducers apply them (server in memory, SQL, client), and nothing checks they stay in sync. This is why coalescing, pruning and resume are safe.
7. **Budgeted live tail (strong, secondary).** Payloads are slimmed once and streaming updates are coalesced. Each subscriber is capped at 1,000 items or 8 MiB; past that the stream fails and the client resumes from its last sequence.
8. **Live reactors with a startup sweep (weak to strong).** In-process listeners react to committed events (eight or more of them), and ordered startup recovery plus a command gate cover what a crash loses.

Things in the code that differ from the docs or that maintainers should know:
- `ProjectionRecovery.ts` does not exist; only its test file does.
- `resumeQueuedRuns` is only called from tests in this checkout. Production restarts seem to rely on something else to start queued runs, which is worth asking a maintainer about.
- The glossary says the effect worker "feeds results back as commands". In the code, most effect services write events directly through the guarded writes instead.
- The effect id for starting a queued run gets a fresh random suffix, so it is not deterministic like the others.
- The "subscribe before reading" comment in `ws.ts` sits above code that reads the high-water mark first. The guarantee still holds, because the subscription one level down catches up on its own.
- Correctness depends on Effect giving every consumer the same instance of the thread lock and the outbox, which works only because Effect reuses one instance of a layer however many places provide it.

The file ends with ten rejected candidates, a diagram of how the units connect, and an 11-step story about sending a follow-up while a turn is running and then reconnecting.

[51] ASSISTANT:
Orchestration core finished, so six of seven are in. While run lifecycle finishes, I'm reading the six finished reports.

[52] TOOL CALL Bash: {"command":"cat /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/01-orchestration-core.md"}

[53] TOOL RESULT: <persisted-output>
Output too large (48.2KB). Full output saved to: /Users/dimaunk/.claude/projects/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/tool-results/ba0m3p85d.txt

Preview (first 2KB):
# Area 01 — Durable orchestration core: units of understanding

Scope read: `apps/server/src/orchestration-v2/{Orchestrator, ThreadCommandExecutor, CommandPolicy,
EventSink, EventStore, CommandReceiptStore, EffectOutbox, EffectWorker, ProjectionStore (apply,
reducer, snapshot reads), ProjectionMaintenance, ThreadStream, ThreadLiveEventCoalescer,
LiveStreamBudget, WireProjection, ShellStream, threadHistoryPaging, runtimeLayer,
ProviderCommitBatch}.ts`, `apps/server/src/persistence/{OrchestrationEventStore,
OrchestrationCommandReceipts}.ts`, `apps/server/src/ws.ts` (thread subscribe + dispatch handler),
`apps/server/src/serverRuntimeStartup.ts` (command gate, startup phases),
`packages/shared/src/{KeyedLock, DrainableWorker, KeyedCoalescingWorker,
orchestrationV2BoundedSnapshot}.ts`, `packages/contracts/src/orchestrationV2.ts` (event union,
stored event, stream items), `packages/client-runtime/src/state/{threads,
orchestrationV2Projection}.ts`. Docs: `docs/internals/overview.md` ("Durable intent and side
effects"), `docs/internals/glossary.md`, `docs/orchestration-v2/README.md`.

Note: `ProjectionRecovery.ts` does not exist; only `ProjectionRecovery.test.ts`, which tests
`ProjectionStore.getRecoveryThreadIds` (`ProjectionStore.ts:4136`). Orchestrator.ts is 14,625
lines; almost all of it is per-command decision logic (run lifecycle, delegation, forks) that
belongs to other areas. The core mechanism inside it is ~1,300 lines (`:1218-1440`,
`:13359-14110`, `:14176-14240`, `:14560-14602`).

All anchors below are repo-relative and were checked against the tree at `682db9f1e6`.

---

## 1. Candidate units

### U1. Per-thread serialized decider ("lock, read, decide, collect")

**Job:** turn one command into an ordered list of domain events plus outbox effect intents,
without races against other commands on the same thread and without doing side effects.

**Boundary.**
- In: an `OrchestrationV2ServerCommand` (has `commandId`, targets a thread).
...
</persisted-output>

[54] TOOL CALL Read: {"file_path":"/Users/dimaunk/.claude/projects/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/tool-results/ba0m3p85d.txt"}

[55] TOOL RESULT: 1	# Area 01 — Durable orchestration core: units of understanding
2	
3	Scope read: `apps/server/src/orchestration-v2/{Orchestrator, ThreadCommandExecutor, CommandPolicy,
4	EventSink, EventStore, CommandReceiptStore, EffectOutbox, EffectWorker, ProjectionStore (apply,
5	reducer, snapshot reads), ProjectionMaintenance, ThreadStream, ThreadLiveEventCoalescer,
6	LiveStreamBudget, WireProjection, ShellStream, threadHistoryPaging, runtimeLayer,
7	ProviderCommitBatch}.ts`, `apps/server/src/persistence/{OrchestrationEventStore,
8	OrchestrationCommandReceipts}.ts`, `apps/server/src/ws.ts` (thread subscribe + dispatch handler),
9	`apps/server/src/serverRuntimeStartup.ts` (command gate, startup phases),
10	`packages/shared/src/{KeyedLock, DrainableWorker, KeyedCoalescingWorker,
11	orchestrationV2BoundedSnapshot}.ts`, `packages/contracts/src/orchestrationV2.ts` (event union,
12	stored event, stream items), `packages/client-runtime/src/state/{threads,
13	orchestrationV2Projection}.ts`. Docs: `docs/internals/overview.md` ("Durable intent and side
14	effects"), `docs/internals/glossary.md`, `docs/orchestration-v2/README.md`.
15	
16	Note: `ProjectionRecovery.ts` does not exist; only `ProjectionRecovery.test.ts`, which tests
17	`ProjectionStore.getRecoveryThreadIds` (`ProjectionStore.ts:4136`). Orchestrator.ts is 14,625
18	lines; almost all of it is per-command decision logic (run lifecycle, delegation, forks) that
19	belongs to other areas. The core mechanism inside it is ~1,300 lines (`:1218-1440`,
20	`:13359-14110`, `:14176-14240`, `:14560-14602`).
21	
22	All anchors below are repo-relative and were checked against the tree at `682db9f1e6`.
23	
24	---
25	
26	## 1. Candidate units
27	
28	### U1. Per-thread serialized decider ("lock, read, decide, collect")
29	
30	**Job:** turn one command into an ordered list of domain events plus outbox effect intents,
31	without races against other commands on the same thread and without doing side effects.
32	
33	**Boundary.**
34	- In: an `OrchestrationV2ServerCommand` (has `commandId`, targets a thread).
35	- Out: `{ events, effects, cancelUnsettledEffects?, updateDelegatedCompletionOnlyRunId? }` handed
36	  to the commit (U3), or a typed `OrchestratorV2Error`. A decision that yields no events is an
37	  error except for a small allow-list of no-op-tolerant commands.
38	- Guarantee: at most one decision per thread key runs at a time; decisions read the latest
39	  *committed* projection plus the events they have emitted so far.
40	
41
…[49561 more chars]

[57] TOOL CALL Bash: {"command":"cat /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/02-provider-runtime.md > /dev/null; wc -l /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/*.md"}

[58] TOOL RESULT:      792 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/01-orchestration-core.md
     567 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/02-provider-runtime.md
     668 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/03-run-lifecycle.md
     604 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/04-transport-remote.md
     592 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/05-client-state-ui.md
     707 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/06-environment-tools.md
     917 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/07-foundations.md
      46 /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/BRIEF.md
    4893 total

[59] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/02-provider-runtime.md"}

[60] TOOL RESULT: 1	# 02 — Provider runtime: units of understanding
2	
3	Area: how T3 Code drives provider CLIs/agents. Read: `packages/provider-core/src/server/*`
4	(ProviderAdapter, IdAllocator, driver, selectionTransition, ProviderContinuationRequests),
5	`apps/server/src/orchestration-v2/{ProviderAdapterRegistry, ProviderEventIngestor, ProviderCommitBatch,
6	ProviderSessionManager, ProviderSessionTransitionPolicy, ProviderTurnStartService,
7	ProviderTurnControlService, RuntimeRequestService, RuntimePolicy, ProviderRuntimeRecoveryService,
8	ProviderContinuationService, assistantStreaming, TurnItemPositionStore, CommandPolicy, RunExecutionService
9	(event routing part), EventSink (fenced writes)}`, `Adapters/{CodexAdapterV2, ClaudeAdapterV2,
10	ProviderTextDeltaCoalescer}`, `packages/provider-acp/src/server/adapter.ts` (sampled),
11	`apps/server/src/provider/{ProviderInstanceRegistry, builtInDrivers}`, `packages/provider-testing`,
12	`packages/effect-codex-app-server/src/replay.ts`, `testkit/ProviderReplayHarness.ts`, contracts
13	`orchestrationV2.ts`. Docs: providers.md, adding-a-provider.md, provider-capability-system.md,
14	entity-ids-and-correlation.md, core-graph-and-data-model.md, testing-strategy.md.
15	
16	**One framing fact that changes how to read the docs.** The design docs describe a "V2 normalizer"
17	between adapters and orchestration, and an `IdentityBinding` mapping table. Neither exists as such.
18	In code the *adapter itself* is the normalizer: it emits already-shaped V2 entity snapshots
19	(`node.updated`, `turn_item.updated`, `runtime_request.updated` …,
20	`packages/provider-core/src/server/ProviderAdapter.ts:83-182`), and app ids are *derived* from native
21	refs by pure functions (`packages/provider-core/src/server/IdAllocator.ts:254-294`), so no mapping
22	table is needed (`grep IdentityBinding` → no hits). The "ingestor" only wraps those snapshots into
23	stored domain events.
24	
25	---
26	
27	## 1. Candidate units
28	
29	### U1. One adapter contract, provider shape inside ("adapter as normalizer")
30	
31	- **Job:** lets orchestration drive ten different agent protocols (JSON-RPC app-server, Agent SDK, ACP,
32	  OpenCode HTTP, Pi RPC, …) through one session/turn API and receive one vocabulary of entity snapshots.
33	- **Boundary.**
34	  In: `openSession({threadId, providerSessionId, modelSelection, runtimePolicy, resumeFromSession?})`,
35	  then per-turn `startTurn / steerTurn / interruptTurn / respondToRuntimeRequest / rollbackThread /
36	  fork
…[42413 more chars]

[62] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/04-transport-remote.md"}

[63] TOOL RESULT: 1	# 04 — Transport and remote access: how clients reach an environment, and who may do what
2	
3	Area read: `apps/server/src/{ws,http,server,startupAccess,serverOwnership}.ts`, `apps/server/src/{auth,environment,peer,relay,guest}/`, `apps/server/src/cloud/CloudLink.ts` (mint/health only), `packages/contracts/src/{rpc,clientRpcPermissions,auth,environment,server}.ts`, `packages/client-runtime/src/{connection,rpc,authorization,relay}/`, `packages/client-runtime/src/state/{runtime,commandPermissions,threads,shell}.ts`, `apps/web/src/connection`, `apps/mobile/src/connection`, `apps/web/src/hostedPairing.ts`, `infra/relay/src/environments/EnvironmentConnector.ts`. Docs: `docs/internals/{connection-runtime,remote,environment-auth,t3-connect}.md`, `docs/user/guest-links.md`.
4	
5	All anchors are repo-relative and were checked against the worktree on 2026-11-25.
6	
7	The area splits into two halves that meet at the WebSocket upgrade:
8	- **Who may do what** (server-authoritative): units 1, 2, 3, 8, 9.
9	- **How a client keeps reaching the environment** (client-runtime): units 4, 5, 6, with unit 7 (skew tolerance) running through both.
10	
11	---
12	
13	## 1. Candidate units
14	
15	### Unit 1 — Narrowing delegation (pairing grant → scoped session)
16	
17	**Job.** Turn a one-time secret held by a new device into a long-lived session holding a *subset* of the scopes the issuer had. No step can widen authority.
18	
19	**Boundary.**
20	- In: a bootstrap credential (pairing code, desktop bootstrap token, relay-minted credential, reusable dev token), optional requested scopes, optional DPoP key thumbprint, client metadata.
21	- Out: a session token (cookie, bearer, or DPoP-bound access token) whose scopes are `requested ∩ grant`, recorded in the auth DB.
22	- Guarantees: a link is spent only if the exchange succeeds. Scopes never grow. The DB row, not the token, is the source of truth for scopes and revocation.
23	
24	**Parts** (they only make sense together):
25	- Scope vocabulary and default grant: `packages/contracts/src/auth.ts:31-76` (scopes); `packages/contracts/src/auth.ts:149-167` (`AuthStandardClientScopes`, which includes access/relay management on purpose, see the comment above it).
26	- Issuing a link: `apps/server/src/auth/EnvironmentAuth.ts:1025` (`issuePairingLink`), `:1049` (`createPairingLink`, managed-policy gate).
27	- Delegation check at issuance (caller must hold `access:write` plus every scope it delegates): `apps/server/src/auth/http.ts:444-462`.
2
…[46427 more chars]

[64] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/05-client-state-ui.md"}

[65] TOOL RESULT: 1	# 05 — Client state and UI: how server state becomes what users see, and intent becomes commands
2	
3	Area: `packages/client-runtime/src/{state,operations,work-log}`, `apps/web/src` (state, hooks,
4	chat timeline/composer, shortcuts, palette), `apps/mobile/src` (state, features/threads),
5	`packages/shared` (timeline visibility, chatList, composer context, markdown pipeline).
6	All anchors are repo-relative and were checked against the worktree at `682db9f1e6`.
7	
8	Short version: the client is **seven mechanisms**. Two carry the data in (a cached replica per
9	thread/shell, and a streaming-aware derivation layer on top of it), two carry intent out (one
10	command object per intent, and a pending-intent overlay retired by commit sequence), one is a
11	data format (context record + reference), one is a list discipline (anchored virtual
12	transcript), and one is a small coalescing writer that several replicas share.
13	
14	---
15	
16	## 1. Candidate units
17	
18	### U1. Cached replica: snapshot + sequence cursor, per thread (and per shell)
19	
20	**Job.** Keep a local, persistent copy of one server-owned stream (a thread's projection, or an
21	environment's sidebar shell) that is correct after any disconnect, and say how fresh it is.
22	
23	**Boundary.**
24	- In: an environment connection (supervisor), a thread id, a cache store, a stream of
25	  `snapshot | event | unknown-event | synchronized` items from the server.
26	- Out: one `SubscriptionRef<EnvironmentThreadState>` = `{ data, status, error, history, sequence }`
27	  (`packages/client-runtime/src/state/threadState.ts:6-19`). Status is one of
28	  `empty | cached | synchronizing | live | deleted`.
29	- Guarantees: `data` reflects exactly the server events up to `sequence`; events at or below the
30	  applied sequence are ignored; a reconnect resumes with `afterSequence` instead of re-downloading;
31	  `live` only after the server's completion marker; `deleted` is terminal for this mount.
32	
33	**Parts (only make sense together).**
34	- Warm start from the persisted cache; seed the cursor from the cached snapshot's sequence:
35	  `packages/client-runtime/src/state/threads.ts:231-268` (comment at 252-253).
36	- Sequence de-duplication + batch fold under one lock: `applyEventsLocked`
37	  `threads.ts:505-622` (skip `item.sequence <= sequence` at 510; one `SubscriptionRef.modify`
38	  at 592-605; a no-op batch keeps the same state object, 602-603).
39	- Pure event fold (the client's mirror of the serve
…[36822 more chars]

[66] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/06-environment-tools.md"}

[67] TOOL RESULT: 1	# 06 — Environment-owned resources and tools (terminal, preview, VCS/forges, secrets, devices, MCP, scheduling, background, desktop supervision)
2	
3	Paths are repo-relative. Anchors were checked against the worktree at `682db9f1e6`.
4	Scope note: the area is about 70k lines. I read the seams (service interfaces, registries,
5	stream constructors, loops) in full and sampled the bodies. The vendor bodies (GitHub API,
6	device hosts, ServerBrowser) are not reviewed line by line.
7	
8	---
9	
10	## 1. Candidate units
11	
12	### U1. Vendor plug-in: shared *definition*, server *driver*, one registry
13	
14	**Job.** Adds an outside vendor (a forge, a secret store) once. Clients and the server then
15	both know about it, and the rest of the system never names the vendor.
16	
17	**Boundary.**
18	- In: a definition (pure data plus pure functions: label, icon, config schema, URL
19	  parsers, terminology, capability sets) and a driver (`kind`, its `definition`, and one
20	  effect that builds an instance from a small fixed set of granted services).
21	- Out: a registry (`find(kind)`, ordered list) that web, mobile and server import, and an
22	  instance list or resolver on the server.
23	- Guarantee: a vendor adds no code outside its package beyond one line in each of the two
24	  lists.
25	
26	**Parts.**
27	- Definition type and registry builder (throws on duplicate kind):
28	  `packages/secret-provider-core/src/shared/definition.ts:5-35`;
29	  `packages/source-control-core/src/shared/definition.ts:239` (the `SourceControlDefinition`
30	  interface; registry builder at `:663`).
31	- Driver type and the granted-services list ("what the server gives every driver"):
32	  - `packages/secret-provider-core/src/server/driver.ts:11-27`.
33	  - `packages/source-control-core/src/server/driver.ts:51-95`. `make` "runs once per server";
34	    shared host state lives inside it, such as GitHub's quota.
35	- Config guard at the driver boundary: `defineSecretProviderDriver` decodes the config and
36	  returns `undefined` for every reference when the config does not decode
37	  (`packages/secret-provider-core/src/server/driver.ts:29-46`).
38	- Client-safe registry package, which has no server code:
39	  - `packages/source-control-definitions/src/registry.ts:16-36`. It also sets the two
40	    explicit claim orders used when vendors overlap.
41	  - `packages/secret-provider-definitions/src/registry.ts:4-6`.
42	- Server driver lists "in the shared registry's order":
43	  `apps/serve
…[37127 more chars]

[68] ASSISTANT:
Still reading the finished reports: I'm on foundations next, while run lifecycle keeps running.

[69] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/07-foundations.md"}

[70] TOOL RESULT: 1	# 07 — Platform foundations: units of understanding
2	
3	Area: Effect services and layers, startup assembly, persistence and migrations, schema contracts
4	and stored-history compatibility, shared workers, observability, testing infrastructure, dev
5	runner and worktree state, managed policy.
6	
7	Paths are repo-relative. Server paths start with `apps/server/src/`. Every `file:line` was
8	checked against the tree at `682db9f1e6`.
9	
10	The foundation is mostly *convention riding on Effect*. A newcomer has to learn five real
11	mechanisms once: (1) service + layer wiring, (2) staged startup (command gate + activation
12	parking), (3) a forward-only migration ledger over a copied store, (4) tolerant-reader schemas,
13	(5) drainable background work. Two small primitives (KeyedLock, the watched config file) and one
14	test discipline (deterministic replay world) carry most of what is left.
15	
16	---
17	
18	## 1. Candidate units
19	
20	### U1. Service + Layer: dependencies are types, wiring happens once
21	
22	**Job.** Every server capability is a method on a typed service. Code asks for what it needs by
23	type. One composition root decides which implementation each type gets, so tests and production
24	differ only at the edges.
25	
26	**Boundary.**
27	- In: a `Context.Service` tag (interface inline), a `make` effect that `yield*`s its own
28	  dependencies, and a `layer`.
29	- Out: a `Layer<Foo, E, Deps>` whose type lists exactly what it still needs. The root
30	  (`server.ts`) satisfies those needs, and `Layer.launch` runs the graph.
31	- Guarantees: a dependency the root does not provide fails typechecking, not runtime. A layer
32	  constructed once is shared by reference (memoized). Teardown runs in reverse acquisition order
33	  through scopes.
34	
35	**Parts.**
36	- The rules: `docs/internals/effect-services.md` (module shape, `Foo["Service"]`, dependencies
37	  from the environment, `Effect.fn("Service.op")`, typed `Schema.TaggedError`, thin transports).
38	- Smallest real service: `orchestration-v2/ThreadCommandExecutor.ts:6-11`, a tag whose
39	  implementation is just `KeyedLock.make<ThreadId>()`.
40	- Typical `make` + `layer`: `persistence/DatabaseMaintenance.ts:60` (tag) and `:232`
41	  (`Layer.effect(DatabaseMaintenance, make)`).
42	- Config as a plain value service: `config.ts:62` (`ServerConfig` tag), `:136` (`layer` =
43	  `Layer.succeed`), `:266` (`layerTest`, temp dir plus derived paths).
44	- The composition root: `server.ts:261-265` (`lay
…[50843 more chars]

[72] ASSISTANT:
Six reports are read. While run lifecycle finishes, I'm spot-checking the reports' key claims against the code.

[73] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/apps/server/src; grep -rn \"resumeQueuedRuns\" --include=*.ts . | grep -v test | head; ls orchestration-v2/ProjectionRecovery* ; sed -n 1005,1022p ws.ts; sed -n 285,311p orchestration-v2/EventSink.ts; sed -n 1677,1686p device/DeviceService.ts; sed -n 314,330p orchestration-v2/EffectOutbox.ts; sed -n 14,56p ../../../packages/shared/src/KeyedLock.ts | head -20"}

[74] TOOL RESULT: orchestration-v2/Orchestrator.ts:369:  readonly resumeQueuedRuns: Effect.Effect<number, OrchestratorV2Error>;
orchestration-v2/Orchestrator.ts:2573:  const resumeQueuedRuns = Effect.gen(function* () {
orchestration-v2/Orchestrator.ts:14387:    resumeQueuedRuns,
orchestration-v2/ProjectionRecovery.test.ts
        withLiveDedupe,
      );
    });

    // Subscribe before reading persisted events to retain concurrent publishes; clients dedupe overlap by sequence.
    if (input.afterSequence !== undefined) {
      const highWater = yield* applicationEvents.latestAgentSequence(input.threadId).pipe(
        Effect.mapError(
          (cause) =>
            new OrchestrationV2GetThreadProjectionError({
              threadId: input.threadId,
              message: `Failed to prepare orchestration V2 thread ${input.threadId} replay`,
              cause,
            }),
        ),
      );
      const prunedThrough = yield* applicationEvents.prunedThroughSequence.pipe(
        Effect.mapError(
    // Serialize commit and publish; reordered publication makes clients drop earlier sequences.
    const publishLane = yield* Semaphore.make(1);
    const commitThenPublishNow = <A, E, R>(
      transaction: Effect.Effect<A, E, R>,
      publish: (committed: A) => Effect.Effect<void>,
    ) =>
      Effect.uninterruptibleMask((restore) => {
        let holdsLane = false;
        const takeLane = publishLane.take(1).pipe(
          Effect.andThen(
            Effect.sync(() => {
              holdsLane = true;
            }),
          ),
          Effect.uninterruptible,
        );
        // Cancellation may roll back the transaction's work. Once it commits,
        // every subscriber must hear about it before this writer can exit.
        // Otherwise a failed child run can leave its parent's task running.
        return sql
          .withTransaction(Effect.tap(restore(transaction), () => takeLane))
          .pipe(
            Effect.tap(publish),
            Effect.ensuring(
              Effect.suspend(() => (holdsLane ? publishLane.release(1) : Effect.void)),
            ),
          );
export const stateStream = (service: DeviceService["Service"]): Stream.Stream<DeviceServiceState> =>
  Stream.unwrap(
    Effect.gen(function* () {
      // Subscribe before reading so no change is lost.
      const subscription = yield* service.subscribe;
      const initial = yield* service.state;
      return Stream.concat(Stream.make(initial), Stream.fromSubscription(subscriptio
…[1233 more chars]

[76] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; grep -rn \"\\.resumeQueuedRuns\" --include=*.ts apps packages | grep -v \"\\.test\\.\" | head; grep -rn \"createEnvironmentRpcCommand\" --include=*.ts -l packages apps | wc -l; grep -rn \"makeDrainableWorker\" --include=*.ts -l apps packages | grep -v test | wc -l; grep -rn \"forkParked\" --include=*.ts -l apps | grep -v test | wc -l"}

[77] TOOL RESULT:       22
       6
      20

[79] ASSISTANT:
I've read six of the seven reports and checked a sample of their claims against the code; the ones I checked hold. That includes the two drifts the orchestration core report raised: `ProjectionRecovery.ts` doesn't exist, and `resumeQueuedRuns` is never called outside tests.

I'm waiting on the run lifecycle delegate, then I'll merge the units that overlap across areas and write `units-proposal.md`.


======================== CUT: summary covers everything above; messages below are kept ========================


[80] USER:
Delegated task node:delegated-task:command%3Amcp%3Ad441c669-9ba1-417c-8e7a-ee3e371478cc%3Adelegate-task%3Aea34cbf5-ff0f-43bb-aaa2-1bcfc4ba416c (Units: run lifecycle) [completed]:
I wrote the research file for the run lifecycle: /private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/03-run-lifecycle.md (668 lines). I spot-checked the anchors I hadn't already confirmed and corrected the ones that were a few lines off.

Summary:
1. **U1 Message admission** puts every message (user, agent, server or scheduled) into one of four placements: steer the active run, restart it as a new attempt under the same run id, queue it, or start it now. The provider's capability flags decide which. Strong.
2. **U2 Run queue** keeps queued runs in order, with wakes for finished delegated tasks first. It starts the next run only when the previous one has fully finished. Stop, usage limits and a failed worktree hold the queue; only a user message sent from a client releases it. Strong.
3. **U3 Two-phase finish.** When the provider's turn ends, the run is marked `waiting` and a checkpoint capture is scheduled. The run becomes `completed` only after the capture is saved. The queue, delegated results, auto-settle and idle compaction all wait for that second step. Strong, and it is the key fact for the rest of the area.
4. **U4 Checkpoint ladder** stores snapshots on hidden Git refs, one per run number per thread. Rewind checks first that the provider can roll back and the worktree isn't shared with another thread, then rolls back the conversation, then restores the files. Strong.
5. **U5 Context transfer.** Fork, provider switch, merge-back, side chat and delegation all share one `ContextTransfer` record. How the context gets there is worked out only at the first run, and a pending/injected marker stops it being injected twice. On "is lineage one primitive?": the record is shared, but the resolution is spread through `dispatchMessage`, and delegation records are only a log.
6. **U6 Delegated task** creates the child thread in one commit. The result comes back to the parent once, through a blocking wait, a poll, or a wake message. Stop cascades to children. Strong.
7. **U7 Server-owned automation.** Settlement, PR watch, usage-limit recovery, idle compaction, restart continuation, branch sync and child questions all share one shape. They watch events, decide with a pure function, and send an ordinary command that the orchestrator rechecks under the thread lock. Duplicates are caught by a fixed command id or by a token of the state that was read. Strong.
8. **U8 Agent access over MCP.** Every MCP tool must declare an access class, and tools call the same service methods as the WebSocket clients. The orchestrator rechecks the caller's mode limits under the thread lock, so an agent can't act above its own modes even if a target thread's mode changes mid-call. Strong.

The file also has rejected candidates (settlement, the PR services and the individual reactors are instances, not units), a connection diagram, and a 10-step story told in unit names.

Mismatches with the docs and code, noted in the file:
- `feature-lifecycles.md` says a user-input request puts a run in `waiting`. The code never does this; a run is `waiting` only between the provider finishing and the checkpoint being saved.
- `internals/context-handoffs.md` describes handoffs as 240-character summaries. Provider handoffs now carry token-budgeted history; the 240-character lines are only used for fork-delta summaries.
- The single start-context hook (`resolveStartContext`) in the lineage doc does not exist; that logic is inline, and partly duplicated in the steer-restart path.
- One check is still open: the provider-switching doc says rollback supersedes handoffs that cover rolled-back runs, but the rollback executor doesn't touch them.

[81] TOOL CALL Read: {"file_path":"/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research/03-run-lifecycle.md"}

[82] TOOL RESULT: 1	# 03 — The life of a turn/run, and the thread features built around it (server)
2	
3	Area read: `apps/server/src/orchestration-v2` (ThreadMessageIntake, QueuedRunOrder, DispatchModeLimit,
4	CommandPolicy, the `dispatchMessage` / `dispatchSteerIntoRun` / `startNextQueuedRun` /
5	`handleRunUpdate` / delegation / rollback / stop parts of `Orchestrator.ts`, RunExecutionService,
6	RunFinalizationService, CheckpointCapture/Service/Rollback/RestoreSafety, ThreadForkService,
7	ContextHandoffService/Delivery, ProviderSwitchService, ProviderSessionTransitionPolicy, modelSwitch,
8	IdleCompaction*, ThreadSettlementService, PullRequestWatchReactor/pullRequestWatch,
9	DelegatedTaskQuestionReactor, NotificationMailbox, UsageLimitRecoveryWorker, RestartContinuation,
10	WorktreeBranchSync, ThreadLaunchService), `apps/server/src/checkpointing`, `apps/server/src/mcp`
11	(McpToolAccess, OrchestratorMcpService, toolkits/orchestrator). Docs: feature-lifecycles,
12	thread-lineage-and-context-transfer, provider-switching-and-context, orchestrator-mcp-server,
13	internals/context-handoffs, internals/overview.
14	
15	All paths below are repo-relative. `O` = `apps/server/src/orchestration-v2/Orchestrator.ts`
16	(14.6k lines; most run-lifecycle *decisions* live in it as inline planners).
17	
18	Status vocabulary you need first (verified, `packages/contracts/src/orchestrationV2.ts:590`):
19	`queued → (preparing) → starting → running → waiting → completed`, or `failed | interrupted |
20	cancelled | rolled_back`. **`waiting` on a run means "provider turn finished, checkpoint not yet
21	captured"** (comment at `apps/server/src/orchestration-v2/ThreadForkService.ts:34`), and
22	`isActiveRun` counts it as still owning the thread (`.../CommandPolicy.ts:119`).
23	
24	---
25	
26	## 1. Candidate units
27	
28	### U1. Message admission: one intake, four ways in (steer / restart / queue / start)
29	
30	**Job.** Turn every inbound message — user from web/mobile, agent via MCP, server wake, scheduled
31	task — into exactly one placement relative to the thread's active run: steer it in place, restart it
32	as a new attempt, queue a new run behind it, or start a new run now.
33	
34	**Boundary.**
35	- In: a `message.dispatch` command (`threadId, messageId, text, attachments, modelSelection?,
36	  dispatchMode, createdBy, creationSource, notification?`).
37	- Out (all in the same commit): user `message.updated` + turn item, plus either a `provider-turn.steer`
38	  effect, a new `run-attempt` + root n
…[44161 more chars]

[84] ASSISTANT:
All seven reports are in. Before writing, I'm checking a few more of the claims the proposal will report as findings.

[85] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; grep -rn \"approvalCallbacksAreLiveOnly\\|pendingRequestsSurviveRestart\" --include=*.ts apps packages | grep -v test | grep -v \"Adapter\\|adapter\" | head; echo ---; sed -n 240,260p apps/server/src/orchestration-v2/ProviderTurnControlService.ts; echo ---; grep -rn \"IdentityBinding\\|resolveStartContext\" --include=*.ts apps packages | head -3; grep -n \"resolveStartContext\\|IdentityBinding\" docs/orchestration-v2/*.md | head -3; echo ---; sed -n 2480,2488p apps/server/src/orchestration-v2/Orchestrator.ts; grep -n \"waiting\" docs/orchestration-v2/feature-lifecycles.md | head -5"}

[86] TOOL RESULT: packages/contracts/src/orchestrationV2.ts:265:  pendingRequestsSurviveRestart: Schema.Boolean,
packages/contracts/src/orchestrationV2.ts:321:  approvalCallbacksAreLiveOnly: Schema.Boolean,
---
                  ),
              }),
            );
          // Use real time; ingestion fibers do not advance TestClock and would leave Stop blocked.
          yield* Effect.gen(function* () {
            const deadline = (yield* Clock.currentTimeMillis) + 2_000;
            while (
              loaded.providerTurn.status === "running" &&
              (yield* Clock.currentTimeMillis) < deadline
            ) {
              const current = yield* projections.getProviderControlContext(input.threadId, input);
              if (
                current.providerTurn?.status !== "running" &&
                current.attempt?.status !== "running"
              ) {
                return;
              }
              yield* Effect.sleep("10 millis");
            }
          }).pipe(Effect.provideService(Clock.Clock, Clock.Clock.defaultValue()));
        },
---
docs/orchestration-v2/entity-ids-and-correlation.md:75:type IdentityBinding = {
docs/orchestration-v2/entity-ids-and-correlation.md:76:  id: IdentityBindingId;
docs/orchestration-v2/thread-lineage-and-context-transfer.md:213:resolveStartContext({
---
            },
          })),
          {
            // A restart can return this run to the queue after its previous start effect was cancelled.
            id: `effect:${commandId}:provider-turn.start:${queuedRun.id}:${yield* idAllocator.allocate.event({ threadId, commandId })}`,
            commandId,
            threadId,
            request: { type: "provider-turn.start", runId: queuedRun.id },
          },
436:  -> optional thread status waiting
465:  -> run status=waiting

[88] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; sed -n 455,470p docs/orchestration-v2/feature-lifecycles.md; git rev-parse --short HEAD"}

[89] TOOL RESULT: ## Ask Questions / User Input

Ask-questions is a user-input request, not a plan by itself.

```text
provider requests user input
  -> RuntimeRequest(kind=user_input)
  -> ExecutionNode(kind=user_input_request)
  -> Question artifact
  -> run status=waiting
```

On answer:

```text
682db9f1e6

[92] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; mkdir -p units-proposal/units units-proposal/field-notes; S=/private/tmp/claude-501/-Users-dimaunk-dvl-t3-worktrees-server-units-proposal-1/883757e9-8b32-4ba1-a303-06eb9723ccfc/scratchpad/research; for f in 01-orchestration-core 02-provider-runtime 03-run-lifecycle 04-transport-remote 05-client-state-ui 06-environment-tools 07-foundations; do cp $S/$f.md units-proposal/field-notes/$f.md; done; ls units-proposal/field-notes"}

[93] TOOL RESULT: 01-orchestration-core.md
02-provider-runtime.md
03-run-lifecycle.md
04-transport-remote.md
05-client-state-ui.md
06-environment-tools.md
07-foundations.md

[95] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/A-durable-core.md","content":"# Region A: the durable core\n\nThese six units are the heart of the environment. Together they make \"a change\" in T3 Code\nmean one thing: a command decided under a lock, committed with everything that depends on it,\npublished in order, with side effects done later. Most other units are built on them.\n\nAnchors are repo-relative at `682db9f1e6`. `O:` means\n`apps/server/src/orchestration-v2/Orchestrator.ts`. Longer code walks are in\n[field notes 01](../field-notes/01-orchestration-core.md).\n\n---\n\n## A1. Serialized decider\n\n**Job.** Turns one command into a list of events and a list of side-effect intents. It does no\nwrites and no I/O, and it never races another command on the same thread.\n\n**Example.** Two browser tabs press Send on the same thread at the same moment. The second one\nwaits. When it runs, the projection it reads already holds the first message and its run, so\nits message is queued behind it.\n\n**Boundary.**\n- In: a command that names a thread, and the committed projection of that thread.\n- Out: a plan `{events, effects}` handed to [A3](#a3-commit-then-publish), or a typed\n  rejection.\n- Guarantee: one decision per thread at a time. Each decision sees every earlier decision's\n  committed result.\n\n**Ideal model.**\n```text\nwithLock(threadId):\n  state = committed projection(threadId)\n  events, effects = []\n  decide(c
…[19471 more chars]

[96] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/A-durable-core.md (file state is current in your context — no need to Read it back)

[98] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/B-readers.md","content":"# Region B: readers\n\nHow committed state reaches everyone who reads it: clients, agents waiting through MCP, and\ninternal services. These units assume [A4](A-durable-core.md#a4-whole-entity-events-mirrored-folds):\nevents replace whole entities.\n\nLonger code walks: [field notes 01](../field-notes/01-orchestration-core.md) (server side),\n[04](../field-notes/04-transport-remote.md) (resume protocol),\n[05](../field-notes/05-client-state-ui.md) (client replica), and\n[06](../field-notes/06-environment-tools.md) (resource streams).\n\n---\n\n## B1. Catch-up stream\n\nAlso called snapshot + cursor, or a cached replica on the client end.\n\n**Job.** Gives any reader a consistent current state, then every later change once and in\norder. After a disconnect the reader resumes from the last sequence it saw. When replay would be\ntoo large or the log was pruned, the server sends a fresh snapshot instead.\n\n**Example.** A phone locks for 30 s during a turn and reconnects with `afterSequence=1840`. The\nhead is at 1902: 62 events, 300 KB. The server replays them, sends `synchronized`, then streams\nlive. If the phone was locked for two days, its cursor is below the pruned line, and it gets a\nfresh bounded snapshot. Either way it first showed its cached projection, marked `cached`, and\nturned `live` only on the marker.\n\n**Boundary.**\n- In, server side: `{ threadI
…[10960 more chars]

[99] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/B-readers.md (file state is current in your context — no need to Read it back)

[100] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/C-provider-edge.md","content":"# Region C: the provider edge\n\nHow T3 Code drives ten different agent runtimes as one, and stays correct when they repeat\nthemselves, arrive late, ask questions, or die. Longer code walks:\n[field notes 02](../field-notes/02-provider-runtime.md).\n\n**A framing fact first.** The design docs describe a \"V2 normalizer\" between adapters and\norchestration, and an `IdentityBinding` mapping table. Neither exists as such. The adapter\nitself is the normalizer, and app ids are derived from provider ids with no table.\n\n---\n\n## C1. Adapter as normalizer\n\n**Job.** Lets orchestration drive every provider protocol (Codex app-server JSON-RPC, the Claude\nAgent SDK, ACP, OpenCode HTTP, Pi RPC, and others) through one session and turn API. Every\nprovider answers in one vocabulary of whole V2 entity snapshots.\n\n**Example.** A user sends \"fix the test\" on a Codex thread. Codex streams `item/started`, deltas,\n`item/completed` and `turn/completed`. The adapter emits `node.updated`, `turn_item.updated`,\n`message.updated` and finally `turn.terminal`. Orchestration never sees a Codex frame.\n\n**Boundary.**\n- In: `openSession({threadId, providerSessionId, modelSelection, runtimePolicy,\n  resumeFromSession?})`, then per-turn calls: `startTurn`, `steerTurn`, `interruptTurn`,\n  `respondToRuntimeRequest`, `rollbackThread`, `forkThread`, `readThreadSnapshot`.\n-
…[15449 more chars]

[101] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/C-provider-edge.md (file state is current in your context — no need to Read it back)

[103] TOOL CALL Edit: {"replace_all":false,"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/C-provider-edge.md","old_string":"[field notes 02](../field-notes/02-provider-runtime.md).\n","new_string":"[field notes 02](../field-notes/02-provider-runtime.md). Bare `Name.ts` paths are under\n`apps/server/src/orchestration-v2/`, and `O:` means its `Orchestrator.ts`.\n"}

[104] TOOL RESULT: The file /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/C-provider-edge.md has been updated successfully. (file state is current in your context — no need to Read it back)

[105] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/D-turn-lifecycle.md","content":"# Region D: the life of a turn\n\nWhat happens between \"a message arrives\" and \"the thread is done\", and the thread features built\naround it. Every unit here decides through [A1](A-durable-core.md#a1-serialized-decider) and acts\nthrough [A5](A-durable-core.md#a5-effect-outbox). Longer code walks:\n[field notes 03](../field-notes/03-run-lifecycle.md). Bare `Name.ts` paths are under\n`apps/server/src/orchestration-v2/`, and `O:` means its `Orchestrator.ts`.\n\nThe run status vocabulary is needed first (`packages/contracts/src/orchestrationV2.ts:590`):\n`queued → (preparing) → starting → running → waiting → completed`, or\n`failed | interrupted | cancelled | rolled_back`. On a run, **`waiting` means the provider turn\nhas finished but its checkpoint has not been captured yet.**\n\n---\n\n## D1. Admission\n\nOne door, four ways in.\n\n**Job.** Puts every inbound message (a user's from web or mobile, an agent's through MCP, a\nserver wake, a scheduled task) in exactly one place relative to the thread's active run:\n- steer it into the running turn,\n- restart the turn as a new attempt,\n- queue a new run behind it,\n- or start a new run now.\n\n**Example.** The user types while Claude is mid-turn. Claude can steer, so the message is\nappended and steered in. The same message on a provider that cannot steer becomes a queued run.\nWith `restart`, it become
…[13870 more chars]

[106] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/D-turn-lifecycle.md (file state is current in your context — no need to Read it back)

[108] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units; sed -i '' 's/(#a6-reactor)/(#a6-reactor-watch-decide-command)/' A-durable-core.md; grep -n \"a6-reactor\" *.md"}

[109] TOOL RESULT: A-durable-core.md:291:worker in [A6](#a6-reactor-watch-decide-command).
D-turn-lifecycle.md:307:[A6 Reactor](A-durable-core.md#a6-reactor-watch-decide-command). Thread stop is D1 interrupt plus
[This command modified 1 file you've previously read: A-durable-core.md. Call Read before editing.]

[110] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/E-reach-and-trust.md","content":"# Region E: reach and trust\n\nHow a client, local or remote, reaches one environment and keeps reaching it, and how every\ndoor decides who may do what. The server is authoritative. The client mirrors permissions only\nto grey out the UI. Longer code walks: [field notes 04](../field-notes/04-transport-remote.md),\nplus [03 §U8](../field-notes/03-run-lifecycle.md) and [06 §U7](../field-notes/06-environment-tools.md)\nfor the MCP door.\n\n---\n\n## E1. Narrowing delegation\n\nA one-time grant is exchanged for a session whose scopes can only shrink.\n\n**Job.** Turns a one-time secret held by a new device into a long-lived session that holds a\n*subset* of the issuer's scopes. No step can widen authority.\n\n**Example.** On the laptop, the user creates a pairing link, and the phone scans it and gets the\nstandard scopes. A second link made for a read-only reviewer carries `orchestration:read` only.\nThat reviewer can never create a link of their own.\n\n**Boundary.**\n- In: a bootstrap credential, optionally with requested scopes and a DPoP key thumbprint. The\n  credential can be a pairing code, a desktop bootstrap token, a relay-minted credential, or the\n  dev token.\n- Out: a session whose scopes are `requested ∩ grant`.\n- Guarantees: a link is spent only if the exchange succeeds. The database row, not the token, is\n  the source of truth for scopes a
…[14317 more chars]

[111] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/E-reach-and-trust.md (file state is current in your context — no need to Read it back)

[112] ASSISTANT:
Regions A–E are written. Now writing F (client intent), G (environment resources) and H (foundations), then the main proposal.

[113] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/F-client-intent.md","content":"# Region F: client intent\n\nHow a user's intent leaves a client. These units live in `packages/client-runtime`, so web,\ndesktop and mobile share them; each platform adds only bindings and UI. Longer code walks:\n[field notes 05](../field-notes/05-client-state-ui.md).\n\n---\n\n## F1. Command object per intent\n\n**Job.** Makes \"pin this thread\" one object that every surface invokes: a button, the sidebar\nmenu, the command palette, a keyboard shortcut, a mobile swipe. Permission, concurrency and\noptimistic behaviour are attached once.\n\n**Example.** The user presses the shortcut for `thread.pin`. The dispatcher resolves the key,\nthe chat scope's handler calls `useThreadActions().pinThread`, and that runs\n`threadEnvironment.pin`: optimistic overlay, then the serial lane, then the permission check,\nthen `dispatchCommand`. A click on Pin in the sidebar or on the palette row runs the same\nobject.\n\n**Boundary.**\n- In: `{environmentId, input}` from any entry point.\n- Out: a `Promise<AtomCommandResult>` that never throws\n  (`packages/client-runtime/src/state/runtime.ts:127-149`), plus a `permissionAtom` for UI\n  availability.\n- Guarantees: authorized against the destination environment. Commands on one thread are\n  serialized. The command id is allocated once and reused on retry.\n\n**Ideal model.**\n```text\nkey │ click │ palette │ swipe ─► pla
…[5562 more chars]

[114] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/F-client-intent.md (file state is current in your context — no need to Read it back)

[115] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/G-environment-resources.md","content":"# Region G: environment resources\n\nEverything the environment owns besides conversations: terminals, git and forges, devices,\npreview browsers, secrets, scheduled work. The resources are many. The mechanisms are few.\n\nTheir state reaches clients through [B1](B-readers.md#b1-catch-up-stream), and they are reached\nthrough [E2](E-reach-and-trust.md#e2-declared-doors). Longer code walks:\n[field notes 06](../field-notes/06-environment-tools.md).\n\n---\n\n## G1. Vendor plug-in\n\nA shared definition, a server driver, one registry.\n\n**Job.** Adds an outside vendor (a forge, a secret store, an AI provider) once. Clients and the\nserver then both know about it, and the rest of the system never names the vendor.\n\n**Example.** A user pastes a GitLab merge-request URL into the composer. The client asks each\nsource-control definition in registry order to parse the URL, and GitLab claims it. Its wording\n(\"an MR\") comes from the definition. The server routes the read to the GitLab driver instance.\n\n**Boundary.**\n- In: a *definition* and a *driver*.\n  - The definition is pure data and pure functions: a label, a config schema, URL parsers,\n    wording, capability sets.\n  - The driver is `kind` plus one effect that builds an instance from a fixed list of granted\n    services.\n- Out: a registry that web, mobile and server import, and live inst
…[6388 more chars]

[116] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/G-environment-resources.md (file state is current in your context — no need to Read it back)

[117] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/H-foundations.md","content":"# Region H: foundations\n\nThe frame every server feature is written in, and the way it is tested. Learn H1 before\nreading any server code, and H5 before writing a server test. Longer code walks:\n[field notes 07](../field-notes/07-foundations.md). Server paths are under `apps/server/src/`.\n\n---\n\n## H1. Service and layer\n\nDependencies are types, and the wiring happens once.\n\n**Job.** Every server capability is a method on a typed service. Code asks for what it needs by\ntype, and one composition root decides which implementation each type gets. Tests and\nproduction therefore differ only at the edges.\n\n**Example.** A user clicks \"New project\" in the web client, and later an agent does the same\nthrough MCP. Both run `ManagedProjectFolders.createNamedProject`. A test of it swaps\n`SqlitePersistence.layerMemory` and `ServerConfig.layerTest`, and nothing else changes.\n\n**Boundary.**\n- In: a `Context.Service` tag, a `make` effect that yields its dependencies, and a `layer`.\n- Out: a `Layer<Foo, E, Deps>` whose type lists exactly what is still missing.\n- Guarantees: a missing dependency fails typechecking. A layer built once is shared by\n  reference. Teardown runs in reverse order through scopes.\n\n**Ideal model.**\n```text\nTag ── make: Effect<Service, E, Deps> ── layer ──► root: provide(...) ──► Layer.launch\ntransport: decode → yield* Tag →
…[8809 more chars]

[118] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal/units/H-foundations.md (file state is current in your context — no need to Read it back)

[120] ASSISTANT:
All eight region files are written. Now the main proposal: the model, the catalogue, stories, teaching paths and findings.

[121] TOOL CALL Write: {"file_path":"/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal.md","content":"# Units of understanding for T3 Code: a proposal\n\nThis proposes how to cut T3 Code into **units of understanding**: concepts, as built here\n(\"mechanisms\"), that a person can learn one at a time and then reason with, without opening them\nagain.\n\nIt has three parts, as the brief asks:\n\n- **Concepts:** 40 units in 8 regions, each with a teaching card.\n- **The model:** a toy ideal system in which those units are assembled, with its whiteboard\n  drawing.\n- **Stories:** real behaviours told using the units as words.\n\nEvery claim is anchored to code at commit `682db9f1e6`.\n\n| File | What it holds |\n|---|---|\n| `units-proposal.md` (this file) | The model, the catalogue, the stories, how to teach, and what the cut revealed. |\n| [`units-proposal/units/`](units-proposal/units/) | One teaching card per unit: example, job, boundary, ideal model, generic pattern, where it repeats, the parts across files, a code walk in reading order, exceptions, and an exit check. |\n| [`units-proposal/field-notes/`](units-proposal/field-notes/) | The seven research reports this was built from, one per area. They are longer, with rejected candidates and more anchors. |\n\n---\n\n## 1. The whole, first: a toy T3 Code\n\n### 1.1 The laws\n\nBefore any unit, here is the theory the code expresses. These are the \"physics\" of the toy model.\nEach law is carried by one or more units.\n\n1. **E
…[35445 more chars]

[122] TOOL RESULT: File created successfully at: /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1/units-proposal.md (file state is current in your context — no need to Read it back)

[124] ASSISTANT:
Now checking that every link and anchor resolves, and that git shows only the new files.

[125] TOOL CALL Bash: {"command":"cd /Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1; python3 - <<'EOF'\nimport re,os,glob\ndef slug(h):\n    h=h.strip().lower()\n    h=re.sub(r'[^\\w\\- ]','',h)\n    return h.replace(' ','-')\nfiles=['units-proposal.md']+glob.glob('units-proposal/units/*.md')\nanchors={}\nfor f in files+glob.glob('units-proposal/field-notes/*.md'):\n    anchors[os.path.normpath(f)]={slug(m) for m in re.findall(r'^#+ (.*)$',open(f).read(),re.M)}\nbad=0\nfor f in files:\n    for t in re.findall(r'\\]\\(([^)]+)\\)',open(f).read()):\n        if t.startswith('http'): continue\n        p,_,a=t.partition('#')\n        tgt=os.path.normpath(os.path.join(os.path.dirname(f),p)) if p else os.path.normpath(f)\n        if not os.path.exists(tgt): print('MISSING',f,t); bad+=1; continue\n        if a and os.path.isfile(tgt) and a not in anchors.get(tgt,set()): print('ANCHOR',f,t); bad+=1\nprint('bad',bad)\nEOF\ngit status --short"}

[126] TOOL RESULT: MISSING units-proposal/units/F-client-intent.md t3-context://v1/terminal/ctx_ab
bad 1
?? units-proposal.md
?? units-proposal/

[128] ASSISTANT:
I wrote the proposal to `units-proposal.md`, with a `units-proposal/` folder beside it; I changed no other file and did not commit. Its answer: T3 Code can be learned as **40 mechanisms in 8 regions**, with **13 to learn first** that explain most of the system.

**The model.** Seven "laws" sit underneath everything, each carried by one or more units:
1. Execution lives on the server that owns the workspace; clients hold copies and send requests.
2. A change is a command, decided one at a time per thread, with no I/O.
3. The decision is saved together with everything that follows from it, and side effects run afterwards.
4. Every reader keeps a position in an ordered stream of complete records; a slow reader starts over from a snapshot.
5. Each provider is translated at the edge into one vocabulary, and declared capabilities, never provider names, choose behaviour.
6. Every entry point is thin and declares its permission; users, agents and schedules reach the same methods.
7. Anything that can be lost (a process, a socket, the server) is reconciled against what was saved.

A text whiteboard drawing places every unit, and a three-level zoom goes from those places, to the units, to the code. One table shows why these are not the code's modules: one unit spans contracts, server, client-runtime, web and mobile, while `Orchestrator.ts` alone holds parts of nine units.

**The 13 to learn first, in order:** the service and layer pattern (how server code is wired) → the per-thread decider → idempotent commands → one transaction then ordered publish → events carrying the whole record → the side-effect queue (outbox) → snapshot-plus-cursor streams → the provider adapter → run attempts that cancel stale writes → message admission → the two-phase finish → declared permissions per entry point → version-tolerant contracts.

The snapshot-plus-cursor stream turned out to be the most repeated mechanism, with about ten copies: threads, sidebar, terminal, devices, scheduled tasks, git status, guest links, and agents waiting through MCP.

**Each unit has a teaching card** that runs from a scenario a user would recognise, through the job and what it promises to the rest of the system, an ideal model with the pattern's common name, and where else it repeats in this repo. It then walks the code in reading order down to the key lines, notes where the code departs from the ideal, and ends with a "you know it when..." check.

**Six stories** use only unit names: a follow-up sent mid-turn, approving from a phone after an hour asleep, delegation then automatic settlement, a fork to another provider then a rewind, a server update while connected, and an agent opening a simulator.

**What the cut revealed** — worth acting on (I re-checked these against the code myself):
- No `IdentityBinding` table and no separate "normalizer" exist; the adapter does that job, and ids are derived, not looked up.
- The `resolveStartContext` hook the docs describe is not in the code.
- `feature-lifecycles.md` says a question from the provider puts the run in `waiting`; the code never does that.
- `ProviderTurnControlService` polls with a 10 ms sleep for up to 2 s, against the repo's no-polling rule.
- Two declared capability flags are never read, and about half of all flags look unread.
- `resumeQueuedRuns` is called only from tests, so production restarts seem to rely on something else to start queued runs. A maintainer should confirm.
- `ProjectionRecovery.ts` doesn't exist; only its test file does.

Others came from the delegates and I did not re-check them, including:
- Three reducers of the same events are kept equal only by hand.
- The replay test harness wires about 30 layers separately from production, so the two can drift.
- Rollback may not discard context handoffs for rolled-back runs, as the docs say it should.

**How it was made.** Seven T3 delegates each researched one area against a shared definition of a unit. I merged their roughly 60 candidates where the same concept showed up in several areas. Line numbers are pinned to commit `682db9f1e6` and will drift; the named functions are what lasts.

The link check found one false positive: a `t3-context://` example in backticks.

Files are in `/Users/dimaunk/dvl/t3-worktrees/server/units-proposal-1`:
- `units-proposal.md`
- `units-proposal/units/` (8 card files, one per region)
- `units-proposal/field-notes/` (the 7 delegate reports, unedited)

[129] USER:
just say hi, this is cache warm up

[130] ASSISTANT:
Hi!