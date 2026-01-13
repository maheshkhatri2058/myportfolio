import ProjectCard from '../components/ProjectCard';
function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold">Projects</h2>
          <p className="text-zinc-400 mt-3 max-w-lg">
            A selection of projects that showcase my ability to design and build
            real-world web applications.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Project Card */}
          <ProjectCard
            image="chito.png"
            title="ChitoHelp"
            description="A chatbot-based helpdesk system that handles user queries and ticket management through an interactive interface."
            tech="React · Tailwind CSS · Node.js · AI APIs"
            url="https://karunyalab.vercel.app/"
            giturl="https://github.com/maheshkhatri2058/ChitoHelp"
          />

          <ProjectCard
            image="museum.png"
            title="Namma Museum"
            description="A museum exploration web app with ticket booking support and an AI-powered chatbot for visitor assistance."
            tech="React · Tailwind CSS · Chatbot Integration"
            url="https://karunyalab.vercel.app/"
            giturl="https://github.com/maheshkhatri2058/Museumguide"
          />

          <ProjectCard
            image="quizeapp.png"
            title="Quiz Application"
            description="An interactive quiz platform with real-time feedback and score tracking."
            tech="React · Tailwind CSS"
            url="https://sigmaquizehost.netlify.app/"
            giturl="https://github.com/maheshkhatri2058/SigmaQuizehost"

          />

          <ProjectCard
            image="Medicallab.png"
            title="Medical Lab System"
            description="A lab management system for handling patient records, test reports, and workflows."
            tech="React · Tailwind CSS · Backend APIs"
            url="https://karunyalab.vercel.app/"
            giturl="https://github.com/maheshkhatri2058/karunyalab"
          />

        </div>

      </div>
    </section>
  );
}

export default Projects;
