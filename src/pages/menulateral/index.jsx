import potato from './src/potato.svg'
import estatisticas from './src/estatisticas.svg'
import OS from './src/OS.svg'
import solicitacao from './src/solicitacao.svg'
import produtividade from './src/produtividade.svg'
import equipamentos from './src/equipamento.svg'
import escala from './src/escala.svg'
import administracao from './src/administracao.svg'
import estoque from './src/estoque.svg'
import relatorio from './src/relatorio.svg'
const [visivel, setVisivel] = useState(false);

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
            
            <div className="menuLateralCategoriaContainer">
                <p className="menuLateralCategoria1">Principal</p>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria1Button1" onClick={() => setVisivel((anterior) => !anterior)}>
                    <img className="menuLateralButtonImg" src={estatisticas} />
                    Dashboard</button>

                </div>
            
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria1Button2">
                    <img className="menuLateralButtonImg" src={OS} />
                    Ordens de Serviço</button>
                </div>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria1Button3">
                    <img className="menuLateralButtonImg" src={solicitacao} />
                    Solicitações</button>
                </div>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria1Button4">
                    <img className="menuLateralButtonImg" src={produtividade} />
                    Preventiva</button>
                </div>
            </div>
            <div className="menuLateralCategoriaContainer">
                <p className="menuLateralCategoria2">Recursos</p>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria2Button1">
                    <img className="menuLateralButtonImg" src={equipamentos} />
                    Equipamentos</button>
                </div>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria2Button2">
                    <img className="menuLateralButtonImg" src={escala} />
                    Equipes e Escala</button>
                </div>
                <div className="menuLateralButtonContainer">
                <button className="menuLateralCategoria2Button3">
                    <img className="menuLateralButtonImg" src={estoque} />
                    Estoque</button>
                </div>
            </div>
            <div className="menuLateralCategoriaContainer">
                <p className="menuLateralCategoria3">Gestão</p>
                <div className="menuLateralButtonContainer">
                    <button className="menuLateralCategoria3Button1">
                        <img className="menuLateralButtonImg" src={relatorio} />
                        Relatórios</button>
                </div>
                <div className="menuLateralButtonContainer">
                    <button className="menuLateralCategoria3Button2">
                        <img className="menuLateralButtonImg" src={administracao} />
                        Administração</button>
                </div>
            </div>
        </section>
    </aside>
    )
}

export default NavegadorLateral 