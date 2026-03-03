import '../styles/projetos.css'

const projetos = [
  {
    emoji: '⚛️',
    titulo: 'Portfólio em React',
    descricao: 'Este portfólio, construído com React e TypeScript.',
    tags: ['React', 'TypeScript', 'Vite'],
    cor: '#ddf5e4',
  },
]

function Projetos() {
  return (
    <section id="projetos" style={{ background: '#fff' }}>
      <p className="section-titulo">Projetos</p>
      <div className="projetos-grid">
        {projetos.map((p) => (
          <div className="projeto-card" key={p.titulo}>
            <div className="projeto-thumb" style={{ background: p.cor }}>
              {p.emoji}
            </div>
            <div className="projeto-info">
              <h4>{p.titulo}</h4>
              <p>{p.descricao}</p>
              <div className="skills">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projetos