import {NavLink, Outlet} from "react-router"

export function Layout() {
    return (
        <>
            <nav className="flex gap-2 p-2">
                <NavLink to='/'></NavLink>
                <NavLink to='/'></NavLink>
            </nav>

            <main>
                <Outlet/>
            </main>
        </>
    )
}