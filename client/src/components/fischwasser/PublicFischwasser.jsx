import { useEffect } from 'react';

// Öffentliche Seite ohne Login: Ausschreibung Fischwasser Krems ONr. 30/5.
// Die eigenständige Seite liegt unter client/public/fischwasser/ (index.html, data.js, media/).
export default function PublicFischwasser() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Öffentliche Ausschreibung – Fischwasser zu verpachten · Krems samt Fischlmayrbach';
    return () => { document.title = previous; };
  }, []);

  return (
    <iframe
      src="/fischwasser/index.html"
      title="Öffentliche Ausschreibung – Fischwasser Krems samt Fischlmayrbach"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', border: 0, background: '#FAFAFA', zIndex: 1000 }}
    />
  );
}
