
import { FaUniversity, FaFileAlt, FaMoneyBillWave } from "react-icons/fa";

export default function Features() {
  const features = [
    {
      icon: <FaUniversity />,
      title: "Top Universities",
      desc: "Access 500+ global universities"
    },
    {
      icon: <FaFileAlt />,
      title: "Visa Support",
      desc: "End-to-end application help"
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Scholarships",
      desc: "Save up to 50% on fees"
    }
  ];

  return (
    <section className="usp-section">

      {/* Heading */}
      <div className="usp-header">
        <h2>Our Features</h2>
        <p>Everything you need to achieve your dream of studying abroad</p>
      </div>

      <div className="usp-container">
        {features.map((item, index) => (
          <div className="usp-item" key={index}>
            <div className="usp-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}