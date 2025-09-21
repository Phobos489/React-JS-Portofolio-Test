import { useState } from 'react'
import Particles from './Components/Particles'
import StaggeredMenu from './Components/StaggeredMenu'
import ScrollReveal from './Components/ScrollReveal';
import Footer from './Components/Footer';
import './App.css'

function App() {
  const menuItems = [
    { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
    { label: 'About', ariaLabel: 'Learn about us', link: '/about' },
    { label: 'Projects', ariaLabel: 'View our projects', link: '/projects' },
    { label: 'Contact', ariaLabel: 'Get in touch', link: '/contact' }
  ];

  const socialItems = [
    { label: 'Twitter', link: 'https://twitter.com' },
    { label: 'GitHub', link: 'https://github.com' },
    { label: 'LinkedIn', link: 'https://linkedin.com' }
  ];

  // Memecah teks menjadi beberapa bagian
  const aboutTextParts = [
    "Performance upgrade is a waste without tactical understandings.",
    "~ AK-12"
  ];

  return (
    <div className="app-container">
      {/* Section 1: Hero Section dengan Particles */}
      <section className="section particles-section">
        {/* Particles Background */}
        <Particles
          particleColors={['#ffffff']}
          particleCount={200}
          particleSpread={15}
          speed={0.05}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          particleHoverFactor={0.5}
          alphaParticles={false}
          disableRotation={false}
          className="particles-background"
        />
        
        {/* Hero Content */}
        <div className="section-content">
          <h1>Rio Syamsuri</h1>
          <p className="portfolio-tagline">Creative Developer & UI/UX Designer passionate about creating immersive digital experiences.</p>
          <div className="hero-buttons">
            <button className="btn-primary">View My Work</button>
            <button className="btn-secondary">Download CV</button>
          </div>
        </div>
        
        {/* Staggered Menu */}
        <StaggeredMenu
          position="right"
          items={menuItems}
          socialItems={socialItems}
          displaySocials={true}
          displayItemNumbering={true}
          menuButtonColor="#fff"
          openMenuButtonColor="#000"
          changeMenuColorOnOpen={true}
          colors={['#B19EEF', '#5227FF']}
          logoUrl="/src/assets/react.svg"
          accentColor="#ff6b6b"
          onMenuOpen={() => console.log('Menu opened')}
          onMenuClose={() => console.log('Menu closed')}
        />
      </section>

      {/* Section 2: About Section */}
      <section className="section black-section">
        <div className="scroll-reveal-container">
          <div className="about-container">
            {aboutTextParts.map((part, index) => (
              <ScrollReveal
                key={index}
                baseOpacity={0}
                enableBlur={true}
                baseRotation={5}
                blurStrength={10}
                containerClassName="about-text-part"
                textClassName="about-text-line"
                delay={index * 0.2} // Delay bertahap untuk setiap bagian
              >
                {part}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default App