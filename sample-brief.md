# Pool Sentinel ? evidence brief
Mode: DEMO
Captured: 2026-12-03T12:05:00Z
Source: synthetic-fixture
SHA-256: c353bdf044cc2d656a04b18230f0564a57c011270f062ccaefe6041674ab41c8

This is an observation report, not a recommendation.

## DEMO-A / SOL
Status: urgent
Liquidity: 31000 USD; 24h volume: 420000 USD
- Reported liquidity is below the $50,000 review threshold. [reserve_in_usd]
- Liquidity fell 65.6% since the previous observation. [reserve_in_usd, previous.reserve_in_usd]
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
Synthetic example; no real pool link.

## DEMO-B / USDC
Status: review
Liquidity: 24000 USD; 24h volume: 390000 USD
- Reported liquidity is below the $50,000 review threshold. [reserve_in_usd]
- Reported 24-hour price move is 42.0%. [price_change_percentage.h24]
- Pool is less than 24 hours old. [pool_created_at]
- 24-hour volume exceeds 10 times current liquidity; investigate context. [volume_usd.h24, reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
Synthetic example; no real pool link.

## DEMO-D / USDC
Status: unknown
Liquidity: unknown USD; 24h volume: 9800 USD
- Liquidity unavailable; depth cannot be assessed. [reserve_in_usd]
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
Synthetic example; no real pool link.

## DEMO-C / SOL
Status: observed
Liquidity: 650000 USD; 24h volume: 1400000 USD
Not checked: mint authority, freeze authority, holder concentration, liquidity lock verification
Synthetic example; no real pool link.

## Limits
- Rule-based monitoring prototype; no LLM is connected.
- Trending-pool samples do not cover all Solana pools.
- No alert means no configured threshold crossed; it does not mean safe.
- Security attributes are not inferred from price or liquidity.