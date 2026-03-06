import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Buffet from './components/Buffet';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
    setSearchOpen(false);
    setLoginOpen(false);
  };

  const toggleSearch = () => {
    setSearchOpen(!searchOpen);
    setLoginOpen(false);
  };

  const toggleLogin = () => {
    setLoginOpen(!loginOpen);
    setSearchOpen(false);
  };

  const closeAll = () => {
    setSearchOpen(false);
    setLoginOpen(false);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-nobu-black w-full overflow-x-hidden relative">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <Header
        onMenuClick={toggleSidebar}
        onSearchClick={toggleSearch}
        onLoginClick={toggleLogin}
        searchOpen={searchOpen}
        loginOpen={loginOpen}
        sidebarOpen={sidebarOpen}
      />
      <main 
        className="lg:ml-0 pt-0"
        onClick={closeAll}
      >
        <Hero onReserveClick={() => setReservationOpen(true)} />
        <Menu />
        <Buffet />
        <Footer />
      </main>
      <ReservationModal isOpen={reservationOpen} onClose={() => setReservationOpen(false)} />
    </div>
  );
}

export default App;
