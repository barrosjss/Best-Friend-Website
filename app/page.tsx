"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import experienceData from "@/data/experience.json"
import { Experience } from "@/types/experience"
import { HamburgerMenu } from "@/components/ui/hamburger-menu"
import educationData from "@/data/education.json"
import certificationsData from "@/data/certifications.json"
import { PressPhotos } from "@/components/press-photos"

export default function Home() {
  const [isDark, setIsDark] = useState(true)
  const [activeSection, setActiveSection] = useState("")
  const sectionsRef = useRef<(HTMLElement | null)[]>([])
  const setSectionRef = (index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el
  }

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
            setActiveSection(entry.target.id)
            // Remove opacity-0 when section is in view
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { 
        threshold: 0.1, // Lower threshold for earlier detection
        rootMargin: "-100px 0px -100px 0px" // Adjusted margins for better detection
      },
    )

    // Initialize all sections with opacity-0
    sectionsRef.current.forEach((section) => {
      if (section) {
        section.classList.add("opacity-0")
        observer.observe(section)
      }
    })

    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setIsDark(!isDark)
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      {/* Index Menu */}
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-10 hidden lg:block">
        <div className="flex flex-col gap-4">
          {["intro", "work", "education", "certifications", "projects", "prensa", "connect"].map((section) => (
            <button
              key={section}
              onClick={() => document.getElementById(section)?.scrollIntoView({ behavior: "smooth" })}
              className={`w-2 h-8 rounded-full transition-all duration-500 ${
                activeSection === section ? "bg-foreground" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Navigate to ${section}`}
            />
          ))}
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        <header
          id="intro"
          ref={setSectionRef(0)}
          className="min-h-screen flex items-center opacity-0"
        >
          <div className="grid lg:grid-cols-5 gap-12 sm:gap-16 w-full">
            <div className="lg:col-span-3 space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-2">
                <div className="text-sm text-muted-foreground font-mono tracking-wider">PORTFOLIO / 2025</div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                  Michael
                  <br />
                  <span className="text-muted-foreground">Donado</span>
                </h1>
              </div>

              <div className="space-y-6 max-w-md">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Project Manager y Líder Técnico especializado en la gestión de proyectos de desarrollo de software. Experiencia en liderar equipos multidisciplinarios, implementar metodologías ágiles y garantizar la entrega exitosa de soluciones tecnológicas innovadoras.
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <a href="https://linkedin.com/in/michael-donado-casallas-23a863174" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" title="LinkedIn Profile">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect width="4" height="12" x="2" y="9"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </a>
                  <a href="https://github.com/MichaelDonado" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" title="GitHub Profile">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                      <path d="M9 18c-4.51 2-5-2-7-2"></path>
                    </svg>
                  </a>
                  <a href="tel:+573118803293" className="text-muted-foreground hover:text-foreground transition-colors" title="Call +57 311 880 3293">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </a>
                  <a href="mailto:maicdonado428@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors" title="Email maicdonado428@gmail.com">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Disponible para proyectos
                  </div>
                  <div>Barranquilla, Colombia</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col justify-end space-y-6 sm:space-y-8 mt-8 lg:mt-0">
              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">CURRENTLY</div>
                <div className="space-y-2">
                  <div className="text-foreground">Digital Operations & Partnership Manager</div>
                  <div className="text-muted-foreground">@ InnoGrowth</div>
                  <div className="text-xs text-muted-foreground">2024 — Present</div>
                </div>
                <div className="space-y-2 pt-4">
                  <div className="text-foreground">Project Manager</div>
                  <div className="text-muted-foreground">@ CoderLabs</div>
                  <div className="text-xs text-muted-foreground">2024 — Present</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-muted-foreground font-mono">EXPERTISE</div>
                <div className="flex flex-wrap gap-2">
                  {["Project Management", "Agile Methodologies", "Dev Full Stack", "JavaScript"].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs border border-border rounded-full hover:border-muted-foreground/50 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        <section
          id="work"
          ref={setSectionRef(1)}
          className="min-h-screen py-20 sm:py-32"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Experiencia Profesional</h2>
              <div className="text-sm text-muted-foreground font-mono">
                {new Date().getFullYear() - 2020} años de experiencia
              </div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {experienceData.experience.map((exp: Experience) => (
                <div
                  key={exp.id}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="lg:col-span-3">
                    <div className="text-sm text-muted-foreground font-mono">{exp.year}</div>
                    <div className="text-lg font-medium mt-1">{exp.company}</div>
                    <div className="text-sm text-muted-foreground mt-1">{exp.location}</div>
                  </div>

                  <div className="lg:col-span-9 space-y-4">
                    <h3 className="text-lg sm:text-xl font-medium">{exp.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                    {exp.achievements && (
                      <ul className="space-y-2 mt-3">
                        {exp.achievements?.map((achievement: string, idx: number) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-primary mr-2">•</span>
                            <span className="text-muted-foreground text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.cvLacUrl && (
                      <a 
                        href={exp.cvLacUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-primary text-primary-foreground hover:bg-primary/90 h-10 py-2 px-4 mt-4"
                      >
                        Ver CvLAC
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section
          id="education"
          ref={setSectionRef(2)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Educación</h2>
              <div className="text-sm text-muted-foreground font-mono">
                Educación Superior
              </div>
            </div>

            <div className="space-y-8 sm:space-y-12">
              {educationData.education.map((edu: any) => (
                <div
                  key={edu.id}
                  className="group grid lg:grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border/50 hover:border-border transition-colors duration-500"
                >
                  <div className="lg:col-span-4">
                    <div className="text-sm text-muted-foreground font-mono">{edu.period}</div>
                  </div>
                  <div className="lg:col-span-8">
                    <h3 className="text-xl font-light mb-1">{edu.degree}</h3>
                    <div className="text-muted-foreground mb-4">{edu.institution}</div>
                    <p className="text-muted-foreground mb-4">{edu.description}</p>
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement: string, idx: number) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-foreground mr-2">•</span>
                            <span className="text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section
          id="certifications"
          ref={setSectionRef(3)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl font-light">Certificaciones</h2>
              <div className="text-sm text-muted-foreground font-mono">
                Aprendizaje continuo
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificationsData.certifications.map((cert: any) => (
                <div 
                  key={cert.id}
                  className="p-6 border border-border/50 rounded-lg hover:border-muted-foreground/30 transition-colors duration-300"
                >
                  <h3 className="text-lg font-light mb-1">{cert.name}</h3>
                  <div className="text-muted-foreground text-sm mb-2">{cert.issuer} • {cert.date}</div>
                  {cert.credentialId && (
                    <div className="text-xs text-muted-foreground/70 mb-3">ID: {cert.credentialId}</div>
                  )}
                  <a 
                    href={cert.url} 
                    className="text-sm text-foreground/80 hover:text-foreground transition-colors inline-flex items-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Ver credencial
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          ref={setSectionRef(4)}
          className="min-h-screen py-20 sm:py-32 opacity-0"
        >
          <div className="space-y-12 sm:space-y-16">
            <h2 className="text-3xl sm:text-4xl font-light">Proyectos Destacados</h2>

            <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
              {[
                {
                  title: "Aditum - Gestión para ISPs",
                  excerpt: "Plataforma integral para proveedores de internet con registro de clientes, facturación, activación de servicios y panel analítico.",
                  date: "2024",
                  readTime: "Plataforma Web",
                  tag: "Next.js",
                },
                {
                  title: "InnoLogix - Realidad Virtual",
                  excerpt: "Simulador VR para logística y operaciones industriales desarrollado en colaboración con la Universidad Libre.",
                  date: "2024",
                  readTime: "Realidad Virtual",
                  tag: "Unity",
                },
                {
                  title: "Ganadero Inteligente",
                  excerpt: "Aplicación móvil para gestión sostenible de fincas ganaderas con control de salud animal y recursos hídricos.",
                  date: "2023",
                  readTime: "App Móvil",
                  tag: "React Native",
                },
                {
                  title: "NOA - Gestión Médica",
                  excerpt: "Plataforma de gestión administrativa para especialistas médicos con registro de consultas y reportes.",
                  date: "2022",
                  readTime: "SaaS",
                  tag: "Node.js",
                },
              ].map((post, index) => (
                <article
                  key={index}
                  className="group p-6 sm:p-8 border border-border rounded-lg hover:border-muted-foreground/50 transition-all duration-500 hover:shadow-lg cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-medium group-hover:text-muted-foreground transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <span>Read more</span>
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Press Photos Section */}
        <section
          id="prensa"
          ref={setSectionRef(5)}
          className="py-20 sm:py-32 opacity-0"
        >
          <PressPhotos />
        </section>

        <section id="connect" ref={setSectionRef(6)} className="py-20 sm:py-32 opacity-0">
          <div className="grid lg:grid-cols-2 gap-12 sm:gap-16">
            <div className="space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-light">Contacto</h2>

              <div className="space-y-6">
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                  Siempre abierto a nuevas oportunidades, colaboraciones y conversaciones sobre tecnología, emprendimiento e innovación. ¿Cómo puedo ayudarte a llevar tu negocio al siguiente nivel?
                </p>

                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground font-mono">EMAIL</div>
                  <a
                    href="mailto:maicdonado428@gmail.com"
                    className="text-lg sm:text-xl hover:text-foreground/80 transition-colors duration-300"
                  >
                    maicdonado428@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="text-sm text-muted-foreground font-mono">REDES</div>
              <div className="flex flex-wrap gap-4 sm:gap-6">
                {[
                  { name: "LinkedIn", url: "https://linkedin.com/in/michael-donado-casallas-23a863174" },
                  { name: "GitHub", url: "https://github.com/MichaelDonado" },
                  { name: "Phone", url: "tel:+573118803293" },
                  { name: "Email", url: "mailto:maicdonado428@gmail.com" },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-mono hover:text-foreground/80 transition-colors duration-300"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <footer className="py-12 sm:py-16 border-t border-border">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 sm:gap-8">
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground">© {new Date().getFullYear()} Jesús Barros. Todos los derechos reservados.</div>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleTheme}
                className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>

              <button className="group p-3 rounded-lg border border-border hover:border-muted-foreground/50 transition-all duration-300">
                <svg
                  className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none"></div>
    </div>
  )
}
