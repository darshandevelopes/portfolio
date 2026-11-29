import React from 'react';
import { SiPython, SiDjango, SiFastapi, SiDocker, SiLinux, SiGooglecloud, SiGitlab, SiNginx, SiMysql } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const Skills = () => {
  // Skills without an icon get the default dot.
  const categories = [
    {
      title: "GenAI",
      skills: [
        { name: "LLM APIs (Azure OpenAI, Bedrock, Gemini)" },
        { name: "RAG and vector search" },
        { name: "LangGraph, Google ADK" },
        { name: "Tool calling, structured output" },
        { name: "OCR (Textract)" },
      ]
    },
    {
      title: "Python and Back-End",
      skills: [
        { name: "Python", icon: <SiPython className="text-blue-500" /> },
        { name: "FastAPI", icon: <SiFastapi className="text-teal-500" /> },
        { name: "Django REST Framework", icon: <SiDjango className="text-green-600" /> },
        { name: "SQL (MySQL, SQLite)", icon: <SiMysql className="text-blue-400" /> },
      ]
    },
    {
      title: "Web Data",
      skills: [
        { name: "Reverse-engineering site APIs" },
        { name: "httpx, BeautifulSoup" },
        { name: "Playwright" },
        { name: "Proxies, rate limits, retries" },
      ]
    },
    {
      title: "Cloud and DevOps",
      skills: [
        { name: "AWS", icon: <FaAws className="text-orange-500" /> },
        { name: "GCP", icon: <SiGooglecloud className="text-blue-500" /> },
        { name: "Docker", icon: <SiDocker className="text-blue-400" /> },
        { name: "Linux", icon: <SiLinux /> },
        { name: "NGINX", icon: <SiNginx className="text-green-600" /> },
        { name: "GitLab administration", icon: <SiGitlab className="text-orange-600" /> },
      ]
    }
  ];

  return (
    <section id="skills" className="section bg-bg-surface/50">
      <div className="container">
        <div className="flex flex-col items-center mb-16 px-4">
          <h2 className="section-title mb-4">What I <span className="gradient-text">Work With</span></h2>
          <p className="text-text-muted text-center max-w-xl">
            The tools I have used in real projects, at TCS and for freelance clients.
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, idx) => (
            <div 
              key={cat.title} 
              className="card p-8 slide-in"
              style={{ animationDelay: `${0.1 * idx}s` }}
            >
              <h3 className="mb-8 font-mono text-xs uppercase tracking-wider text-text-muted">
                {cat.title}
              </h3>
              <div className="space-y-6">
                {cat.skills.map((skill) => (
                  <div key={skill.name} className="flex items-center gap-4 group">
                    <div className="text-xl text-text-muted transition-colors group-hover:text-accent">
                      {skill.icon || <div className="w-5 h-5 flex items-center justify-center"><div className="w-1.5 h-1.5 rounded-full bg-current" /></div>}
                    </div>
                    <span className="text-sm font-semibold tracking-tight text-text-primary group-hover:text-accent transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
