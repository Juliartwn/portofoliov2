import { useCallback, useEffect, useState } from 'react'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

function getPathname(): string {
  return window.location.pathname
}

export default function App() {
  const [pathname, setPathname] = useState<string>(getPathname)
  const [loaderDone, setLoaderDone] = useState(false)
  const [heroReady, setHeroReady] = useState(false)

  const handleReveal = useCallback(() => setHeroReady(true), [])
  const handleDone = useCallback(() => setLoaderDone(true), [])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    function handlePopState() {
      setPathname(getPathname())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(targetPath: string) {
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath)
    }
    setPathname(targetPath)
    window.scrollTo({ top: 0 })
  }

  const isHome = pathname === '/' || pathname === '' || pathname === '/index.html'

  if (!isHome) {
    return <NotFound path={pathname} onGoHome={() => navigate('/')} />
  }

  return (
    <>
      <Home
        heroReady={heroReady}
        onNavigateNotFound={() => navigate('/halaman-tidak-ada')}
      />
      {!loaderDone ? (
        <LoadingScreen onReveal={handleReveal} onDone={handleDone} />
      ) : null}
    </>
  )
}
