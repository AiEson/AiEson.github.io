import React, { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import profile from '../../data/profile';

const Footer = () => {
  const mapContainerRef = useRef(null);

  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.id = 'clstr_globe';
    script.src = 'https://clustrmaps.com/globe.js?d=0e6d1QaxPDH1qo5fZqCrL593x0bjGCG6HqQF3plgQP8';
    const containerNode = mapContainerRef.current;
    containerNode.appendChild(script);
    return () => containerNode.replaceChildren();
  }, []);

  return (
    <footer className="page-width">
      <div className="visitor-map" aria-label="Visitor map" role="group" ref={mapContainerRef} />
      <div className="credits">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href={`mailto:${profile.email}`}>Contact</a>
        <a className="back-to-top" href="#home">Back to top <ArrowUp size={15} /></a>
      </div>
    </footer>
  );
};

export default Footer;
