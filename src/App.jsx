import React from "react";
import { createBrowserRouter, Router, RouterProvider } from "react-router-dom";
import RootLayout from "./layout/rootLayout";
import Home from "./components/pages/home";
import ShopAll from "./components/pages/shopAll";
import About from "./components/pages/about";
import AddToCart from "./components/pages/addToCart";

function App(){
  const router = createBrowserRouter([
    {
      path: '/',
      element: <RootLayout/>,
      children: [
        {
          index: true,
          element: <Home/>
        },
        {
           index: 'shopAll',
           element: <ShopAll/>
        },
        {
          index: 'about',
          element: <About/>
        },
        {
          index: 'addToCart',
          element: <AddToCart/>

        }
      ]
    }
  ])
  return(
    <RouterProvider router = {router}/>
  )
}
export default App

