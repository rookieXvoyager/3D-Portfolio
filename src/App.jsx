import { useCallback, useEffect, useMemo, useState } from "react"
import Hero from "./sections/Hero"
import ShowCaseSection from "./sections/ShowCaseSection"
import FeatureCards from "./sections/FeatureCards"
import EducationSection from "./sections/EducationSection"
import TechStack from "./sections/TechStack"
import Contact from "./sections/Contact"
import FooterSection from "./sections/FooterSection"
import NavBar from "./components/NavBar"
import ScrollProgress from "./components/ScrollProgress"
import CommandPalette from "./components/CommandPalette"
import ProjectModal from "./components/ProjectModal"
import { navLinks, profile, projects, socialLinks } from "./constants"
import copyText from "./lib/copyText"
import { startSpotlight } from "./lib/spotlight"
import { applyTheme, getTheme, themes } from "./lib/theme"

const openInNewTab = (url) => window.open(url, "_blank", "noopener,noreferrer")

const downloadResume = () => {
  const link = document.createElement("a")
  link.href = profile.resumeUrl
  link.download = ""
  link.click()
}

const App = () => {
  const [theme, setTheme] = useState(getTheme)
  const [project, setProject] = useState(null)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const changeTheme = useCallback((id) => {
    applyTheme(id)
    setTheme(id)
  }, [])

  useEffect(startSpotlight, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 2000)
    return () => clearTimeout(timer)
  }, [toast])

  const commands = useMemo(() => {
    const goTo = (link) => {
      setProject(null)
      // wait for an open case study to unlock page scrolling
      setTimeout(() => document.querySelector(link).scrollIntoView())
    }
    return [
      ...[...navLinks, { name: "Contact", link: "#contact" }].map(({ name, link }) => ({
        group: "Go to",
        label: name,
        keywords: "section jump",
        run: () => goTo(link),
      })),
      ...projects.map((item) => ({
        group: "Case studies",
        label: item.title,
        hint: item.tagline,
        keywords: item.tags.join(" "),
        run: () => setProject(item),
      })),
      {
        group: "Actions",
        label: "Copy email",
        hint: profile.email,
        keywords: "contact",
        run: async () =>
          setToast((await copyText(profile.email)) ? "Copied!" : `Couldn’t copy. Email: ${profile.email}`),
      },
      { group: "Actions", label: "Open resume", keywords: "cv pdf view", run: () => openInNewTab(profile.resumeUrl) },
      { group: "Actions", label: "Download resume", keywords: "cv pdf save", run: downloadResume },
      ...socialLinks
        .filter(({ name }) => name !== "email")
        .map(({ label, text, url }) => ({
          group: "Actions",
          label: `Visit ${label}`,
          hint: text,
          run: () => openInNewTab(url),
        })),
      ...themes.map(({ id, name }) => ({
        group: "Theme",
        label: name,
        hint: id === theme ? "Current" : undefined,
        keywords: "switch color mode dark",
        run: () => changeTheme(id),
      })),
    ]
  }, [theme, changeTheme])

  return (
    <>
      <ScrollProgress />
      <NavBar theme={theme} onThemeChange={changeTheme} onOpenPalette={() => setPaletteOpen(true)} />
      <Hero />
      <ShowCaseSection onOpenProject={setProject} />
      <FeatureCards />
      <EducationSection />
      <TechStack theme={theme} />
      <Contact />
      <FooterSection />

      {project && <ProjectModal key={project.id} project={project} onClose={() => setProject(null)} />}
      {paletteOpen && <CommandPalette commands={commands} onClose={() => setPaletteOpen(false)} />}
      <div role="status">{toast && <p className="toast">{toast}</p>}</div>
    </>
  )
}

export default App
