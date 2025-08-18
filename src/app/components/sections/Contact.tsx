const Contact = () => {
  return (
    <section id="contact" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24 text-center">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 uppercase tracking-widest text-accent-pink">
        READY TO TEAM UP?
      </h2>
      
      <p className="max-w-xl mx-auto text-gray-300 mb-12">
        Find me on my networks or send me a direct message. Let's build something epic together.
      </p>
      
      <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
        <li>
          <a href="https://www.linkedin.com/in/alvindra-ramadhan" target="_blank" rel="noopener noreferrer" className="text-sm block bg-black/30 border border-white/10 rounded-md px-4 py-2 hover:bg-accent-purple hover:text-base-navy transition-colors">
            LinkedIn <span className="text-gray-400 hidden sm:inline">[Pro Network]</span>
          </a>
        </li>
        <li>
          <a href="https://github.com/AlvindraRamadhan" target="_blank" rel="noopener noreferrer" className="text-sm block bg-black/30 border border-white/10 rounded-md px-4 py-2 hover:bg-accent-purple hover:text-base-navy transition-colors">
            GitHub <span className="text-gray-400 hidden sm:inline">[Code Repo]</span>
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/alvindramadhann/" target="_blank" rel="noopener noreferrer" className="text-sm block bg-black/30 border border-white/10 rounded-md px-4 py-2 hover:bg-accent-purple hover:text-base-navy transition-colors">
            Instagram <span className="text-gray-400 hidden sm:inline">[Social Hub]</span>
          </a>
        </li>
        <li>
          <a href="mailto:alvindraramadhan1210@gmail.com" className="text-sm block bg-accent-blue border border-accent-blue text-base-navy rounded-md px-4 py-2 hover:bg-transparent hover:text-accent-blue transition-colors">
            Email <span className="hidden sm:inline">[Direct Message]</span>
          </a>
        </li>
      </ul>
    </section>
  );
};

export default Contact;