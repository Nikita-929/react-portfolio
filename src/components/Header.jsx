import './Header.css'

function Header() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={() => scrollToSection('landing')}>
          Nikita Mahato
        </div>
        <nav className="nav">
          <div className="nav-links">
            <button onClick={() => scrollToSection('landing')}>Home</button>
            <button onClick={() => scrollToSection('projects')}>Projects</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>
          <div className="social-links">
            <a href="https://github.com/Nikita-929" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://www.instagram.com/lost.in.nimbus?igsh=MWk5ODJ5M3ZtdGNycg==" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://x.com/NikitaGlitch?t=50QYBqBiXkzzbTdRBpPxbA&s=08" target="_blank" rel="noopener noreferrer" aria-label="Twitter (X)">
              <i className="fab fa-x-twitter"></i>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
