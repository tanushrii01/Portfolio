import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <div className="hero-image">
          <img src="/profile.jpeg" alt="Tanushrii" />
        </div>

        <div className="hero-text">

          <h1>
            Hi, I'm <span>Tanushrii S</span>
          </h1>

          <h2>AI & Data Science Student</h2>

          <p>
            Passionate about Artificial Intelligence,
            Data Science, Computer Vision, and
            Full Stack Development.

            I enjoy building impactful solutions that
            solve real-world challenges through
            innovation and technology.
          </p>

          <div className="hero-buttons">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              Download Resume
            </a>

            <a
              href="#projects"
              className="secondary-btn"
            >
              View Projects
            </a>

          </div>

        </div>

      </motion.div>

    </section>
  );
}