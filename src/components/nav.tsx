import '../styles/nav.css'

function Nav() {
  return (
    <nav className="nav">
      <span className="nav-logo">Pedro & Raul</span>
      <ul className="nav-links">
        <li><a href="#integrantes">Integrantes</a></li>
        <li><a href="#projetos">Projetos</a></li>
        <li><a href="#contato">Contato</a></li>
      </ul>
    </nav>
  )
}

export default Nav