# Ledger

### WebAssembly Component Capability Analysis

**Know what your components can access.**

Ledger is a WebAssembly component capability analysis project designed to track changes in declared host capabilities across component releases.

A routine dependency update can introduce new host interfaces, such as filesystem or network access, without making those changes obvious during a normal code review. Ledger aims to make these changes visible by extracting declared imports, comparing capability manifests, and evaluating newly introduced capabilities against configurable security policies.

Rather than focusing on source-code changes or treating every difference as a vulnerability, Ledger focuses on a more specific question:

**What can this component declare that it can access, and how has that changed between releases?**

---

## The Problem

WebAssembly provides a controlled execution environment, but components still rely on host-provided interfaces to interact with their environment.

When a component or one of its dependencies is updated, its declared imports may change as well.

This creates several challenges:

- **Silent capability changes:** A routine dependency update may introduce additional host interfaces without changing the component's intended functionality.
- **Limited visibility in binary changes:** A source diff or binary comparison does not necessarily explain which host capabilities were added or removed.
- **Unexpected host access:** New imports may introduce capabilities such as networking or filesystem access that were not part of the approved baseline.

Ledger addresses this visibility gap by introducing capability-aware comparison and policy evaluation into the component release workflow.

---

## How Ledger Works

Ledger follows a release comparison and policy evaluation workflow.

1. **Establish a baseline**

   Select an approved WebAssembly component release to serve as the reference for future comparisons.

2. **Extract declared capabilities**

   Inspect the component's declared imports and identify the host interfaces it requests.

3. **Generate a capability diff**

   Compare the candidate release against the approved baseline to identify added, removed, and changed imports.

4. **Evaluate security policies**

   Classify capability changes and evaluate them against configurable rules to identify additions that require review or violate policy.

5. **Enforce through CI**

   Produce structured findings and an evaluation result that can be used by continuous integration pipelines to accept or reject a release.

---

## Two-Layer Analysis Architecture

Ledger separates its primary capability enforcement mechanism from supplementary reachability analysis.

### Layer 1 — Declared Capability Analysis

This is the primary security layer and the authoritative source for policy decisions.

It is responsible for:

- Parsing WebAssembly component metadata.
- Extracting declared host imports.
- Classifying imports into capability categories.
- Generating capability manifests.
- Comparing baseline and candidate releases.
- Evaluating capability changes against security policies.

The policy engine evaluates declared capabilities regardless of whether supplementary analysis identifies a reachable execution path.

### Layer 2 — Reachability Analysis

This layer provides additional context by examining call relationships from component entry points to estimate which imported functions may be reachable during execution.

Its purpose is to help developers understand and prioritize capability findings.

However, reachability analysis is supplementary. It does not determine whether a declared capability is permitted.

**Core security principle:** An unapproved declared capability remains subject to policy enforcement even when reachability analysis does not identify a path that uses it.

---

## Example Scenario

Consider a Markdown rendering component named `md-render.wasm`, compiled for `wasm32-wasip2`.

Its approved baseline is version `0.4.1`. A dependency update introduces additional host imports in version `0.4.2`.

For example, the candidate release declares:

| Imported Interface                     | Capability | Example Policy |
| -------------------------------------- | ---------- | -------------- |
| `wasi:http/outgoing-handler@0.2.0`     | Network    | Denied         |
| `wasi:http/types@0.2.0`                | HTTP types | Review         |
| `wasi:sockets/tcp-create-socket@0.2.0` | Network    | Denied         |
| `wasi:io/poll@0.2.0`                   | I/O        | Allowed        |

The new network-related imports were not part of the approved baseline.

Ledger identifies these additions, classifies them, and evaluates them against the configured policy.

Even if reachability analysis marks the TCP socket import as not reached, the import remains subject to policy enforcement.

The result is a reviewable capability report that explains why the candidate release does not satisfy the configured policy.

_This is an illustrative project scenario, not a claim of a completed end-to-end analyzer implementation._

---

## Capability Model

Ledger organizes declared host interfaces into higher-level categories to make capability changes easier to understand and govern.

The proposed categories include:

- **Network:** HTTP, sockets, and other networking interfaces.
- **Filesystem:** File and directory access.
- **Time:** Clock and time-related interfaces.
- **Randomness:** Random number generation.
- **Process I/O:** Standard input, output, and error interfaces.
- **Support:** Interfaces required for supporting functionality, such as polling.

Individual interface identifiers are mapped to their corresponding capability categories.

Unknown interfaces should remain visible in the analysis and be handled according to the configured policy rather than silently ignored.

---

## Security Policy

Ledger is designed around configurable policies that define which declared capabilities are acceptable.

Depending on the policy, capability changes can be:

- **Allowed:** The capability is permitted.
- **Warned:** The capability requires developer attention.
- **Denied:** The capability violates the configured policy.

Policies can also define how unknown or unclassified interfaces are handled.

This makes it possible to establish different capability requirements for different components and development environments.

---

## Project Architecture

The planned Rust workspace separates the main responsibilities into distinct components:

| Crate           | Responsibility                                                 |
| --------------- | -------------------------------------------------------------- |
| `ledger-core`   | Component parsing, import extraction, and capability manifests |
| `ledger-reach`  | Supplementary call-graph and reachability analysis             |
| `ledger-policy` | Capability comparison and policy evaluation                    |
| `ledger-cli`    | Command-line interface and user interaction                    |
| `ledger-eval`   | Testing, benchmarking, and evaluation tooling                  |

These represent the intended architectural boundaries and are subject to change as development progresses.

---

## Project Website

This repository also contains the Ledger project website, built to introduce the tool, explain its security model, and provide technical documentation.

The website includes:

- Project landing page and overview.
- Explanation of the problem Ledger addresses.
- Interactive workflow and architecture presentation.
- Example capability comparison.
- Technical documentation and guides.
- Project updates and blog section.

### Website Technology Stack

- **React 19** — Component-based user interface.
- **Vite 8** — Development server and build tooling.
- **Tailwind CSS 4** — Styling and responsive layouts.
- **React Router 7** — Client-side routing.
- **Framer Motion** — UI animations.
- **Lucide React** — Interface icons.

---

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Whispers91/Wasm-Website.git
```

Navigate into the project directory:

```bash
cd Wasm-Website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The development server will open the website in your browser.

### Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts the development server     |
| `npm run build`   | Builds the website for production |
| `npm run preview` | Previews the production build     |
| `npm run lint`    | Runs ESLint                       |

---

## Project Status

Ledger is an ongoing development project.

The project is being developed around a Rust-based analysis architecture, with the website serving as its public-facing introduction and documentation platform.

Implementation, testing, and evaluation of the analyzer will progress alongside the development of its architecture and security model.

---

## Core Objective

Ledger aims to make WebAssembly component capability changes explicit, understandable, and enforceable.

By comparing declared host capabilities across releases and evaluating changes against security policies, Ledger seeks to give developers better visibility into what their components request from the host environment before those changes reach production.

**Know what changed. Understand what it can access. Decide what gets approved.**
