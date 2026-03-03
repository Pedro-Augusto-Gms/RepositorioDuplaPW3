import '../styles/rodape.css'

function Rodape() {
  return (
    <footer id="contato" className="rodape">
      <h2>Entre em contato</h2>
      <p>Quer conversar sobre os projetos? Fale com a gente.</p>
      <div className="contato-links">
        <a href="https://github.com/Pedro-Augusto-Gms">✉ Pedro Augusto</a>
        <a href="https://github.com/RaulMETEC">✉ Raul Galdino</a>
      </div>
      <p className="copy">© 2026 · Pedro Augusto & Raul Galdino · Programação Web</p>
    </footer>
  )
}

export default Rodape