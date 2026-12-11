
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content glass-panel">
        <div className="about-text">

          <p>
            Hi there! I'm a student at Christ University with a passion for creating and enhancing web applications. I’d be thrilled to collaborate on your software needs and am committed to delivering excellent results that meet your expectations. Let’s create something amazing together!
          </p>
          <div className="skills">
            <span className="skill-tag">JavaScript / TypeScript</span>
            <span className="skill-tag">React / Next.js / Vite</span>
            <span className="skill-tag">Node.js</span>
            <span className="skill-tag">CSS / Tailwind</span>
            <span className="skill-tag">UI/UX Design</span>
            <span className="skill-tag">Database Management</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
