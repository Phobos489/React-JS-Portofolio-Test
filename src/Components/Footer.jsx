// Footer.jsx
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3 className="footer-title">Rio Syamsuri</h3>
          <p className="footer-description">
            Creative Developer & UI/UX Designer passionate about creating 
            immersive digital experiences.
          </p>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Navigation</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4 className="footer-subtitle">Connect</h4>
          <div className="social-icons">
            <a href="https://github.com" aria-label="GitHub">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.37 0 0 5.37 0 12C0 17.31 3.435 21.795 8.205 23.385C8.805 23.49 9.03 23.13 9.03 22.815C9.03 22.53 9.015 21.585 9.015 20.58C6 21.135 5.22 19.845 4.98 19.17C4.845 18.825 4.26 17.76 3.75 17.475C3.33 17.25 2.73 16.665 3.735 16.65C4.68 16.635 5.355 17.55 5.58 17.91C6.66 19.725 8.385 19.215 9.075 18.9C9.18 18.12 9.495 17.595 9.84 17.295C7.17 16.995 4.38 15.96 4.38 11.37C4.38 10.065 4.845 8.985 5.61 8.145C5.49 7.845 5.07 6.615 5.73 4.965C5.73 4.965 6.735 4.65 9.03 6.195C9.99 5.925 11.01 5.79 12.03 5.79C13.05 5.79 14.07 5.925 15.03 6.195C17.325 4.635 18.33 4.965 18.33 4.965C18.99 6.615 18.57 7.845 18.45 8.145C19.215 8.985 19.68 10.05 19.68 11.37C19.68 15.975 16.875 16.995 14.205 17.295C14.64 17.67 15.015 18.39 15.015 19.515C15.015 21.12 15 22.41 15 22.815C15 23.13 15.225 23.505 15.825 23.385C20.565 21.795 24 17.295 24 12C24 5.37 18.63 0 12 0Z" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://linkedin.com" aria-label="LinkedIn">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452H16.893V14.883C16.893 13.555 16.866 11.846 15.041 11.846C13.188 11.846 12.905 13.291 12.905 14.785V20.452H9.351V9H12.765V10.561H12.811C13.288 9.661 14.448 8.711 16.181 8.711C19.782 8.711 20.448 11.081 20.448 14.166V20.452H20.447ZM5.337 7.433C4.193 7.433 3.274 6.507 3.274 5.368C3.274 4.23 4.194 3.305 5.337 3.305C6.477 3.305 7.401 4.23 7.401 5.368C7.401 6.507 6.476 7.433 5.337 7.433ZM7.119 20.452H3.555V9H7.119V20.452ZM22.225 0H1.771C0.792 0 0 0.774 0 1.729V22.271C0 23.227 0.792 24 1.771 24H22.222C23.2 24 24 23.227 24 22.271V1.729C24 0.774 23.2 0 22.222 0H22.225Z" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://twitter.com" aria-label="Twitter">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M23.954 4.569C23.069 4.958 22.124 5.216 21.129 5.329C22.143 4.726 22.923 3.755 23.292 2.588C22.341 3.134 21.287 3.529 20.165 3.743C19.269 2.78 17.992 2.152 16.574 2.152C13.857 2.152 11.654 4.362 11.654 7.077C11.654 7.448 11.697 7.808 11.777 8.153C7.691 7.97 4.066 5.901 1.64 2.9C1.247 3.63 1.019 4.465 1.019 5.356C1.019 7.041 1.877 8.529 3.182 9.416C2.387 9.394 1.63 9.177 0.965 8.807V8.861C0.965 11.273 2.661 13.274 4.914 13.747C4.501 13.863 4.065 13.924 3.617 13.924C3.299 13.924 2.991 13.895 2.69 13.84C3.317 15.812 5.134 17.245 7.289 17.287C5.604 18.611 3.478 19.394 1.177 19.394C0.779 19.394 0.387 19.373 0 19.331C2.189 20.736 4.766 21.553 7.548 21.553C16.611 21.553 21.556 14.001 21.556 7.63C21.556 7.429 21.549 7.23 21.539 7.033C22.502 6.367 23.341 5.533 24.001 4.585L23.954 4.569Z" fill="currentColor"/>
              </svg>
            </a>
            <a href="mailto:contact@riosyamsuri.com" aria-label="Email">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12.713L0 5.462V19.96C0 20.521 0.447 20.97 1 20.97H23C23.553 20.97 24 20.521 24 19.96V5.463L12 12.713ZM12 10.888L23.4 4.17H0.6L12 10.888ZM1 2.97H23C23.553 2.97 24 3.419 24 3.98V4.5L12 11.75L0 4.5V3.98C0 3.419 0.447 2.97 1 2.97Z" fill="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Rio Syamsuri. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;