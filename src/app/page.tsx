import { HeroSection } from '@/components/sections/HeroSection';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { EngineeringFocus } from '@/components/sections/EngineeringFocus';
import { SkillsOverview } from '@/components/sections/SkillsOverview';
import { TimelinePreview } from '@/components/sections/TimelinePreview';
import { ContactSection } from '@/components/sections/ContactSection';

export default function HomePage() {
  return <><HeroSection /><FeaturedProjects /><EngineeringFocus /><SkillsOverview /><TimelinePreview /><ContactSection /></>;
}
