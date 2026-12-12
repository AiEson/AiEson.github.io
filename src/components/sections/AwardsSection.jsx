import React from 'react';
import { ChevronDown } from 'lucide-react';
import awards from '../../data/awards';
import FormattedText from '../FormattedText';

const AwardsSection = () => (
  <section id="awards" aria-labelledby="awards-heading">
    <h2 id="awards-heading">Awards &amp; honors</h2>
    <ol className="records">
      {awards.map(award => (
        <li key={award.name}>
          <span className="date">{award.year}</span>
          <details>
            <summary>
              <span>
                <strong><FormattedText>{award.name}</FormattedText></strong>
                <span className="organization">{award.organization}</span>
              </span>
              <ChevronDown size={18} />
            </summary>
            <p>{award.description}</p>
          </details>
        </li>
      ))}
    </ol>
  </section>
);

export default AwardsSection;
