import ProfilePicture from '../assets/Ali.jpg'
import './Info.css'

export function Info() {
  return(
    <div className="info">
      <img 
        src={ProfilePicture} alt="profile" 
        className="profile-img" 
      />
      <h1>Hammed Ali Oyeleye</h1>
      <h3>Frontend Developer</h3>
      <p className="subtitle">
        Physics graduate | Meteorology Intern
      </p>

      <div className="buttons">
         <a
    href="mailto:hammedoye10@gmail.com"
    className="link-btn"
  >
    Email
  </a>
        <a
    href="https://www.linkedin.com/in/ali-hammed-9b5347255"
    className="link-btn"
  >
    LinkedIn
  </a>
      </div>
    </div>
  );
}