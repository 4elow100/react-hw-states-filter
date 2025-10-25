function ProjectList({ projects }) {
  const isFlex = projects.length < 3;

  return (
    <>
      <div className={ isFlex ? "projects-list lower-three-childs" : "projects-list" }>
        {projects.map(project => (
          <div className="project">
            <img src={project.img} alt={ "category: " + project.category } />
          </div>
        ))}
      </div>
    </>
  )
}

export default ProjectList
