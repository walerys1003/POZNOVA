import { useEffect, useRef, useState } from 'react'
import { PageProps } from '../types'
import { colors } from '../shared/design'
import { useReveal, useCounter } from '../shared/useReveal'

const products = [
  { name: 'ADAM', tag: 'AgeTech', desc: 'Codzienny głos AI, który dzwoni do seniora i przekazuje podsumowanie rodzinie.', status: 'Live', users: '2.1k+' },
  { name: 'LexMate24', tag: 'LegalTech', desc: 'Asystent prawny AI dla małych firm. Analiza umów w 60 sekund.', status: 'Live', users: '4.8k+' },
  { name: 'RentRadarPL', tag: 'PropTech', desc: 'Monitoring rynku najmu w czasie rzeczywistym. Alerty cenowe dla wynajmujących.', status: 'Live', users: '12k+' },
  { name: 'UnityHire', tag: 'HR-Tech', desc: 'Platforma rekrutacji z AI screeningiem i oceną kulturową kandydatów.', status: 'Beta', users: '380+' },
  { name: 'O!Lek', tag: 'HealthTech', desc: 'Przypomnienia o lekach i monitoring adherencji terapeutycznej dla seniorów.', status: 'Beta', users: '720+' },
  { name: 'DineFlirt', tag: 'FoodTech', desc: 'Matchmaking kulinarne — AI łączy gości z restauracjami na podstawie smaku.', status: 'Coming Soon', users: '-' },
]

const services = [
  { num: '01', name: 'AI Implementation', desc: 'Chatboty, RAG, agenci AI, knowledge bases.', price: 'Od 25k PLN', time: '6–12 tygodni' },
  { num: '02', name: 'Custom Software', desc: 'SaaSy, mobilne, systemy dedykowane, integracje.', price: 'Od 40k PLN', time: '8–20 tygodni' },
  { num: '03', name: 'LegalTech White-Label', desc: 'Silniki prawne AI na licencji. Dla kancelarii i firm.', price: 'Od 15k PLN', time: '4–8 tygodni' },
  { num: '04', name: 'Process Automation', desc: 'RPA, workflow AI, automatyzacja back-office.', price: 'Od 20k PLN', time: '4–10 tygodni' },
  { num: '05', name: 'Strategic Consulting', desc: 'Audyt AI-readiness, roadmapy transformacji cyfrowej.', price: 'Od 8k PLN', time: '2–4 tygodnie' },
  { num: '06', name: 'Public Sector', desc: 'Zamówienia publiczne z klauzulami społecznymi.', price: 'Wycena indywidualna', time: 'Wg specyfikacji' },
]

const impactStats = [
  { value: 15, suffix: '+', label: 'Etatów reintegracyjnych', note: 'Audyt OWES Mazowsze' },
  { value: 50, suffix: 'k+', label: 'Użytkowników produktów', note: 'Dane własne Q1 2026' },
  { value: 2.4, suffix: 'M PLN', label: 'Przychodu komercyjnego', note: 'Rok obrotowy 2026' },
  { value: 72, suffix: '%', label: 'Zysku reinwestowanego', note: 'Statut spółdzielni' },
  { value: 6, suffix: '', label: 'Produktów SaaS', note: 'PZN LABS portfolio' },
  { value: 3, suffix: '', label: 'Obszary badawcze', note: 'AI · LegalTech · HealthTech' },
]

function ImpactCounter({ stat, visible }: { stat: typeof impactStats[0]; visible: boolean }) {
  const isFloat = !Number.isInteger(stat.value)
  const count = useCounter(isFloat ? Math.floor(stat.value * 10) : stat.value, visible, 2000)

  const display = isFloat
    ? (count / 10).toFixed(1)
    : count.toString()

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="display-text" style={{ fontSize: 'clamp(48px, 6vw, 88px)', color: colors.paper, lineHeight: 1, marginBottom: '8px' }}>
        {display}{stat.suffix}
      </div>
      <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', color: colors.pewter, marginBottom: '8px', lineHeight: 1.4 }}>
        {stat.label}
      </div>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '0.12em', color: colors.slate, textTransform: 'uppercase' }}>
        {stat.note}
      </div>
    </div>
  )
}

export function Landing({ navigate }: PageProps) {
  const manifestRef = useReveal()
  const servicesRef = useReveal()
  const productsRef = useReveal()
  const archRef = useReveal()
  const impactRef = useReveal()
  const ctaRef = useReveal()
  const hairlineRef1 = useReveal(0.3)
  const hairlineRef2 = useReveal(0.3)

  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [hoveredArch, setHoveredArch] = useState<string | null>(null)

  return (
    <div>
      {/* HERO */}
      <section style={{ height: '100vh', background: colors.obsidian, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 80% 20%, rgba(0,163,180,0.04) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', top: '30%', right: '8%', width: '1px', height: '120px', background: `linear-gradient(to bottom, transparent, ${colors.steel}, transparent)`, opacity: 0.4 }} />
        <div style={{ position: 'absolute', top: '28%', right: 'calc(8% + 40px)', width: '1px', height: '60px', background: `linear-gradient(to bottom, transparent, ${colors.steel}, transparent)`, opacity: 0.2 }} />

        <div className="container-wide">
          <div style={{ marginBottom: '40px' }}>
            <span className="mono-label" style={{ color: colors.steel }}>EST. 2026 · WARSZAWA · SOCIAL COOPERATIVE · DEEP-TECH</span>
          </div>

          <h1 className="display-text" style={{ fontSize: 'clamp(56px, 9vw, 140px)', color: colors.paper, maxWidth: '900px', marginBottom: '48px' }}>
            Budujemy<br />technologię.<br />Zmieniamy<br />ludzkie życie.
          </h1>

          <div style={{ height: '1px', width: '80px', background: colors.steel, marginBottom: '40px' }} />

          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '18px', color: colors.pewter, maxWidth: '480px', lineHeight: 1.6, marginBottom: '48px' }}>
            Spółdzielnia socjalna napędzana przez AI. Sześć produktów. Piętnaście etatów reintegracyjnych. Jedna misja.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => navigate('uslugi')}>
              Zobacz nasze usługi →
            </button>
            <button className="btn-secondary-light" onClick={() => navigate('produkty')}>
              Poznaj produkty →
            </button>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: '40px', left: '48px', right: '48px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div className="mono-label" style={{ color: colors.slate }}>POSNOVA / PZN LABS</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '1px', height: '40px', background: `linear-gradient(to bottom, transparent, ${colors.steel})` }} />
            <span className="mono-label" style={{ color: colors.slate }}>Scroll</span>
          </div>
        </div>
      </section>

      {/* MANIFESTO FRAGMENT */}
      <section style={{ background: colors.paper, padding: '128px 0' }}>
        <div className="container-wide">
          <div ref={hairlineRef1.ref} className={`hairline-animate ${hairlineRef1.visible ? 'visible' : ''}`} style={{ marginBottom: '80px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '96px', alignItems: 'start' }}>
            <div ref={manifestRef.ref}>
              <div className="mono-label" style={{ marginBottom: '24px' }}>01 / 08 — Manifest</div>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '21px', color: colors.graphiteDeep, lineHeight: 1.7, marginBottom: '24px' }}>
                Technologia nie jest celem sama w sobie. Jest narzędziem. Pytanie, kto ją buduje i dla kogo.
              </p>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '17px', color: colors.slate, lineHeight: 1.7, marginBottom: '24px' }}>
                POSNOVA powstała, żeby udowodnić, że przedsiębiorstwo socjalne może konkurować z każdą agencją IT. Że misja i rentowność nie wykluczają się nawzajem. Że technologia może jednocześnie generować przychód i zmieniać ludzkie losy.
              </p>
              <button className="link-arrow" onClick={() => navigate('instytucja', 'manifest')}>
                Czytaj manifest <span className="arrow-icon">→</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1px', background: colors.mist }}>
              {[
                { num: '6', label: 'Produktów SaaS', sub: 'W portfolio PZN LABS' },
                { num: '15+', label: 'Etatów reintegracyjnych', sub: 'Osoby zagrożone wykluczeniem' },
                { num: '1', label: 'Misja', sub: 'Technologia dla ludzi' },
              ].map((item, i) => (
                <div key={i} style={{ background: colors.paper, padding: '40px', display: 'flex', alignItems: 'baseline', gap: '24px' }}>
                  <div className="display-text" style={{ fontSize: '64px', color: colors.obsidian, lineHeight: 1 }}>{item.num}</div>
                  <div>
                    <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.obsidian, marginBottom: '4px' }}>{item.label}</div>
                    <div className="mono-label">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES STRIP */}
      <section style={{ background: colors.obsidian, padding: '128px 0' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '80px' }}>
            <div ref={servicesRef.ref}>
              <div className="mono-label" style={{ color: colors.steel, marginBottom: '24px' }}>02 / 08 — Usługi</div>
              <h2 className="display-text" style={{ fontSize: 'clamp(40px, 5vw, 80px)', color: colors.paper, maxWidth: '480px' }}>
                Co dla Was budujemy.
              </h2>
            </div>
            <button className="btn-secondary-light" onClick={() => navigate('uslugi')}>
              Pełna oferta →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', background: colors.graphite }}>
            {services.map((s, i) => (
              <div
                key={i}
                style={{
                  background: hoveredService === i ? colors.graphiteDeep : colors.obsidian,
                  padding: '48px',
                  cursor: 'pointer',
                  transition: 'background 0.3s',
                  borderBottom: `1px solid ${colors.graphite}`,
                }}
                onClick={() => navigate('uslugi')}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                  <span className="mono-label" style={{ color: colors.steel }}>{s.num}</span>
                  <span style={{ color: colors.steel, fontSize: '18px', transition: 'transform 0.2s', transform: hoveredService === i ? 'translateX(4px)' : 'none' }}>→</span>
                </div>
                <div style={{ height: '1px', background: hoveredService === i ? colors.steel : colors.graphite, marginBottom: '24px', transition: 'background 0.3s' }} />
                <h3 style={{ fontFamily: '"Inter", sans-serif', fontSize: '22px', fontWeight: 400, color: colors.paper, marginBottom: '12px' }}>{s.name}</h3>
                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.pewter, lineHeight: 1.6, marginBottom: '24px' }}>{s.desc}</p>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <span className="mono-label" style={{ color: colors.coldSteel }}>{s.price}</span>
                  <span className="mono-label" style={{ color: colors.steel }}>·</span>
                  <span className="mono-label" style={{ color: colors.steel }}>{s.time}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '64px', textAlign: 'center' }}>
            <button className="btn-primary" style={{ padding: '20px 48px' }} onClick={() => navigate('kontakt')}>
              Umów 15-min konsultację →
            </button>
          </div>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section style={{ background: colors.bone, padding: '128px 0' }}>
        <div className="container-wide">
          <div ref={hairlineRef2.ref} className={`hairline-animate ${hairlineRef2.visible ? 'visible' : ''}`} style={{ marginBottom: '80px' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '64px' }}>
            <div ref={productsRef.ref}>
              <div className="mono-label" style={{ marginBottom: '24px' }}>03 / 08 — Portfolio</div>
              <h2 className="display-text" style={{ fontSize: 'clamp(40px, 5vw, 80px)', color: colors.obsidian }}>
                Sześć SaaSów.<br />Jedna misja.
              </h2>
            </div>
            <button className="link-arrow" onClick={() => navigate('produkty')}>
              Wszystkie produkty <span className="arrow-icon">→</span>
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: colors.mist }}>
            {products.map((p, i) => (
              <div
                key={i}
                className="card-dark"
                style={{
                  background: hoveredProduct === i ? colors.obsidian : colors.graphite,
                  padding: '48px 40px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onClick={() => navigate('produkty', p.name.toLowerCase())}
                onMouseEnter={() => setHoveredProduct(i)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {hoveredProduct === i && (
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: colors.coldSteel }} />
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                  <span className="mono-label" style={{ color: colors.coldSteel }}>{p.tag}</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '0.1em', color: p.status === 'Live' ? colors.success : p.status === 'Beta' ? colors.accentWarm : colors.steel, textTransform: 'uppercase' }}>
                    {p.status}
                  </span>
                </div>
                <h3 style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 300, fontSize: '40px', letterSpacing: '-0.02em', color: colors.paper, marginBottom: '16px', lineHeight: 1 }}>
                  {p.name}
                </h3>
                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.pewter, lineHeight: 1.6, marginBottom: '32px' }}>
                  {p.desc}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-label" style={{ color: colors.steel }}>{p.users} użytkowników</span>
                  <span style={{ color: colors.paper, fontSize: '16px', transition: 'transform 0.2s', transform: hoveredProduct === i ? 'translateX(6px)' : 'none' }}>→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTITUTION MAP */}
      <section style={{ background: colors.paper, padding: '128px 0' }}>
        <div className="container-wide" ref={archRef.ref}>
          <div className="mono-label" style={{ marginBottom: '24px' }}>04 / 08 — Architektura</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 4.5vw, 72px)', color: colors.obsidian, marginBottom: '80px', maxWidth: '600px' }}>
            Zaprojektowana struktura, nie przypadkowy wzrost.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0' }}>
            {[
              { id: 'posnova', label: 'POSNOVA', sub: 'Holding strategiczny', desc: 'Zarządza kapitałem, strategią i marką. Odpowiada za kierunek całej grupy i relacje z inwestorami.' },
              { id: 'pzn', label: 'PZN LABS', sub: 'Laboratorium R&D', desc: 'Centrum badań i innowacji. Tu rodzą się produkty zanim staną się biznesem.' },
              { id: 'spoldzielnia', label: 'Spółdzielnia Socjalna', sub: 'Mózg operacyjny', desc: 'Realizuje usługi B2B i zarządza programem reintegracji. Status PS.' },
              { id: 'produkty', label: '6 Produktów + Usługi B2B', sub: 'Portfel rynkowy', desc: 'ADAM · LexMate24 · RentRadarPL · UnityHire · O!Lek · DineFlirt + full-stack services.' },
            ].map((node, i) => (
              <div key={node.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                {i > 0 && (
                  <div style={{ width: '1px', height: '40px', background: `linear-gradient(to bottom, ${colors.mist}, ${colors.silver})` }} />
                )}
                <div
                  style={{
                    background: hoveredArch === node.id ? colors.obsidian : colors.bone,
                    color: hoveredArch === node.id ? colors.paper : colors.obsidian,
                    border: `1px solid ${hoveredArch === node.id ? colors.obsidian : colors.mist}`,
                    padding: '32px 48px',
                    width: `${90 - i * 14}%`,
                    cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    textAlign: 'center',
                  }}
                  onMouseEnter={() => setHoveredArch(node.id)}
                  onMouseLeave={() => setHoveredArch(null)}
                  onClick={() => navigate('instytucja', 'architektura')}
                >
                  <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '20px', fontWeight: 500, marginBottom: '4px' }}>{node.label}</div>
                  <div className="mono-label" style={{ color: hoveredArch === node.id ? colors.pewter : colors.steel, marginBottom: hoveredArch === node.id ? '16px' : '0', transition: 'all 0.3s' }}>{node.sub}</div>
                  {hoveredArch === node.id && (
                    <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.pewter, lineHeight: 1.6, maxWidth: '480px', margin: '0 auto' }}>{node.desc}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESS QUOTES */}
      <section style={{ background: colors.graphiteDeep, padding: '96px 0' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ color: colors.steel, marginBottom: '64px', textAlign: 'center' }}>Wybrane referencje i partnerstwa</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: colors.graphite }}>
            {[
              { quote: 'POSNOVA pokazuje, że spółdzielnia socjalna może konkurować z każdą agencją IT. Ich wdrożenie AI obniżyło nasze koszty o 40% w 3 miesiące.', name: 'Anna Kowalska', role: 'COO, MŚP FinTech', year: '2026' },
              { quote: 'Jedyna firma, która rozumiała nasze potrzeby jako JST i spełniła klauzule społeczne bez kompromisów w jakości kodu.', name: 'Marek Wiśniewski', role: 'Dyrektor IT, Urząd m.st. Warszawy', year: '2026' },
              { quote: 'PZN LABS to nie agencja — to partner badawczy. Ich podejście do AI jest na poziomie akademickim, wyniki biznesowe.', name: 'Prof. Karolina Mazur', role: 'Kierownik Katedry AI, Politechnika Warszawska', year: '2026' },
            ].map((q, i) => (
              <div key={i} style={{ background: colors.graphiteDeep, padding: '48px' }}>
                <div style={{ fontSize: '32px', color: colors.steel, marginBottom: '24px', fontFamily: 'Georgia, serif', lineHeight: 1 }}>"</div>
                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.silver, lineHeight: 1.7, marginBottom: '32px', fontStyle: 'italic' }}>
                  {q.quote}
                </p>
                <div style={{ height: '1px', background: colors.graphite, marginBottom: '24px' }} />
                <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.pewter, marginBottom: '4px' }}>{q.name}</div>
                <div className="mono-label" style={{ color: colors.steel }}>{q.role} · {q.year}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT DASHBOARD */}
      <section style={{ background: colors.obsidian, padding: '128px 0' }} ref={impactRef.ref}>
        <div className="container-wide">
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div className="mono-label" style={{ color: colors.steel, marginBottom: '24px' }}>05 / 08 — Impact</div>
            <h2 className="display-text" style={{ fontSize: 'clamp(40px, 5vw, 80px)', color: colors.paper }}>
              Liczby mówią.<br />Misja działa.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: colors.graphite }}>
            {impactStats.map((stat, i) => (
              <div key={i} style={{ background: colors.obsidian, padding: '64px 40px' }}>
                <ImpactCounter stat={stat} visible={impactRef.visible} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE-PATH CTA */}
      <section style={{ background: colors.paper, padding: '128px 0' }} ref={ctaRef.ref}>
        <div className="container-wide">
          <div className="mono-label" style={{ marginBottom: '24px', textAlign: 'center' }}>06 / 08 — Ścieżki</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(40px, 5vw, 80px)', color: colors.obsidian, textAlign: 'center', marginBottom: '80px' }}>
            Jak możemy<br />współpracować?
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: colors.mist }}>
            {[
              {
                label: 'Dla biznesu',
                title: 'Budujemy\ntechnologię.',
                desc: 'Wdrożenia AI, custom software, automatyzacja procesów. Mierzalne wyniki w 6–16 tygodni.',
                cta: 'Zobacz usługi →',
                page: 'uslugi' as const,
                bg: colors.obsidian,
                textColor: colors.paper,
              },
              {
                label: 'Dla inwestorów',
                title: 'Budujemy\nportfolio.',
                desc: 'Sześć produktów SaaS z rosnącymi bazami użytkowników. Inwestycja z podwójnym zwrotem: finansowym i społecznym.',
                cta: 'Porozmawiajmy →',
                page: 'kontakt' as const,
                bg: colors.bone,
                textColor: colors.obsidian,
              },
              {
                label: 'Dla pracowników',
                title: 'Budujemy\nkariery.',
                desc: 'Program reintegracji zawodowej. Akademie kompetencji. Mentoring. Praca w prawdziwej firmie technologicznej.',
                cta: 'Dołącz do nas →',
                page: 'kariera' as const,
                bg: colors.graphiteDeep,
                textColor: colors.paper,
              },
            ].map((path, i) => (
              <div
                key={i}
                style={{ background: path.bg, padding: '64px 48px', cursor: 'pointer', transition: 'transform 0.3s', display: 'flex', flexDirection: 'column', minHeight: '420px' }}
                onClick={() => navigate(path.page)}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
              >
                <div className="mono-label" style={{ color: i === 1 ? colors.steel : colors.pewter, marginBottom: '40px' }}>{path.label}</div>
                <h3 className="display-text" style={{ fontSize: '48px', color: path.textColor, marginBottom: '24px', whiteSpace: 'pre-line', flex: 1 }}>
                  {path.title}
                </h3>
                <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', color: i === 1 ? colors.slate : colors.pewter, lineHeight: 1.7, marginBottom: '40px' }}>
                  {path.desc}
                </p>
                <button className="mono-label" style={{ background: 'none', border: 'none', cursor: 'pointer', color: i === 1 ? colors.obsidian : colors.paper, textAlign: 'left', padding: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {path.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
