import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="hero">

      {/* Overlay */}
      <div className="hero-overlay"></div>

      {/* Content */}
      <div className="hero-content">
        <h1>
          Study Abroad <span>Made Easy</span>
        </h1>

        <p>
          Get expert guidance, top universities, and visa support — all in one place.
        </p>

        <button 
          className="hero-btn"
          onClick={() => navigate("/enquiry")}
        >
          Get Free Consultation
        </button>
      </div>

    </div>
  );
}