
import { useEffect, useState } from "react";
import API from "./api";

function App() {
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    customerName: "",
    bookingDate: ""
  });
  const [message, setMessage] = useState("Loading bookings...");

  const loadBookings = async () => {
    try {
      const response = await API.get("/bookings");
      setBookings(response.data);
      setMessage("");
    } catch (error) {
      setMessage("Could not load bookings. Check the backend connection.");
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/bookings", form);

      setForm({
        title: "",
        description: "",
        customerName: "",
        bookingDate: ""
      });

      setMessage("Booking created successfully!");
      loadBookings();
    } catch (error) {
      setMessage(error.response?.data?.message || "Booking failed");
    }
  };

  const deleteBooking = async (id) => {
    try {
      await API.delete(`/bookings/${id}`);
      setMessage("Booking deleted successfully!");
      loadBookings();
    } catch (error) {
      setMessage("Could not delete booking");
    }
  };

  return (
    <div className="container">
      <header>
        <h1>AUREX Booking System</h1>
        <p>Manage your service bookings</p>
      </header>

      <section className="form-section">
        <h2>Create New Booking</h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Service Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="customerName"
            placeholder="Customer Name"
            value={form.customerName}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Service Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="bookingDate"
            value={form.bookingDate}
            onChange={handleChange}
            required
          />

          <button type="submit">Create Booking</button>
        </form>
      </section>

      <section>
        <h2>All Bookings</h2>
        {message && <p className="message">{message}</p>}

        {bookings.map((booking) => (
          <div className="booking-card" key={booking._id}>
            <h3>{booking.title}</h3>
            <p>{booking.description}</p>
            <p>Customer: {booking.customerName}</p>
            <p>Status: {booking.status}</p>

            <button
              className="delete"
              onClick={() => deleteBooking(booking._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;
