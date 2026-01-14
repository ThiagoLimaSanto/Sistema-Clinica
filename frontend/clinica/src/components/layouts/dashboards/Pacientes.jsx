import { Outlet } from 'react-router-dom';

function Pacientes() {
    
    return (
        <section className='container'>
            <Outlet/>
        </section>
    )
}

export default Pacientes;