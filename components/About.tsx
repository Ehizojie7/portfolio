'use client';

export default function About() {
  const skills = [
    'React',
    'Next.js',
    'TypeScript',
    'React Native',
    'Node.js',
    'Tailwind CSS',
    'JavaScript',
    'HTML/CSS',
    'Redux',
    'Zustand',
    'Git',
    'REST APIs',
  ];

  return (
    <section
      id="about"
      className="py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Senior Frontend Developer
            </h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              I'm a passionate senior frontend developer with expertise in building
              modern web applications and mobile apps. I specialize in React,
              Next.js, and React Native, creating seamless user experiences
              across platforms.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              With a strong foundation in frontend development,
              I bring ideas to life through clean, efficient code and intuitive
              design. I'm always eager to learn new technologies and tackle
              challenging projects.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My work spans e-commerce platforms and other real world applications,
              mobile apps, and various web solutions that solve real-world
              problems.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-medium hover:bg-primary-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

