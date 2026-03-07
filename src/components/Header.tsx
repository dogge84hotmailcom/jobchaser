import { Link } from "react-router-dom";
import { useTheme } from "./themecontext";
import { Moon, Sun, Briefcase, LogIn, UserPlus } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="header">
        <h1>Välkommen till Jobchaser!</h1>
        <nav>
          <Link to="/jobs">
            <Briefcase size={24} />
          </Link>
          <Link to="/signin">
            <LogIn size={24} />
          </Link>
          <Link to="/signup">
            <UserPlus size={24} />
          </Link>
        </nav>
        <button type="button" onClick={toggleTheme}>
          {theme === "dark" ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </header>
    </>
  );
}
