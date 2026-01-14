import { Outlet } from 'react-router-dom';

function Admin() {
    return (
        <section className='container'>
            <Outlet />
        </section>
    )
}

export default Admin;