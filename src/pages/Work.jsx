import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

function Work() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Work</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map(project => (
          <ProjectCard
            key={project.title}
            title={project.title}
            date={project.date}
            description={project.description}
            image={project.image}
            isLogo={project.isLogo}
            link={project.link}
            repo={project.repo}
          />
        ))}
      </div>
    </div>
  )
}
export default Work

