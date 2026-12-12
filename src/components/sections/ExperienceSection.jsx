import React from 'react';
import profile from '../../data/profile';
import FormattedText from '../FormattedText';

const ExperienceSection = () => (
  <section id="experience" aria-labelledby="experience-heading">
    <h2 id="experience-heading">Experience &amp; education</h2>
    <ol className="records">
      {profile.education.map(entry => (
        <li key={entry.institution}>
          <span className="date">{entry.period}</span>
          <div>
            <h3><FormattedText>{entry.institution}</FormattedText></h3>
            <p><FormattedText>{entry.degree}</FormattedText></p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default ExperienceSection;
