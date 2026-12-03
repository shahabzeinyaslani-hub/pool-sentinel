# Pool Sentinel ? evidence brief
Mode: RECORDED
Captured: 2026-12-03T12:27:36.794Z
Source: https://api.geckoterminal.com/api/v2/networks/solana/trending_pools
SHA-256: 23a96e9692f8018667972e25069d8b8d3b68e91eed2d17b6f537c723e5d8579c

This is an observation report, not a recommendation.

## CLAUDIA / SOL
Status: review
Liquidity: 452503.0408 USD; 24h volume: 2820476.87713362 USD
- Reported 24-hour price move is -38.1%. [price_change_percentage.h24]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/Fe7bpDYCs74GqiCUF14HwgUMToPKV1d9mDYVX5BTohFr

## Jellykit / SOL
Status: review
Liquidity: 34438.1023 USD; 24h volume: 2977673.17881791 USD
- Reported liquidity is below the $50,000 review threshold. [reserve_in_usd]
- Reported 24-hour price move is -85.9%. [price_change_percentage.h24]
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/uGJxymSRLaYrFMk2PKM4x9Q2oCFmYt3cKaQDvtcjwBU

## PQC / SOL
Status: review
Liquidity: 69041.7083 USD; 24h volume: 2109372.68404648 USD
- Reported 24-hour price move is 1074.4%. [price_change_percentage.h24]
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/6qUUCwD9fyRafora8XVmdApQBxCkbUiZTMkcYD47rWsS

## STONK / SOL
Status: review
Liquidity: 517525.5603 USD; 24h volume: 10621350.5538485 USD
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/zxTpi4BtaWX3mgdAPoezkMD1hxx8CdeCfrqXMWvSCLX

## Warren / BRK.Bx
Status: review
Liquidity: 65125.9307 USD; 24h volume: 2230388.73821037 USD
- Reported 24-hour price move is -42.7%. [price_change_percentage.h24]
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/3xwCGDWimy9xYBiWBbjwfhsSMsVbVdGMFeapBBbve391

## SI / NVDAx
Status: observed
Liquidity: 517534.6002 USD; 24h volume: 1592748.72199654 USD
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
https://www.geckoterminal.com/solana/pools/B4VFURUHHzyt8YzBGBV9jiarBvjh1EbMAbRNBnNqaxUD

## Limits
- Rule-based monitoring prototype; no LLM is connected.
- Trending-pool samples do not cover all Solana pools.
- No alert means no configured threshold crossed; it does not mean safe.
- Security attributes are not inferred from price or liquidity.
- Six of twenty pools extracted from the visible JSON response in a browser. Fields not used by this prototype were omitted. Hashes refer to this extracted payload, not the full HTTP response.