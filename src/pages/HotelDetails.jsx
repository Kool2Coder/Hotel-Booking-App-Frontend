import React, { useEffect, useState } from 'react';
import '../Style/HotelDetails.css';
import { useNavigate, useParams } from 'react-router-dom';
import useAxios from '../customHooks/useAxios';
import Loader from '../components/Loader';
import { format } from 'date-fns';
const HotelDetails = () => {

    const {id}= useParams();
    const [selectedRoom,setSelectedRoom] = useState("Deluxe Room");
    const [checkInDate, setCheckInDate] = useState(new Date());
    const [checkOutDate, setCheckOutDate] = useState(new Date(Date.now() + 86400000)); // +1 day
    const [guests, setGuests] = useState(1);
    const [rooms, setRooms] = useState(1);
    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState(0);
    const [hotelPrice, setHotelPrice] = useState(0);
    const navigate = useNavigate();
    const [hotelDetails]=useAxios("http://localhost:8080/hotel-booking/hotelDetailsById/"+id);
    const bookingDetails={
      checkin:'',
      checkout:'',
      guests:'',
      rooms:'',
      price:'',
      discount:'',
      totalprice:'',
      taxes:'',
      finalprice:'',
      nights:'',
      hotelName:'',
      rating:'',

    }
  
    if (!hotelDetails ||hotelDetails.length === 0) {
        return <Loader/>;
      }
    
    const executivePrice = (hotelDetails.price * 120)/100;
    const familyRoomPrice = (hotelDetails.price * 130)/100;

const handleCouponApply = () => {
  if (coupon === "WELCOME80") {
    setDiscount(0.8); // 80% discount
  } else {
    alert("Invalid Coupon Code");
    setDiscount(0);
  }
};
let nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24));
let basePrice = hotelPrice * nights*rooms;
let finalPrice = basePrice * (1 - discount);
let taxes = 195;
let totalPrice = finalPrice + taxes;
const selectRoom =(type,price)=>{
    debugger;
    const Price = parseInt(price.replace(/[^0-9]/g, ""), 10);
    setHotelPrice(Price);
    setSelectedRoom(type);
}
const handleBookNowClick = () => {
  bookingDetails["checkin"]=checkInDate;
  bookingDetails["checkout"]=checkOutDate;
  bookingDetails["guests"]=guests;
  bookingDetails["rooms"]= rooms;
  bookingDetails["price"]=hotelPrice;
  bookingDetails["discount"]=discount;
  bookingDetails["totalprice"]=totalPrice;
  bookingDetails["taxes"]= 195;
  bookingDetails["finalprice"]=finalPrice;
  bookingDetails["nights"]=nights;
  bookingDetails["hotelName"]=hotelDetails.hotelName
  
  localStorage.setItem("bookingDetails", JSON.stringify(bookingDetails));
  navigate(`/booking/${id}/`);
};
    return (
      <div className="hotel-details-container1">
        <div className="hotel-header">
          <h1>{hotelDetails.hotelName}</h1>
          <p>{hotelDetails.address}, {hotelDetails.city}, India</p>
        </div>
  
        <div className="hotel-gallery">
          <img src={"/"+hotelDetails.hotelImagesUrl[0].replace(/\.jpeg$/i, '_cropped.jpeg')} alt="Main" />
          <img src={"/"+hotelDetails.hotelImagesUrl[1].replace(/\.jpeg$/i, '_cropped.jpeg')} alt="Lobby" />
          <img src={"/"+hotelDetails.hotelImagesUrl[2].replace(/\.jpeg$/i, '_cropped.jpeg')} alt="Room" />
          <img src="/pool_image.jpg" alt="Pool" />
           <img src="/dining.jpg" alt="Dining" /> 
        </div>
  
        <div className="hotel-details-info">
          <div className="price-section">
            <h2> ₹{finalPrice>0 && Math.round(finalPrice)}{finalPrice==0 && Math.round(hotelDetails.price)} / night</h2>
          </div>
  
          <div className="overview">
            <h2>Overview</h2>
            <p>
            {hotelDetails.overView}
            </p>
          </div>
          <div className="booking-summary-card">
  <h2>₹{finalPrice>0 && Math.round(finalPrice)}{finalPrice==0 && setHotelPrice(hotelDetails.price)} {discount > 0 && <span className="strike">₹{Math.round(basePrice)}</span>}{discount > 0 && <span className="discount-text">({discount * 100}% off)</span>}</h2>
  <small>+ taxes & fees: ₹{taxes}</small>

  <div className="booking-options">
    <div>
    <label>Check-in:</label>
    <input type="date" value={format(checkInDate, 'yyyy-MM-dd')} onChange={(e) => setCheckInDate(new Date(e.target.value))} />
    </div>
    <div>
    <label>Check-out:</label>
    <input type="date" value={format(checkOutDate, 'yyyy-MM-dd')} onChange={(e) => setCheckOutDate(new Date(e.target.value))} />
    </div>
    <div>
    <label>Guests:</label>
    <input type="number" value={guests} min={1} onChange={(e) => setGuests(parseInt(e.target.value))} />
    </div>
    <div>
    <label>Rooms:</label>
    <input type="number" value={rooms} min={1} onChange={(e) => setRooms(parseInt(e.target.value))} />
    </div>
  </div>

  <div className="coupon-section">
    <input type="text" placeholder="Enter Coupon" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
    <button onClick={handleCouponApply}>Apply</button>
  </div>

  <div className="price-summary">
    <p>Your savings: ₹{Math.round(basePrice - finalPrice)}</p>
    <p>Total price: ₹{Math.round(totalPrice)}</p>
  </div>
  <div className="continue-button-container">
  <button className="continue-button" onClick={handleBookNowClick}>Continue to Book</button>
  </div>

  <div className="notice">
    <p>⚡ 12 people booked this hotel in the last 6 hours</p>
    <p><strong>Cancellation Policy:</strong> Free until 24 hrs before check-in</p>
    <p>Follow safety measures advised at the hotel</p>
  </div>
</div>
          <div className="rooms">
            <h2>Available Room Types</h2>
            {[
              { type: "Deluxe Room", price: "₹"+ hotelDetails.price},
              { type: "Executive Suite", price: "₹"+executivePrice},
              { type: "Family Room", price: "₹"+familyRoomPrice},
            ].map((room, idx) => (
              <div key={idx} className="room-card">
                <h4>{room.type}</h4>
                <p>{room.price} / night</p>
                <button
      className={selectedRoom === room.type ? "selected-room" : ""}
      onClick={() => selectRoom(room.type, room.price)}
    >
      {selectedRoom === room.type ? "Selected ✅" : "Select"}
    </button>
               
              </div>
            ))}
          </div>

          <div className="reviews">
            <h2>User Reviews</h2>
            {hotelDetails["reviews"].map((item, idx) => (
            <div key={idx} className="review-card">
            {"⭐".repeat(item.rating)} “{item.comment}” — Priya S.
          </div>
            ))}
            
          </div>
  
{/*           <div className="nearby">
            <h2>Nearby Places</h2>
            <ul>
              <li>Lalbagh Botanical Garden – 2 km</li>
              <li>Bangalore Palace – 4 km</li>
              <li>UB City Mall – 1.5 km</li>
            </ul>
            <iframe
              title="map"
              className="map"
              src="https://www.google.com/maps/embed/v1/place?q=MG+Road+Bengaluru+India&key=YOUR_API_KEY"
              allowFullScreen
            />
          </div> */}
        </div>
      </div>
    );
  };
  
  export default HotelDetails;
  
