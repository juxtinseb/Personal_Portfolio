
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="bg-glow contact-glow"></div>
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-content glass-panel">
        <p>
          Whether you have a question
          or just want to say hi, I'll try my best to get back to you!
        </p>
        <a href="mailto:juxtinseb@gmail.com" className="btn btn-primary contact-btn">
          Say Hello
        </a>

        <div className="social-links">
          <a href="https://github.com/juxtinseb" className="social-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub</a>
          <a href="https://www.linkedin.com/in/justinseb" className="social-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
          <a href="https://x.com/juxtinseb" className="social-icon" target="_blank" rel="noopener noreferrer" aria-label="Twitter">X</a>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Justin Sebastian. All rights reserved.</p>
        <p>Designed and built with React & Vite.</p>
      </footer>
    </section>
  );
};

export default Contact;
