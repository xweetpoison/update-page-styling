import { useState, useEffect, useRef, useCallback } from 'react';

// ─── Slide Data ─────────────────────────────────────────────────
const SLIDES = [
  { id: 'intro', num: '01', label: 'Intro' },
  { id: 'what-is', num: '02', label: 'What is a Money Mule?' },
  { id: 'how-it-works', num: '03', label: 'How It Works' },
  { id: 'p2p-link', num: '04', label: 'The P2P Connection' },
  { id: 'real-case', num: '05', label: 'Real Case Study' },
  { id: 'red-flags', num: '06', label: 'Red Flags' },
  { id: 'legal', num: '07', label: 'Legal Consequences' },
  { id: 'protect', num: '08', label: 'Protect Yourself' },
  { id: 'recovery', num: '09', label: 'If You\'re Affected' },
  { id: 'takeaway', num: '10', label: 'Key Takeaways' },
];

// ─── Counter Hook ───────────────────────────────────────────────
function useCounter(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = performance.now();
          const animate = (t: number) => {
            const progress = Math.min((t - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

// ─── Navigation ─────────────────────────────────────────────────
function Navigation({ activeSlide }: { activeSlide: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const close = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <div className="nav-content">
          <div className="nav-logo">
            <span className="dot"></span>
            MONEY MULE EDU
          </div>
          <ul className="nav-slide-tags">
            {SLIDES.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={activeSlide === i ? 'active' : ''}
                >
                  <span className="tag-num">{s.num}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="slide-counter">
            {String(activeSlide + 1).padStart(2, '0')}/{String(SLIDES.length).padStart(2, '0')}
          </span>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      <div className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        {SLIDES.map(s => (
          <a key={s.id} href={`#${s.id}`} onClick={close}>
            <span className="tag-num">{s.num}</span>
            {s.label}
          </a>
        ))}
      </div>
    </>
  );
}

// ─── Progress Dots ──────────────────────────────────────────────
function ProgressDots({ active }: { active: number }) {
  return (
    <div className="slide-progress">
      {SLIDES.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`progress-dot ${active === i ? 'active' : ''}`}
          title={s.label}
        />
      ))}
    </div>
  );
}

// ─── SLIDE 01: Intro / Hero ─────────────────────────────────────
function Slide01() {
  const s1 = useCounter(4700, 2500);
  const s2 = useCounter(14, 2000);
  const s3 = useCounter(85, 2200);

  return (
    <div className="slide slide-hero" id="intro">
      <div className="hero-bg-effects">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
      </div>
      <div className="slide-watermark">01</div>
      <div className="slide-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="dot-red"></span>
            Educational Awareness Brief
          </div>
          <h1>
            FROM <span className="highlight">MONEY MULE</span><br />
            TO <span className="highlight-red">INNOCENT BYSTANDER</span>
          </h1>
          <p className="hero-subtitle">
            An educational guide to understanding how cyber-fraud syndicates exploit P2P platforms
            — and how ordinary people become unwitting participants in financial crime.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="number" ref={s1.ref}>₹{s1.count.toLocaleString()}+</span>
              <span className="label">Cr. lost daily (India)</span>
            </div>
            <div className="hero-stat">
              <span className="number" ref={s2.ref}>{s2.count}L+</span>
              <span className="label">Mule accounts flagged</span>
            </div>
            <div className="hero-stat">
              <span className="number" ref={s3.ref}>{s3.count}%</span>
              <span className="label">Funds unrecovered</span>
            </div>
          </div>
          <a href="#what-is" className="hero-scroll">
            Begin Learning
            <span className="arrow"></span>
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 02: What Is a Money Mule? ───────────────────────────
function Slide02() {
  return (
    <div className="slide" id="what-is" style={{ background: 'linear-gradient(180deg, var(--darker), var(--dark))' }}>
      <div className="slide-watermark">02</div>
      <div className="slide-inner">
        <div className="slide-header">
          <span className="slide-tag edu">📘 Lesson 01</span>
          <h2>What Is a Money Mule?</h2>
          <p className="slide-subtitle">Understanding the term and why it matters to everyone</p>
          <div className="slide-divider"></div>
        </div>

        <div className="definition-box">
          <div className="term">MONEY MULE (noun)</div>
          <div className="meaning">
            A person who transfers illegally obtained money on behalf of others, often through their own bank account. 
            They may be recruited knowingly — or become one unknowingly by receiving and forwarding tainted funds through legitimate transactions.
          </div>
        </div>

        <div className="info-cards cols-3">
          <div className="info-card">
            <span className="card-emoji">🎯</span>
            <h4>Recruited Mules</h4>
            <p>People knowingly recruited (often via job scams or social media offers) to lend their bank accounts to criminal networks for a commission.</p>
          </div>
          <div className="info-card red-accent">
            <span className="card-emoji">😰</span>
            <h4>Unwitting Mules</h4>
            <p>Ordinary people — P2P traders, freelancers, sellers — who unknowingly receive proceeds of crime into their accounts via normal transactions.</p>
          </div>
          <div className="info-card">
            <span className="card-emoji">🔗</span>
            <h4>Why It Matters</h4>
            <p>Even unknowing participation makes your account a crime scene. Funds get traced, accounts get frozen, and you become part of a police investigation.</p>
          </div>
        </div>

        <div className="callout-box cyan" style={{ marginTop: '2rem' }}>
          <p className="stat-desc">
            <strong style={{ color: 'var(--cyan)' }}>Key Learning:</strong> You don't have to be a criminal to become a money mule. 
            Anyone who handles tainted funds — even unknowingly — can face serious consequences.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 03: How It Works ─────────────────────────────────────
function Slide03() {
  return (
    <div className="slide" id="how-it-works" style={{ background: 'var(--dark)' }}>
      <div className="slide-watermark">03</div>
      <div className="slide-inner">
        <div className="slide-header center">
          <span className="slide-tag edu">📘 Lesson 02</span>
          <h2>How the Fraud Chain Works</h2>
          <p className="slide-subtitle">Follow the money from victim to crypto — in under 20 minutes</p>
          <div className="slide-divider"></div>
        </div>

        <div className="flow-chain">
          <div className="flow-step victim">
            <div className="flow-icon">👤</div>
            <h4>Victim</h4>
            <p>Tricked into sending money</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step scammer">
            <div className="flow-icon">🎭</div>
            <h4>Scammer</h4>
            <p>Routes funds to mule accounts</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step mule">
            <div className="flow-icon">🏧</div>
            <h4>Mule Account</h4>
            <p>Receives & hops the money</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step trader">
            <div className="flow-icon">💱</div>
            <h4>P2P Trader</h4>
            <p>Sells crypto, gets tainted ₹</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step freeze">
            <div className="flow-icon">🔒</div>
            <h4>Account Freeze</h4>
            <p>Bank freezes trader's funds</p>
          </div>
        </div>

        <div className="two-col centered" style={{ marginTop: '2rem' }}>
          <div className="callout-box red">
            <div className="big-stat">~20 min</div>
            <p className="stat-desc">
              Average time from victim's payment to crypto conversion. By the time an FIR is filed, the crypto is already gone.
            </p>
          </div>
          <div>
            <h3 style={{ fontFamily: "'Orbitron', monospace", fontSize: '0.8rem', color: 'var(--cyan)', letterSpacing: '1px', marginBottom: '1rem' }}>
              STEP BY STEP BREAKDOWN
            </h3>
            <div className="timeline">
              <div className="timeline-entry">
                <div className="t-time">STEP 1: THE SCAM</div>
                <div className="t-desc">Victim is tricked (fake investment, romance scam, job fraud) and sends money via UPI/IMPS.</div>
              </div>
              <div className="timeline-entry red">
                <div className="t-time">STEP 2: LAYERING</div>
                <div className="t-desc">Money hops through 2-5 mule bank accounts within minutes — making it hard to trace.</div>
              </div>
              <div className="timeline-entry red">
                <div className="t-time">STEP 3: CONVERSION</div>
                <div className="t-desc">Mule uses the money to buy crypto on P2P platforms from legitimate traders.</div>
              </div>
              <div className="timeline-entry green">
                <div className="t-time">STEP 4: EXIT</div>
                <div className="t-desc">Crypto is sent to offshore wallets. The stolen funds are now virtually untraceable.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 04: The P2P Connection ───────────────────────────────
function Slide04() {
  return (
    <div className="slide" id="p2p-link" style={{ background: 'linear-gradient(180deg, var(--dark), var(--darker))' }}>
      <div className="slide-watermark">04</div>
      <div className="slide-inner">
        <div className="slide-header">
          <span className="slide-tag edu">📘 Lesson 03</span>
          <h2>Why P2P Traders Get Caught</h2>
          <p className="slide-subtitle">The innocent bystander problem — how legitimate traders become collateral damage</p>
          <div className="slide-divider"></div>
        </div>

        <div className="two-col">
          <div>
            <div className="definition-box" style={{ marginBottom: '1.5rem' }}>
              <div className="term">THE CORE PROBLEM</div>
              <div className="meaning">
                When a P2P trader sells crypto and receives INR payment, they have no way to know 
                if that money was stolen. When police trace the fraud, the trader's account 
                appears in the money trail — and gets frozen.
              </div>
            </div>

            <ul className="edu-list">
              <li>
                <div className="list-icon">📍</div>
                <div>
                  <h4>Multi-State FIRs</h4>
                  <p>Same trader named in FIRs from Maharashtra, UP, Gujarat, Rajasthan — simultaneously.</p>
                </div>
              </li>
              <li>
                <div className="list-icon">⏱️</div>
                <div>
                  <h4>Delayed Justice</h4>
                  <p>Police take 15-30+ days to respond to unfreeze requests. Some never respond at all.</p>
                </div>
              </li>
              <li>
                <div className="list-icon">💰</div>
                <div>
                  <h4>Financial Ruin</h4>
                  <p>Working capital locked. Business destroyed. Personal savings inaccessible for months.</p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <div className="pyramid-wrapper" style={{ marginBottom: '2rem' }}>
              <div className="pyramid-level top">
                <div>
                  <h4>🎯 Masterminds</h4>
                  <p>Offshore. Never caught.</p>
                </div>
              </div>
              <div className="pyramid-level mid">
                <div>
                  <h4>🔄 Handlers & Recruiters</h4>
                  <p>Manage mule networks. Rarely traced.</p>
                </div>
              </div>
              <div className="pyramid-level bottom">
                <div>
                  <h4>🏧 Mules & P2P Traders</h4>
                  <p>Maximum risk. First to get caught.</p>
                </div>
              </div>
            </div>

            <div className="callout-box red">
              <p className="stat-desc">
                <strong style={{ color: 'var(--red)' }}>The Paradox:</strong> P2P traders sit at the bottom of the crime pyramid — 
                they bear maximum legal risk while actual criminals remain untouchable offshore.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 05: Real Case Study ──────────────────────────────────
function Slide05() {
  return (
    <div className="slide" id="real-case" style={{ background: 'var(--darker)' }}>
      <div className="slide-watermark">05</div>
      <div className="slide-inner">
        <div className="slide-header center">
          <span className="slide-tag warn">⚠ Case Study</span>
          <h2>A Real-World Example</h2>
          <p className="slide-subtitle">How one legitimate P2P trade destroyed someone's finances</p>
          <div className="slide-divider"></div>
        </div>

        <div style={{ maxWidth: '850px', margin: '0 auto' }}>
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            overflow: 'hidden',
            position: 'relative',
          }}>
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, height: '3px',
              background: 'linear-gradient(90deg, var(--red), transparent)',
            }} />

            <div style={{ padding: '2rem 2.5rem 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
              <h3 style={{ fontFamily: "'Orbitron', monospace", fontSize: '1.2rem', fontWeight: 700, color: '#fff', letterSpacing: '1px' }}>
                Operation Shadow Trade
              </h3>
              <span style={{
                fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem',
                padding: '5px 12px', background: 'rgba(255,45,45,0.08)',
                border: '1px solid rgba(255,45,45,0.25)', color: 'var(--red)',
                letterSpacing: '1px', borderRadius: '4px',
              }}>
                FIR #CYB-2024-04182
              </span>
            </div>

            <div style={{ padding: '1.5rem 2.5rem' }}>
              <div className="timeline">
                <div className="timeline-entry">
                  <div className="t-time">DAY 0 — 10:00 AM</div>
                  <div className="t-desc">Victim loses ₹18.7 Lakhs to an investment scam after being groomed for 2 weeks on a fake trading app.</div>
                </div>
                <div className="timeline-entry red">
                  <div className="t-time">DAY 0 — 12:00 PM (2 HRS LATER)</div>
                  <div className="t-desc">Scam syndicate splits funds across 3 mule bank accounts in different states.</div>
                </div>
                <div className="timeline-entry red">
                  <div className="t-time">DAY 0 — 2:00 PM (4 HRS LATER)</div>
                  <div className="t-desc">Mule account holder places a P2P buy order. A legitimate trader sells 12,000 USDT and receives ₹10.2L payment.</div>
                </div>
                <div className="timeline-entry">
                  <div className="t-time">DAY 3</div>
                  <div className="t-desc">Victim files an FIR. Police begin tracing the money trail through banking channels.</div>
                </div>
                <div className="timeline-entry red">
                  <div className="t-time">DAY 7</div>
                  <div className="t-desc">Police issue a freeze order. The P2P trader's bank account is frozen — ₹4.8L of their own money locked inside.</div>
                </div>
                <div className="timeline-entry green">
                  <div className="t-time">DAY 90+</div>
                  <div className="t-desc">Trader is still fighting across two state jurisdictions to unfreeze their account. Business is destroyed.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="callout-box red" style={{ marginTop: '1.5rem' }}>
            <p className="stat-desc">
              <strong style={{ color: 'var(--red)' }}>Learning Point:</strong> The trader did nothing wrong. They completed a legitimate P2P trade on a reputed platform. 
              But because the buyer used stolen funds, the trader became a suspect in a fraud case.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 06: Red Flags ────────────────────────────────────────
function Slide06() {
  return (
    <div className="slide" id="red-flags" style={{ background: 'var(--dark)', borderTop: '1px solid rgba(255,45,45,0.08)' }}>
      <div className="slide-watermark">06</div>
      <div className="slide-inner">
        <div className="slide-header">
          <span className="slide-tag warn">⚠ Lesson 04</span>
          <h2>Recognizing Red Flags</h2>
          <p className="slide-subtitle">Warning signs that a transaction may involve tainted funds</p>
          <div className="slide-divider"></div>
        </div>

        <div className="two-col centered">
          <ul className="edu-list red-list">
            <li>
              <div className="list-icon">⚡</div>
              <div>
                <h4>Unusual Urgency</h4>
                <p>Buyer insists on immediate release — pressures you to skip verification steps.</p>
              </div>
            </li>
            <li>
              <div className="list-icon">👥</div>
              <div>
                <h4>Name Mismatch</h4>
                <p>Payment comes from a different name than the P2P account. Classic mule indicator.</p>
              </div>
            </li>
            <li>
              <div className="list-icon">💸</div>
              <div>
                <h4>Split Payments</h4>
                <p>Large order paid via multiple small UPI payments from different accounts.</p>
              </div>
            </li>
            <li>
              <div className="list-icon">🕐</div>
              <div>
                <h4>Odd-Hour Trading</h4>
                <p>Bulk trades between 11 PM – 5 AM when fraud syndicates are most active.</p>
              </div>
            </li>
            <li>
              <div className="list-icon">📱</div>
              <div>
                <h4>New Account + High Volume</h4>
                <p>Freshly created P2P accounts with zero history attempting large-value trades.</p>
              </div>
            </li>
          </ul>

          <div className="gauge-wrap">
            <div className="gauge-circle">
              <span className="gauge-value">92%</span>
              <span className="gauge-label">of frozen accounts had at least 2 red flags present</span>
            </div>
            <span className="gauge-sublabel">Based on 2024 analysis data</span>

            <div className="callout-box cyan" style={{ marginTop: '1.5rem', maxWidth: '280px' }}>
              <p className="stat-desc" style={{ fontSize: '0.8rem' }}>
                <strong style={{ color: 'var(--cyan)' }}>Remember:</strong> Red flags don't mean the counterparty is definitely a criminal. 
                But they mean you should proceed with extra caution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 07: Legal Consequences ───────────────────────────────
function Slide07() {
  return (
    <div className="slide" id="legal" style={{ background: 'linear-gradient(180deg, var(--darker), var(--dark))' }}>
      <div className="slide-watermark">07</div>
      <div className="slide-inner">
        <div className="slide-header center">
          <span className="slide-tag warn">⚠ Lesson 05</span>
          <h2>Legal Consequences</h2>
          <p className="slide-subtitle">What happens when your account gets linked to a fraud trail</p>
          <div className="slide-divider"></div>
        </div>

        <div className="info-cards cols-2" style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div className="info-card red-accent">
            <span className="card-emoji">🔒</span>
            <h4>Account Freeze</h4>
            <p>Your entire bank account is frozen — not just the suspected amount. Salary, savings, EMIs — all inaccessible. Can last weeks to months.</p>
          </div>
          <div className="info-card red-accent">
            <span className="card-emoji">📋</span>
            <h4>Named in FIR</h4>
            <p>You may be named as an accused (not just a witness) in a cybercrime FIR, even if you had no knowledge of the fraud.</p>
          </div>
          <div className="info-card red-accent">
            <span className="card-emoji">⚖️</span>
            <h4>Sections Applied</h4>
            <p>IPC 420 (Cheating), IT Act Sec 66D (Identity Fraud), PMLA (Money Laundering). These carry serious penalties including imprisonment.</p>
          </div>
          <div className="info-card red-accent">
            <span className="card-emoji">🏛️</span>
            <h4>Multi-Jurisdiction Nightmare</h4>
            <p>You may face simultaneous investigations from police stations in different states. Each requires separate legal responses.</p>
          </div>
        </div>

        <div className="two-col centered" style={{ marginTop: '2rem', maxWidth: '900px', margin: '2rem auto 0' }}>
          <div className="callout-box red">
            <p className="stat-desc">
              <strong style={{ color: 'var(--red)' }}>Under PMLA:</strong> The burden of proof is reversed. 
              <em> You must prove</em> the funds are legitimate — the prosecution doesn't need to prove you're guilty.
            </p>
          </div>
          <div className="callout-box cyan">
            <p className="stat-desc">
              <strong style={{ color: 'var(--cyan)' }}>Important:</strong> Being unknowingly involved does not automatically protect you legally. 
              You need evidence to prove your innocence — which is why record-keeping is critical.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 08: Protect Yourself ─────────────────────────────────
function Slide08() {
  return (
    <div className="slide" id="protect" style={{ background: 'var(--dark)' }}>
      <div className="slide-watermark">08</div>
      <div className="slide-inner">
        <div className="slide-header center">
          <span className="slide-tag safe">✓ Lesson 06</span>
          <h2>How to Protect Yourself</h2>
          <p className="slide-subtitle">Practical steps every P2P trader and digital payment user should follow</p>
          <div className="slide-divider"></div>
        </div>

        <div className="info-cards cols-3">
          <div className="info-card green-accent">
            <span className="card-emoji">🔍</span>
            <h4>Verify Every Payment</h4>
            <p>Always confirm sender's name matches the P2P account. If "Rahul" is buying but "Meena" sends payment — cancel immediately.</p>
          </div>
          <div className="info-card green-accent">
            <span className="card-emoji">📝</span>
            <h4>Screenshot Everything</h4>
            <p>Save every trade: chat logs, payment screenshots, KYC docs, transaction IDs. These become your primary defense evidence.</p>
          </div>
          <div className="info-card green-accent">
            <span className="card-emoji">🏦</span>
            <h4>Separate Accounts</h4>
            <p>Use a dedicated bank account for P2P trading. Never mix personal savings with trading funds. Isolate your risk.</p>
          </div>
          <div className="info-card green-accent">
            <span className="card-emoji">⏰</span>
            <h4>Set Trading Limits</h4>
            <p>Avoid trading 11 PM – 6 AM. Set per-transaction and daily volume caps. Reduce your exposure to fraud hours.</p>
          </div>
          <div className="info-card green-accent">
            <span className="card-emoji">🛡️</span>
            <h4>Use Trusted Platforms</h4>
            <p>Trade only on platforms with KYC, escrow, and dispute resolution. Avoid Telegram/WhatsApp P2P deals.</p>
          </div>
          <div className="info-card green-accent">
            <span className="card-emoji">📊</span>
            <h4>Monitor Daily</h4>
            <p>Set up instant transaction alerts. Check your account every day. Report any suspicious credits to your bank immediately.</p>
          </div>
        </div>

        <div className="callout-box green" style={{ maxWidth: '700px', margin: '2rem auto 0' }}>
          <p className="stat-desc">
            <strong style={{ color: 'var(--green)' }}>Golden Rule:</strong> In P2P trading, your best defense is verification. 
            Every unverified payment is a potential threat vector. When in doubt — don't release the crypto.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 09: If You're Affected ───────────────────────────────
function Slide09() {
  return (
    <div className="slide" id="recovery" style={{ background: 'linear-gradient(180deg, var(--dark), var(--darker))' }}>
      <div className="slide-watermark">09</div>
      <div className="slide-inner">
        <div className="slide-header center">
          <span className="slide-tag safe">✓ Lesson 07</span>
          <h2>If Your Account Is Frozen</h2>
          <p className="slide-subtitle">Emergency response protocol — step-by-step recovery guide</p>
          <div className="slide-divider"></div>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-num">01</div>
            <div className="step-emoji">📞</div>
            <h4>Contact Your Bank</h4>
            <p>Call immediately. Get the freeze order reference number and the originating police station details.</p>
          </div>
          <div className="step-card">
            <div className="step-num">02</div>
            <div className="step-emoji">📄</div>
            <h4>Gather Evidence</h4>
            <p>Compile all P2P trade records, screenshots, KYC docs of counterparties, bank statements, and ID proofs.</p>
          </div>
          <div className="step-card">
            <div className="step-num">03</div>
            <div className="step-emoji">⚖️</div>
            <h4>Legal Response</h4>
            <p>Engage a cybercrime lawyer. File a response with the concerned police station. Submit your evidence packet.</p>
          </div>
          <div className="step-card">
            <div className="step-num">04</div>
            <div className="step-emoji">🏛️</div>
            <h4>Escalate if Needed</h4>
            <p>If no response in 15 days, file for interim relief in court. Contact Banking Ombudsman for bank-level escalation.</p>
          </div>
        </div>

        <div className="mandate-box">
          <p>
            Under RBI guidelines, banks must respond to unfreeze requests within{' '}
            <span className="days">15 days</span>.{' '}
            <strong>If no response — escalate to Banking Ombudsman immediately.</strong>
          </p>
        </div>

        <div className="two-col" style={{ marginTop: '2rem', maxWidth: '800px', margin: '2rem auto 0' }}>
          <div className="callout-box cyan">
            <p className="stat-desc">
              <strong style={{ color: 'var(--cyan)' }}>Report Online:</strong> File a complaint at{' '}
              <span style={{ color: '#fff' }}>cybercrime.gov.in</span> (National Cyber Crime Reporting Portal)
            </p>
          </div>
          <div className="callout-box cyan">
            <p className="stat-desc">
              <strong style={{ color: 'var(--cyan)' }}>Helpline:</strong> Call{' '}
              <span style={{ color: '#fff', fontFamily: "'Orbitron', monospace", fontWeight: 700 }}>1930</span>{' '}
              — National Cybercrime Helpline (24×7)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SLIDE 10: Key Takeaways ────────────────────────────────────
function Slide10() {
  return (
    <div className="slide slide-footer" id="takeaway">
      <div className="slide-watermark">10</div>
      <div className="slide-inner">
        <div className="footer-inner">
          <div className="slide-header center">
            <span className="slide-tag edu">📋 Summary</span>
            <h2>Key Takeaways</h2>
            <p className="slide-subtitle">What you should remember from this presentation</p>
            <div className="slide-divider"></div>
          </div>

          <div className="info-cards cols-2" style={{ maxWidth: '850px', margin: '0 auto 2.5rem' }}>
            <div className="info-card">
              <span className="card-emoji">1️⃣</span>
              <h4>Anyone Can Become a Mule</h4>
              <p>You don't have to be involved in crime. Receiving tainted funds through normal P2P trades is enough to trigger an investigation.</p>
            </div>
            <div className="info-card">
              <span className="card-emoji">2️⃣</span>
              <h4>Speed is the Weapon</h4>
              <p>Fraudsters convert stolen INR to crypto within minutes. By the time victims report, the money has left the banking system.</p>
            </div>
            <div className="info-card">
              <span className="card-emoji">3️⃣</span>
              <h4>Verification is Your Shield</h4>
              <p>Check names, watch for red flags, avoid odd-hour trades. Prevention is far easier than recovery.</p>
            </div>
            <div className="info-card">
              <span className="card-emoji">4️⃣</span>
              <h4>Records Save You</h4>
              <p>Maintain screenshots, chat logs, and KYC records for every trade. These are your legal evidence if investigated.</p>
            </div>
          </div>

          <div className="footer-links">
            <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="footer-link-card">
              <span className="fl-emoji">🌐</span>
              <span className="fl-label">NCRP Portal</span>
            </a>
            <a href="#intro" className="footer-link-card">
              <span className="fl-emoji">📞</span>
              <span className="fl-label">Helpline: 1930</span>
            </a>
            <a href="#protect" className="footer-link-card">
              <span className="fl-emoji">🛡️</span>
              <span className="fl-label">Defense Guide</span>
            </a>
            <a href="#recovery" className="footer-link-card">
              <span className="fl-emoji">🚨</span>
              <span className="fl-label">Recovery Steps</span>
            </a>
          </div>

          <p className="footer-disclaimer">
            This presentation is for educational and awareness purposes only. 
            Information compiled from NCRP data, RBI circulars, and verified case studies. 
            Always consult a qualified legal professional for advice specific to your situation.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Main App ───────────────────────────────────────────────────
export function App() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SLIDES.forEach((s, i) => {
      const el = document.getElementById(s.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSlide(i);
        },
        { threshold: 0.35 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <>
      <div className="circuit-bg" />
      <Navigation activeSlide={activeSlide} />
      <ProgressDots active={activeSlide} />
      <Slide01 />
      <Slide02 />
      <Slide03 />
      <Slide04 />
      <Slide05 />
      <Slide06 />
      <Slide07 />
      <Slide08 />
      <Slide09 />
      <Slide10 />
    </>
  );
}
