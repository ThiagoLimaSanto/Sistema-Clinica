import { Outlet } from 'react-router-dom';

function Atendente() {
    return (
        <section className='container'>
            <Outlet />
        </section>
    )
}

export default Atendente;