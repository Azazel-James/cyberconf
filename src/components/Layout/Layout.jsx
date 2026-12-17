import {NavLink, Outlet} from "react-router"

export function Layout() {
    return (
        <>
            <nav className="flex gap-2 p-5 text-lg font-semibold underline underline-offset-1">
                <NavLink to='/'>Accueil</NavLink>
            </nav>

            <main>
                <Outlet/>
            </main>
        </>
    )
}