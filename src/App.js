import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Home from './pages/Home.jsx';
import HotelDetails from './pages/HotelDetails.jsx';
import Booking from './pages/Booking.jsx';
import UserDashboard from './pages/UserDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import NavigationBar from './components/Navbar.jsx';
import HotelList from './pages/HotelList.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
function App() {
  const location = useLocation(); // Get the current route
  // Hide NavigationBar on login and register pages
  const hideNavbar = location.pathname === "/login" || location.pathname === "/register";
  return (
    <div>
     {!hideNavbar && <NavigationBar />} 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/hotel" element={<HotelList/>} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

     

     
     </div>
    // <div>
    //   gyjguyguy
    // </div>
  );
}

export default App;
