// Payment.jsx
import axios from "axios";

function Payment() {
  const handlePayment = async () => {
    try {
      const response = await axios.post("http://localhost:8080/api/payment/create-order", {
        amount: 50000, // ₹500 in paise
      });

      const order = response.data;

      const options = {
        key: "rzp_test_1KHQElxwQasiDL", // Replace with your Razorpay Key ID
        amount: order.amount,
        currency: "INR",
        name: "Hotel Booking App",
        description: "Room Booking Payment",
        order_id: order.id,
        handler: function (response) {
          alert("Payment successful!");
          console.log(response); // You can verify payment in backend using response.razorpay_payment_id
        },
        prefill: {
          name: "John Doe",
          email: "john@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Payment error", error);
      alert("Payment failed");
    }
  };

  return <button onClick={handlePayment}>Pay ₹500</button>;
}

export default Payment;
