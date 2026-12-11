import { useEffect, useState } from 'react';
import { Button, ToastProvider } from '@albin/ui';
import { Sidebar } from './components/Sidebar';
import { PageHeader } from './components/PageHeader';
import { entries, findEntry } from './registry';

function currentSlug(): string {
  return window.location.hash.replace(/^#\/?/, '');
}

/** Showcase shell: sidebar nav + hash-routed component pages. */
export function App() {
  const [slug, setSlug] = useState<string>(() => currentSlug() || entries[0]?.slug || '');

  useEffect(() => {
    const onHashChange = () => setSlug(currentSlug());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (next: string) => {
    window.location.hash = `/${next}`;
  };

  const entry = findEntry(slug) ?? entries[0];

  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    window.localStorage.getItem('showcase-theme') === 'dark' ? 'dark' : 'light',
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('showcase-theme', theme);
  }, [theme]);

  return (
    <ToastProvider>
      <div className="flex min-h-screen w-full bg-bg-base text-text">
        <aside className="sticky top-0 hidden h-screen shrink-0 md:block">
          <Sidebar current={entry?.slug ?? ''} onNavigate={navigate} />
        </aside>
        <main className="min-w-0 flex-1">
          {entry ? (
            <div className="mx-auto flex max-w-6xl flex-col gap-8 p-6 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <PageHeader category={entry.category} name={entry.name} />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                >
                  {theme === 'dark' ? 'Light mode' : 'Dark mode'}
                </Button>
              </div>
              <entry.Component />
            </div>
          ) : (
            <div className="p-10">
              <p className="text-h3 font-semibold">No showcases found</p>
              <p className="text-text-muted">
                Add a <code>*.showcase.tsx</code> file under <code>src/showcases</code>.
              </p>
            </div>
          )}
        </main>
      </div>
    </ToastProvider>
  );
}
