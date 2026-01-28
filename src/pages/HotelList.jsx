import React, { useState } from 'react';
import '../Style/HotelList.css';
import { useNavigate } from 'react-router-dom';
import useAxios from '../customHooks/useAxios';

const HotelList = () => {
  const [filters, setFilters] = useState({
    city: '',
    checkIn: '',
    checkOut: '',
    guests: '',
    rooms: '',
  });

  const [searchResults, setSearchResults] = useState([]);
   const navigate = useNavigate();

  const hotelList = useAxios("http://localhost:8080/hotel-booking/hotelListWithImages");
  console.log(hotelList);
  const handleInputChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    const results = hotelList[0].filter((hotel) => {
      const cityMatch = !filters.city || hotel.city.toLowerCase().includes(filters.city.toLowerCase());
      return cityMatch;
    });

    setSearchResults(results);
  };
  const calculateGSTAndCharges= (price) =>{
       const GST = (price*18)/100;
       const TotalCharges = GST+33;
       return TotalCharges;
  }
 const handleViewDetailsClick = (e,id) => {
    e.stopPropagation(); 
    navigate(`/hotel/${id}/`);
 }
 const handleBookNowClick = (e, id) => {
    e.stopPropagation(); 
    navigate(`/booking/${id}/`);
  };
  const handleCardClick=(id)=>{
    navigate(`/hotel/${id}/`);
  }
  return (


    <div className="hotel-list-container">
      <h2 className="page-title">Find Hotels</h2>
      <div className="search-section">
        <input type="text" placeholder="City" name="city" onChange={handleInputChange} />
        <input type="date" name="checkIn" onChange={handleInputChange} />
        <input type="date" name="checkOut" onChange={handleInputChange} />
        <input type="number" placeholder="Guests" name="guests" min="1" onChange={handleInputChange} />
        <input type="number" placeholder="Rooms" name="rooms" min="1" onChange={handleInputChange} />
        <button className="search-button" onClick={handleSearch}>Search</button>
      </div>

      <div className="hotel-list-grid" >
        {searchResults.map((hotel) => (
          <div className="hotel-list-card" key={hotel.hotelId} onClick={() => handleCardClick(hotel.hotelId)}>
            <img src={hotel.hotelImagesUrl[0].replace(/\.jpeg$/i, '_cropped.jpeg')} alt={hotel.hotelName} className='hotel-image' loading='lazy'/>
            <div className="hotel-info">
            <div className='hotel-details'>
              <h3>{hotel.hotelName}</h3>
              <p>{hotel.city}</p>
              <p style={{fontWeight: 100, fontSize: 15}}><i>{hotel.address}</i></p>
              </div>
              <div className='rating-and-facility'> 
                <div className='rating-tag'>
              {1 && (
        <p className="hotel-rating">⭐ {hotel.rating} / 5</p>
      )} 
        <p className="customer-rating-count">(69 Ratings)</p>
        <p className="rating-label">Excellent</p>
      </div>
          <div className="facility-tag">
            <div className='facility-item'>
          <i className='fas fa-wifi facility-icon'></i><span>Free Wifi</span></div>
          <div className='facility-item'>
          <i className='fas fa-video facility-icon'></i><span>CCTV Camera</span></div>
          <div className='facility-item'>
          <i className='fas fa-car facility-icon'></i><span>Parking Facility</span></div>
          <div className='facility-item'>
          <i className='facility-icon'></i><span>+8more</span></div>
          </div>
          </div>
              <div className='booking-buttons'>
              <p className='hote-price-details'>₹{hotel.price} / night<p style={{fontWeight: 2, fontSize: 15}}> + {calculateGSTAndCharges(hotel.price)} taxes & fees · per room per night</p></p>
              <button className="details-button" onClick={(e) => handleViewDetailsClick(e,hotel.hotelId)}>View Details</button>
              <button className="book-button" onClick={(e) => handleBookNowClick(e, hotel.hotelId)}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
        {searchResults.length === 0 && (
          <p style={{ padding: '20px', color: '#555' }}>No hotels found. Please search above.</p>
        )}
      </div>
    </div>
  
  );
};

export default HotelList;
