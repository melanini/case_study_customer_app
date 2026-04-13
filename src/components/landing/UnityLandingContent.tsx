import Link from "next/link";

export function UnityLandingContent() {
  return (
    <>
      <nav>
        <div className="nav-logo">
          Unity <span>&quot;Handled It&quot;</span>
        </div>
        <ul className="nav-links">
          <li>
            <a href="#problem">The Case</a>
          </li>
          <li>
            <a href="#psychology">Psychology</a>
          </li>
          <li>
            <a href="#how">How It Works</a>
          </li>
          <li>
            <a href="#financials">Financials</a>
          </li>
          <li>
            <a href="#tiers">Model</a>
          </li>
          <li>
            <Link href="/home" className="btn-demo">
              See Demo ↗
            </Link>
          </li>
        </ul>
      </nav>

      <div className="hero" id="top">
        <div className="hero-left">
          <div>
            <div className="hero-tag">Unity Assurance — Strategic Concept 2025</div>
            <h1 className="hero-headline">
              Insurance that
              <br />
              <em>acts</em> before
              <br />
              you have to.
            </h1>
            <p className="hero-sub">
              While every insurer races to use IoT data to price customers more accurately, Unity uses the same data to
              make problems disappear before they become claims.
            </p>
          </div>
          <div className="hero-cta-row">
            <a href="#problem" className="btn-primary">
              See the concept ↓
            </a>
            <Link href="/home" className="btn-demo">
              See Demo ↗
            </Link>
            <span className="hero-stat">
              <strong>52%</strong> of Swiss homes heat with oil or gas — all sensor-detectable
            </span>
          </div>
        </div>
        <div className="hero-right">
          <div className="phone-wrap">
            <div className="fc fc1">
              <div className="fc-lbl">Claims avoided</div>
              <div className="fc-val">CHF 6k</div>
              <div className="fc-sub">avg. damp claim differential</div>
            </div>
            <div className="fc fc2">
              <div className="fc-lbl">3-Year EBITDA</div>
              <div className="fc-val">21.6M</div>
              <div className="fc-sub">CHF on 100k policyholder base</div>
            </div>
            <div className="phone">
              <div className="phone-inner">
                <div className="ph-status">
                  <span className="ph-time">9:41</span>
                  <div className="ph-icons">
                    <span>●●●</span>
                    <span>▲</span>
                    <span>⬛</span>
                  </div>
                </div>
                <div className="ph-apphead">
                  <div className="ph-logo">Unity</div>
                  <div className="ph-avatar">SH</div>
                </div>
                <div className="ph-card">
                  <div className="ph-clabel">
                    <span className="ph-dot" />
                    We&apos;re on it
                  </div>
                  <div className="ph-ctitle">Oil heating fault detected at 11:43pm</div>
                  <div className="ph-cbody">
                    Your oil heating system flagged an unusual burner fault overnight. We&apos;ve booked a heating engineer
                    for tomorrow morning. Your home will be warm — nothing you need to do.
                  </div>
                  <div className="ph-cact">Heizung Zürich AG · See details →</div>
                </div>
                <div className="ph-seclabel">Recent</div>
                <div className="ph-row">
                  <div className="ph-row-icon">💧</div>
                  <div className="ph-row-t">
                    <b>✓ Damp check arranged</b>
                    <span>Est. CHF 5,500 prevented</span>
                  </div>
                  <div className="ph-row-d">3d</div>
                </div>
                <div className="ph-row">
                  <div className="ph-row-icon">🚗</div>
                  <div className="ph-row-t">
                    <b>✓ MFK booked — 14 March</b>
                    <span>TCS Garage Altstetten</span>
                  </div>
                  <div className="ph-row-d">1w</div>
                </div>
                <div className="ph-yours">
                  <div className="ph-ylabel">Yours to use · whenever</div>
                  <div className="ph-yrow">
                    <div className="ph-yi">
                      <div className="ico">💆</div>
                      <div className="dots">● ● ○</div>
                    </div>
                    <div className="ph-yi">
                      <div className="ico">🦴</div>
                      <div className="dots">● ● ●</div>
                    </div>
                    <div className="ph-yi">
                      <div className="ico">💬</div>
                      <div className="dots">● ● ●</div>
                    </div>
                  </div>
                </div>
                <div className="ph-nav">
                  <span className="on">
                    <span className="ph-ni">⌂</span>
                    Home
                  </span>
                  <span>
                    <span className="ph-ni">🚗</span>
                    Car
                  </span>
                  <span>
                    <span className="ph-ni">✦</span>
                    Yours
                  </span>
                  <span>
                    <span className="ph-ni">◎</span>
                    Exchange
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="problem-section" id="problem">
        <div className="u-landing-container">
          <div className="problem-grid">
            <div>
              <div className="eyebrow reveal">The Market Reality</div>
              <h2 className="stitle reveal d1">
                The industry is solving <em>the wrong problem.</em>
              </h2>
              <p className="sbody reveal d2">
                Every insurer is racing to use IoT data to price risk more accurately. That&apos;s company-first thinking
                dressed as personalisation. The real opportunity is using the same data to prevent bad things happening —
                and becoming the company customers are genuinely glad they chose.
              </p>
              <div className="insight-box reveal d3">
                <div className="iq">
                  &quot;The average NPS for the insurance industry is 18. The average for subscription services customers
                  actively use is over 62.&quot;
                </div>
                <div className="isrc">
                  Bain &amp; Company Net Promoter Benchmarks ·{" "}
                  <a
                    href="https://www.bain.com/insights/introducing-the-net-promoter-system-loyalty-insights/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    bain.com/nps-loyalty
                  </a>{" "}
                  · Satmetrix Insurance Sector Data
                </div>
              </div>
            </div>
            <div className="stat-list">
              <div className="sbar reveal">
                <div className="sbar-num">52%</div>
                <div className="sbar-text">
                  <strong>of Swiss homes heat with oil or gas</strong>
                  <span>
                    Federal Statistical Office 2024 — all IoT-detectable. Source:{" "}
                    <a href="https://www.bag.admin.ch/en/newnsb/8BsgqPSf-q7wj6v61Nvlw" target="_blank" rel="noopener noreferrer">
                      FSO Buildings Statistics 2024
                    </a>
                  </span>
                </div>
              </div>
              <div className="sdiv" />
              <div className="sbar reveal d1">
                <div className="sbar-num">10×</div>
                <div className="sbar-text">
                  <strong>cost differential on water damage</strong>
                  <span>
                    AXA Switzerland: CHF 1,200 caught early vs CHF 5,500–15,000 late. Source:{" "}
                    <a href="https://www.axa.ch/de/privatkunden/angebote/wohnen-eigentum/gebaeudeversicherung.html" target="_blank" rel="noopener noreferrer">
                      AXA Gebäudeversicherung
                    </a>
                  </span>
                </div>
              </div>
              <div className="sdiv" />
              <div className="sbar reveal d2">
                <div className="sbar-num">95%</div>
                <div className="sbar-text">
                  <strong>of Swiss households have home insurance</strong>
                  <span>
                    The relationship exists. The trust doesn&apos;t. Source:{" "}
                    <a href="https://expat-savvy.ch/blog/household-insurance-switzerland-comprehensive-guide/" target="_blank" rel="noopener noreferrer">
                      Expat Savvy Switzerland
                    </a>
                  </span>
                </div>
              </div>
              <div className="sdiv" />
              <div className="sbar reveal d3">
                <div className="sbar-num">14%</div>
                <div className="sbar-text">
                  <strong>annual policyholder churn at standard insurers</strong>
                  <span>
                    Projected &quot;Handled It&quot; churn: 6%. Source:{" "}
                    <a href="https://www.bain.com/insights/putting-the-customer-back-in-insurance/" target="_blank" rel="noopener noreferrer">
                      Bain Insurance Loyalty Research
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="psych-section" id="psychology">
        <div className="u-landing-container">
          <div className="eyebrow reveal" style={{ color: "var(--blue-mist)" }}>
            Why This Works
          </div>
          <h2 className="stitle reveal d1" style={{ color: "var(--warm-white)" }}>
            The psychology behind <em>proactive care.</em>
          </h2>
          <p className="sbody reveal d2" style={{ color: "rgba(192,207,232,.7)" }}>
            Three behavioural principles explain why &quot;Handled It&quot; creates loyalty that pricing, discounts, and
            rewards programmes never can.
          </p>
          <div className="psych-grid">
            <div className="pcard reveal d1" data-n="1">
              <div className="pcard-icon">🔮</div>
              <h3 className="pcard-title">
                The <em>Effort Heuristic</em>
              </h3>
              <p className="pcard-body">
                Customers don&apos;t just value what they receive — they value what they didn&apos;t have to do to receive it.
                When Unity handles a heating fault at 11pm without a single customer action, perceived value is
                dramatically higher than the actual cost. The absence of effort is itself the product.
              </p>
              <div className="pcard-ref">
                &quot;Reducing customer effort is the single biggest driver of loyalty — more than delight.&quot;{" "}
                <a href="https://hbr.org/2010/07/stop-trying-to-delight-your-customers" target="_blank" rel="noopener noreferrer">
                  HBR, Stop Trying to Delight Your Customers, 2010
                </a>
              </div>
            </div>
            <div className="pcard reveal d2" data-n="2">
              <div className="pcard-icon">🎁</div>
              <h3 className="pcard-title">
                The <em>Endowment Effect</em>
              </h3>
              <p className="pcard-body">
                Once customers see their massage sessions, physio credits, and advisory sessions sitting in the app —
                already theirs — they psychologically own them. Cancelling means losing something possessed, not declining
                a future service. Asymmetric retention, by design.
              </p>
              <div className="pcard-ref">
                People value owned objects at ~2× what they&apos;d pay to acquire them.{" "}
                <a href="https://www.journals.uchicago.edu/doi/10.1086/261737" target="_blank" rel="noopener noreferrer">
                  Kahneman, Knetsch &amp; Thaler (1990), Journal of Political Economy
                </a>
              </div>
            </div>
            <div className="pcard reveal d3" data-n="3">
              <div className="pcard-icon">🌡</div>
              <h3 className="pcard-title">
                The <em>Peak-End Rule</em>
              </h3>
              <p className="pcard-body">
                People judge experiences by their emotional peak and ending — not the average. A customer whose heating
                was silently fixed overnight will remember that moment at renewal, not 11 months of unremarkable direct
                debits. Insurance&apos;s only peak today is the claims process — almost always a trough.
              </p>
              <div className="pcard-ref">
                Judgments dominated by peak moments and endings, not duration.{" "}
                <a href="https://journals.sagepub.com/doi/10.1111/j.1467-9280.1993.tb00589.x" target="_blank" rel="noopener noreferrer">
                  Kahneman &amp; Fredrickson (1993), Psychological Science
                </a>
              </div>
            </div>
          </div>
          <div className="nudge-box reveal">
            <div className="nudge-grid">
              <div>
                <div
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--gold-light)",
                    fontWeight: 600,
                    marginBottom: "16px",
                  }}
                >
                  The Nudge Principle
                </div>
                <h3
                  style={{
                    fontFamily: "'Fraunces',serif",
                    fontSize: 28,
                    fontWeight: 300,
                    color: "var(--warm-white)",
                    marginBottom: 16,
                    lineHeight: 1.3,
                  }}
                >
                  Population insight,
                  <br />
                  not personal surveillance.
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(192,207,232,.7)",
                    lineHeight: 1.75,
                    fontWeight: 300,
                    marginBottom: 24,
                  }}
                >
                  Unity&apos;s wellbeing nudges share what&apos;s broadly true for everyone — then reveal something the customer
                  already owns. Max 1 nudge per quarter. Always suppressible in one tap.
                </p>
                <div className="nrule">
                  <div className="nrule-lbl">The Test</div>
                  <div className="nrule-txt">
                    Could this message have been sent to any subscriber this month — or does it only make sense if
                    we&apos;ve been watching this specific person? If the latter: don&apos;t send it.
                  </div>
                </div>
              </div>
              <div>
                <div className="nnotif">
                  <div className="nnotif-ico">💆</div>
                  <div>
                    <div className="nnotif-app">Unity · Just so you know</div>
                    <div className="nnotif-txt">
                      People who get a massage once a quarter report 34% lower stress over winter. Did you know you have
                      3 free sessions waiting?
                    </div>
                  </div>
                </div>
                <div className="nnotif">
                  <div className="nnotif-ico">🦴</div>
                  <div>
                    <div className="nnotif-app">Unity · Just so you know</div>
                    <div className="nnotif-txt">
                      Working from home? Desk posture issues peak in February. You have 3 free physio sessions if your back
                      has other ideas.
                    </div>
                  </div>
                </div>
                <div className="na-row" style={{ marginTop: 16 }}>
                  <div className="nbox-n">
                    <strong>❌ Never</strong>
                    &quot;We noticed your activity levels have dropped. You might benefit from support.&quot;
                  </div>
                  <div className="nbox-y">
                    <strong>✓ Always</strong>
                    Population fact + reminder of something the customer already owns.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-section" id="how">
        <div className="u-landing-container">
          <div className="eyebrow reveal">How It Works</div>
          <h2 className="stitle reveal d1">
            Signal detected.
            <br />
            <em>Problem handled.</em>
          </h2>
          <p className="sbody reveal d2">
            IoT devices send signals. Unity&apos;s prevention layer interprets them. Vetted tradespeople are dispatched. The
            customer receives a single message: &quot;sorted — nothing you need to do.&quot;
          </p>
          <div className="how-grid">
            <div>
              <div className="titem reveal">
                <div className="tico">🔥</div>
                <div>
                  <div className="ttitle">Oil/gas heating fault detected</div>
                  <div className="tbody">
                    Burner fault overnight — engineer booked for the next morning. Roughly half of Swiss homes still heat
                    with oil or gas. Emergency callout without Unity: CHF 400–800.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge bauto">Auto-book</span>
                </div>
              </div>
              <div className="titem reveal d1">
                <div className="tico">⛽</div>
                <div>
                  <div className="ttitle">Heating oil level running low</div>
                  <div className="tbody">
                    Your heating oil is running lower than we&apos;d like for the season ahead. We&apos;ve arranged a
                    delivery for next week before it becomes urgent. Nothing you need to do.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge bauto">Auto-book</span>
                </div>
              </div>
              <div className="titem reveal d2">
                <div className="tico">💧</div>
                <div>
                  <div className="ttitle">Humidity spike sustained 48hrs</div>
                  <div className="tbody">
                    AXA Switzerland: early intervention CHF 1,200–2,000 vs late discovery CHF 5,500–15,000. The single
                    biggest value driver in the financial model.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge bauto">Auto-book</span>
                </div>
              </div>
              <div className="titem reveal d3">
                <div className="tico">🧊</div>
                <div>
                  <div className="ttitle">Pipe temperature near freezing</div>
                  <div className="tbody">
                    Alpine winters make this high-risk. Burst pipe across floors: CHF 8,000–80,000. Unity detects marginal
                    temperature and acts before pipes fail.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge bauto">Auto-book</span>
                </div>
              </div>
              <div className="titem reveal d1">
                <div className="tico">⚡</div>
                <div>
                  <div className="ttitle">Unusual energy spike</div>
                  <div className="tbody">
                    Potential appliance failure. Unity flags it and offers a diagnostic. Service differentiator
                    demonstrating Unity is actively watching out.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge boffer">Offered</span>
                </div>
              </div>
              <div className="titem reveal d2">
                <div className="tico">🚗</div>
                <div>
                  <div className="ttitle">MFK (vehicle inspection) due</div>
                  <div className="tbody">
                    Mandatory Swiss roadworthiness test. CHF 56–100 per canton. Unity pre-books at preferred garage.
                    Customer never thinks about it.
                  </div>
                </div>
                <div className="ttype">
                  <span className="u-landing-badge boffer">Offered</span>
                </div>
              </div>
            </div>
            <div className="how-right">
              <div className="how-box">
                <div className="how-box-lbl">The Data Compact</div>
                <div className="how-item">
                  <div className="how-ico">📡</div>
                  <div>
                    <div className="how-ititle">Device data stays private</div>
                    <div className="how-ibody">
                      Raw IoT data never leaves the customer&apos;s home. Unity receives derived risk indicators only. Never
                      used for pricing. GDPR-native by design.
                    </div>
                  </div>
                </div>
                <div className="how-div" />
                <div className="how-item">
                  <div className="how-ico">🤝</div>
                  <div>
                    <div className="how-ititle">The Exchange (opt-in)</div>
                    <div className="how-ibody">
                      Customers who contribute anonymised data receive neighbourhood risk reports and seasonal prevention
                      briefings. Governed by a customer advisory board.
                    </div>
                  </div>
                </div>
                <div className="how-div" />
                <div className="how-item">
                  <div className="how-ico">💼</div>
                  <div>
                    <div className="how-ititle">B2B intelligence (Year 2+)</div>
                    <div className="how-ibody">
                      Anonymised aggregate insights licensed to device manufacturers. CHF 3.50/subscriber/month. Disclosed
                      to all Exchange members.
                    </div>
                  </div>
                </div>
                <div className="how-quote">
                  &quot;While every insurer tries to take customer data, Unity gives customers control — and becomes the only
                  company they trust enough to share it with.&quot;
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="finance-section" id="financials">
        <div className="u-landing-container">
          <div className="finance-intro">
            <div>
              <div className="eyebrow reveal">Swiss Market Model</div>
              <h2 className="stitle reveal d1">
                The numbers,
                <br />
                <em>grounded in reality.</em>
              </h2>
              <p className="sbody reveal d2">
                All figures sourced from Swiss market data: Federal Statistical Office, AXA Switzerland, Zurich Insurance
                claim examples, TCS vehicle cost data, and FINMA insurance market reports.
              </p>
            </div>
            <div className="reveal d2">
              <div
                style={{
                  background: "var(--navy)",
                  borderRadius: 20,
                  padding: "28px 32px",
                  color: "white",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                    color: "var(--blue-mist)",
                    fontWeight: 600,
                    marginBottom: "12px",
                  }}
                >
                  Break-even conversion rate
                </div>
                <div
                  style={{
                    fontFamily: "'Fraunces',serif",
                    fontSize: 64,
                    fontWeight: 700,
                    color: "var(--gold-light)",
                    lineHeight: 1,
                  }}
                >
                  2.9%
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "rgba(192,207,232,.75)",
                    marginTop: "8px",
                    lineHeight: 1.6,
                  }}
                >
                  Model is EBITDA positive at Year 3 if fewer than 3 in 100 eligible policyholders subscribe. Base case
                  assumes 8%.
                </div>
              </div>
            </div>
          </div>
          <div className="kpi-grid">
            <div className="kcard reveal">
              <div className="klbl">Net value / subscriber / month</div>
              <div className="kval">CHF 59</div>
              <div className="knote">
                After all costs. Subscription alone is CHF 35 — the remainder from claims avoidance, retention, and
                cross-sell.
              </div>
            </div>
            <div className="kcard reveal d1">
              <div className="klbl">3-Year cumulative EBITDA</div>
              <div className="kval">21.6M</div>
              <div className="knote">
                CHF on 100k eligible base at 22% Year 3 conversion. Conservative case still delivers CHF 6.2M.
              </div>
            </div>
            <div className="kcard reveal d2">
              <div className="klbl">Investment payback period</div>
              <div className="kval">18mo</div>
              <div className="knote">On CHF 8M build investment. Faster than original model due to higher Swiss policy values and claims costs.</div>
            </div>
            <div className="kcard reveal d3">
              <div className="klbl">LTV uplift vs standard policyholder</div>
              <div className="kval">3.4×</div>
              <div className="knote">
                Not higher spend — longer retention, lower churn, more cross-sell. This multiplier is the whole business
                case.
              </div>
            </div>
          </div>

          <div className="donut-wrap reveal">
            <div className="donut-left">
              <div className="donut-title">
                Monthly value per subscriber
                <br />
                where CHF 98.40 comes from
              </div>
              <div className="donut-svg-wrap">
                <svg id="DSvg" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" />
                <div className="donut-center">
                  <div className="dcv" id="DV">
                    CHF 98
                  </div>
                  <div className="dcl" id="DL">
                    total value
                    <br />
                    per subscriber/mo
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="dleg-title">Breakdown — hover to explore</div>
              <div className="dlegend" id="DLegend">
                <div className="dleg-item" data-i="0" style={{ borderLeftColor: "var(--d1)" }}>
                  <div className="dleg-dot" style={{ background: "var(--d1)" }} />
                  <span className="dleg-name">Subscription fee</span>
                  <span className="dleg-val">35.00</span>
                  <span className="dleg-pct">(36%)</span>
                </div>
                <div className="dleg-item" data-i="1" style={{ borderLeftColor: "var(--d2)" }}>
                  <div className="dleg-dot" style={{ background: "var(--d2)" }} />
                  <span className="dleg-name">Claims avoidance</span>
                  <span className="dleg-val">47.17</span>
                  <span className="dleg-pct">(48%)</span>
                </div>
                <div className="dleg-item" data-i="2" style={{ borderLeftColor: "var(--d3)" }}>
                  <div className="dleg-dot" style={{ background: "var(--d3)" }} />
                  <span className="dleg-name">Retention uplift</span>
                  <span className="dleg-val">9.33</span>
                  <span className="dleg-pct">(9%)</span>
                </div>
                <div className="dleg-item" data-i="3" style={{ borderLeftColor: "var(--d4)" }}>
                  <div className="dleg-dot" style={{ background: "var(--d4)" }} />
                  <span className="dleg-name">Cross-sell uplift</span>
                  <span className="dleg-val">3.40</span>
                  <span className="dleg-pct">(3%)</span>
                </div>
                <div className="dleg-item" data-i="4" style={{ borderLeftColor: "var(--d5)" }}>
                  <div className="dleg-dot" style={{ background: "var(--d5)" }} />
                  <span className="dleg-name">B2B intelligence (Yr 2+)</span>
                  <span className="dleg-val">3.50</span>
                  <span className="dleg-pct">(4%)</span>
                </div>
                <div className="dleg-div" />
                <div className="dleg-item" data-i="5" style={{ borderLeftColor: "var(--dcost)" }}>
                  <div className="dleg-dot" style={{ background: "var(--dcost)", border: "2px solid #99b" }} />
                  <span className="dleg-name">Total operating costs</span>
                  <span className="dleg-val">39.55</span>
                  <span className="dleg-pct">(40%)</span>
                </div>
                <div className="dleg-div" />
                <div className="dleg-total">
                  <div className="dleg-dot" style={{ background: "var(--gold)" }} />
                  <span className="dleg-name">Net per subscriber/month</span>
                  <span className="dleg-val" style={{ color: "var(--gold)" }}>
                    58.85
                  </span>
                </div>
                <div className="dleg-note">
                  Claims avoidance is the largest single component — larger than the subscription fee itself. This is why
                  the model works even at low conversion: Unity saves more on claims than it earns in subscriptions.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tiers-section" id="tiers">
        <div className="u-landing-container">
          <div className="eyebrow reveal">Business Model</div>
          <h2 className="stitle reveal d1">
            Three layers.
            <br />
            <em>One compounding asset.</em>
          </h2>
          <p className="sbody reveal d2">
            The model works at Tier 1 alone. Each additional layer makes it harder to leave, more valuable to stay, and more
            defensible against competition.
          </p>
          <div className="tiers-grid">
            <div className="tier tier1 reveal">
              <span className="ttag">Tier 1</span>
              <div className="tname">Core Insurance</div>
              <div className="tprice">Standard</div>
              <div className="tpnote">Fair pricing. No behavioural repricing. Ever.</div>
              <ul className="tfeats">
                <li>
                  <span className="tck">—</span>Home and motor coverage at stable premiums
                </li>
                <li>
                  <span className="tck">—</span>Plain-English policy summaries in the app
                </li>
                <li>
                  <span className="tck">—</span>Named advisor contact
                </li>
                <li>
                  <span className="tck">—</span>Firm commitment: device data never changes your premium
                </li>
              </ul>
            </div>
            <div className="tier tier2 reveal d1">
              <span className="ttag">Tier 2</span>
              <div className="tname">&quot;Handled It&quot; Subscription</div>
              <div className="tprice">CHF 35</div>
              <div className="tpnote">per month · cancel any time</div>
              <ul className="tfeats">
                <li>
                  <span className="tck">✓</span>IoT prevention layer — home and car
                </li>
                <li>
                  <span className="tck">✓</span>Vetted trades network, auto-dispatched
                </li>
                <li>
                  <span className="tck">✓</span>3 massage / 3 physio / 3 advisory sessions
                </li>
                <li>
                  <span className="tck">✓</span>Wellbeing nudges — max 1/quarter, suppressible
                </li>
                <li>
                  <span className="tck">✓</span>MFK + service auto-booking
                </li>
                <li>
                  <span className="tck">✓</span>Heating oil level monitoring and delivery
                </li>
              </ul>
            </div>
            <div className="tier tier3 reveal d2">
              <span className="ttag">Tier 3 + B2B</span>
              <div className="tname">The Collective Exchange</div>
              <div className="tprice">Opt-in</div>
              <div className="tpnote">Community intelligence · data governance</div>
              <ul className="tfeats">
                <li>
                  <span className="tck">◎</span>Anonymised data contribution (per-device consent)
                </li>
                <li>
                  <span className="tck">◎</span>Neighbourhood risk intelligence reports
                </li>
                <li>
                  <span className="tck">◎</span>Seasonal prevention briefings
                </li>
                <li>
                  <span className="tck">◎</span>Customer Advisory Board governance
                </li>
                <li>
                  <span className="tck">◎</span>B2B licensing → CHF 3.50/sub/mo revenue
                </li>
                <li>
                  <span className="tck">◎</span>Annual transparency report, published publicly
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="bottom-demo" id="prototype">
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            className="eyebrow"
            style={{
              color: "var(--blue-mist)",
              justifyContent: "center",
              marginBottom: "24px",
            }}
          >
            Interactive Prototype
          </div>
          <h2 className="stitle">See it in action.</h2>
          <p className="sbody">
            The full interactive prototype demonstrates the customer app experience — from onboarding through every
            intervention, notification, and wellbeing moment.
          </p>
          <div className="demo-row">
            <Link href="/home" className="demo-btn-big">
              Open Customer App Demo ↗
            </Link>
            <a href="#top" className="btn-ghost">
              Back to top ↑
            </a>
          </div>
          <div style={{ marginTop: "40px", fontSize: "12px", color: "rgba(192,207,232,.35)" }}>
            Prototype built for iOS and Android · Runs in browser · No installation required
          </div>
        </div>
      </div>

      <div className="sources-section">
        <div className="u-landing-container">
          <div className="src-title">Research Sources &amp; References</div>
          <div className="src-grid">
            <div className="src-item">
              <strong>Federal Statistical Office Switzerland (FSO)</strong>
              Buildings and Dwellings Statistics 2024: heating system distribution (35% oil, 17% gas, 20% heat pump)
              <br />
              <a href="https://www.bag.admin.ch/en/newnsb/8BsgqPSf-q7wj6v61Nvlw" target="_blank" rel="noopener noreferrer">
                bag.admin.ch — FSO Buildings Statistics 2024
              </a>
            </div>
            <div className="src-item">
              <strong>AXA Switzerland — Gebäudeversicherung</strong>
              Published claim examples: kitchen fire CHF 20,000; damp CHF 1,500 drying + CHF 2,500 excavation; bathroom pipe
              CHF 3,000
              <br />
              <a href="https://www.axa.ch/de/privatkunden/angebote/wohnen-eigentum/gebaeudeversicherung.html" target="_blank" rel="noopener noreferrer">
                axa.ch — Gebäudeversicherung
              </a>
            </div>
            <div className="src-item">
              <strong>Zurich Insurance Switzerland — Wasserschaden</strong>
              Water damage prevention guidance; smart sensor recommendations; Home Assistance service up to CHF 1,000
              <br />
              <a href="https://www.zurich.ch/en/services/knowledge/homes-and-building/water-damage" target="_blank" rel="noopener noreferrer">
                zurich.ch — water damage guide
              </a>
            </div>
            <div className="src-item">
              <strong>FINMA Insurance Market Report 2023</strong>
              Swiss non-life loss ratio rose 7.3pp to 67.9%; fire and property damage sectors up 12.9pp
              <br />
              <a
                href="https://www.finma.ch/en/~/media/finma/dokumente/dokumentencenter/myfinma/finma-publikationen/versicherungsbericht/20240904-versicherungsmarktbericht-2023.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                finma.ch — Insurance Market Report 2023
              </a>
            </div>
            <div className="src-item">
              <strong>UBS Switzerland — Heating Costs 2024</strong>
              Condensing boiler replacement CHF 5,000–10,000; gas heating CHF 10,000–20,000; heat pump CHF 27,000+
              <br />
              <a href="https://www.ubs.com/ch/en/services/guide/mortgages-and-financing/articles/heating-replacement-tips.html" target="_blank" rel="noopener noreferrer">
                ubs.com — heating replacement costs 2024
              </a>
            </div>
            <div className="src-item">
              <strong>Comparis Switzerland — MFK Vehicle Inspection</strong>
              MFK costs CHF 50–70 (cantonal authority); pre-inspection garage check CHF 136.85 average
              <br />
              <a href="https://en.comparis.ch/carfinder/autowartung/mfk-motorfahrzeugkontrolle" target="_blank" rel="noopener noreferrer">
                comparis.ch — MFK guide
              </a>
            </div>
            <div className="src-item">
              <strong>Swiss Insurance Association (SVV/SIA)</strong>
              Non-life premium growth 2.8% in 2024; ~195 private insurers in Swiss market
              <br />
              <a href="https://www.svv.ch/en/premium-volumes-swiss-insurance-sector" target="_blank" rel="noopener noreferrer">
                svv.ch — premium volumes 2024
              </a>
            </div>
            <div className="src-item">
              <strong>Bain &amp; Company — Insurance NPS &amp; Loyalty</strong>
              Insurance industry average NPS: 18; churn-loyalty correlations; retention value modelling
              <br />
              <a href="https://www.bain.com/insights/putting-the-customer-back-in-insurance/" target="_blank" rel="noopener noreferrer">
                bain.com — customer loyalty in insurance
              </a>
            </div>
            <div className="src-item">
              <strong>Behavioural Psychology</strong>
              Kahneman &amp; Fredrickson, Peak-End Rule (1993) · Kahneman, Knetsch &amp; Thaler, Endowment Effect (1990) · HBR
              Effort Heuristic (2010)
              <br />
              <a href="https://hbr.org/2010/07/stop-trying-to-delight-your-customers" target="_blank" rel="noopener noreferrer">
                HBR: Stop Trying to Delight
              </a>{" "}
              ·{" "}
              <a href="https://www.bain.com/insights/introducing-the-net-promoter-system-loyalty-insights/" target="_blank" rel="noopener noreferrer">
                Bain NPS Research
              </a>
            </div>
          </div>
          <div className="src-meta">
            <div>Unity &quot;Handled It&quot; — Strategic Concept · Unity Assurance · 2025</div>
            <div>All figures in CHF · Swiss market calibrated · Sources verified April 2026</div>
          </div>
        </div>
      </div>
    </>
  );
}
