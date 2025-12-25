import { Outlet } from 'react-router-dom';
import Login from '../Pages/Login';
import NavBar from '../Pages/NavBar';


const MainLayout = () => {
  return (
    <>
      <NavBar/>
      <Outlet />
    </>
  )
}

export default MainLayout