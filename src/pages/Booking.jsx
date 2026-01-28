import { useState } from "react";
import '../Style/Booking.css';
import useModifyDate from '../customHooks/useModifyDate';
const Booking = ()=>{
    const bookingDetails = JSON.parse(localStorage.getItem("bookingDetails"));
    const [formData, setFormData] = useState({
        fullName: "Gunjan",
        email: "",
        checkIn: bookingDetails.checkin,
        checkOut: bookingDetails.checkout,
        guests: bookingDetails.guests,
        specialRequest: "",
      });
      const checkindate = useModifyDate(bookingDetails.checkin);
      const checkoutdate= useModifyDate(bookingDetails.checkout);
      const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
          ...prev,
          [name]: value,
        }));
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Booking Submitted: ", formData);
        // You can later connect this to API
      };
    
      return (
        <div className="booking-page">
        {/* Left: User Details */}
        <div className="user-details">
          <h2>1️⃣ Enter your details</h2>
          <p>We will use these details to share your booking information</p>
          <div className="full-name-and-email">
            <div>
          <label>Full Name</label>
          <input type="text" placeholder="Full Name" value={formData.fullName}/>
          </div>
          <div>
          <label>Email Address</label>
          <input type="email" placeholder="Email Address" />
          </div>
          </div>
          <label>Mobile Number</label>
          <div className="mobile-input">
            <select>
              <option>+91</option>
            </select>
            <input type="text" placeholder="Phone Number" />
            <span className="verified">✔ Verified</span>
          </div>
  
          <button className="continue-btn">Continue</button>
        </div>
  
        {/* Right: Booking Summary */}
        <div className="booking-summary">
          <h3>🏨 {bookingDetails.hotelName}</h3>
          <p><strong>4.6 ⭐</strong> (1328 Ratings) · Excellent</p>
          <p>{bookingDetails.nights} Night</p>
          <p>{checkindate} – {checkoutdate} · {bookingDetails.rooms} Room, {bookingDetails.guests} Guest</p>
  
          <div className="price-breakdown">
            <div><span>Room price</span><span>{Math.round(bookingDetails.price)} / Night</span></div>
            <div><span>Coupon Discount</span><span>{(bookingDetails.discount)*100}%</span></div>
            <div><span>Total Price</span><span>{Math.round(bookingDetails.totalprice)}</span></div>
            <div><span>Taxes</span><span>{bookingDetails.taxes}</span></div>
          </div>
  
          <hr />
  
          <div className="payable">
            <strong>Payable Amount</strong>
            <strong>{Math.round(bookingDetails.finalprice)}</strong>
          </div>
  
          <p className="alert">⚡ 9 people booked this hotel in last 6 hours</p>
        </div>
      </div>
      );
}
export default Booking;