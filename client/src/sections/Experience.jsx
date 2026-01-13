function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="mb-14">
          <h2 className="text-3xl font-bold">Experience & Education</h2>
          <p className="text-zinc-400 mt-2 max-w-lg">
            My academic background and practical experience in software development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Experience */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Experience</h3>

            <div className="border-l border-zinc-800 pl-6 space-y-8">

              <div>
                <h4 className="font-medium">
                  Full Stack Java Intern
                </h4>
                <p className="text-sm text-zinc-500">
                  AST Cranes Varsity
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  Worked on full-stack web development using Java technologies,
                  focusing on building functional modules and improving UI
                  responsiveness.
                </p>
              </div>

              <div>
                <h4 className="font-medium">
                  Full Stack Developer Bootcamp
                </h4>
                <p className="text-sm text-zinc-500">
                  GeeksforGeeks (6 Weeks)
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  Gained hands-on experience in frontend and backend development,
                  building multiple mini-projects using modern web technologies.
                </p>
              </div>

            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Education</h3>

            <div className="border-l border-zinc-800 pl-6 space-y-8">

              <div>
                <h4 className="font-medium">
                  Bachelor of Computer Applications (BCA)
                </h4>
                <p className="text-sm text-zinc-500">
                  Acharya Institute of Technology
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  Studied core computer science subjects including programming,
                  data structures, databases, and web development.
                </p>
              </div>

            </div>
            <div className="border-l border-zinc-800 pl-6 space-y-8">

              <div>
                <h4 className="font-medium">
                  Master of Computer Applications (MCA)
                </h4>
                <p className="text-sm text-zinc-500">
                  Acharya Institute of Technology
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  Studied core computer science subjects including programming,
                  data structures, databases, and web development.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
