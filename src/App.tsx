import { FC, useState } from 'react'
import Home from './pages/Home'
import Reviews from './pages/Reviews'
import Pdr from './pages/Pdr'
import Nav from './components/Nav'
import type { Page } from './types'

const App: FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  return (
    <div className="app">
      <a href="#main-content" className="skip-nav">Pular para conteudo</a>
      <Nav currentPage={currentPage} onPageChange={setCurrentPage} />
      <main id="main-content">
        {currentPage === 'home' && <Home />}
        {currentPage === 'reviews' && <Reviews />}
        {currentPage === 'pdr' && <Pdr />}
      </main>
    </div>
  )
}

export default App
