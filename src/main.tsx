import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignInPage from './pages/SignInPage.tsx'
import SignUpPage from './pages/SignUpPage.tsx'
import ItemsPage from './pages/ItemsPage.tsx'
import AddItem from './pages/AddItem.tsx'
import EditItem from './pages/EditItem.tsx'
import ItemInfo from './pages/ItemInfo.tsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import RootDash from './pages/RootDash.tsx'
import axios from 'axios'

const getItems = async() =>{
  const response = await axios.get('https://dashboard-back-api.wasmer.app/api/items' ,{
    headers : {
      'Accept' : 'application/json',
      "Authorization" : localStorage.getItem('token')
    }
  })
  return response.data
}
const routes = createBrowserRouter([
  {
    path : "/" ,
    element : <SignInPage />,
  }, 
  {
    path : "signup" ,
    element : <SignUpPage />
  },
  {
    path : "/items",
    element : <RootDash/>,
    children :[
      {
        path : '',
        element : <ItemsPage />,
        loader : getItems
      },
      {
        path : "additem",
        element : <AddItem />
      },
      {
        path : "edititem/:id",
        element : <EditItem />
      },
      {
        path : "iteminfo",
        element : <ItemInfo />
      }
    ]
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={routes}/>
  </StrictMode>,
)
