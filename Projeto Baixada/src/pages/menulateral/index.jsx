import potato from './src/potato.svg'
import './style.css'

function NavegadorLateral() {
  return (
    <aside className="menuLateral">
        <div className="menuLateralTopo">
            <div className="menuLateralLogo">
                <img src={potato} alt="Mascote eletricista" />
            </div>
            <div className="menuLateralTitulo">
            <h1 className="menuLateralTituloH1">Manutenção Baixada</h1>
            <h3 className="menuLateralTituloH3">Gestão de Manutenção</h3>
        </div>
        </div>

        <section className="menuLateralMeio">
            <div>
                <p className="menuLateralCategoria1">Principal</p>
                <button className="menuLateralCategoria1Button1">Dashboard</button>
                <button className="menuLateralCategoria1Button2">Ordens de Serviço</button>
                <button className="menuLateralCategoria1Button3">Solicitações</button>
                <button className="menuLateralCategoria1Button4">Preventiva</button>
            </div>
            <div>
                <p className="menuLateralCategoria2">Recursos</p>
                <button className="menuLateralCategoria2Button1">Equipamentos</button>
                <button className="menuLateralCategoria2Button2">Equipes e Escala</button>
                <button className="menuLateralCategoria2Button3">Estoque</button>

            </div>
            <div>
                <p className="menuLateralCategoria3">Gestão</p>
                <button className="menuLateralCategoria3Button1">Relatórios</button>
                <button className="menuLateralCategoria3Button2">Administração</button>
            </div>
        </section>
    </aside>
    )
}

export default NavegadorLateral 