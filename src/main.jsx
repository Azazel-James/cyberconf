import { createRoot } from 'react-dom/client'
import {RouterProvider} from "react-router/dom";
import {createBrowserRouter} from "react-router";
import './index.css'
import {Layout, Conference, Page404, ConferenceDetail} from "./components/index.js";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout/>,
        children: [
            {index: true, element: <Conference/> },
            {path: '/conference/:id' , element: <ConferenceDetail/> },
            {path: '/404', element: <Page404/>}
        ]
    }
])

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router}/>
)
