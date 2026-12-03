# Pool Sentinel — submitted 3 December 2026

Track: Analytics, Data & Media with CoinGecko Data.
Deadline: 15 December 2026, 23:59 UTC.

## Public links
- App: https://shahabzeinyaslani-hub.github.io/pool-sentinel/
- Repository: https://github.com/shahabzeinyaslani-hub/pool-sentinel
- Builder: @SHAHABZASLANI
- Video file and player: https://shahabzeinyaslani-hub.github.io/pool-sentinel/demo.html
- Public X video: https://x.com/SHAHABZASLANI/status/2128486284729766217

## Project name and one-line pitch
Pool Sentinel — an evidence-first Solana pool monitor that turns liquidity, volume and price changes into explainable research alerts.

## What role does CoinGecko API play?
CoinGecko onchain pool data drives the analysis. An authenticated server-side GitHub Actions workflow retrieved 20 Solana trending pools from the Pro API on 3 December 2026 at 13:27:52 UTC. The public dashboard bundles that explicitly dated snapshot. The browser can also request fresh public GeckoTerminal data. Each analysis shows its source, capture time, projected-payload SHA-256 and rule evidence. API keys stay in GitHub Secrets and server-side headers.

Verification run: https://github.com/shahabzeinyaslani-hub/pool-sentinel/actions/runs/47115939821

## How does the project use Solana?
The tool analyses Solana DEX pool addresses and onchain market data: reported liquidity, 24-hour volume, price changes and pool creation age. Pool evidence links to GeckoTerminal. It is read-only and does not connect wallets, sign transactions or execute trades.

## Team members
@SHAHABZASLANI

## API feedback
The onchain pool endpoint made it straightforward to build source-linked analysis. Keeping authenticated collection separate from the static public dashboard helped protect the key and label data freshness accurately.

## Original work and limits
Built from 3 December 2026 during the hackathon, with an AI coding assistant. Original analyzer, persistence, interface and tests; MIT license. Deterministic rules, not an LLM. Eighteen automated tests cover analysis, history, server behavior and official-data collection. Alerts identify conditions for further research; they do not establish token safety. Missing security checks remain unknown. No customer, sale, prize or financial return is claimed.

## Demo recording script (about 2 minutes)
- 0:00–0:15: Show the working dashboard. “Pool Sentinel helps a researcher inspect Solana pool conditions with evidence rather than a safety score.”
- 0:15–0:35: Point to the recorded-data badge, source and capture time. “This bundled sample is an authenticated CoinGecko observation from 3 December. Recorded data is labelled explicitly.”
- 0:35–1:00: Filter a pool and expand its evidence. Explain the actual triggered rule, reported liquidity, volume and price change. Do not imply a historical drop unless a compatible previous observation exists.
- 1:00–1:20: Point to unknown security attributes. “These market observations cannot establish mint authority, holder concentration or locked liquidity.”
- 1:20–1:40: Click Load current public data and show the resulting mode/time only if the request succeeds. If it fails, show the error honestly and retain the recorded-data explanation.
- 1:40–1:55: Export the evidence brief. Show source links and the projected-payload hash.
- 1:55–2:10: Show the repository, official-data verification run and test instructions. Close with intended users: researchers following changing Solana pool conditions.

## Remaining before submission
- DONE: three genuine application screenshots are in README.
- DONE: a 45-second H.264 illustrated walkthrough from those captures is in docs/video, with a public player.
- DONE: video and introduction published on X with explicit owner approval.
- DONE: real video URL and tweet link added to the prepared form.
- DONE: owner completed final prize-entry submission on 3 December 2026. Superteam displayed “Submission Received!”. This confirms receipt, not eligibility adjudication or a prize.
