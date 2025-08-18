const About = () => {
  return (
    <section id="about" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16 md:py-24">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 uppercase tracking-widest text-accent-pink">
        ABOUT THE PLAYER
      </h2>
      <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6 md:p-10">
        <p className="text-base md:text-lg text-gray-300 leading-relaxed mb-4">
          I am an active Information Systems student at Universitas Ahmad Dahlan
          with a strong passion for frontend development. I specialize in
          building responsive and interactive web/mobile applications using
          JavaScript and Flutter.
        </p>
        <p className="text-base md:text-lg text-gray-300 leading-relaxed">
          I am always eager to learn, especially about scalable app architecture
          with Firebase and creating advanced animations. Currently looking for
          opportunities to collaborate on exciting open-source projects focused
          on beautiful and user-centric interfaces.
        </p>
      </div>
    </section>
  );
};

export default About;