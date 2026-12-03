# Pool Sentinel - prototype 0.3

A read-only Solana pool monitor with raw-evidence hashes, explicit missing
checks and time-bounded liquidity comparisons. Built on 3 December 2026.
This is a working rule-based prototype, not a submitted competition entry,
not a connected LLM agent, and not a revenue-generating service.


## Online demo and verified status

https://shahabzeinyaslani-hub.github.io/pool-sentinel/

The hosted dashboard starts with a labelled recorded snapshot. Click
**Load current public data** to fetch the public GeckoTerminal endpoint.
Browser collection was verified on 3 December 2026 at 12:52 UTC: 20 real
Solana pools were loaded, with source, timestamp and SHA-256 displayed.
Search and evidence expansion were checked in the deployed interface.
Public refresh is manual, rate-limited to one attempt per minute; observations
and events remain in memory for that browser tab. No private API key is used
or stored by the public demo. Authenticated CoinGecko collection is still
pending and must be verified before claiming competition readiness.

The static site is built with `node export-demo.mjs` and
`node build-web.mjs`; GitHub Pages serves `docs/`. The generated browser
analyzer is tested against the server analyzer, including Windows CRLF
input. All 16 tests pass on GitHub Actions on Windows and Linux.

## Run without an account

Requires Node.js 22 or later. No package installation is needed.

```
node --test
node export-demo.mjs
node server.mjs
```

Open http://127.0.0.1:8787. Default data is visibly SYNTHETIC. For the second
synthetic observation and the liquidity-drop example use preview.html,
which opens directly in a browser without a server.

`recorded-preview.html` is a separate real-data example: six pools extracted
from a 20-pool GeckoTerminal JSON response visible in a browser on
3 December 2026 at 12:27:36 UTC. The extraction and provenance are stored in
`recorded-snapshot.json`. It is labelled RECORDED MARKET SNAPSHOT and never
claims to refresh. Its hash covers extracted fields, not the complete HTTP
response. The fixture preview remains separate from this real-data file.

## Live collection

Create `.env` from `.env.example`, put your own CoinGecko key there and use:

```
node --env-file=.env server.mjs
```

Demo and Pro use different URLs and header names; match the plan to your key.
Pro supports the complimentary hackathon Analyst key. Endpoint access is
subject to your account's plan. Errors do not silently substitute demo data.
The server listens only on localhost, never sends the key to the browser,
and keeps API authentication in headers. Do not commit `.env`.

For key-free public GeckoTerminal access set `COINGECKO_PLAN=public` and
`LIVE=1`. This selects `https://api.geckoterminal.com/api/v2/networks/solana/trending_pools`
and sends no API key. Browser access to this endpoint was verified; the
automated server connection remains unverified due to DNS restrictions in
the build environment. The CoinGecko-specific integration still needs a key
and an end-to-end live check before a CoinGecko competition submission.

The monitor collects every 300 seconds by default. `POLL_SECONDS` must be
at least 30. Keep the process running for monitoring. Refresh view reloads
the last report; it does not trigger another upstream call. If a fetch fails,
the dashboard shows the error and retains the last successful observation.
An observation older than 10 minutes is visibly stale.

Raw responses are saved by SHA-256 in `data/`. A report is committed after
the raw response has been saved. `state.json` atomically saves report and
the last 1,000 alert transitions. Live restarts restore matching-source state
only when its raw-response hash verifies. Comparisons still expire after
30 minutes. Demo restarts reset the fixture sequence. Data retention for raw
responses is manual. No external notifications, wallets, trades or paid services.

`/api/history` exports opened and threshold-cleared events. Repeated alerts
do not create duplicate opened events. Leaving a trending sample never
claims recovery. Edit `thresholds.json` and restart to change thresholds;
the report records the actual threshold configuration. State is private to
localhost; the server exposes only the named read-only routes.

## How CoinGecko is used

Core input is CoinGecko's Solana trending-pools response, fetched from
`/api/v3/onchain/networks/solana/trending_pools`. Reserve, 24-hour volume,
24-hour price change and creation time drive the observations. Every report
records endpoint, capture time and raw-response hash. CoinGecko attribution
appears in the interface. Trending results are a sample, not the entire chain.

Sources checked 3 December 2026:
- https://www.coingecko.com/learn/stream-real-time-crypto-prices-python
- https://docs.coingecko.com/reference/pools-addresses
- https://superteam.fun/earn/listing/long-tail-ai-agents-with-coingecko-data/

## How Solana is used

The collector reads Solana onchain DEX pool data through CoinGecko, uses
pool identities for comparisons, and links to each pool on GeckoTerminal.
No Solana wallet or transaction is needed for the monitoring functionality.

## Rules and interpretation

- Liquidity below USD 50,000: review.
- A fall of at least 20% against the same source/mode in the last 30 minutes:
  urgent observation. A restart, nonincreasing time or older snapshot is not
  compared. A missing measurement is never interpreted as a collapse.
- Absolute reported 24-hour price move at least 30%: review.
- Pool age below 24 hours: review.
- 24-hour volume/current liquidity above 10: investigate context, not a
  claim of manipulation.

Thresholds are illustrative and not validated predictions. Security fields
are explicitly unknown. An absence of alerts never establishes safety.
The current engine uses deterministic rules, not AI-generated analysis.

## Validation and remaining work

Local tests cover evidence integrity, missing data, snapshot time boundaries,
mode separation, alert transitions, configurable thresholds, deduplication
and invalid creation times. HTTP smoke checks cover report, UI source, history
and export. Live responses were tested with a mocked upstream; public market
data was independently inspected in the browser. Direct live integration is
NOT verified: the build environment cannot resolve external API hosts, and
no API key was supplied. Browser automation could not reach the local server,
the deployed static UI has since been visually checked with real public data. The local backend remains unverified against a live authenticated account.

Before a competition submission:
1. Obtain and test CoinGecko API access, including an actual live response.
2. Review the Analytics track as the fit for this rule-based monitor; if
   choosing AI Agents instead, add a genuine grounded reasoning/planning
   component. Never present the current rule engine as an LLM agent.
3. Improve coverage beyond trending pools and add actual security endpoints.
4. Deploy, capture 2-4 real screenshots and record a demo of up to 3 minutes.
5. Complete the Superteam profile and submit through the owner's account.

The hackathon page lists a build window of 1-15 December and results on
22 December 2026. Track cash prizes are 3,000 / 2,000 / 1,250 USDC for the
top three; API subscription awards are not cash. No prize is guaranteed.
Repository: https://github.com/shahabzeinyaslani-hub/pool-sentinel

The GitHub repository has been created. No competition entry has been sent
and no money has been spent. GitHub Actions runs the local test suite on
Windows and Linux when code is pushed.
