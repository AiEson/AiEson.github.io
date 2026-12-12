import React from 'react';
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const tokens = /(\*\*.+?\*\*|\[.*?\]\(.*?\)|\$.*?\$|\{fig:[^}]+\})/g;

const FormattedText = ({ children }) => children.split(tokens).map((part, index) => {
  if (index % 2 === 0) return part;
  if (part.startsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
  if (part.startsWith('$')) return <InlineMath key={index} math={part.slice(1, -1)} />;
  if (part.startsWith('{fig:')) {
    return <img key={index} className="inline h-4" src={part.slice(5, -1)} alt="" />;
  }
  const [label, url] = part.slice(1, -1).split('](');
  return <a key={index} href={url} target="_blank" rel="noopener noreferrer">{label}</a>;
});

export default FormattedText;
