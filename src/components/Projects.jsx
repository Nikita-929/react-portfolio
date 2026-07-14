import './Projects.css'
import warehouseDashboard from '../assets/warehouseManagementAppDashboard.png'
import ecommerceHomepage from '../assets/ecommerceAppHomePage.png'

function Projects() {
  const projects = [
    {
      title: 'Warehouse Management Desktop',
      description: 'A desktop application for managing warehouse operations efficiently.',
      imageUrl: warehouseDashboard,
      githubUrl: 'https://github.com/Nikita-929/warehouse-management-desktop'
    },
    {
      title: 'Ecommerce App',
      description: 'A full-featured ecommerce application for online shopping.',
      imageUrl: ecommerceHomepage,
      githubUrl: 'https://github.com/Nikita-929/ecommerce-app'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-content">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.imageUrl} alt={project.title} className="project-image" />
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
