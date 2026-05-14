import { PageProps } from '../types'
import { colors } from '../shared/design'
import { useReveal, useCounter } from '../shared/useReveal'

const sdgs = [
  { num: '01', label: 'Brak ubóstwa', active: true },
  { num: '08', label: 'Wzrost i praca', active: true },
  { num: '09', label: 'Innowacje i infrastruktura', active: true },
  { num: '10', label: 'Mniejsze nierówności', active: true },
  { num: '16', label: 'Pokój i sprawiedliwość', active: true },
  { num: '17', label: 'Partnerstwa', active: true },
]

const stories = [
  {
    name: 'Tomasz W.',
    age: 52,
    before: 'Długotrwałe bezrobocie po restrukturyzacji zakładu przemysłowego. 4 lata bez stałej pracy.',
    after: 'Programista junior w zespole POSNOVA. Ukończył akademię Python + AI. Zarabia 5 200 PLN netto.',
    role: 'Junior Python Developer',
    time: '14 miesięcy',
  },
  {
    name: 'Marta K.',
    age: 38,
    before: 'Absolwentka humanistyki bez kompetencji cyfrowych. Bezrobocie po urlopie macierzyńskim.',
    after: 'Analityczka danych w dziale LegalTech. Certified Data Analyst. Praca hybrydowa.',
    role: 'Data Analyst, LegalTech',
    time: '11 miesięcy',
  },
  {
    name: 'Paweł S.',
    age: 29,
    before: 'Wypadek w miejscu pracy, 2-letnia przerwa w zatrudnieniu. Orzeczenie o niepełnosprawności.',
    after: 'QA Engineer w PZN LABS. Praca zdalna 100%. Specjalizacja w testowaniu systemów AI.',
    role: 'QA Engineer, PZN LABS',
    time: '9 miesięcy',
  },
]

function BigStat({ value, suffix, label, note, visible }: { value: number; suffix: string; label: string; note: string; visible: boolean }) {
  const isFloat = !Number.isInteger(value)
  const count = useCounter(isFloat ? Math.floor(value * 10) : value, visible)
  const display = isFloat ? (count / 10).toFixed(1) : count.toString()
  return (
    <div style={{ borderBottom: `1px solid ${colors.mist}`, padding: '48px 0' }}>
      <div className="display-text" style={{ fontSize: 'clamp(56px, 7vw, 96px)', color: colors.obsidian, lineHeight: 1, marginBottom: '8px' }}>
        {display}{suffix}
      </div>
      <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.slate, marginBottom: '8px' }}>{label}</div>
      <div className="mono-label">{note}</div>
    </div>
  )
}

export function Wplyw({ navigate }: PageProps) {
  const statsRef = useReveal()
  const storiesRef = useReveal()

  return (
    <div>
      {/* Hero */}
      <section style={{ background: colors.obsidian, paddingTop: '160px', paddingBottom: '96px' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ color: colors.steel, marginBottom: '24px' }}>Wpływ Społeczny — Raport 2026</div>
          <h1 className="display-text" style={{ fontSize: 'clamp(48px, 7vw, 112px)', color: colors.paper, maxWidth: '800px', marginBottom: '40px' }}>
            Technologia<br />zmienia losy.
          </h1>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '18px', color: colors.pewter, maxWidth: '520px', lineHeight: 1.7, marginBottom: '48px' }}>
            Jako spółdzielnia socjalna jesteśmy prawnie zobowiązani do mierzenia i raportowania wpływu społecznego. Poniżej transparentny raport za 2026 rok.
          </p>
          <button className="btn-secondary-light" onClick={() => {}}>
            Pobierz raport PDF →
          </button>
        </div>
      </section>

      {/* SDGs */}
      <section style={{ background: colors.paper, padding: '96px 0' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ marginBottom: '24px' }}>Cele Zrównoważonego Rozwoju ONZ</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 4vw, 64px)', color: colors.obsidian, marginBottom: '64px' }}>
            Wdrażamy SDGs.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '2px', background: colors.mist }}>
            {sdgs.map(s => (
              <div key={s.num} style={{ background: colors.obsidian, padding: '40px 24px', textAlign: 'center' }}>
                <div className="display-text" style={{ fontSize: '48px', color: colors.paper, lineHeight: 1, marginBottom: '12px' }}>{s.num}</div>
                <div className="mono-label" style={{ color: colors.steel }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact stats */}
      <section style={{ background: colors.bone, padding: '96px 0' }} ref={statsRef.ref}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '96px' }}>
            <div>
              <div className="mono-label" style={{ marginBottom: '24px' }}>Dane ilościowe · Audyt OWES Mazowsze</div>
              <BigStat value={15} suffix="+" label="Etatów reintegracyjnych" note="Osoby zagrożone wykluczeniem zawodowym" visible={statsRef.visible} />
              <BigStat value={72} suffix="%" label="Zysku reinwestowanego w misję" note="Zgodnie ze statutem spółdzielni" visible={statsRef.visible} />
              <BigStat value={2.4} suffix="M PLN" label="Przychodu komercyjnego" note="Rok obrotowy 2026" visible={statsRef.visible} />
            </div>
            <div>
              <div className="mono-label" style={{ marginBottom: '24px' }}>Impact produktów · Dane własne Q1 2026</div>
              <BigStat value={50} suffix="k+" label="Użytkowników aktywnych" note="Łącznie wszystkich produktów PZN LABS" visible={statsRef.visible} />
              <BigStat value={81} suffix="%" label="Retencja programu ADAM (90 dni)" note="Seniorzy korzystający z codziennych rozmów" visible={statsRef.visible} />
              <BigStat value={38} suffix="%" label="Wzrost adherencji O!Lek" note="Badanie kliniczne 720 pacjentów" visible={statsRef.visible} />
            </div>
          </div>
        </div>
      </section>

      {/* SROI */}
      <section style={{ background: colors.paper, padding: '96px 0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '96px', alignItems: 'center' }}>
            <div>
              <div className="mono-label" style={{ marginBottom: '24px' }}>Analiza SROI · Q4 2025 – Q1 2026</div>
              <h2 className="display-text" style={{ fontSize: 'clamp(40px, 5vw, 80px)', color: colors.obsidian, marginBottom: '32px' }}>
                Na każdą złotówkę<br />6,40 PLN wartości.
              </h2>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.slate, lineHeight: 1.8, marginBottom: '32px' }}>
                Metodologia SROI (Social Return on Investment) mierzy wartość społeczną wytworzoną przez organizację w przeliczeniu na 1 PLN kosztów. Wynik 6,40 oznacza, że za każdą złotówkę publicznego wsparcia lub inwestycji — POSNOVA tworzy 6,40 PLN wymiernych korzyści społecznych i ekonomicznych.
              </p>
              <div style={{ background: colors.obsidian, padding: '32px', display: 'inline-block' }}>
                <div className="mono-label" style={{ color: colors.steel, marginBottom: '8px' }}>SROI Ratio 2026</div>
                <div className="display-text" style={{ fontSize: '64px', color: colors.paper, lineHeight: 1 }}>6.4x</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: colors.mist }}>
              {[
                { category: 'Wynagrodzenia reintegracyjne', value: '540 000 PLN', pct: '31%' },
                { category: 'Wartość umiejętności nabytych', value: '380 000 PLN', pct: '22%' },
                { category: 'Oszczędności systemu pomocy społecznej', value: '290 000 PLN', pct: '17%' },
                { category: 'Wartość zdrowia (O!Lek)', value: '260 000 PLN', pct: '15%' },
                { category: 'Redukcja izolacji seniorów (ADAM)', value: '180 000 PLN', pct: '10%' },
                { category: 'Oszczędności prawne MŚP (LexMate)', value: '90 000 PLN', pct: '5%' },
              ].map((row, i) => (
                <div key={i} style={{ background: colors.bone, padding: '20px 24px', display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.obsidian }}>{row.category}</span>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: colors.slate }}>{row.value}</span>
                  <span className="mono-label" style={{ color: colors.coldSteel }}>{row.pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stories */}
      <section style={{ background: colors.graphiteDeep, padding: '96px 0' }} ref={storiesRef.ref}>
        <div className="container-wide">
          <div className="mono-label" style={{ color: colors.steel, marginBottom: '24px' }}>Historie reintegracji</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 4.5vw, 72px)', color: colors.paper, marginBottom: '64px' }}>Ludzie za liczbami.</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: colors.graphite }}>
            {stories.map((s, i) => (
              <div key={i} style={{ background: colors.graphiteDeep, padding: '48px 40px' }}>
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 300, fontSize: '32px', color: colors.paper, letterSpacing: '-0.02em' }}>{s.name}</span>
                  <span className="mono-label" style={{ color: colors.steel }}>{s.age} lat</span>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <div className="mono-label" style={{ color: colors.steel, marginBottom: '8px' }}>Przed</div>
                  <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.pewter, lineHeight: 1.7 }}>{s.before}</p>
                </div>
                <div style={{ height: '1px', background: colors.graphite, margin: '20px 0' }} />
                <div style={{ marginBottom: '24px' }}>
                  <div className="mono-label" style={{ color: colors.coldSteel, marginBottom: '8px' }}>Teraz</div>
                  <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.silver, lineHeight: 1.7 }}>{s.after}</p>
                </div>
                <div style={{ display: 'flex', gap: '24px' }}>
                  <div>
                    <div className="mono-label" style={{ color: colors.steel }}>Rola</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: colors.pewter, marginTop: '4px' }}>{s.role}</div>
                  </div>
                  <div>
                    <div className="mono-label" style={{ color: colors.steel }}>Czas drogi</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: colors.pewter, marginTop: '4px' }}>{s.time}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section style={{ background: colors.paper, padding: '96px 0' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ marginBottom: '40px' }}>Partnerzy i patroni</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px', background: colors.mist }}>
            {['OWES Mazowsze', 'Fundacja Orange', 'PFRON', 'Microsoft AI for Good', 'MRiPS', 'PAIH', 'KFS', 'WUP Warszawa'].map((p, i) => (
              <div key={i} style={{ background: colors.bone, padding: '40px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', letterSpacing: '0.1em', color: colors.slate, textTransform: 'uppercase', textAlign: 'center' }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
