export default function Achievements() {
  const items = [
    {
      title: "5th Place - Project Decrypt",
      org: "Nitte Meenakshi Institute of Technology (NMIT)",
      year: "2024",
    },
    {
      title: "5th Place - Capture The Flag (CTF)",
      org: "BMS Institute of Technology (BMSIT)",
      year: "2025",
    },
    {
      title: "Participated in 5+ Hackathons",
      org: "Technical Competitions & Innovation Challenges",
      year: "",
    },
    {
      title: "Completed Multiple Technical Projects",
      org: "Dev/Track Club",
      year: "",
    },
    {
      title: "NPTEL Certification",
      org: "NPTEL",
      year: "2026",
    },
  ];

  return (
    <section id="achievements" className="section">
      <h2 className="section-title">
        Achievements & Certifications
      </h2>

      <div className="achievement-grid">
        {items.map((item, index) => (
          <div
            className="achievement-card"
            key={index}
          >
            <h3>{item.title}</h3>

            <p>{item.org}</p>

            {item.year && (
              <span>{item.year}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}