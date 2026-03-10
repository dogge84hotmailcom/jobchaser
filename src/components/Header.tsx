import { Link } from "react-router-dom";
import { useTheme } from "./themecontext";
import { Moon, Sun, Briefcase, LogIn, UserPlus, Bookmark } from "lucide-react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header className="header">
        <div className="header-headline">
          <h1>Jobchaser</h1>
        </div>
        <div className="header-control">
          <nav className="header-nav">
            <Link to="/jobs" data-tooltip="Jobs">
              <Briefcase size={32} />
            </Link>
            <Link to="/signin" data-tooltip="Sign in">
              <LogIn size={32} />
            </Link>
            <Link to="/signup" data-tooltip="Create account">
              <UserPlus size={32} />
            </Link>
            <Link to="/saved-jobs" data-tooltip="Saved Jobs">
              <Bookmark size={32} />
            </Link>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            data-tooltip={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={32} /> : <Moon size={32} />}
          </button>
        </div>
      </header>
    </>
  );
}
