import { useEffect, useState } from 'react'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

function getPathname(): string {
  return window.location.pathname
}

export default function App() {
  const [pathname, setPathname] = useState<string>(getPathname)

  useEffect(() => {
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

  return <Home onNavigateNotFound={() => navigate('/halaman-tidak-ada')} />
}
