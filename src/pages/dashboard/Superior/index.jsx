import './style.css'

function Dashboard() {
  return (
    <div className="dashboardConteiner">
      <div className='dashboardSuperior'>
        <div className='dashboardSuperiorEsquerdo'>
          <div className='dashboardTitulo'>
            <div className='dashboardBola'></div>
            <p className='dashboardTituloTexto'>
              VISÃO OPERACIONAL
            </p>
          
          </div>
          <div className='tituloDaPagina'>
            <h1 className='tituloDaPaginaH1'>
              Dashboard Operacional
            </h1>

            <p>Acompanhe os indicadores e as atividades da sua superintendência.</p>

          </div>
        </div>
        <div className='dashboardSuperiorDireito'>
          <select name="periodo" id="periodo">
            <option value="">Selecione o Período</option>
            <option value="Este mês">Este mês</option>  
            <option value="Mês passado">Novembro</option>  
            <option value="Mês retrasado">Outubro"</option>  
            <option value="Mês retrasado">Setembro"</option>  
          </select>
          <div className='dashboardSuperiorAdicionar'>
            <button className='AdicionarOS'>
              Adicionar OS
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

