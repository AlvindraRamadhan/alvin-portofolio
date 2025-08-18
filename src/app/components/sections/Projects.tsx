// src/app/components/sections/Projects.tsx

const Projects = () => {
  return (
    <section>
      <h2>QUEST COMPLETED</h2>

      <div>
        <button>Main Quests</button>
        <button>Side Quests</button>
        <button>Achievements</button>
      </div>

      {/* Daftar Proyek */}
      <div>
        {/* Project Card 1 */}
        <article>
          <span>COMPLETED</span>
          <h3>Project Title One (e.g., E-Commerce App)</h3>
          <p>A brief description of the main quest to build this fantastic application using modern technologies.</p>
          <p>Tech used: React, Firebase, Tailwind CSS</p>
        </article>

        {/* Project Card 2 */}
        <article>
          <span>COMPLETED</span>
          <h3>Project Title Two (e.g., Portfolio Website)</h3>
          <p>A side quest to create a personal digital space showcasing skills and completed missions.</p>
          <p>Tech used: Next.js, Framer Motion, Three.js</p>
        </article>

        {/* Project Card 3 */}
        <article>
          <span>COMPLETED</span>
          <h3>Project Title Three (e.g., Mobile Game Companion App)</h3>
          <p>An achievement in mobile development, providing users with essential in-game information on the go.</p>
          <p>Tech used: Flutter, Dart, Firebase</p>
        </article>
      </div>
    </section>
  );
};

export default Projects;