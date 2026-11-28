import Nav from './components/layout/Nav';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import FeaturedProjects from './components/sections/FeaturedProjects';
import ProjectExplorer from './components/sections/ProjectExplorer';
import Skills from './components/sections/Skills';
import Journey from './components/sections/Journey';
import GitHubActivity from './components/sections/GitHubActivity';
import Learning from './components/sections/Learning';
import Contact from './components/sections/Contact';
import { ProjectDetailProvider } from './components/ui/ProjectDetail';

export default function App() {
  return (
    <ProjectDetailProvider>
      <a href="#main" className="sr-only z-[100] rounded-full bg-fg px-4 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <FeaturedProjects />
        <ProjectExplorer />
        <Skills />
        <Journey />
        <GitHubActivity />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </ProjectDetailProvider>
  );
}
