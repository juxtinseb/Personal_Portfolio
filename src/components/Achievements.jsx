
import './Achievements.css';

const achievementsData = [
  {
    year: '2026',
    title: 'Google Gemini Campus Ambassador',
    description: 'Promoting Gemini among students at Christ University, Bangalore since June 2026.'
  },
  {
    year: '2026',
    title: 'Summer Intern at Elmeasure',
    description: 'Developed a custom chatbot architecture from ground up during April-June 2026.'

  },
  {
    year: '2025-2028',
    title: 'Pursuing a Bachelor of Computer Applications',
    description: 'I\'m currently pursuing my second year BCA at Christ University, Bangalore.',
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="section achievements">
      <h2 className="section-title">Achievements & Timeline</h2>
      <div className="timeline">
        {achievementsData.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>
            <div className="timeline-content glass-panel">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
