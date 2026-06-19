import { motion } from "framer-motion";

const projects = [
  {
    title: "MineSafe",
    featured: true,
    description:
      "Coal Mine Safety Monitoring System with separate dashboards for workers and managers. Includes abnormality reporting, safety guidelines, Flask backend integration, and MongoDB database management.",
    tech: "Java, HTML, CSS, JavaScript, Flask, MongoDB",
    github: "https://github.com/tanushrii01/MineSafe_web.git",
    live: "https://minesafe.vercel.app/",
  },
  {
    title: "ArthriCare",
    description:
      "Multimodal AI System for Arthritis Detection using Machine Learning, Computer Vision, and Explainable AI techniques with personalized recommendations.",
    tech: "Python, Flask, OpenCV, SVM, Random Forest, Supabase",
    github: "https://github.com/tanushrii01/ArthriCare.git",
  },
  {
    title: "SafeX",
    description:
      "AI-powered Driver Safety Monitoring System that detects drowsiness, distraction, and risky driving behavior using Computer Vision.",
    tech: "Python, Machine Learning, Computer Vision",
    github: "https://github.com/tanushrii01/SafeX.git",
  },
  {
    title: "Moodify",
    description:
      "Mood-Based Music Recommendation App UI/UX Prototype designed using Figma with interactive wireframes and high-fidelity screens.",
    tech: "Figma, UI/UX Design",
    github:
      "https://www.figma.com/proto/FgLBggEkxkOobR8wARSyPk/Moodify?node-id=0-1&t=AzElCNipbMj50BUH-1",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {project.featured && (
              <div className="featured-badge">
                ⭐ Featured Project
              </div>
            )}

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}