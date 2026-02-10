import {Link} from 'react-router-dom'

export default function Header (){

    return (
        <>
        <header>
        <h1>Välkommen till Jobchaser!</h1>
        <nav>
            <Link to = "/jobs">Jobb</Link>
            <Link to = "/signin">Sign in</Link>
            <Link to= "/signup">Skapa konto</Link>
        </nav>
        </header>
        </>
    )
}