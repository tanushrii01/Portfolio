import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="section">

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >

        <h2 className="section-title">
          About Me
        </h2>

        <p className="about-text">
          I am a B.Tech student pursuing
          Artificial Intelligence and Data Science
          at REVA University with a CGPA of 8.7.

          My interests include Software Engineering,
          Artificial Intelligence, Data Analytics,
          Computer Vision, and Full Stack Development.

          Through hackathons, technical projects,
          and continuous learning, I strive to build
          innovative solutions that solve real-world
          problems while strengthening my technical
          and problem-solving abilities.
        </p>

      </motion.div>

    </section>
  );
}