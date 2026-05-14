import { useState, useEffect } from 'react'
import { PageKey, NavFn } from './types'
import { globalStyles } from './shared/design'
import { Nav } from './shared/Nav'
import { Footer } from './shared/Footer'
import { Landing } from './pages/Landing'
import { Uslugi } from './pages/Uslugi'
import { Produkty } from './pages/Produkty'
import { Lab } from './pages/Lab'
import { Wplyw } from './pages/Wplyw'
import { Instytucja } from './pages/Instytucja'
import { Kariera } from './pages/Kariera'
import { Wiedza } from './pages/Wiedza'
import { Kontakt } from './pages/Kontakt'

export function PosnovaWebsite() {
  const [page, setPage] = useState<PageKey>('landing')
  const [subPage, setSubPage] = useState<string | null>(null)
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })
  const [cursorBig, setCursorBig] = useState(false)

  const navigate: NavFn = (p: PageKey, sub?: string) => {
    setPage(p)
    setSubPage(sub ?? null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  useEffect(() => {
    const onMove = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY })
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.closest('a, button, [role="button"], input, textarea, select, label')
      setCursorBig(!!isInteractive)
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <div className="posnova-root" style={{ minHeight: '100vh' }}>
      <style dangerouslySetInnerHTML={{ __html: globalStyles }} />

      {/* Custom cursor */}
      <div
        className={`posnova-cursor ${cursorBig ? 'big' : ''}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      <Nav navigate={navigate} currentPage={page} />

      <main style={{ paddingTop: page === 'landing' ? 0 : 0 }}>
        {page === 'landing' && <Landing navigate={navigate} subPage={subPage} />}
        {page === 'uslugi' && <Uslugi navigate={navigate} subPage={subPage} />}
        {page === 'produkty' && <Produkty navigate={navigate} subPage={subPage} />}
        {page === 'lab' && <Lab navigate={navigate} subPage={subPage} />}
        {page === 'wplyw' && <Wplyw navigate={navigate} subPage={subPage} />}
        {page === 'instytucja' && <Instytucja navigate={navigate} subPage={subPage} />}
        {page === 'kariera' && <Kariera navigate={navigate} subPage={subPage} />}
        {page === 'wiedza' && <Wiedza navigate={navigate} subPage={subPage} />}
        {page === 'kontakt' && <Kontakt navigate={navigate} subPage={subPage} />}
      </main>

      <Footer navigate={navigate} />
    </div>
  )
}
