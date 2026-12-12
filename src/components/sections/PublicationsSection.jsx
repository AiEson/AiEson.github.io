import React, { useEffect, useId, useRef, useState } from 'react';
import { BookOpen, Check, ChevronDown, Code2, Copy, FileText, Github, Link2, Quote, Search, X } from 'lucide-react';
import publications from '../../data/publications';
import FormattedText from '../FormattedText';

const selectedPapers = publications
  .filter(paper => paper.preview)
  .sort((first, second) =>
    (first.selectedOrder ?? Number.MAX_SAFE_INTEGER) - (second.selectedOrder ?? Number.MAX_SAFE_INTEGER)
  );
const technicalReports = publications.filter(paper => paper.type === 'technical-report');
const views = {
  selected: 'Selected',
  reports: 'Technical Reports',
  all: `All (${publications.length})`
};
const resources = [
  { key: 'paper', label: 'Paper', icon: FileText },
  { key: 'arxiv', label: 'arXiv', icon: BookOpen },
  { key: 'project', label: 'Project', icon: Link2 },
  { key: 'code', label: 'Code', icon: Code2 },
  { key: 'repository', label: 'GitHub', icon: Github }
];

const CitationDialog = ({ paper, onClose }) => {
  const dialog = useRef(null);
  const citation = useRef(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(paper.bibtex);
      setStatus('copied');
    } catch {
      window.getSelection().selectAllChildren(citation.current);
      setStatus('manual');
    }
  };

  return (
    <dialog
      ref={dialog} aria-labelledby="citation-label" onClose={onClose}
      onClick={event => {
        if (event.target === dialog.current) dialog.current.close();
      }}
    >
      <div className="citation">
        <div className="flex items-center justify-between">
          <h3 id="citation-label">BibTeX</h3>
          <button type="button" className="icon-button" aria-label="Close citation" onClick={() => dialog.current.close()}>
            <X size={20} />
          </button>
        </div>
        <p>{paper.title}</p>
        <pre ref={citation} tabIndex={0}>{paper.bibtex}</pre>
        <div className="flex flex-wrap items-center justify-end gap-3" aria-live="polite">
          {status === 'manual' && <span>Text selected. Use your device’s copy command.</span>}
          <button type="button" className="copy-button" onClick={copy}>
            {status === 'copied' ? <><Check size={17} /> Copied</> : <><Copy size={17} /> Copy BibTeX</>}
          </button>
        </div>
      </div>
    </dialog>
  );
};

const Publication = ({ paper, illustrated, onCite }) => {
  const [expanded, setExpanded] = useState(false);
  const abstractId = useId();
  const [authors, note] = paper.authors.split(' | ');

  return (
    <article className="publication">
      {illustrated && paper.preview && (
        <a className="preview" href={paper.links.project || paper.links.paper}
          aria-label={`View ${paper.title}`} target="_blank" rel="noopener noreferrer">
          <img
            src={`${process.env.PUBLIC_URL}/imgs/papers/${paper.preview}`}
            style={{ objectFit: paper.previewFit }}
            loading="lazy"
            alt=""
          />
        </a>
      )}
      <div>
        <h3>
          <button type="button" aria-expanded={expanded} aria-controls={abstractId} onClick={() => setExpanded(!expanded)}>
            {paper.title}
          </button>
        </h3>
        <p className="authors">
          <FormattedText>{authors}</FormattedText>
          {note && <span className="contribution">{note}</span>}
        </p>
        <p className="venue">{paper.journal}</p>
        <div className="resources">
          {resources.map(({ key, label, icon: Icon }) => paper.links[key] && (
            <a key={key} href={paper.links[key]} target="_blank" rel="noopener noreferrer">
              <Icon size={16} />{label}
            </a>
          ))}
          <button type="button" aria-haspopup="dialog" onClick={() => onCite(paper)}>
            <Quote size={16} />BibTeX
          </button>
          <button type="button" aria-expanded={expanded} aria-controls={abstractId} onClick={() => setExpanded(!expanded)}>
            Abstract <ChevronDown size={16} />
          </button>
        </div>
        <p id={abstractId} className="abstract" hidden={!expanded}>
          {expanded && <FormattedText>{paper.abstract}</FormattedText>}
        </p>
      </div>
    </article>
  );
};

const PublicationsSection = () => {
  const [view, setView] = useState('selected');
  const [query, setQuery] = useState('');
  const [citing, setCiting] = useState(null);
  const all = view === 'all';
  const terms = query.toLowerCase().trim().split(/\s+/);
  const featured = view === 'reports' ? technicalReports : selectedPapers;
  const papers = all ? publications.filter(paper => {
    const authors = paper.authors.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    const citedAuthors = paper.bibtex.match(/\bauthor\s*=\s*\{([^}]+)\}/i)?.[1] || '';
    const fields = `${paper.title} ${authors} ${citedAuthors} ${paper.journal}`.toLowerCase();
    const year = paper.journal.match(/\b(?:19|20)\d{2}\b/)?.[0] || paper.bibtex.match(/\byear\s*=\s*\{(\d{4})\}/i)?.[1];
    return terms.every(term => /^\d{4}$/.test(term) ? term === year : fields.includes(term));
  }) : featured;

  return (
    <section id="publications" aria-labelledby="publications-heading">
      <div className="section-heading">
        <h2 id="publications-heading">Publications</h2>
        <div className="paper-switch" role="group" aria-label="Publication list">
          {Object.entries(views).map(([key, label]) => (
            <button
              key={key} type="button" aria-pressed={view === key}
              onClick={() => {
                setView(key);
                if (key !== 'all') setQuery('');
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {all && (
        <div className="paper-search">
          <Search size={18} />
          <input
            type="search" placeholder="Search by title, author, venue or year"
            aria-label="Search publications" value={query} onChange={event => setQuery(event.target.value)}
          />
          <span aria-live="polite">{papers.length} {papers.length === 1 ? 'result' : 'results'}</span>
        </div>
      )}
      {papers.map(paper => (
        <Publication key={paper.title} paper={paper} illustrated={!all} onCite={setCiting} />
      ))}
      {papers.length === 0 && (
        <p className="empty-state">
          No publications found. <button type="button" className="text-action" onClick={() => setQuery('')}>Clear search</button>
        </p>
      )}
      {citing && <CitationDialog paper={citing} onClose={() => setCiting(null)} />}
    </section>
  );
};

export default PublicationsSection;
