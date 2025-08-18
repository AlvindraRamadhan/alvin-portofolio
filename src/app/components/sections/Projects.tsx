const Projects = () => {
  return (
    <section id="projects" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-4 uppercase tracking-widest text-accent-pink">
        QUEST COMPLETED
      </h2>

      <div className="flex justify-center gap-2 md:gap-4 mb-12">
        <button className="bg-accent-blue/20 text-accent-blue text-xs md:text-sm px-4 py-2 rounded-full">Main Quests</button>
        <button className="bg-white/10 text-white text-xs md:text-sm px-4 py-2 rounded-full">Side Quests</button>
        <button className="bg-white/10 text-white text-xs md:text-sm px-4 py-2 rounded-full">Achievements</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Project Card 1 */}
        <article className="bg-base-purple/20 border border-accent-purple/30 rounded-lg p-6 flex flex-col">
          <span className="bg-accent-blue text-base-navy font-bold text-xs uppercase px-2 py-1 rounded self-start mb-4">COMPLETED</span>
          <h3 className="text-lg font-bold text-white mb-2">E-Commerce App</h3>
          <p className="text-gray-400 text-sm flex-grow mb-4">A brief description of the main quest to build this fantastic application using modern technologies.</p>
          <p className="font-mono text-xs text-accent-blue">Tech: React, Firebase, Tailwind CSS</p>
        </article>

        {/* Project Card 2 */}
        <article className="bg-base-purple/20 border border-accent-purple/30 rounded-lg p-6 flex flex-col">
          <span className="bg-accent-blue text-base-navy font-bold text-xs uppercase px-2 py-1 rounded self-start mb-4">COMPLETED</span>
          <h3 className="text-lg font-bold text-white mb-2">Portfolio Website</h3>
          <p className="text-gray-400 text-sm flex-grow mb-4">A side quest to create a personal digital space showcasing skills and completed missions.</p>
          <p className="font-mono text-xs text-accent-blue">Tech: Next.js, Framer Motion, Three.js</p>
        </article>

        {/* Project Card 3 */}
        <article className="bg-base-purple/20 border border-accent-purple/30 rounded-lg p-6 flex flex-col">
          <span className="bg-accent-blue text-base-navy font-bold text-xs uppercase px-2 py-1 rounded self-start mb-4">COMPLETED</span>
          <h3 className="text-lg font-bold text-white mb-2">Mobile Companion App</h3>
          <p className="text-gray-400 text-sm flex-grow mb-4">An achievement in mobile development, providing users with essential in-game information on the go.</p>
          <p className="font-mono text-xs text-accent-blue">Tech: Flutter, Dart, Firebase</p>
        </article>
      </div>
    </section>
  );
};

export default Projects;