function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-sm uppercase tracking-widest text-primary mb-4">
            Software Engineer
          </p>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Hi, I’m <span className="text-primary">Mahesh</span> <br />
            I can build clean & responsive web applications
          </h1>

          <p className="text-zinc-400 mt-6 max-w-md">
         Software Engineer focused on building modern web applications
and integrating AI-driven features to enhance user experience.

          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="#projects"
              className="px-6 py-3 bg-primary text-white rounded-lg text-sm font-medium hover:opacity-90 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-800 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Content */}
        <div className="hidden md:flex justify-center">
          <div className="w-72 h-72 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500">
            <img src="profile.jpg" className="rounded-full"></img>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
