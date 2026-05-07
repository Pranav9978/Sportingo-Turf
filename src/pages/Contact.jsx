import "../styles/Contact.css";

function Contact() {
  return (
    <div className="contact-container">

      {/* Hero Section */}
      <div className="contact-hero">
        <h1>Contact Sportingo Turf</h1>
        <p>Book your game today and experience premium turf facilities!</p>
      </div>

      {/* Contact Details */}
      <div className="contact-content">

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>beside Parth Gym, Nagalapark, Kolhapur, Maharashtra 416003</p>
        </div>

        <div className="contact-card">
          <h3>📞 Phone</h3>
          <p>+91 99988 77766</p>
        </div>

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>sportingoturf@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>⏰ Working Hours</h3>
          <p>Monday – Sunday</p>
          <p>6:00 AM – 11:00 PM</p>
        </div>

      </div>

      {/* Map Section */}
      <div className="map-section">
        <h2>Find Us On Google Maps</h2>

  <div className="map-card">
  <iframe
    title="Sportingo Turf Kolhapur"
    src="https://maps.google.com/maps?q=Sportingo%20Turf%20Kolhapur&t=&z=14&ie=UTF8&iwloc=B&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>


      </div>

    </div>
  );
}

export default Contact;
