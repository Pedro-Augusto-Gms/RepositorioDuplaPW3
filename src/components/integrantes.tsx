import '../styles/integrantes.css'

const integrantes = [
  {
    inicial: 'P',
    nome: 'Pedro Augusto',
    descricao: 'Estudante de Ciência da Computação, aprendendo desenvolvimento web e explorando novas tecnologias.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    cor: '#1a1a1a',
  },
  {
    inicial: 'R',
    nome: 'Raul Galdino',
    descricao: 'Estudante de Ciência da Computação, apaixonado por interfaces e pela construção de experiências web.',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
    cor: '#c9622f',
  },
]

function Integrantes() {
  return (
    <section id="integrantes">
      <p className="section-titulo">Integrantes</p>
      <div className="integrantes-grid">
        {integrantes.map((pessoa) => (
          <div className="card" key={pessoa.nome}>
            <div className="avatar" style={{ background: pessoa.cor }}>
              {pessoa.inicial}
            </div>
            <h3>{pessoa.nome}</h3>
            <p>{pessoa.descricao}</p>
            <div className="skills">
              {pessoa.skills.map((s) => (
                <span className="tag" key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Integrantes