import "../styles/About.css";
import turf1 from "../assets/images/turf1.png"; 
import lights from "../assets/images/light.png";
import Grass from "../assets/images/Artificial-Grass.jpg";
import net from "../assets/images/netimg.jpeg";
import cricket from "../assets/images/cricket.png";
import FootBall from "../assets/images/Foot-Ball.png";
function About() {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Sportingo Turf Large</h1>
        <p>Premium Sports Turf Experience in Kolhapur</p>
      </div>

      {/* About Info Section */}
      <div className="about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>
            Sportingo Turf Large is one of Kolhapur’s premium sports turfs
            designed for football, cricket, fitness activities, and
            competitive matches. We provide high-quality artificial grass,
            professional lighting, and a safe environment for players.
          </p>

          <p>
            Whether you are booking for friendly matches, tournaments,
            or fitness training, we offer flexible court booking options
            at affordable pricing.
          </p>

          <h3>Our Pricing</h3>
          <p>
            Half Court – ₹700 / Hour <br />
            Full Court – ₹1200 / Hour
          </p>
        </div>

        <div className="about-image">
          <img src={turf1} alt="Turf Ground" />
        </div>
      </div>

      {/* Features Section */}
      <div className="about-features">
        <h2>Why Choose Us?</h2>

        <div className="features-grid">
          <div className="feature-card">
            <img src={lights} alt="Flood Lights" />
            <h3>Professional Lighting</h3>
            <p>Play day or night with high-quality flood lights.</p>
          </div>

          <div className="feature-card">
            <img src={Grass} alt="Artificial Grass" />
            <h3>Premium Turf Grass</h3>
            <p>FIFA standard artificial turf for safe gameplay.</p>
          </div>

           <div className="feature-card">
            <img src={net} alt="Cricket Net" />
            <h3>Cricket Nets</h3>
            <p>Professional cricket nets for practice and training.</p>
          </div>
         
        </div>
      </div>

      {/* ===== NEW Sports Equipment Section ===== */}
      <div className="sports-section">
        <h2>Football & Cricket Equipment Available</h2>

        <div className="sports-grid">

          <div className="sport-card">
            <img src={FootBall} alt="Football Equipment" />
            <h3>⚽ Football Facilities</h3>
            <ul>
              <li>Premium Match Quality Footballs</li>
              <li>Professional Goal Posts & Nets</li>
              <li>Night Flood Lighting Setup</li>
              <li>Safe & Non-Slip Turf Surface</li>
              <li>Training & Tournament Ready</li>
            </ul>
          </div>

          <div className="sport-card">
            <img src={cricket} alt="Cricket Equipment" />
            <h3>🏏 Cricket Facilities</h3>
            <ul>
              <li>Synthetic Cricket Pitch</li>
              <li>Practice Nets Available</li>
              <li>Bat, Ball & Stumps Provided</li>
              <li>Consistent Bounce & Grip</li>
              <li>Perfect for Tournaments</li>
            </ul>
          </div>

        </div>
      </div>

    </div>
  );
}

export default About;
