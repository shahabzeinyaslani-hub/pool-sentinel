# Pool Sentinel ? submission draft, not submitted

Suggested category: Analytics, subject to checking that track's complete
requirements. AI Agents is not claimed: this prototype is deterministic.

## Problem
An operator following Solana pools needs to distinguish measured changes,
unverified security attributes and stale observations. A dramatic price move
is not sufficient evidence of either an opportunity or fraud.

## What the prototype does
The collector samples Solana trending pools, evaluates explicit thresholds,
compares liquidity with a recent compatible observation and records alert
transitions. Reports carry the source endpoint, timestamp, thresholds and a
SHA-256 of the saved observation. Unknown security properties stay unknown.
The UI filters observations and exports an evidence brief.

## Data and status
CoinGecko Demo/Pro integration is implemented, with keys kept server-side,
but it has not been tested against a real authenticated account. The public
GeckoTerminal endpoint was verified in a browser; six extracted observations
are bundled as a clearly labelled static example. Server-side live collection
remains unverified because this environment cannot resolve external hosts.

## Original work
Core analysis, server, persistence, interface and tests were created for this
project from 3 December 2026. Development used an AI assistant. No third-party
application template is included. License: MIT.

## Required before submitting
- Confirm Analytics track requirements and eligibility.
- Supply an owner-controlled GitHub and Superteam profile.
- Verify actual CoinGecko data collection with authorized API access.
- Publish a working app/repository, capture genuine screenshots, and record
  a demo under three minutes.
- Replace every missing URL with a verified public URL.

No deployment, customer, sale, prize or financial return is claimed.

## Demo outline (under three minutes)
0:00?0:20: Explain the observation problem and show the data mode badge.
0:20?0:55: Filter a real recorded observation, inspect source and timestamp.
0:55?1:25: Show the synthetic liquidity-drop scenario, labelled as a fixture.
1:25?1:55: Inspect raw evidence hash, missing checks and alert activity.
1:55?2:20: Export a brief and show custom thresholds.
2:20?2:50: Demonstrate verified live collection only after that works;
otherwise state explicitly that this segment is pending.
