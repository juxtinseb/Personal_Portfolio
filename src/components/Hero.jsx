
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="section hero">
      <div className="bg-glow hero-glow-1"></div>
      <div className="bg-glow hero-glow-2"></div>
      
      <div className="hero-content">
        <h2 className="greeting">Hi, I'm</h2>
        <h1 className="name">Justin Sebastian</h1>
        <h3 className="title">
          <span className="gradient-text">Web Developer</span>
        </h3>
        <p className="description">
          I am eager to build meaningful websites for clients seeking
          comfortable development budget and high satisfaction.
        </p>
        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
