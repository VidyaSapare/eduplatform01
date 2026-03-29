import { useNavigate } from "react-router-dom";


export default function CTASection() {
  const navigate = useNavigate();

  return (
    <div className="cta-section">

      {/* Overlay */}
      <div className="cta-overlay"></div>

      {/* Content */}
      <div className="cta-content">
        <h2>Ready to Start Your Study Abroad Journey?</h2>
        <p>
          Connect with our experts and get personalized guidance for your dream university.
        </p>

        <button onClick={() => navigate("/enquiry")}>
          Contact Us
        </button>
      </div>

    </div>
  );
}