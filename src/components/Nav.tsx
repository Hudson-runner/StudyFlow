import { FC } from 'react'
import type { Page } from '../types'

interface NavProps {
  currentPage: Page
  onPageChange: (page: Page) => void
}

const Nav: FC<NavProps> = ({ currentPage, onPageChange }) => {
  return (
    <nav className="nav-bar">
      <button 
        className={currentPage === 'home' ? 'nav-active' : ''}
        onClick={() => onPageChange('home')}
      >
        🏠 Home (Sessões)
      </button>
      <button 
        className={currentPage === 'reviews' ? 'nav-active' : ''}
        onClick={() => onPageChange('reviews')}
      >
        📝 Revisões
      </button>
      <button 
        className={currentPage === 'pdr' ? 'nav-active' : ''}
        onClick={() => onPageChange('pdr')}
      >
        PDR
      </button>
    </nav>
  )
}

export default Nav
