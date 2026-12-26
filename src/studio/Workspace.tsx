import { lazy, Suspense, useEffect } from 'react';
import { tools, type Go } from './Links';
const Plan = lazy(() => import('./Plan')),
  Photos = lazy(() => import('./Photos')),
  Album = lazy(() => import('./Album')),
  Discover = lazy(() => import('./Discover'));
export default function Workspace({ tool, go }: { tool: (typeof tools)[number]; go: Go }) {
  const { key, title } = tool;
  useEffect(() => {
    document.title = title + ' | ASN Photography Memories';
    window.scrollTo(0, 0);
  }, [title]);
  return (
    <>
      <div className="atelier desk">
        <div className="line no-print">
          <div>
            <div className="eyebrow">ASN Photography Memories &nbsp; / &nbsp; Nagpur</div>
            <h1>{title}</h1>
          </div>
          <button onClick={() => go('/portfolio')}>Portfolio →</button>
        </div>
        <Suspense fallback={<p>Opening…</p>}>
          {key === 'album' ? (
            <Album />
          ) : key === 'story' ? (
            <Photos />
          ) : ['locations', 'guide'].includes(key) ? (
            <Discover mode={key} />
          ) : (
            <Plan />
          )}
        </Suspense>
      </div>
    </>
  );
}
