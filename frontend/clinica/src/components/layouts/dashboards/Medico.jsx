import { Outlet } from 'react-router-dom';

function Medico() {
    return (
        <section className='container'>
            <Outlet />
        </section>
    )
}

export default Medico;