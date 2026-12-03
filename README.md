# Pool Sentinel - prototype 0.3

A read-only Solana pool observation dashboard with transparent thresholds,
source timestamps, evidence hashes and alert history. Built from 3 December
2026 using AI-assisted development. This is a rule-based prototype, not a
connected language-model agent or a trading system.

## Online demo

https://shahabzeinyaslani-hub.github.io/pool-sentinel/

The initial view contains 20 real pool observations collected through the
authenticated CoinGecko Pro API on 3 December 2026 at 13:27:52 UTC. It is
labelled **RECORDED MARKET SNAPSHOT**, not live. Click **Load current public
data** for a fresh, key-free GeckoTerminal observation. That browser flow,
search and evidence expansion were verified on the deployed site.

Public refresh is manual and limited to one attempt per minute. A tab keeps
its report and event history in memory; reloading returns to the bundled
snapshot. No private API key is included in frontend code.

## Verified official integration

The repository owner authorized storing the Analyst key as an encrypted
repository Actions secret named `COINGECKO_API_KEY`. The workflow
[Verify official CoinGecko data](https://github.com/shahabzeinyaslani-hub/pool-sentinel/actions/runs/47115939821)
successfully fetched 20 Solana pool observations from:

`https://pro-api.coingecko.com/api/v3/onchain/networks/solana/trending_pools`

The key is supplied only in the `x-cg-pro-api-key` request header. The
manual workflow has read-only repository permissions and does not make
trades, sign wallet transactions or commit data automatically. It exports
whitelisted public market fields as an artifact and in a marked log line.
Hashes cover that field projection, not the complete upstream response.
Artifacts expire after seven days; workflow logs follow repository retention.

Complimentary Analyst access ends on 31 December 2026. Do not put the key
in frontend code, source files, screenshots or public repository content.

## Run locally

Node.js 22 or later; no package installation is required.

```
node --test
node export-demo.mjs
node build-web.mjs
node server.mjs
```

Open http://127.0.0.1:8787 for the local synthetic demo.
`preview.html` is a separate synthetic liquidity-drop scenario.
`recorded-preview.html` is the official recorded-market example.
GitHub Pages serves the generated static `docs/` directory.

For authenticated local collection, copy `.env.example` to `.env`,
set `LIVE=1`, `COINGECKO_PLAN=pro` and your private key, then run:

```
node --env-file=.env server.mjs
```

The local server keeps the key server-side and binds only to localhost.
Direct external DNS from the original build environment was unavailable;
authenticated collection was instead verified on GitHub's runner.

## How CoinGecko and Solana are used

CoinGecko's Solana trending-pool data supplies reserve liquidity, 24-hour
volume, price changes, creation timestamps and pool identities. These
measurements drive observations and source-linked reports. Pool identities
link to GeckoTerminal's Solana pages. CoinGecko / GeckoTerminal attribution
appears in the interface. Trending pools are a sample, not the whole chain.

## Rules and history

Defaults in `thresholds.json`:
- Reported liquidity below USD 50,000: review.
- Liquidity decline of at least 20% against the same source/mode within the
  previous 30 minutes: urgent observation.
- Absolute reported 24-hour price change of at least 30%: review.
- Pool age below 24 hours: review.
- 24-hour volume/current liquidity above 10: investigate context.

These thresholds are illustrative, not validated predictions. Missing
liquidity is not treated as zero. Security attributes, including authorities,
holder concentration and liquidity locks, remain unverified. No alert does
not mean safe; high turnover is not a finding of fraud.

The local collector polls every 300 seconds by default. Raw observations are
saved under `data/` by hash. Live restart recovery verifies saved evidence.
The last 1,000 opened/threshold-cleared events are retained; repeated alerts
do not generate duplicate opened events. Leaving the trending sample never
establishes recovery. Local raw-data retention is manual.

## Validation and submission status

18 local tests pass, covering missing data, time bounds, source/mode
separation, history, private-header handling, stripped nonmarket fields,
restart recovery and browser/server analyzer parity, including Windows CRLF
input. The same test suite passed on Windows and Linux in GitHub Actions.
The official API verification workflow also passed.

Public repository, hosted demo, Superteam profile and API access are ready.
Competition submission was completed by the owner on 3 December 2026; Superteam displayed **Submission Received!**. Three genuine screenshots and a 45-second captioned video are available.
The video is an illustrated walkthrough of real application captures, without audio.
The video is publicly published on X. The owner completed final submission on 3 December 2026 and Superteam confirmed receipt. Receipt is not an award decision. No customer, income or competition win is claimed.

Track reviewed:
https://superteam.fun/earn/listing/long-tail-analytics-data-and-media-with-coingecko-data/

MIT license.

## Video walkthrough

[Public X demo video](https://x.com/SHAHABZASLANI/status/2128486284729766217)

[Play the 45-second walkthrough](https://shahabzeinyaslani-hub.github.io/pool-sentinel/demo.html)

[Download MP4](docs/video/Pool-Sentinel-Walkthrough.mp4). Encoded as H.264, 1280 x 820, 24 fps, 45 seconds. Generated reproducibly by the Build walkthrough video workflow. No private credentials appear in the captures.

## Genuine application screenshots

Captured from the deployed application on 3 December 2026. These are actual UI captures, not mock-ups. The walkthrough video uses these still captures and captions; it is not a continuous screen recording.

### Recorded official market snapshot
![Recorded dashboard](docs/screenshots/01-dashboard.jpg)

### Expanded source evidence
![Pool evidence](docs/screenshots/02-evidence.jpg)

### Successful public live refresh
![Live refresh](docs/screenshots/03-live.jpg)
