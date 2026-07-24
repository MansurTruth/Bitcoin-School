# Bitcoin School Improvement Plan

## Purpose

This document reviews the current `Bitcoin-School` app and the additional material in `/Users/Uthman/Desktop/Learning Bitcoin/`. It recommends how to turn the app from a simple static learning prototype into a more standard, structured Bitcoin education app with a credible curriculum, better learner experience, stronger assessment, and a path toward production-quality engineering.

## Current App Snapshot

The app is currently a vanilla HTML/CSS/JavaScript project:

- `index.html` provides the shell, top bar, side navigation, points display, and content area.
- `content.js` stores all course content in JavaScript objects.
- `app.js` renders lessons, tasks, code challenges, quizzes, tabs, points, unlock logic, and localStorage progress.
- `style.css` defines the visual design.
- `serve.js`, `start-server.bat`, and `serve-silent.vbs` support local serving.

The app already has useful foundations:

- A clear week-by-week structure.
- Lessons, hands-on tasks, in-browser code challenges, and quizzes.
- Progress tracking through `localStorage`.
- Basic gamification with Satoshi Points.
- Sequential unlocking for the beginner track.
- Optional advanced cryptography modules.
- No build system dependency, so it is easy to run locally.

The main limitation is that the app feels like a content prototype rather than a standard learning product. It has little learner diagnostics, no durable backend, no formal curriculum map, no real Bitcoin CLI/RPC lab environment, no teacher/admin view, no structured content authoring workflow, and no testing/deployment pipeline.

## External Content Review

The `/Users/Uthman/Desktop/Learning Bitcoin/` folder contains stronger source material than the app currently exposes.

### Bitcoin CLI Track

Located in:

- `/Users/Uthman/Desktop/Learning Bitcoin/bitcoin-cli/bitcoin-cli-cheat-sheet.md`
- `/Users/Uthman/Desktop/Learning Bitcoin/bitcoin-cli/lbcli-week-1-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/bitcoin-cli/lbcli-week-2-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/bitcoin-cli/lbcli-week-3-exercises/`

Key content:

- Regtest-based Bitcoin Core workflows.
- Bitcoin Core version, network, block height, wallet creation, wallet loading.
- Address generation for legacy, P2SH-wrapped SegWit, native SegWit, and Taproot.
- Address validation.
- Wallet balance checks.
- Raw transaction decoding.
- UTXO listing and selection.
- Transaction value calculation in satoshis.
- Raw transaction creation.
- Explicit fee calculation.
- Replace-By-Fee signaling through sequence numbers.
- Child-Pays-For-Parent fee bumping.
- CSV relative timelocks.
- Descriptor workflow and message signing/verification.
- A useful command cheat sheet with diagnostics and config guidance.

This should become the app's practical "Bitcoin Core Lab" track.

### Rust Bitcoin Track

Located in:

- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust_bitcoin_hand_book.md`
- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust-week-1-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust-week-2-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust-week-3-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust-week-4-exercises/`
- `/Users/Uthman/Desktop/Learning Bitcoin/rust-bitcoin/rust-capstone-project/`

Key content:

- Rust fundamentals mapped to Bitcoin concepts.
- Constants, types, structs, ownership, borrowing, `Option`, `Result`, collections, and iteration.
- UTXO modeling.
- Fee and satoshi calculations.
- Hex decoding and endianness.
- Script classification and pushdata parsing.
- Wallet balance traits.
- UTXO ownership and spending.
- CompactSize serialization.
- OutPoint, Script, TransactionInput, and transaction serialization.
- JSON serialization and display formatting.
- Generic points, transaction builders, CLI parsing, decoding errors.
- A capstone project that uses a regtest node through Bitcoin Core RPC to create wallets, mine blocks, send transactions, inspect the mempool, confirm transactions, and write output details.

This should become the app's "Bitcoin Developer" track.

## Current Curriculum Gaps

The existing app content has strong explanations but is not yet a complete standard curriculum.

Main gaps:

- It starts at transaction internals but skips foundational setup: what Bitcoin Core is, what regtest is, what a node does, and how learners safely experiment.
- It explains concepts, but the hands-on tasks are often external or paper-based rather than measurable in-app labs.
- It has JavaScript challenges, but not enough real Bitcoin CLI, shell, Rust, or RPC practice.
- It lacks a visible learning path from beginner to practical operator to developer.
- It has no capstone sequence inside the app.
- It has no glossary, references, command library, or troubleshooting guide.
- It does not separate content for children, beginners, CLI learners, and serious developers.
- It has no assessment rubric beyond quiz pass/fail.
- It does not track competency at concept level, only week completion and points.

## Recommended Product Positioning

Make the app a structured Bitcoin learning platform with three tracks:

1. **Bitcoin Foundations**
   - Audience: beginners and younger learners.
   - Goal: understand transactions, hashing, mining, keys, signatures, SegWit, nodes, script, timelocks, Taproot.
   - Source: current app content.

2. **Bitcoin Core Lab**
   - Audience: learners ready for real tools.
   - Goal: use `bitcoind`, `bitcoin-cli`, regtest, wallets, addresses, transactions, fees, RBF, CPFP, timelocks.
   - Source: `bitcoin-cli` folder.

3. **Bitcoin Developer Track**
   - Audience: learners with programming interest.
   - Goal: implement Bitcoin primitives in Rust and complete an RPC capstone.
   - Source: `rust-bitcoin` folder.

This structure makes the app feel standard because it provides progression, practical labs, and developer depth instead of only conceptual lessons.

## Proposed Information Architecture

Replace the single week list with a track-based layout:

- Dashboard
- Foundations
- Bitcoin Core Lab
- Rust Bitcoin Developer
- Capstone Projects
- Glossary
- Command Library
- Progress
- Settings

### Dashboard

Show:

- Current track and next recommended lesson.
- Overall completion percentage.
- Skill map: transactions, hashing, wallets, keys, script, node/RPC, Rust, serialization.
- Recent activity.
- Points, badges, and streaks.
- "Continue learning" primary action.

### Foundations Track

Use current weeks, but improve ordering and add prerequisite modules:

1. What Bitcoin Is and What a Node Does
2. Bitcoin Networks: mainnet, testnet, signet, regtest
3. Transactions: inputs, outputs, UTXOs, OP_RETURN
4. Hashing and Proof of Work
5. Mining and Mining Pools
6. Wallets, Private Keys, Public Keys, Addresses
7. Signatures and Transaction Authorization
8. SegWit and Transaction Malleability
9. Full Nodes and JSON-RPC
10. Script and Opcodes
11. Multisig, Timelocks, Taproot Preview
12. Foundations Capstone

### Bitcoin Core Lab Track

Use the external Bitcoin CLI material:

1. Lab Setup: install Bitcoin Core, start regtest, install `jq` and `bc`
2. Node Basics: version, network, block height, blockchain info
3. Wallet Basics: create/load wallets, balances
4. Address Types: legacy, P2SH-SegWit, bech32, bech32m Taproot
5. Mining on Regtest: `generatetoaddress`, coinbase maturity
6. UTXOs: list, inspect, choose
7. Raw Transactions: decode and inspect
8. Fees: BTC to sats, vbytes, fee rate
9. RBF: sequence numbers and replacement transactions
10. CPFP: child transaction fee bumping
11. Timelocks: CSV relative locktime
12. CLI Capstone: wallet, mine, send, inspect, confirm

### Rust Bitcoin Developer Track

Use the external Rust material:

1. Rust Types and Bitcoin Constants
2. Structs and UTXO Modeling
3. Ownership, Borrowing, and Double-Spend Mental Models
4. `Option` and `Result` for Bitcoin Safety
5. Collections and Mempool/UTXO Indexes
6. Hex, Bytes, and Endianness
7. Script Classification
8. Traits and Wallet Balances
9. CompactSize and Serialization
10. OutPoint, Script, Inputs, and Transactions
11. Builder Patterns and CLI Parsing
12. RPC Capstone with Bitcoin Core

## Content Improvements

### Convert Lessons into Standard Module Format

Each module should follow the same shape:

- Title
- Estimated time
- Difficulty
- Prerequisites
- Learning objectives
- Concept explanation
- Visual explanation
- Guided example
- Hands-on lab
- Code or command challenge
- Quiz
- Reflection questions
- Common mistakes
- References
- Next recommended lesson

This consistency matters because learners need predictable structure as content grows.

### Add Learning Objectives

Every lesson should start with measurable objectives.

Example:

```md
By the end of this lesson, you can:
- Identify transaction inputs and outputs.
- Explain what a UTXO is.
- Use `decoderawtransaction` to inspect a raw transaction.
- Calculate total output value in satoshis.
```

### Add Prerequisite Checks

Before labs that require tools, add checks:

- Is `bitcoind` installed?
- Is `bitcoin-cli` on the path?
- Is regtest running?
- Is `jq` installed?
- Is `bc` installed?
- Is Docker available for the capstone?

The app can show a checklist and suggested commands.

### Add Concept-to-Practice Bridges

For each conceptual Foundations lesson, add a matching CLI or Rust lab.

Examples:

- Transactions lesson -> decode raw transaction with `bitcoin-cli`.
- Hashing lesson -> calculate transaction IDs and compare endianness.
- Keys lesson -> generate different address types.
- Full node lesson -> call `getblockchaininfo`.
- SegWit lesson -> generate `bech32` address and inspect witness data.
- Timelocks lesson -> create a CSV timelock transaction.

### Add a Glossary

Include definitions for:

- UTXO
- Input
- Output
- ScriptPubKey
- ScriptSig
- Witness
- Coinbase transaction
- Block subsidy
- Fee rate
- vbytes
- RBF
- CPFP
- CSV
- CLTV
- Taproot
- Schnorr
- Descriptor
- RPC
- Regtest

### Add a Command Library

Turn `bitcoin-cli-cheat-sheet.md` into an in-app searchable command library.

Fields per command:

- Command
- Category
- Description
- Network requirement
- Example output
- Common error
- Related lesson

## Lab and Assessment Recommendations

### Replace Some Static Tasks with Checkable Labs

Current tasks often ask the learner to do something outside the app and self-report. A standard app should verify more of the work.

Options:

- Browser-only simulated labs for beginners.
- Copy/paste terminal-output verification for local labs.
- Local companion server that runs safe checks.
- Docker-backed regtest lab for serious learners.

### Add Lab Types

1. **Simulation Labs**
   - In-browser exercises that model UTXOs, fees, mining, timelocks, and mempool behavior.
   - Good for beginners.

2. **CLI Labs**
   - Learner runs commands locally and pastes output.
   - App validates expected fields.

3. **Rust Labs**
   - Learner completes functions.
   - App can either run embedded examples or link to full Cargo exercises.

4. **Capstone Labs**
   - Multi-step projects with rubric and generated final report.

### Add Rubrics

For each capstone, grade:

- Correctness
- Security awareness
- Explanation quality
- Tool usage
- Code quality
- Error handling
- Reproducibility

### Improve Quizzes

Current quizzes are useful but basic.

Add:

- Randomized question order.
- Larger question banks.
- Scenario-based questions.
- Multi-select questions.
- Short answer checks.
- Review mode after failure.
- Per-concept mastery score.

### Improve Code Challenge Safety

The current app runs user JavaScript using `new Function`. That is okay for a local prototype, but not for a standard hosted app.

Recommended options:

- Run challenge code in a sandboxed iframe with strict Content Security Policy.
- Move code execution to Web Workers with timeouts.
- For server execution, use isolated containers.
- Add infinite-loop protection.
- Avoid exposing app state to challenge code.

## UX and Design Recommendations

### Make the App Feel Less Like a Prototype

Recommended layout:

- Persistent left sidebar for tracks.
- Top bar with search, progress, and profile/settings.
- Main content width optimized for reading.
- Right sidebar for lesson outline, glossary terms, and related commands.
- Responsive mobile navigation.

### Add Visual Bitcoin Learning Aids

The app should include diagrams and interactive models:

- Transaction input/output diagram.
- UTXO set visualizer.
- Mining nonce guessing animation.
- Mempool and fee market simulation.
- Key pair/address generation flow.
- Script stack execution visualizer.
- Timelock timeline.
- Taproot spending path diagram.

### Improve Progress Feedback

Track:

- Lessons completed.
- Quizzes passed.
- Code challenges passed.
- CLI labs verified.
- Capstone status.
- Skill mastery by topic.

### Replace Points-Only Gamification

Keep Satoshi Points, but add meaningful achievements:

- Node Starter: completed regtest setup.
- Wallet Builder: created and used wallets.
- Transaction Decoder: decoded raw transactions.
- Fee Engineer: completed RBF and CPFP labs.
- Rust UTXO Modeler: implemented UTXO structs and tests.
- RPC Builder: completed node capstone.

## Technical Architecture Recommendations

### Short-Term Architecture

Keep the static app but cleanly separate concerns:

- `data/tracks.js`
- `data/modules.js`
- `data/quizzes.js`
- `data/challenges.js`
- `components/`
- `services/progress.js`
- `services/challengeRunner.js`
- `services/storage.js`

This can be done without introducing a framework.

### Medium-Term Architecture

Move to a modern app stack when content grows:

- Vite
- TypeScript
- React or Svelte
- Markdown/MDX content files
- IndexedDB for local progress
- Playwright for end-to-end tests
- Vitest for unit tests

### Production Architecture

For a real hosted learning platform:

- Frontend: TypeScript app.
- Backend: API for users, progress, courses, submissions.
- Database: PostgreSQL.
- Auth: email/password, OAuth, or passkeys.
- Content: MDX or database-backed CMS.
- Execution: sandboxed worker/container for code and CLI lab validation.
- Observability: logs, error tracking, analytics.
- Deployment: CI/CD with preview deployments.

## Content Authoring Recommendations

Storing all content inside `content.js` will become painful.

Use one file per module:

```txt
content/
  foundations/
    01-bitcoin-and-nodes.md
    02-networks-and-regtest.md
  bitcoin-core-lab/
    01-setup.md
    02-node-basics.md
  rust-bitcoin/
    01-types-and-constants.md
```

Each file should include frontmatter:

```yaml
---
id: core-lab-02
track: bitcoin-core-lab
title: Node Basics
difficulty: beginner
estimatedMinutes: 25
prerequisites:
  - core-lab-01
skills:
  - bitcoin-core
  - regtest
  - rpc
---
```

Benefits:

- Easier editing.
- Better version control.
- Easier review.
- Easier content import from the Learning Bitcoin folder.
- Easier future localization.

## Specific Content to Import First

Highest-value imports from `/Users/Uthman/Desktop/Learning Bitcoin/`:

1. `bitcoin-cli/bitcoin-cli-cheat-sheet.md`
   - Turn into searchable command library.

2. `bitcoin-cli/lbcli-week-1-exercises/week-1-walkthrough.md`
   - Turn into Core Lab modules for setup, node basics, wallets, addresses, validation, descriptors.

3. `bitcoin-cli/lbcli-week-2-exercises/week-2-walkthrough.md`
   - Turn into transaction, fee, RBF, CPFP, and CSV labs.

4. `rust-bitcoin/rust_bitcoin_hand_book.md`
   - Turn into Rust Developer Track explanatory modules.

5. `rust-bitcoin/rust-week-1-exercises/src/lib.rs` and tests
   - Convert into guided Rust exercises for constants, UTXO modeling, satoshi calculation, halving schedule, and transaction version extraction.

6. `rust-bitcoin/rust-week-2-exercises/src/lib.rs` and tests
   - Convert into byte/hex/endian/script exercises.

7. `rust-bitcoin/rust-week-3-exercises/src/lib.rs` and tests
   - Convert into serialization and transaction-primitive modules.

8. `rust-bitcoin/rust-week-4-exercises/src/lib.rs` and tests
   - Convert into builder-pattern, CLI parsing, and transaction decoding modules.

9. `rust-bitcoin/rust-capstone-project/README.md`
   - Turn into the final Developer Track capstone.

## Feature Roadmap

### Phase 1: Content and UX Foundation

Goal: make the current app coherent and scalable without a full rewrite.

Tasks:

- Add track navigation.
- Add Dashboard.
- Split content out of `content.js`.
- Add module metadata: objectives, difficulty, duration, prerequisites.
- Add glossary.
- Add command library from the Bitcoin CLI cheat sheet.
- Add current lesson outline.
- Add progress overview.
- Improve mobile layout.
- Add a reset/export/import progress option.
- Add basic unit tests for content shape and challenge definitions.

Expected result:

- The app feels organized, not just a list of weeks.
- It is easier to add material.
- Learners can find commands and definitions quickly.

### Phase 2: Practical Bitcoin Core Labs

Goal: integrate the real CLI material.

Tasks:

- Add Regtest Setup module.
- Add Bitcoin Core Lab track.
- Convert LBCLI Week 1 walkthrough into modules.
- Convert LBCLI Week 2 walkthrough into modules.
- Add lab checklists.
- Add paste-output validators for simple commands.
- Add troubleshooting panels for common Bitcoin Core errors.
- Add command copy buttons.
- Add "expected output shape" examples.

Expected result:

- Learners can move from concept to real Bitcoin Core practice.
- The app becomes useful for actual technical training.

### Phase 3: Rust Bitcoin Developer Track

Goal: add developer credibility.

Tasks:

- Add Rust Bitcoin Developer track.
- Convert the Rust handbook into modules.
- Add Rust exercise cards for week 1 to week 4.
- Link each Rust topic to Bitcoin concepts.
- Add downloadable or linked exercise folders.
- Add test instructions: `cargo test`, `cargo fmt`, `cargo clippy`.
- Add solution-style guidance based on the weekly solution style guide.

Expected result:

- The app supports learners moving from Bitcoin usage into Bitcoin development.

### Phase 4: Capstones and Mastery

Goal: make completion meaningful.

Tasks:

- Add Foundations capstone.
- Add Bitcoin Core CLI capstone.
- Add Rust RPC node capstone based on the external capstone project.
- Add rubrics.
- Add capstone report template.
- Add badges tied to capstone completion.
- Add shareable completion summary.

Expected result:

- Learners have proof of skills, not just quiz points.

### Phase 5: Production Platform

Goal: make the app standard enough for real users.

Tasks:

- Migrate to TypeScript and a component framework.
- Add backend and user accounts.
- Add database-backed progress.
- Add admin/content authoring workflow.
- Add sandboxed code execution.
- Add automated testing.
- Add CI/CD.
- Add analytics.
- Add accessibility checks.
- Add content review workflow.

Expected result:

- The app can support cohorts, public users, and serious curriculum delivery.

## Engineering Quality Recommendations

### Add Tests

Minimum tests:

- Content schema validation.
- Quiz answer validation.
- Challenge test-runner validation.
- Progress storage load/save behavior.
- Unlock logic.
- Rendering smoke tests.
- Mobile navigation tests.

Recommended tools if the app remains vanilla:

- Vitest for unit tests.
- Playwright for browser tests.
- ESLint and Prettier.

### Add Accessibility

Current UI should be reviewed for:

- Keyboard navigation.
- Focus states.
- Button semantics.
- Color contrast.
- Screen reader labels.
- Reduced motion support.
- Responsive text sizing.

### Add Security Controls

Important if hosted publicly:

- Do not run arbitrary learner code in the main page context.
- Add Content Security Policy.
- Sanitize or escape all content rendered from Markdown.
- Avoid unsafe HTML injection.
- Add timeouts for code challenges.
- Do not store sensitive data in localStorage.

### Add Versioning

Content should have versions:

- Course version.
- Module version.
- Challenge version.
- Quiz version.

This prevents progress bugs when content changes.

## Data Model Proposal

Use this conceptual data model:

```txt
Track
  id
  title
  description
  difficulty
  modules[]

Module
  id
  trackId
  title
  summary
  estimatedMinutes
  prerequisites[]
  objectives[]
  sections[]
  labs[]
  quizzes[]
  challenges[]
  references[]

Lab
  id
  type: simulation | cli | rust | capstone
  instructions
  validator
  expectedEvidence

Progress
  userId
  completedModules[]
  quizScores[]
  challengeResults[]
  labSubmissions[]
  masteryBySkill
```

## Recommended MVP Definition

The next useful milestone should not be a full platform rewrite. A strong MVP would be:

- Track-based navigation.
- Dashboard.
- Refactored content files.
- Foundations track preserved.
- Bitcoin Core Lab Week 1 and Week 2 imported.
- Searchable Bitcoin CLI command library.
- Glossary.
- Improved progress page.
- Export/import progress.
- Basic tests.

This would make the app visibly better while keeping scope controlled.

## Priority List

### Highest Priority

- Reorganize the curriculum into tracks.
- Import Bitcoin CLI cheat sheet and walkthroughs.
- Add real Regtest setup guidance.
- Add module objectives and prerequisites.
- Add glossary and command library.
- Refactor content out of `content.js`.

### Medium Priority

- Add Rust Bitcoin track.
- Add paste-output lab validators.
- Add capstone project pages.
- Add better quiz banks.
- Add content tests.
- Improve mobile and accessibility.

### Lower Priority

- User accounts.
- Backend database.
- Hosted code execution.
- Admin dashboard.
- Cohort management.
- Certificates.

## Suggested First Implementation Sprint

Sprint length: 1 to 2 weeks.

Deliverables:

- New Dashboard screen.
- New track selector.
- Convert current `WEEKS` and `ADVANCED` into `Foundations` and `Advanced Cryptography`.
- Add `Bitcoin Core Lab` track shell.
- Add first three Core Lab modules:
  - Regtest Setup
  - Node Basics
  - Wallet and Address Basics
- Add command library from `bitcoin-cli-cheat-sheet.md`.
- Add glossary page.
- Add progress page.
- Add basic content schema validation script.

Acceptance criteria:

- Learner can choose a track.
- Learner can continue where they left off.
- Learner can search for `getblockchaininfo`, `createwallet`, and `generatetoaddress`.
- Learner can understand how to start regtest.
- Existing lessons, quizzes, and code challenges still work.

## Final Recommendation

Do not treat the current app as a finished course. Treat it as the Foundations prototype. The best path is to preserve what works, then build around it with the stronger practical material from `/Users/Uthman/Desktop/Learning Bitcoin/`.

The most important upgrade is curriculum structure: clear tracks, measurable objectives, practical labs, and capstones. After that, improve the technical foundation so content can scale without turning `content.js` into an unmaintainable course database.

