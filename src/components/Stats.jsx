export default function Stats() {
  const stats = [
    {
      number: "4+",
      title: "Projects Completed",
    },
    {
      number: "5+",
      title: "Hackathons",
    },
    {
      number: "7+",
      title: "GitHub Repositories",
    },
    {
      number: "8.7",
      title: "CGPA",
    },
  ];

  return (
    <section className="stats-section">
      {stats.map((stat, index) => (
        <div className="stat-card" key={index}>
          <h2>{stat.number}</h2>
          <p>{stat.title}</p>
        </div>
      ))}
    </section>
  );
}