import { NavLink } from 'react-router-dom'

function Nav() {
  return (
    <nav>
      <NavLink to="/">Hem</NavLink>
      <NavLink to="/pokemon">Pokédex</NavLink>
      <NavLink to="/create">Skapa Pokémon</NavLink>
    </nav>
  )
}

export default Nav