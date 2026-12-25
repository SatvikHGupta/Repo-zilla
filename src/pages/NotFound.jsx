import { useEffect } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { Button } from '../components/ui/Button/Button.jsx';
import BackBar from '../components/ui/BackButton/BackBar.jsx';
import { EmptyState } from '../components/ui/State/State.jsx';

export default function NotFound() {
  useDocumentTitle('Page not found');
  // unknown addresses answer 200 with the app shell, so tell crawlers this is not a real page
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);
  return (
    <>
    <BackBar fallback="/" />
    <EmptyState icon="search" title="Page not found" action={<Button variant="primary" to="/search">Search the catalog</Button>}>
      That address does not lead anywhere. Try the search or go back to the home page.
    </EmptyState>
    </>
  );
}
