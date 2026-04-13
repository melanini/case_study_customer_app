# Unity "Handled It" Modelling Data Document

This document is the source of truth for tool calculations and the finance-team leave-behind.

## Section 1: Assumption Registry

### Market

1. **Eligible Policyholder Base**
   - Default: 100,000
   - Range: 10,000-500,000 (step 10,000)
   - Source/Rationale: Unity target geography combined home + motor policyholders.
   - Validation: Pilot invitation base and actual reachable population.

2. **Year 1 Conversion Rate**
   - Default: 8.0%
   - Range: 2.0%-25.0% (step 0.5pp)
   - Source/Rationale: Early embedded-service benchmarks (5-12%).
   - Validation: Month 1 pilot opt-in.

3. **Year 2 Conversion Rate**
   - Default: 15.0%
   - Range: 5.0%-35.0% (step 0.5pp)
   - Source/Rationale: Word-of-mouth + active marketing assumption.
   - Validation: Cohort trend analysis over pilot and post-pilot rollout.

4. **Year 3 Conversion Rate**
   - Default: 22.0%
   - Range: 8.0%-45.0% (step 0.5pp)
   - Source/Rationale: Comparable products reach 20-30% in 36 months.
   - Validation: Market rollout cohort trend and benchmark refresh.

5. **Monthly Churn Rate**
   - Default: 1.2%
   - Range: 0.5%-5.0% (step 0.1pp)
   - Source: SC-01, SC-05.
   - Sensitivity: Above 3.5% model becomes marginal.
   - Validation: 500-subscriber 90-day pilot cancellations.

### Pricing and Revenue

6. **Monthly Subscription Price**
   - Default: EUR 32
   - Range: EUR 20-EUR 55

7. **Claims Avoidance Factor**
   - Default: 100%
   - Range: 25%-150%
   - Source: SC-02.
   - Sensitivity: Below 40% model becomes marginal.

8. **Retention Value Factor**
   - Default: 100%
   - Range: 25%-150%

9. **Cross-sell Uplift Factor**
   - Default: 100%
   - Range: 0%-150%
   - Source: SC-06.

10. **B2B Intelligence Revenue Per Exchange Member (annual)**
    - Default: EUR 85
    - Range: EUR 0-EUR 200 (step EUR 5)
    - Source: SC-04.

### Operating Costs

11. **Average Trades Intervention Cost**
    - Default: EUR 180
    - Range: EUR 80-EUR 400

12. **Interventions Per Subscriber Per Year**
    - Default: 1.4
    - Range: 0.5-4.0

13. **Wellbeing Redemption Rate**
    - Default: 22%
    - Range: 5%-50%

14. **Monthly Platform Cost Per Subscriber**
    - Default: EUR 3.50
    - Range: EUR 1.00-EUR 8.00

15. **Monthly Customer Service Cost Per Subscriber**
    - Default: EUR 4.00
    - Range: EUR 2.00-EUR 8.00

### Build Investment

16. **Technology and IoT Integration**
    - Default: EUR 4,200,000
    - Range: EUR 1,000,000-EUR 8,000,000

17. **Reskilling Programme**
    - Default: EUR 1,800,000
    - Range: EUR 500,000-EUR 4,000,000
    - Source: SC-07.

18. **Partner Network Build**
    - Default: EUR 800,000
    - Range: EUR 200,000-EUR 2,000,000

### Model Constants

- Base claims avoidance value: EUR 30.42/subscriber/month
- Base retention value: EUR 8.00/subscriber/month
- Base cross-sell value: EUR 3.12/subscriber/month
- Exchange opt-in rate for B2B monetisation: 45%
- Wellbeing session cost: EUR 65
- Wellbeing sessions per year: 3
- Nudge system cost: EUR 2.50/subscriber/month
- Standard policyholder anchors: EUR 1,200 value and 14% annual churn

## Section 2: Calculation Logic

### Subscriber Count

Plain English:
- Each month equals prior month plus new adds minus churn.
- Year 1 has acquisition ramp (M1-3 40%, M4-6 70%, M7+ 100%).
- Years 2 and 3 run at 100% monthly pace.

Formula:

- `S(m) = S(m-1) + A(m) - C(m)`
- `A(m) = base x (annual_conversion_year(m) / 12) x ramp(m)`
- `C(m) = S(m-1) x monthly_churn`

Where:
- `year(m) = 1 for m 1-12, 2 for 13-24, 3 for 25-36`
- `ramp(m) = 0.40 for months 1-3; 0.70 for 4-6; 1.00 otherwise`

### Monthly Revenue Per Subscriber

`V(s,m) = P + (CA x CF) + (RV x RF) + (CS x XF) + B2B(m)`

- `B2B(m) = 0` for `m < 13`
- `B2B(m) = (B2B_annual x 0.45) / 12` for `m >= 13`

### Monthly Cost Per Subscriber

`C(s) = (INT_cost x INT_freq / 12) + (WB_cost x WB_redemption x WB_sessions / 12) + PLAT + SVC + NUDGE`

### Net Monthly Contribution

- `NMC(m) = S(m) x (V(s,m) - C(s))`
- `CNMC(m) = sum(NMC(1..m))`

### Payback Period

- First month `m` where `CNMC(m) > I_total`
- `I_total = tech + reskilling + partner`

### 3-Year EBITDA

- `3y_revenue = sum(all revenue components months 1..36)`
- `3y_costs = sum(all operating cost components months 1..36)`
- `gross_contribution = 3y_revenue - 3y_costs`
- `net_ebitda_3y = gross_contribution - I_total`

### Break-even Conversion

- Binary search Year 1 conversion in `[1%, 25%]`.
- Hold all other assumptions constant.
- Target root where `net_ebitda_3y ~= 0`.
- Display to one decimal place.
- If no root exists in range, return `>25%`.

### Customer Lifetime Value

- `LTV = (V - C) x (1 / monthly_churn)`
- `Standard_LTV = 1200 x (1 / (0.14 / 12))`
- `Uplift = LTV / Standard_LTV`

## Section 3: Source Notes

- **SC-01**: Bain Insurance Loyalty Report 2023 (3.1% monthly add-on churn)
- **SC-02**: ABI Claims Data 2022 + Swiss Re 2023 (water damage cost differential)
- **SC-03**: HomeServe + Domestic & General public filings (penetration in 36 months)
- **SC-04**: Verisk and LexisNexis comparable pricing (B2B data licensing)
- **SC-05**: Bain/Satmetrix NPS-churn relationship
- **SC-06**: McKinsey Embedded Insurance Opportunity 2023 (cross-sell uplift)
- **SC-07**: IKEA sustainability report and public statements (reskilling ROI precedent)

## Section 4: Pilot Validation Plan (90 days)

| Assumption | Validation method | Timeline |
|---|---|---|
| Monthly churn | Track cancellation requests in 500-subscriber pilot | Months 1-3 |
| Claims avoidance value | Compare intervention outcomes to historical claims cost | Months 1-3 |
| Intervention frequency | Measure interventions per subscriber in pilot | Months 1-3 |
| Conversion rate | Measure opt-in rate from invited policyholders | Month 1 |
| Wellbeing redemption | Track session bookings | Months 1-3 |
| Trades partner quality | Post-intervention CSAT (target 4.6+) | Months 1-3 |
| Exchange opt-in | Measure data-sharing opt-in | Month 2 |

## Section 5: Scenario Presets

### Base Case (locked defaults)

- Eligible base 100,000
- Conversion Y1/Y2/Y3: 8% / 15% / 22%
- Monthly churn 1.2%
- Subscription EUR 32
- Claims/Retention/Cross-sell factors: 100% / 100% / 100%
- B2B annual EUR 85
- Avg intervention cost EUR 180
- Interventions per year 1.4
- Wellbeing redemption 22%
- Platform EUR 3.50
- Service EUR 4.00
- Investments: Tech EUR 4.2M, Reskilling EUR 1.8M, Partner EUR 0.8M

### Conservative Case

- Y1 conversion 5%
- Y3 conversion 14%
- Churn 2.1%
- Claims factor 60%
- B2B EUR 0
- Avg intervention cost EUR 240
- Interventions/year 1.8
- Expected: EBITDA positive by Year 3, payback near month 31

### Upside Case

- Y1 conversion 12%
- Y3 conversion 30%
- Churn 0.8%
- Claims factor 130%
- B2B annual EUR 120
- Expected: EBITDA around EUR 22M, payback near month 16

## Section 6: Important Limitations

This model is a strategic planning tool, not a financial forecast.

Do not use it to:
- Set divisional revenue targets
- Commit investor projections
- Finalise headcount plans

Use it to:
- Test whether the investment thesis is directionally sound
- Identify assumptions requiring validation
- Design pilot data collection and decision gates

Every assumption is a hypothesis until pilot-validated. The most critical viability driver is monthly churn.
