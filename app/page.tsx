import { ArrowDown, ArrowDownRight, ArrowUpRight, BarChart3, BriefcaseBusiness, ChartNoAxesCombined, GraduationCap, MapPin, ShieldCheck } from 'lucide-react'
import { PortfolioHeader } from '@/components/portfolio-header'
import { ProfilePhoto } from '@/components/profile-photo'
import { Reveal } from '@/components/reveal'
import { cms } from '@/lib/cms'

export default async function Home() {
  const [profiles, projects, experience, education, skills] = await Promise.all([
    cms.getEntries('profile'),
    cms.getEntries('projects'),
    cms.getEntries('experience'),
    cms.getEntries('education'),
    cms.getEntries('skills'),
  ])

  const profile = profiles[0]?.data
  const publishedProjects = projects.filter((project) => project.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const publishedExperience = experience.filter((item) => item.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const publishedEducation = education.filter((item) => item.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const publishedSkills = skills.filter((item) => item.data.status === 'published').sort((a, b) => a.data.order - b.data.order)

  if (!profile) return null

  return (
    <>
      <PortfolioHeader />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Open to opportunities · May 2027</p>
            <h1>{profile.name}<span className="name-period">.</span></h1>
            <p className="hero-title">{profile.headline}</p>
            <p className="hero-summary">Building analytical tools and financial models while studying Economics and Data Science at UNC Chapel Hill.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects <ArrowDownRight size={16} aria-hidden="true" /></a>
              <a className="button button-quiet" href={`mailto:${profile.email}`}>Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className="button button-quiet" href="/jack-bingen-resume.pdf" download>Resume PDF <ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <div className="hero-meta"><span><MapPin size={15} aria-hidden="true" /> {profile.location}</span><span className="meta-divider" /><span>UNC Chapel Hill · Class of 2027</span></div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-index">PROFILE / 01</div>
            <ProfilePhoto className="hero-photo" />
            <div className="portrait-caption"><span className="caption-rule" /> Economics · Data · Markets</div>
          </div>
          <a className="scroll-cue" href="#about" aria-label="Scroll to About"><span>Scroll to explore</span><ArrowDown size={15} aria-hidden="true" /></a>
        </section>

        <section className="section-wrap about-section section-block" id="about">
          <Reveal className="section-heading">
            <p className="eyebrow">A little about me</p>
            <h2>Curious about the <em className="font-serif">why</em><br />behind the numbers.</h2>
          </Reveal>
          <Reveal className="about-content">
            <ProfilePhoto className="about-photo" />
            <div className="about-copy">
              <p>{profile.summary}</p>
              <div className="credential"><ShieldCheck size={18} aria-hidden="true" /><span><strong>FINRA SIE</strong><small>Passed July 2026</small></span></div>
            </div>
          </Reveal>
        </section>

        <section className="projects-section section-block" id="projects">
          <div className="section-wrap">
            <Reveal className="section-heading projects-heading">
              <div><p className="eyebrow">Selected work</p><h2>Projects with a point of view.</h2></div>
              <p className="section-aside">A mix of financial analysis, portfolio research, and data storytelling.</p>
            </Reveal>
            <div className="project-grid">
              {publishedProjects.map((project, index) => {
                const projectHref = project.data.href
                return (
                  <Reveal className={`project-card ${project.data.featured ? 'project-featured' : ''}`} key={project.slug}>
                    <div className="project-card-top"><span className="project-category">{project.data.category}</span><span className="project-index font-mono">0{index + 1}</span></div>
                    <div className="project-icon" aria-hidden="true">{index === 0 ? <ChartNoAxesCombined /> : index === 1 ? <BarChart3 /> : <BriefcaseBusiness />}</div>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.data.description}</p>
                    <div className="tag-list">{project.data.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                    {projectHref ? <a className="project-link" href={projectHref} target="_blank" rel="noreferrer" aria-label={`View code for ${project.title}`}>View Code <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block experience-section" id="experience">
          <Reveal className="section-heading"><p className="eyebrow">Experience</p><h2>Learning by doing.</h2></Reveal>
          <div className="experience-list">
            {publishedExperience.map((item) => (
              <Reveal className="experience-row" key={item.slug}>
                <span className="experience-period">{item.data.period}</span>
                <div className="experience-main"><h3>{item.data.role}</h3><p>{item.data.organization}</p><span className="experience-description">{item.data.description}</span></div>
                <ArrowUpRight className="experience-arrow" size={17} aria-hidden="true" />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="skills-section section-block" id="skills">
          <div className="section-wrap">
            <Reveal className="section-heading"><p className="eyebrow">How I work</p><h2>Skills & toolkit.</h2></Reveal>
            <div className="skills-grid">
              {publishedSkills.map((group) => <Reveal className="skill-group" key={group.slug}><h3>{group.data.category}</h3><div className="skill-list">{group.data.items.map((item) => <span className="skill-item" key={item}>{item}</span>)}</div></Reveal>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block education-section" id="education">
          <Reveal className="section-heading"><p className="eyebrow">Education & credentials</p><h2>Building a strong foundation.</h2></Reveal>
          <div className="education-grid">
            {publishedEducation.map((item) => <Reveal className="education-item" key={item.slug}>{item.data.kind === 'certification' ? <ShieldCheck size={21} aria-hidden="true" /> : <GraduationCap size={21} aria-hidden="true" />}<div><h3>{item.data.institution}</h3><p>{item.data.credential}</p><span>{item.data.detail}</span></div></Reveal>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <Reveal><p className="eyebrow">Let’s connect</p><h2>Good analysis starts<br />with a conversation.</h2><p className="contact-note">Interested in finance, analytics, or a thoughtful new challenge? I’d be glad to hear from you.</p><a className="button button-primary contact-button" href={`mailto:${profile.email}`}>Say hello <ArrowUpRight size={16} aria-hidden="true" /></a></Reveal>
            <div className="contact-links"><a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={14} aria-hidden="true" /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<ArrowUpRight size={14} aria-hidden="true" /></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub<ArrowUpRight size={14} aria-hidden="true" /></a></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="section-wrap footer-inner"><a className="footer-mark" href="#home">JB<span>.</span></a><p>Designed & built with care · Morrisville, NC</p><a href="#home" className="back-top">Back to top ↑</a></div></footer>
    </>
  )
}
