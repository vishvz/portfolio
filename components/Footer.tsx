import { siteConfig } from '@/data/projects';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="py-6 px-6 lg:px-12 border-t border-line">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-muted">
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
        <SocialLinks />
      </div>
    </footer>
  );
}
