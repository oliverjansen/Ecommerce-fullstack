import { Outlet } from 'react-router-dom';
import Login from '../Pages/Login';
import NavBar from '../Pages/NavBar';


const MainLayout = () => {
  return (
    <>
      <NavBar/>
      <div className="mt-16 p-6">
        <Outlet />
      </div>
    </>
  )
}

export default MainLayout