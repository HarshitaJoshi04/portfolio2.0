import Navbar from './components/Navbar.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import SoundEffects from './components/SoundEffects.jsx'
import Hero from './sections/Hero.jsx'
import WorkSection from './sections/WorkSection.jsx'
import DisciplinesSection from './sections/DisciplinesSection.jsx'
import AboutSection from './sections/AboutSection.jsx'
import ContactSection from './sections/ContactSection.jsx'
import { AudioProvider } from './hooks/useAudio.jsx'

export default function App() {
  return (
    <AudioProvider>
      <Navbar />
      <Hero />
      <WorkSection />
      <DisciplinesSection />
      <AboutSection />
      <ContactSection />
      <CustomCursor />
      <SoundEffects />
    </AudioProvider>
  )
}
