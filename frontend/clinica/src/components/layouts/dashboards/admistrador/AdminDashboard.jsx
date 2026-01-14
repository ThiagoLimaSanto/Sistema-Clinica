import {useListarConsultas, useListarFinalizadas} from '../../../../hooks/useConsultas'
import { useListarPacientes } from '../../../../hooks/usePacientes'
import './Admin.css'

function AdminDashboard() {
    const { data: consultas, isLoading } = useListarConsultas()
    const { data: finalizadas, isLoading: isLoadingFinalizadas } = useListarFinalizadas()
    const { data: pacientes, isLoading: isLoadingPacientes } = useListarPacientes()

    if (isLoading || isLoadingFinalizadas || isLoadingPacientes) return <p>Carregando...</p>;
    
    return (
        <section className='container-dashboard'>
            <div>
                <h1>Início</h1>
            </div>
            <div className='cads-container'>
                <div className="item">
                    <h2>Pacientes ativos</h2>
                    <p className='pacientes'>{pacientes.total && pacientes.total}</p>
                </div>
                <div className="item">
                    <h2>Novos agendamentos hoje</h2>
                    <p className='agendas'>{consultas.total && consultas.total}</p>
                </div>
                <div className="item">
                    <h2>Consultas realizadas</h2>
                    <p className='consultas'>{finalizadas.total && finalizadas.total}</p>
                </div>
                <div className="item">
                    <h2>Gegar Relatórios</h2>
                </div>
            </div>
        </section>
    )
}

export default AdminDashboard;