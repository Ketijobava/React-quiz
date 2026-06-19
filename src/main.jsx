import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { ArrowRight, Mail, MapPin, Menu, UsersRound } from "lucide-react";
import "./styles.css";

const usersUrl = "https://jsonplaceholder.typicode.com/users";

function Header() {
  return (
    <header className="site-header">
      <NavLink className="brand" to="/" aria-label="Home">
        <span className="brand-mark">R</span>
        <span>React Studio</span>
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>

      <button className="icon-button" type="button" aria-label="Menu">
        <Menu size={20} />
      </button>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <p>React Studio</p>
      <p>Built with React, routing, and live JSONPlaceholder data.</p>
    </footer>
  );
}

function HomePage() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Modern people directory</p>
        <h1>Find the right user data in a cleaner way.</h1>
        <p className="hero-text">
          A compact React app with smooth navigation, shared layout, and a users page powered by live API data.
        </p>
        <NavLink className="primary-button" to="/users">
          View users
          <ArrowRight size={18} />
        </NavLink>
      </div>

      <div className="hero-media" aria-label="Workspace with laptop and phone">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80"
          alt="Laptop on a desk showing a digital workspace"
        />
      </div>
    </section>
  );
}

function UsersPage() {
  const [users, setUsers] = React.useState([]);
  const [status, setStatus] = React.useState("loading");

  React.useEffect(() => {
    let ignore = false;

    async function loadUsers() {
      try {
        const response = await fetch(usersUrl);

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        if (!ignore) {
          setUsers(data);
          setStatus("ready");
        }
      } catch {
        if (!ignore) {
          setStatus("error");
        }
      }
    }

    loadUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <section className="users-page">
      <div className="section-heading">
        <p className="eyebrow">API Data</p>
        <h1>Users</h1>
      </div>

      {status === "loading" && <p className="state-message">Loading users...</p>}
      {status === "error" && <p className="state-message">Users could not be loaded. Please try again later.</p>}

      {status === "ready" && (
        <div className="users-grid">
          {users.map((user) => (
            <article className="user-card" key={user.id}>
              <div className="user-avatar">
                <UsersRound size={24} />
              </div>
              <div>
                <h2>{user.name}</h2>
                <p className="username">@{user.username}</p>
              </div>
              <div className="user-detail">
                <Mail size={17} />
                <span>{user.email}</span>
              </div>
              <div className="user-detail">
                <MapPin size={17} />
                <span>{user.address.city}</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/users" element={<UsersPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(<App />);
