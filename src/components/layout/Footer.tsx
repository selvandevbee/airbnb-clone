import Link from 'next/link';
import { Globe } from 'lucide-react';

const footerSections = [
  {
    title: 'Support',
    links: ['Help Center', 'AirCover', 'Anti-discrimination', 'Disability support', 'Cancellation options'],
  },
  {
    title: 'Hosting',
    links: ['Airbnb your home', 'AirCover for Hosts', 'Hosting resources', 'Community forum', 'Hosting responsibly'],
  },
  {
    title: 'Airbnb',
    links: ['Newsroom', 'New features', 'Careers', 'Investors', 'Airbnb.org emergency stays'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary/50 text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="hover:underline text-sm">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex flex-wrap gap-x-4 gap-y-2 mb-4 sm:mb-0">
            <span>© {new Date().getFullYear()} Airbnb, Inc.</span>
            <Link href="#" className="hover:underline">Terms</Link>
            <Link href="#" className="hover:underline">Sitemap</Link>
            <Link href="#" className="hover:underline">Privacy</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="#" className="flex items-center gap-1 hover:underline font-semibold">
              <Globe className="h-4 w-4" />
              <span>English (US)</span>
            </Link>
            <span className="font-semibold">$ USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
