import { Outlet } from 'react-router';
import Navigation from '../navigation';
import './layout.css';

const Layout = () => {
  return (
    <div className="layout">
      <Navigation />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
