import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import SelectedWork from "@/components/sections/SelectedWork";
import ProjectArchive from "@/components/sections/ProjectArchive";
import Practice from "@/components/sections/Practice";
import Contact from "@/components/sections/Contact";
import CaseStudyDrawer from "@/components/CaseStudyDrawer";
import CommandPalette from "@/components/CommandPalette";
import { projects, type Project } from "@/data";

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  // Sync deep-link hash (#project/<id>) so case studies can be shared directly
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#project\/([a-z0-9-]+)$/i);
      if (match) {
        const found = projects.find((p) => p.id === match[1]);
        if (found) setSelectedProject(found);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Global Cmd/Ctrl+K shortcut for Quick Index Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    window.history.replaceState(null, "", `#project/${project.id}`);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    if (window.location.hash.startsWith("#project/")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <div className="surface-grain min-h-screen bg-surface-0 text-ink-0 antialiased">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main>
        <Hero />
        <SelectedWork onSelectProject={handleSelectProject} />
        <ProjectArchive onSelectProject={handleSelectProject} />
        <Practice onSelectProject={handleSelectProject} />
        <Contact />
      </main>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={handleCloseProject}
        onSelectProject={handleSelectProject}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}

export default App;
