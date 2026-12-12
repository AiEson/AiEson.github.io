import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import news from '../../data/news';
import FormattedText from '../FormattedText';

const NewsSection = () => {
  const [expanded, setExpanded] = useState(false);
  const recent = 3;

  return (
    <section id="news" aria-labelledby="news-heading">
      <div className="section-heading">
        <h2 id="news-heading">News</h2>
        {news.length > recent && (
          <button
            className="text-action" type="button" aria-controls="updates"
            aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
          >
            {expanded ? 'Show less' : `View all (${news.length})`} <ChevronDown size={16} />
          </button>
        )}
      </div>
      <ol id="updates">
        {(expanded ? news : news.slice(0, recent)).map(item => (
          <li key={item.content}>
            <span className="date">{item.date.replace(/^(\w{3})\w+/, '$1')}</span>
            <p><FormattedText>{item.content}</FormattedText></p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default NewsSection;
