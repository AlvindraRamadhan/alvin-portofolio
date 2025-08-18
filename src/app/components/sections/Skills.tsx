const Skills = () => {
  return (
    <section id="skills" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 uppercase tracking-widest text-accent-pink">
        ABILITIES & TECH STACK
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Mobile Development Card */}
        <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold text-accent-purple mb-4">Mobile Development</h3>
          <ul className="space-y-2">
            <li className="font-mono text-gray-300">Flutter</li>
            <li className="font-mono text-gray-300">Dart</li>
          </ul>
        </div>

        {/* Frontend Development Card */}
        <div className="bg-black/30 backdrop-blur-sm border-2 border-accent-blue rounded-lg p-6 shadow-lg shadow-accent-blue/20">
          <h3 className="text-xl font-bold text-accent-purple mb-4">Frontend Development</h3>
          <ul className="space-y-2">
            <li className="font-mono text-gray-300">React</li>
            <li className="font-mono text-gray-300">JavaScript</li>
            <li className="font-mono text-gray-300">HTML5</li>
            <li className="font-mono text-gray-300">CSS3</li>
            <li className="font-mono text-gray-300">Vite</li>
          </ul>
        </div>

        {/* Backend & Tools Card */}
        <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold text-accent-purple mb-4">Backend & Tools</h3>
          <ul className="space-y-2">
            <li className="font-mono text-gray-300">Firebase</li>
            <li className="font-mono text-gray-300">Git</li>
            <li className="font-mono text-gray-300">Figma</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;