import { useEffect } from 'react';
import {
  HashRouter,
  Navigate,
  NavLink,
  Route,
  Routes,
  useLocation,
} from 'react-router';
import { HeroesPage } from './pages/HeroesPage';
import { ItemsPage } from './pages/ItemsPage';
import { SkillsPage } from './pages/SkillsPage';

const NAV_ITEMS = [
  { to: '/heroes', label: 'Heroes' },
  { to: '/skills', label: 'Skills' },
  { to: '/items', label: 'Items' },
] as const;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app">
        <header className="topbar">
          <div className="topbar__inner">
            <NavLink to="/heroes" className="brand" aria-label="Dota Cards home">
              <span className="brand__mark" aria-hidden="true">
                DC
              </span>
              <span className="brand__text">
                Dota<strong>Cards</strong>
              </span>
            </NavLink>
            <nav className="nav" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <span className="topbar__tag">Pick · Ban · Repeat</span>
          </div>
        </header>
        <main className="container">
          <Routes>
            <Route path="/heroes" element={<HeroesPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/items" element={<ItemsPage />} />
            <Route path="*" element={<Navigate to="/heroes" replace />} />
          </Routes>
        </main>
        <footer className="footer">
          <div className="footer__inner">
            <span>Click a card to ban it. Click again to bring it back.</span>
            <span>Fan-made draft board · Dota 2 card art © Valve Corporation</span>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}
