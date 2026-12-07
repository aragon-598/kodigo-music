import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="km-header">
      <h1>Kodigo Music</h1>
      <nav className="km-nav">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/biblioteca">Biblioteca</NavLink>
        <NavLink to="/playlist">Playlist</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
