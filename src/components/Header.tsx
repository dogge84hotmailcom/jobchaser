import { Link } from "react-router-dom";
import { useTheme } from "./themecontext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header>
        <h1>Välkommen till Jobchaser!</h1>
        <nav>
          <Link to="/jobs">Jobb</Link>
          <Link to="/signin">Sign in</Link>
          <Link to="/signup">Skapa konto</Link>
        </nav>
        <button type="button" onClick={toggleTheme}>
          Dark/Light Theme
        </button>
      </header>
    </>
  );
}
