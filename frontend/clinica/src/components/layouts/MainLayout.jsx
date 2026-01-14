import Navbar from "./navbar/Navbar"
import Sidebar from "./sidebar/Sidebar"
import { useContext } from "react";
import { Context } from "../../context/UserContext";

function MainLayout({ children }) {
  const { logout, user } = useContext(Context)

  return (
    <>
      <Navbar />
      <main className="p-4">
        <Sidebar user={user} logout={logout} />
        {children}
      </main>
    </>
  )
}

export default MainLayout