import React from 'react';
import { Github, GraduationCap, Mail } from 'lucide-react';
import profile from '../../data/profile';
import FormattedText from '../FormattedText';

const HomeSection = () => (
  <section id="home" aria-labelledby="name" tabIndex={-1}>
    <div className="introduction">
      <h1 id="name">{profile.name}</h1>
      <p><FormattedText>{profile.introduction}</FormattedText></p>
      <p><FormattedText>{profile.researchInterests}</FormattedText></p>
      <div className="contacts">
        <a href={`mailto:${profile.email}`}><Mail />{profile.email}</a>
        <a href={profile.social.googleScholar} target="_blank" rel="noopener noreferrer">
          <GraduationCap />Google Scholar
        </a>
        <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
          <Github />GitHub
        </a>
      </div>
    </div>
    <img className="portrait" src={profile.avatar} alt={profile.name} width="1024" height="1536" />
  </section>
);

export default HomeSection;
