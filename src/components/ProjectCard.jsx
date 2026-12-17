function ProjectCard(props) {
  return (
    <div className="bg-blue-950 p-4">
      <img
        src={props.image}
        alt={props.title}
        className={props.isLogo ? "h-56 w-full object-contain" : "h-56 w-full rounded object-cover"}
      />
      <h2 className="mt-3 text-xl font-bold">{props.title}</h2>
      <p className="text-sm text-blue-200">{props.date}</p>
      <p className="my-3">{props.description}</p>
      <div className="flex flex-wrap gap-4 text-blue-200">
        <a href={props.link} className="underline">View project</a>
        <a href={props.repo} className="underline">Source code</a>
      </div>
    </div>
  )
}

export default ProjectCard
