function ProjectCard({ image, title, description, tech,url }) {
  return (
    <div
      className="border border-zinc-800 rounded-2xl overflow-hidden
                 bg-zinc-900/40 backdrop-blur
                 hover:border-primary/60 transition
                 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="h-52 bg-zinc-800 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover
                     hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold">{title}</h3>

        <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
          {description}
        </p>

        <p className="text-sm text-zinc-500 mt-4">
          {tech}
        </p>

        <div className="flex gap-5 mt-6">
          <a href={url} className="text-sm text-primary hover:underline">
            Live Demo
          </a>
          <a href="#" className="text-sm text-primary hover:underline">
            GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
export default ProjectCard;