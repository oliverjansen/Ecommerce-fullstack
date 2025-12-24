import MainLayout from './layouts/MainLayout';
import Login from './Pages/Login';
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from 'react-router-dom';

import Register from './Pages/Register';
import Products from './Pages/Products';
import Home from './Pages/Home';

const App = () => {
  
  let router = createBrowserRouter( 
    createRoutesFromElements(
      <Route path='/' element={<MainLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/products' element={<Products/>}/>
      </Route>
    ));

  return <RouterProvider router={router}/>;
};



export default App;
