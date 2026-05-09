export default function About() {
  return (
    <>
      {/* ── Page Header ── */}
      <section className="relative overflow-hidden bg-navy pt-28 pb-20">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
          <span className="tag tag-emerald mb-5 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
            About the Firm
          </span>
          <h1
            className="font-editorial text-5xl md:text-6xl text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Built for the<br />
            <span className="italic text-emerald-light">Kenyan market.</span>
          </h1>
          <p className="text-white/50 text-lg max-w-xl leading-relaxed font-light">
            Not a generic consultancy. A firm built from the ground up to solve the specific challenges Kenyan SMEs face every day.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 md:px-10 py-24">

        {/* ── Founder ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 reveal">
            <span className="tag tag-emerald mb-5 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
              The Founder
            </span>
            <h2
              className="font-editorial text-4xl md:text-5xl text-navy mb-6 leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Harry — Strategist<br />
              <span className="italic text-emerald">& Engineer.</span>
            </h2>
            <p className="text-text-secondary leading-relaxed mb-5">
              With a background spanning software engineering, retail operations, and financial consulting, Harry founded this firm to bridge the gap between enterprise-grade strategy and the practical realities of Kenyan SMEs.
            </p>
            <p className="text-text-secondary leading-relaxed mb-10">
              Having worked with businesses from Gikomba market traders to mid-sized logistics companies, the firm brings a rare combination of technical depth and on-the-ground market understanding.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-black/6">
              {[
                { stat: '150+', label: 'SMEs Served' },
                { stat: '8+', label: 'Years in Market' },
                { stat: 'KSh 4.2M', label: 'Value Recovered' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="stat-number text-3xl text-navy">{s.stat}</p>
                  <p className="text-text-muted text-xs mt-1 font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 reveal reveal-delay-2">
            <div className="bg-gradient-to-br from-navy to-navy-light rounded-3xl aspect-square flex items-center justify-center relative overflow-hidden shadow-float">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(22,163,122,0.15) 0%, transparent 60%)' }}
              />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 rounded-full bg-emerald/15 border-2 border-emerald/25 flex items-center justify-center mx-auto mb-5">
                  <span className="font-editorial font-bold text-4xl text-emerald-light italic">H</span>
                </div>
                <p className="font-heading font-semibold text-white text-lg">Harry</p>
                <p className="text-white/40 text-sm mt-1">Founder & Lead Consultant</p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                  <span className="text-white/30 text-xs">Westlands, Nairobi</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mission ── */}
        <div className="bg-gradient-to-br from-navy via-navy-mid to-navy rounded-3xl p-10 md:p-14 mb-24 relative overflow-hidden reveal shadow-float">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(22,163,122,0.1) 0%, transparent 60%)' }}
          />
          <div className="relative z-10">
            <span className="tag tag-emerald mb-6 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
              Our Mission
            </span>
            <blockquote
              className="font-editorial text-3xl md:text-4xl text-white italic leading-snug max-w-3xl"
              style={{ letterSpacing: '-0.01em' }}
            >
              "To empower 1,000 Kenyan SMEs by 2030 through the seamless integration of financial technology and strategic operational excellence."
            </blockquote>
          </div>
        </div>

        {/* ── Values ── */}
        <div className="mb-24">
          <div className="mb-12 reveal">
            <span className="tag tag-navy mb-4 inline-flex">Our Values</span>
            <h2
              className="font-editorial text-4xl text-navy leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Guided by results.<br />
              <span className="italic text-emerald">Not by activity.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: 'analytics',
                title: 'Data-Driven Decisions',
                desc: 'We move beyond intuition, leveraging raw data to build strategic frameworks that are predictable and profitable.',
              },
              {
                icon: 'visibility',
                title: 'Radical Transparency',
                desc: 'Open communication is our foundation. We provide clear reporting and honest assessments of business health — even when it\'s uncomfortable.',
              },
              {
                icon: 'rocket_launch',
                title: 'SME Empowerment',
                desc: 'Our goal is local growth. Every solution is tailored to the specific challenges and agility of the Kenyan market.',
              },
            ].map((v, i) => (
              <div
                key={v.title}
                className={`card-premium rounded-3xl p-8 reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-surface-1 flex items-center justify-center mb-5">
                  <span className="material-symbols-outlined text-navy text-xl">{v.icon}</span>
                </div>
                <h3 className="font-heading font-bold text-navy text-lg mb-3">{v.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tools & Expertise ── */}
        <div className="reveal">
          <hr className="hr-fade mb-12" />
          <p className="text-text-muted text-xs font-semibold uppercase tracking-widest mb-6">
            Tools &amp; Technical Expertise
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              'Oracle NetSuite',
              'Python / Django',
              'Retail POS Systems',
              'Logistics Tech',
              'Financial Auditing',
              'M-Pesa API Integration',
              'AWS Infrastructure',
              'Data Analytics',
            ].map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 bg-surface-1 rounded-full text-sm text-text-secondary border border-black/5 font-medium hover:border-emerald/25 hover:text-emerald transition-all"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* ── Meet the Team ── */}
        <div className="mt-24">
          <hr className="hr-fade mb-16" />
          <div className="mb-12 reveal">
            <span className="tag tag-emerald mb-5 inline-flex">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald inline-block" />
              The People Behind the Work
            </span>
            <h2
              className="font-editorial text-4xl md:text-5xl text-navy leading-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Meet the team.
            </h2>
            <p className="text-text-secondary mt-4 max-w-xl leading-relaxed">
              A small, senior team — no juniors handed your account. Every engagement is led by a specialist with direct, hands-on experience in their domain.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                initials: 'HK',
                name: 'Harry Kamau',
                role: 'Founder & Lead Consultant',
                focus: 'Retail Pricing · Business Strategy',
                bio: 'Software engineer turned business strategist. 8+ years helping Kenyan SMEs build pricing systems and operational frameworks that scale.',
                color: '#16a37a',
                bg: 'rgba(22,163,122,0.08)',
              },
              {
                initials: 'AN',
                name: 'Amina Njoroge',
                role: 'Financial Systems Analyst',
                focus: 'Financial Modelling · Audit',
                bio: 'CPA with deep experience in SME financial auditing and margin analysis. Specialises in uncovering hidden cost leakages across retail operations.',
                color: '#0a0f1e',
                bg: 'rgba(10,15,30,0.06)',
              },
              {
                initials: 'DM',
                name: 'David Mutua',
                role: 'Vehicle Recovery Specialist',
                focus: 'Asset Recovery · Loan Negotiation',
                bio: 'Former banking professional with 6 years in asset finance. Leads all vehicle recovery engagements and lender negotiation strategies.',
                color: '#c9922a',
                bg: 'rgba(201,146,42,0.08)',
              },
              {
                initials: 'FW',
                name: 'Faith Wanjiku',
                role: 'Business Systems Engineer',
                focus: 'POS · Workflow Automation · APIs',
                bio: 'Full-stack developer specialising in SME tech implementation — from POS rollouts to M-Pesa API integrations and automated reporting dashboards.',
                color: '#16a37a',
                bg: 'rgba(22,163,122,0.06)',
              },
            ].map((member, i) => (
              <div
                key={member.name}
                className={`card-premium rounded-3xl overflow-hidden reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
              >
                {/* Avatar area */}
                <div
                  className="h-36 flex items-center justify-center relative"
                  style={{ background: member.bg }}
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center"
                    style={{ background: member.color, boxShadow: `0 8px 24px ${member.color}30` }}
                  >
                    <span
                      className="font-editorial font-bold text-2xl text-white italic"
                    >
                      {member.initials}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-navy text-base leading-snug">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium mt-0.5" style={{ color: member.color }}>
                    {member.role}
                  </p>
                  <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mt-3 mb-3">
                    {member.focus}
                  </p>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
