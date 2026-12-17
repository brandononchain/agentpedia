---
name: risk-metrics-calculation
description: >-
  Computes the mean, standard deviation, and maximum drawdown of a return
  series the user pastes, and leaves VaR or Sharpe unknown until the missing
  assumption is supplied. Use when the user asks for portfolio risk metrics
  from numbers already in hand.
license: MIT
metadata:
  category: trading
  subshelf: risk
  tags: risk, metrics, calculation, trading
  added: "2026-12-15"
  featured: false
  source: import
  author: Seth Hobson
  authorUrl: "https://github.com/wshobson"
  authorKind: person
  curator: Brandon
  upstream: wshobson/agents
  upstreamCommit: ec7a90c03fcb6a453bf79e14de611b23d04c1c53
  upstreamPath: plugins/quantitative-trading/skills/risk-metrics-calculation/SKILL.md
  upstreamLicense: MIT
  copyright: Copyright (c) 2024 Seth Hobson
---

# Risk metrics calculation

Do this one job: risk figures from a pasted return series. Adapted from `wshobson/agents` at commit `ec7a90c03fcb` (MIT). Copyright (c) 2024 Seth Hobson.

## Steps

1. Confirm the series is period returns the user already computed, in order, and the period length. If they pasted prices, stop and ask for returns. Do not fetch a price.
2. Report the count, the mean (sum divided by count), the sample standard deviation (divide the squared deviations by count minus one), the worst single return, and the maximum drawdown of a wealth index that starts at 1 and compounds the returns in order.
3. Compute Sharpe only when the user supplied a risk-free rate for the same period: (mean minus that rate) divided by the sample standard deviation. Otherwise label Sharpe unknown.
4. For VaR or CVaR, use a historical percentile of the pasted returns at the confidence level the user named. Do not assume a normal distribution. If the series has fewer than 30 observations, label VaR and CVaR unknown because the sample is short, and still report the mean, the standard deviation, and the drawdown.
5. Validate by recomputing the mean from the sum and the count. State the period and the sample size beside every figure. Do not recommend a position or a limit.

## Example

User: Daily returns already computed: -0.02, 0.01, 0.03, -0.04. No risk-free rate. Asked for Sharpe and max drawdown.

Agent: Count 4. Mean -0.005. Sample standard deviation from the four deviations around that mean. Wealth path 0.9800, 0.9898, 1.0195, 0.9787, so max drawdown is about 0.040 from the peak of 1.0195. Sharpe unknown, no risk-free rate. VaR unknown, fewer than 30 observations. No order.

## Boundaries

Do not assume normality, invent a volatility, or place an order. A short sample stays labeled short. Stress cases the user did not paste stay unknown.
