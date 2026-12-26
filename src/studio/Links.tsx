import { PORTFOLIO_ITEMS } from '../data/portfolio';
import { SlidersHorizontal, BookOpen, Film, MapPin, MessagesSquare, ArrowUpRight } from 'lucide-react';
import './studio.css';

export const tools = [
  { key: 'customize', title: 'Customize package', icon: SlidersHorizontal },
  { key: 'album', title: 'Wedding album', icon: BookOpen },
  { key: 'story', title: 'Wedding story', icon: Film },
  { key: 'locations', title: 'Locations', icon: MapPin },
  { key: 'guide', title: 'Ask the studio', icon: MessagesSquare },
].map((t) => ({ ...t, path: '/' + t.key }));
export type Go = (path: string) => void;

const pictures = [6, 1, 8, 4, 3];
export function ToolLinks({ go, path }: { go: Go; path: string }) {
  return (
    <nav className="studio-collection no-print" aria-label="Studio collection">
      <div className="max-w-7xl">
        <div className="collection-heading">
          <h2>Explore the studio</h2>
          <span />
        </div>
        <div className="collection-grid">
          {tools.map(({ key, title, path: href, icon: Icon }, i) => (
            <a
              key={key}
              href={href}
              aria-current={path === href ? 'page' : undefined}
              onClick={(e) => {
                if (e.ctrlKey || e.metaKey || e.shiftKey) return;
                e.preventDefault();
                go(href);
              }}
            >
              <img
                loading="lazy"
                alt=""
                src={PORTFOLIO_ITEMS[pictures[i]].image.replace('-3840.webp', '-768.webp')}
              />
              <Icon className="mark" size={19} strokeWidth={1.4} />
              <span>
                {title}
                <ArrowUpRight size={17} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
