# NetBackup AI Sentinel

**Explainable incident correlation for enterprise backup operations.**

A browser-based proof of concept from my personal **NetBackup AI Ops** research, designed to turn synthetic diagnostic evidence into a probable cause, supporting signals and recommended verification steps.

> **v0.1 — demonstration only.** The current engine is deterministic and rule-based, not a trained machine-learning model or generative AI. No production system is connected.

## Try the prototype

1. Download or clone this repository.
2. Open `index.html` in a modern browser. No server, build step, API key or NetBackup installation is required.
3. Select a demo incident, or paste one of the synthetic logs from `scenarios.json`.
4. Select **Run correlation**, review the evidence and export the diagnostic report if appropriate.

The prototype processes text in the browser; it does not transmit logs to a server or execute commands.

## Supported illustrative incidents

| Status | Signals demonstrated | Suggested investigation |
| --- | --- | --- |
| 48 | Client name cannot be resolved | Policy identity and name service |
| 25 | Socket connection failure/timeout | Client/server path and required services |
| 129 | Disk storage unit capacity exhausted | Storage unit, disk pool and usable space |

Checks are deliberately conservative: a healthy DNS signal alone cannot create a diagnosis; a single failure signal requires additional evidence; several matching incident categories are flagged for separation and review.

## Architecture

```text
Synthetic log or demo incident
           │
           ▼
   Input normalization
           │
           ▼
  Explainable signal matching
           │
           ▼
  Evidence correlation / ambiguity check
           │
           ▼
  Hypothesis + supporting evidence
           │
           ▼
  Recommended verification / report
           │
           ▼
      Human validation
```

## Repository structure

| File | Purpose |
| --- | --- |
| `index.html` | Self-contained responsive interface, scenarios and rule engine |
| `scenarios.json` | Three fictitious, reproducible examples with expected status codes |
| `test_rules.cjs` | Node.js regression tests for correlation and report logic |
| `README.md` | Documentation, architecture and usage |

## Run the tests

Node.js 18+; no npm dependencies.

```bash
node test_rules.cjs
```

The nine local regression cases cover the three supported incidents, unsupported input, healthy DNS without failure evidence, a single failure signal, mixed incidents, HTML escaping and fixture consistency. These tests exercise the JavaScript logic with a minimal mocked DOM. They do **not** establish production accuracy, end-to-end browser compatibility or NetBackup integration.

## Technical references

- [Status 48 — NetBackup status-code reference (11.0.0.1)](https://www.veritas.com/content/support/en_US/doc/44037985-170122597-0/v15097584-170122597)
- [Status 25 — NetBackup status-code reference (8.2)](https://www.veritas.com/content/support/en_US/doc/44037985-133388485-0/v15097174-133388485)
- [Status 129 — NetBackup status-code reference (8.3)](https://origin-www.veritas.com/content/support/en_US/doc/44037985-138900706-0/v15098829-138900706)

Consult the documentation and procedures appropriate to the installed NetBackup release before running any suggested verification. The links document the underlying status meanings; they do not validate the prototype against those releases.

## Safety and scope

- Synthetic data and fictional infrastructure identifiers only.
- This is diagnostic assistance, not an autonomous remediation engine.
- A matching rule is a hypothesis, not confirmed root cause.
- Any production action requires authorized operator review and the applicable change-control process.
- No affiliated vendor endorsement is implied. NetBackup is referenced for interoperability and educational demonstration.

## Research roadmap

Potential future directions: structured evidence ingestion, support for more incident categories, historical feedback and separately evaluated non-generative ML.

**Author:** Zakaria Benghezal · [LinkedIn](https://linkedin.com/in/zakaria-benghezal-472890100) · [GitHub profile](https://github.com/Benghezalzakaria)
