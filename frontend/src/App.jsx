import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Navbar2 from './components/Navbar2';
import Navbar3 from './components/Navbar3';
import Navbar4 from './components/Navbar4';
import Home from './pages/Home';
import Home2 from './pages/Home2';
import Home3 from './pages/Home3';
import Home4 from './pages/Home4';
import About from './pages/About';
import Contact from './pages/contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Footer from './components/Footer';
import Sing from './pages/Sing';
import Blog from './pages/Blog';
import Membership from './pages/Membership';

const NavbarSwitch = () => {
  const location = useLocation();

  if (location.pathname === '/home2') {
    return <Navbar2 />;
  } else if (location.pathname === '/home3') {
    return <Navbar3 />;
  } else if (location.pathname === '/home4') {
    return <Navbar4 />;
  } else {
    return <Navbar />;
  }
};

const App = () => {
  return (
    <Router>
      <NavbarSwitch />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home2" element={<Home2 />} />
          <Route path="/home3" element={<Home3 />} />
          <Route path="/home4" element={<Home4 />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/sing" element={<Sing />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

export default App;

