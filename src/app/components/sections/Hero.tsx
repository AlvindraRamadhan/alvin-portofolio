const Hero = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center p-4">
      
      <header className="mb-4">
        <h1 className="text-accent-blue font-mono tracking-[0.3em] text-sm md:text-base animate-pulse">
          PLAYER PROFILE LOADED
        </h1>
      </header>
      
      <div className="mb-6">
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase tracking-tighter">
          Alvindra Ramadhan
        </h2>
        <h3 className="text-xl md:text-2xl font-mono text-accent-purple mt-2">
          &gt; Frontend Developer_
        </h3>
        <p className="max-w-xl text-gray-300 mt-4 text-sm md:text-base">
          Specializing in Flutter & JavaScript Development
        </p>
      </div>

      <div className="font-mono text-xs md:text-sm text-gray-400 flex flex-wrap justify-center gap-x-4 gap-y-2 mb-8">
        <span>LVL <span className="text-white">22</span> DEVELOPER</span>
        <span className="text-accent-blue">|</span>
        <span>XP: <span className="text-white">BUILDING DREAMS</span></span>
        <span className="text-accent-blue">|</span>
        <span>CLASS: <span className="text-white">CODE WIZARD</span></span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button className="bg-transparent border-2 border-accent-blue text-accent-blue font-bold uppercase tracking-widest px-6 py-3 rounded-md hover:bg-accent-blue hover:text-base-navy transition-all duration-300">
          ENTER GAME (View Work)
        </button>
        <button className="bg-accent-purple border-2 border-accent-purple text-base-navy font-bold uppercase tracking-widest px-6 py-3 rounded-md hover:bg-transparent hover:text-accent-purple transition-all duration-300">
          JOIN PARTY (Contact)
        </button>
      </div>
    </section>
  );
};

export default Hero;