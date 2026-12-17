import { createRoot } from 'react-dom/client'
import {RouterProvider} from "react-router/dom";
import {createBrowserRouter} from "react-router";
import './index.css'
import App from './App.jsx'
import {Layout, Conference} from "./components/index.js";
import {ConferenceDetail} from "./components/Conference/[id]/ConferenceDetail.jsx";
import {Page404} from "./components/Page404/Page404.jsx";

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
