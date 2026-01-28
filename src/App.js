import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Home from './pages/Home.jsx';
import HotelDetails from './pages/HotelDetails.jsx';
import Booking from './pages/Booking.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import NavigationBar from './components/Navbar.jsx';
import HotelList from './pages/HotelList.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./components/firebase";
import { useEffect, useState } from "react";
import Payment from './pages/Payment.jsx';

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login" || location.pathname === "/register";

  const [user, setUser] = useState(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
  }, []);

  return (
    <div>
      {!hideNavbar && <NavigationBar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/hotel" element={<HotelList />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/dashboard" element={user ? <UserDashboard /> : <Login />} />
        <Route path="/admin" element={user ? <AdminDashboard /> : <Login />} />
        <Route path="/payment" element={user ? <Payment/> : <Login />} />
      </Routes>
    </div>
  );
}
export default App;
