import './Landing.css'
import myPhoto from '../assets/myPhoto.jpg'

function Landing() {
  return (
    <section id="landing" className="landing">
      <div className="landing-content">
        <div className="avatar-container">
          <img 
            src={myPhoto} 
            alt="Avatar" 
            className="avatar"
          />
        </div>
        <div className="bio">
          <h1>Hi, I'm Nikita Mahato</h1>
          <p>
            I'm a passionate developer who loves building solutions. I specialize in creating 
            desktop and web applications that solve real-world problems. Welcome to my portfolio!
          </p>
        </div>
      </div>
    </section>
  );
}

export default Landing;
