import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HomeSection from '../components/sections/HomeSection';
import NewsSection from '../components/sections/NewsSection';
import PublicationsSection from '../components/sections/PublicationsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import AwardsSection from '../components/sections/AwardsSection';

const AcademicProfile = () => (
  <>
    <a className="skip-link" href="#home">Skip to content</a>
    <Navbar />
    <main className="page-width">
      <HomeSection />
      <NewsSection />
      <PublicationsSection />
      <ExperienceSection />
      <AwardsSection />
    </main>
    <Footer />
  </>
);

export default AcademicProfile;
