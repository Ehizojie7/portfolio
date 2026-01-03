'use client';

import { webProjects, mobileProjects, Project } from '@/data/projects';

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A collection of web applications and mobile apps I've built and
            contributed to
          </p>
        </div>



        {/* Mobile Projects */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Mobile Applications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Web Projects */}
        <div className="mb-20 mt-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Web Applications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const getPlatformIcon = () => {
    if (project.platform === 'android') {
      return '🤖';
    } else if (project.platform === 'ios') {
      return '🍎';
    }
    return '🌐';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            {project.type === 'mobile' && (
              <span className="text-2xl">{getPlatformIcon()}</span>
            )}
            <h4 className="text-xl font-bold text-gray-900">{project.title}</h4>
          </div>
        </div>
        <p className="text-gray-600 mb-4">{project.description}</p>
        {project.technologies && (
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors group-hover:gap-3"
        >
          View Project
          <svg
            className="w-5 h-5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </div>
  );
}

