# -*- coding: utf-8 -*-
import re

with open('d:/Portfolio/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Hero Tagline
tagline_pattern = r'<p class="hero-tagline">.*?</p>'
new_tagline = '''<p class="hero-tagline">
        B.Tech CSE (AI &amp; ML) Student
        <span class="sep" aria-hidden="true">·</span>
        AI/ML &amp; Software Developer
      </p>'''
content = re.sub(tagline_pattern, new_tagline, content, flags=re.DOTALL)

# 2. Update Projects Section
projects_pattern = r'<!-- ── PROJECTS ──────────────────────────────────────────── -->.*?<!-- ── CERTIFICATIONS & ACHIEVEMENTS'
new_projects = '''<!-- ── PROJECTS ──────────────────────────────────────────── -->
<section id="projects" class="section" aria-label="Projects">
  <div class="container">

    <div class="projects-header fade-up" style="margin-bottom: 2rem;">
      <span class="projects-kicker">Selected Projects</span>
      <h2 class="projects-title">What I've Built</h2>
    </div>

    <div class="project-list" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem; margin-top: 2rem;">

      <!-- Project 01 — ECE Project -->
      <article class="project-card fade-up" aria-label="ECE-Project">
        <div class="project-card-body" style="padding: 2.2rem; display: flex; flex-direction: column; height: 100%;">
          <h3 class="project-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">ECE-Project</h3>
          <p class="edu-school" style="color:var(--accent); font-weight:500; font-size: 0.9rem; margin-bottom: 1rem;">AI Silent Heart Attack Detection System</p>
          <p class="project-desc" style="flex-grow: 1; margin-bottom: 1.2rem;">
            AI-assisted system for detecting potential silent heart attack indicators.
          </p>
          <div class="project-chips" style="margin-bottom: 1.2rem;">
            <span class="chip">HTML</span>
            <span class="chip">CSS</span>
            <span class="chip">JavaScript</span>
            <span class="chip">C</span>
          </div>
          <div class="project-links">
            <a href="https://github.com/manishgupta0007-broker/ECE-Project" class="btn btn-dark" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> GitHub
            </a>
          </div>
        </div>
      </article>

      <!-- Project 02 — Personal Portfolio Website -->
      <article class="project-card fade-up" aria-label="Personal Portfolio Website">
        <div class="project-card-body" style="padding: 2.2rem; display: flex; flex-direction: column; height: 100%;">
          <h3 class="project-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">Personal Portfolio Website</h3>
          <p class="edu-school" style="color:var(--accent); font-weight:500; font-size: 0.9rem; margin-bottom: 1rem; visibility: hidden;">Portfolio</p> 
          <p class="project-desc" style="flex-grow: 1; margin-bottom: 1.2rem;">
            Responsive developer portfolio showcasing projects, skills, and achievements.
          </p>
          <div class="project-chips" style="margin-bottom: 1.2rem;">
            <span class="chip">HTML</span>
            <span class="chip">CSS</span>
            <span class="chip">JavaScript</span>
            <span class="chip">GitHub Pages</span>
          </div>
          <div class="project-links">
            <a href="https://github.com/manishgupta0007-broker/portfolio" class="btn btn-dark" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> GitHub
            </a>
            <a href="https://manishgupta0007-broker.github.io/portfolio/" class="btn btn-accent" target="_blank" rel="noopener noreferrer" style="background: rgba(96,165,250,0.1); border: 1px solid var(--border-accent); color: var(--accent);">
              <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
            </a>
          </div>
        </div>
      </article>

      <!-- Project 03 — TermUI -->
      <article class="project-card fade-up" aria-label="TermUI">
        <div class="project-card-body" style="padding: 2.2rem; display: flex; flex-direction: column; height: 100%;">
          <h3 class="project-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">TermUI</h3>
          <p class="edu-school" style="color:var(--accent); font-weight:500; font-size: 0.9rem; margin-bottom: 1rem;">Terminal UI Framework</p>
          <p class="project-desc" style="flex-grow: 1; margin-bottom: 1.2rem;">
            TypeScript/JavaScript framework for building interactive terminal interfaces.
          </p>
          <div class="project-chips" style="margin-bottom: 1.2rem;">
            <span class="chip">TypeScript</span>
            <span class="chip">JavaScript</span>
            <span class="chip">JSX</span>
          </div>
          <div class="project-links">
            <a href="https://github.com/manishgupta0007-broker/TermUI" class="btn btn-dark" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> GitHub
            </a>
          </div>
        </div>
      </article>

      <!-- Project 04 — EmoSync -->
      <article class="project-card fade-up" aria-label="EmoSync">
        <div class="project-card-body" style="padding: 2.2rem; display: flex; flex-direction: column; height: 100%;">
          <h3 class="project-title" style="font-size: 1.5rem; margin-bottom: 0.2rem;">EmoSync</h3>
          <p class="edu-school" style="color:var(--accent); font-weight:500; font-size: 0.9rem; margin-bottom: 1rem;">IoT Wearable &amp; Medical Dashboard</p>
          <p class="project-desc" style="flex-grow: 1; margin-bottom: 1.2rem;">
            IoT wearable platform with real-time telemetry and medical data visualization.
          </p>
          <div class="project-chips" style="margin-bottom: 1.2rem;">
            <span class="chip">ESP32</span>
            <span class="chip">React</span>
            <span class="chip">WebSocket</span>
            <span class="chip">IoT</span>
          </div>
          <div class="project-links">
            <a href="https://github.com/manishgupta0007-broker/EmoSync" class="btn btn-dark" target="_blank" rel="noopener noreferrer">
              <i class="fab fa-github" aria-hidden="true"></i> GitHub
            </a>
          </div>
        </div>
      </article>

    </div>
  </div>
</section>


<!-- ── CERTIFICATIONS & ACHIEVEMENTS'''
content = re.sub(projects_pattern, new_projects, content, flags=re.DOTALL)

with open('d:/Portfolio/index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print('Done replacing.')
