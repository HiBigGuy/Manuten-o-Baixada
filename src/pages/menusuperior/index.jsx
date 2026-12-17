import logo from './src/solicitacao.svg'
import seta from './src/seta.svg'
import night from './src/night.svg'
import notificacao from './src/notificacao.svg'
import perfil from './src/perfil.svg'
import './style.css'

const Titulo = "Gestão de Manutenção"
const Aba = "Dashboard"
const Superintendencia = "Baixada 2"

function MenuSuperior() {
  return (
    <header className="menuSuperior">
      <div className="menuSuperiorEsquerda">
        <img src={logo} alt="Logo" className="logo" />
        <span className="titulo">{Titulo}</span>
        <img src={seta} alt="Seta" className="seta" />
        <span className="aba">{Aba}</span>
        

      </div>
      <div className="menuSuperiorDireita">
        <div className="superintendencia-container">
        <select
          id="superintendencia"
          name="superintendencia"
          value={Superintendencia}
          onChange={(e) => setSuperintendencia(e.target.value)}
          required
        >
          <option value="Baixada 2">Baixada 2</option>
          <option value="Baixada 1">Baixada 1</option>

        </select>
        </div>

        <button className="corTemplate"><img src={night} alt="Logo" /></button>
        <button className="notificações"><img src={notificacao} alt="Notificações" /></button>
        <button className="perfil"><img src={perfil} alt="Perfil" /></button>

      </div>

    </header>
  )
}

export default MenuSuperior