import React, { useState, useEffect } from 'react'
import { Link, NavLink, Routes, Route } from 'react-router-dom'
import { Landmark } from 'lucide-react'
import Catalog from './Catalog'
import Details from './Details'
import Favorites from './Favorites'

function Guide() {
  return <>
    <h1>Ghid de utilizare</h1>
    <ol>
      <li>Caută un serviciu după titlu sau alege o categorie.</li>
      <li>Deschide fișa serviciului pentru a verifica taxa, termenul și actele necesare.</li>
      <li>Revino la catalog pentru a consulta alt serviciu.</li>
    </ol>
    <Link to="/">Vezi serviciile</Link>
  </>
}

export default function App() {
  // FAVORITE: lista de id-uri, citită din localStorage
  const [favorites, setFavorites] = useState(
    () => JSON.parse(localStorage.getItem('favorite')) || []
  )

  // salvez lista de fiecare dată când se schimbă
  useEffect(() => {
    localStorage.setItem('favorite', JSON.stringify(favorites))
  }, [favorites])

  // dacă există îl scot, dacă nu îl adaug
  function toggle(id) {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(x => x !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  return <>
    <header>
      <div className="wrap bar">
        <Link className="brand" to="/"><Landmark size={32}/>Civic</Link>
        <nav>
          <NavLink to="/" end>Servicii</NavLink>
          {/* EROAREA 1: linkul ducea la /ajutor în loc de /ghid */}
          <NavLink to="/ghid">Ghid</NavLink>
          <NavLink to="/favorite">Favorite ({favorites.length})</NavLink>
        </nav>
      </div>
    </header>
    <main className="wrap">
      <Routes>
        <Route path="/" element={<Catalog favorites={favorites} onToggle={toggle} />} />
        <Route path="/favorite" element={<Favorites favorites={favorites} onToggle={toggle} />} />
        <Route path="/ghid" element={<Guide />} />
        <Route path="/servicii/:id" element={<Details />} />
        <Route path="*" element={<><h1>Pagină inexistentă</h1><Link to="/">Înapoi la servicii</Link></>} />
      </Routes>
    </main>
    <footer className="wrap">Civic • Portal guvernamental fictiv pentru exerciții didactice. Toate datele sunt simulate.</footer>
  </>
}