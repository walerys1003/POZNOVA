import { useState } from 'react'
import { PageProps } from '../types'
import { colors } from '../shared/design'

const researchAreas = [
  {
    id: 'ai',
    code: 'R-01',
    name: 'Applied AI & LLM Systems',
    desc: 'Badania nad niezawodnością i bezpieczeństwem systemów LLM w środowiskach produkcyjnych. Fokus: redukcja halucynacji, mechanizmy self-correction i weryfikacja faktów w domenach prawnych i medycznych.',
    papers: 3,
    projects: ['RAG Reliability Framework', 'LegalLLM Benchmark PL', 'HealthRAG Safety Layer'],
    lead: 'dr M. Kowalczyk',
  },
  {
    id: 'legaltech',
    code: 'R-02',
    name: 'Computational Law & LegalTech',
    desc: 'Formalizacja polskiego prawa jako struktury danych. Budujemy ontologię polskiego systemu prawnego i narzędzia do automatycznej analizy zmian legislacyjnych oraz ich wpływu na umowy handlowe.',
    papers: 5,
    projects: ['Lexicon Juris PL v2', 'ContractGraph', 'Monitor Ustaw AI'],
    lead: 'r.pr. K. Wiśniewska',
  },
  {
    id: 'social',
    code: 'R-03',
    name: 'Social Impact Measurement',
    desc: 'Opracowanie metodologii pomiaru wpływu społecznego dla przedsiębiorstw socjalnych działających w sektorze technologicznym. Pierwsza polska metodologia SROI dedykowana branży IT.',
    papers: 2,
    projects: ['SROI-TechPL Framework', 'Impact Metrics Dashboard', 'PS Benchmarking 2026'],
    lead: 'dr A. Nowak-Grabowska',
  },
]

const publications = [
  { title: 'Reducing Hallucination in Legal LLMs: A RAG-First Approach for Polish Contract Law', year: '2026', venue: 'ACL Workshop on LLMs for Law', authors: ['M. Kowalczyk', 'P. Zieliński'] },
  { title: 'ContractGraph: Representing Polish Commercial Law as a Knowledge Graph', year: '2026', venue: 'Legal Knowledge and Information Systems (JURIX)', authors: ['K. Wiśniewska', 'M. Kowalczyk'] },
  { title: 'SROI Measurement for Tech-Enabled Social Cooperatives: A Polish Case Study', year: '2026', venue: 'EMES International Research Conference', authors: ['A. Nowak-Grabowska', 'T. Bąk'] },
  { title: 'LegalLLM-PL: A Benchmark for Evaluating Polish-Language Legal AI Systems', year: '2026', venue: 'arXiv preprint', authors: ['M. Kowalczyk', 'K. Wiśniewska', 'J. Pawlak'] },
  { title: 'Adherence Monitoring Through Conversational AI: Clinical Study Design', year: '2026', venue: 'Digital Health Journal', authors: ['P. Zieliński', 'A. Nowak-Grabowska'] },
]

export function Lab({ navigate }: PageProps) {
  const [activeArea, setActiveArea] = useState<string | null>(null)

  return (
    <div>
      {/* Hero */}
      <section style={{ background: colors.obsidian, paddingTop: '160px', paddingBottom: '96px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '600px', height: '600px', borderRadius: '50%', border: `1px solid ${colors.graphite}` }} />
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '400px', height: '400px', borderRadius: '50%', border: `1px solid ${colors.graphite}` }} />
        <div className="container-wide">
          <div className="mono-label" style={{ color: colors.steel, marginBottom: '24px' }}>PZN LABS — Centrum Badawcze</div>
          <h1 className="display-text" style={{ fontSize: 'clamp(48px, 7vw, 112px)', color: colors.paper, maxWidth: '700px', marginBottom: '40px' }}>
            Badamy.<br />Budujemy.<br />Publikujemy.
          </h1>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '18px', color: colors.pewter, maxWidth: '520px', lineHeight: 1.7 }}>
            PZN LABS to wewnętrzne centrum R&D POSNOVA. Trzy obszary badawcze, pięć publikacji w 2026, partnerstwa z uczelniami wyższymi.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: colors.graphiteDeep, padding: '0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
            {[
              { val: '3', label: 'Obszary badawcze' },
              { val: '5', label: 'Publikacji naukowych' },
              { val: '3', label: 'Partnerstwa uczelni' },
              { val: '8', label: 'Projektów aktywnych' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '40px 48px', borderRight: i < 3 ? `1px solid ${colors.graphite}` : 'none' }}>
                <div className="display-text" style={{ fontSize: '56px', color: colors.paper, lineHeight: 1 }}>{s.val}</div>
                <div className="mono-label" style={{ color: colors.steel, marginTop: '8px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section style={{ background: colors.paper, padding: '128px 0' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ marginBottom: '24px' }}>Obszary badawcze</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 4.5vw, 72px)', color: colors.obsidian, marginBottom: '80px', maxWidth: '560px' }}>
            Gdzie lokujemy wysiłek naukowy.
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', background: colors.mist }}>
            {researchAreas.map((area) => (
              <div key={area.id}>
                <div
                  style={{
                    background: activeArea === area.id ? colors.obsidian : colors.paper,
                    padding: '40px 48px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'background 0.3s',
                  }}
                  onClick={() => setActiveArea(activeArea === area.id ? null : area.id)}
                >
                  <div>
                    <span className="mono-label" style={{ color: activeArea === area.id ? colors.steel : colors.coldSteel }}>{area.code}</span>
                    <h3 style={{ fontFamily: '"Inter", sans-serif', fontSize: '24px', fontWeight: 400, color: activeArea === area.id ? colors.paper : colors.obsidian, marginTop: '8px' }}>{area.name}</h3>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                    <span className="mono-label" style={{ color: activeArea === area.id ? colors.steel : colors.slate }}>{area.papers} publikacje · Lead: {area.lead}</span>
                    <span style={{ color: activeArea === area.id ? colors.paper : colors.slate, fontSize: '20px', transition: 'transform 0.3s', transform: activeArea === area.id ? 'rotate(90deg)' : 'none' }}>→</span>
                  </div>
                </div>

                {activeArea === area.id && (
                  <div style={{ background: colors.graphiteDeep, padding: '48px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px' }}>
                      <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.pewter, lineHeight: 1.8 }}>{area.desc}</p>
                      <div>
                        <div className="mono-label" style={{ color: colors.steel, marginBottom: '16px' }}>Aktywne projekty</div>
                        {area.projects.map((p, pi) => (
                          <div key={pi} style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', color: colors.silver, padding: '12px 0', borderBottom: `1px solid ${colors.graphite}`, display: 'flex', justifyContent: 'space-between' }}>
                            {p} <span style={{ color: colors.steel }}>→</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section style={{ background: colors.bone, padding: '128px 0' }}>
        <div className="container-wide">
          <div className="mono-label" style={{ marginBottom: '24px' }}>Publikacje 2026</div>
          <h2 className="display-text" style={{ fontSize: 'clamp(36px, 4vw, 64px)', color: colors.obsidian, marginBottom: '64px' }}>Peer-reviewed.</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0', background: colors.mist }}>
            {publications.map((pub, i) => (
              <div key={i} style={{ background: colors.paper, padding: '32px 48px', borderBottom: `1px solid ${colors.mist}` }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '32px', alignItems: 'start' }}>
                  <div>
                    <div className="mono-label" style={{ color: colors.coldSteel, marginBottom: '8px' }}>{pub.venue} · {pub.year}</div>
                    <div style={{ fontFamily: '"Inter", sans-serif', fontSize: '17px', color: colors.obsidian, lineHeight: 1.5, marginBottom: '8px' }}>{pub.title}</div>
                    <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: colors.steel }}>{pub.authors.join(', ')}</div>
                  </div>
                  <button style={{ background: 'none', border: `1px solid ${colors.mist}`, cursor: 'pointer', padding: '8px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '0.12em', color: colors.steel, textTransform: 'uppercase', flexShrink: 0 }}>
                    PDF →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA */}
      <section style={{ background: colors.obsidian, padding: '96px 0' }}>
        <div className="container-wide" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '96px', alignItems: 'center' }}>
          <div>
            <div className="mono-label" style={{ color: colors.steel, marginBottom: '16px' }}>Współpraca naukowa</div>
            <h2 className="display-text" style={{ fontSize: '56px', color: colors.paper, marginBottom: '24px' }}>Prowadzisz badania?</h2>
            <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.pewter, lineHeight: 1.7 }}>
              Partnerujemy z uczelniami wyższymi i instytutami badawczymi. Oferujemy dostęp do danych z naszych produktów, infrastrukturę obliczeniową i współautorstwo.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button className="btn-primary" style={{ justifyContent: 'center' }} onClick={() => navigate('kontakt')}>Nawiąż współpracę →</button>
            <button className="btn-secondary-light" style={{ justifyContent: 'center' }} onClick={() => navigate('wiedza')}>Baza wiedzy →</button>
          </div>
        </div>
      </section>
    </div>
  )
}
