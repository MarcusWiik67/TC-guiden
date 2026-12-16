import { useEffect, useState } from 'react';
import './FeedbackWidget.css';

const FORM_URL = "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=VaJi_CBC5EebWkGO7jHaX4D8QpAmIktFuwjFzL5YdMxUOEVGREI5VVVSTkg4Mk9WWU9SUFdLRFU2Mi4u";

function getPageTitle() {
  const route = window.location.hash.split('?')[0];

  if (route === '#/ceremonies/review') {
    return 'Sprint Review';
  }
  const path = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  const segments = path.split('/').filter(Boolean);

  if (segments.length === 0) return 'Startsidan';

  try {
    return decodeURIComponent(segments[segments.length - 1])
      .replace(/[-_]/g, ' ');
  } catch {
    return 'Aktuell sida';
  }
}
export default function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('');

  const [pageTitle, setPageTitle] = useState(() => getPageTitle());

 useEffect(() => {
   const updateTitle = () => setPageTitle(getPageTitle());
   window.addEventListener('hashchange', updateTitle);
   return () => window.removeEventListener('hashchange', updateTitle);
 }, []);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(window.location.href);
      } else {
        const input = document.createElement('textarea');
        input.value = window.location.href;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        const success = document.execCommand('copy');
        input.remove();
        if (!success) throw new Error('Kopiering misslyckades');
      }

      setStatus('Sidlänken har kopierats!');
    } catch {
      setStatus('Kunde inte kopiera länken. Kopiera adressen manuellt.');
    }
  }

  return (
    <div className="tc-feedback">
      <button
        className="tc-feedback-launcher"
        type="button"
        onClick={() => { setPageTitle(getPageTitle()); setOpen(true); }}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        ✉ Feedback
      </button>

      {open && (
        <div
          className="tc-feedback-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            className="tc-feedback-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tc-feedback-title"
          >
            <button
              className="tc-feedback-close"
              type="button"
              aria-label="Stäng"
              onClick={() => setOpen(false)}
            >
              ×
            </button>

            <h2 id="tc-feedback-title">Feedback</h2>

            <p>
              Du lämnar feedback om:
              <strong> {pageTitle}</strong>
            </p>

            <p>Hjälp oss att förbättra TC-guiden.</p>

            <button
              className="tc-feedback-action"
              type="button"
              onClick={copyLink}
            >
              Kopiera sidlänk
            </button>

            <button
              className="tc-feedback-action primary"
              type="button"
              onClick={() =>
                window.open(FORM_URL, '_blank', 'noopener,noreferrer')
              }
            >
              Öppna feedbackformulär
            </button>

            {status && <p role="status">{status}</p>}
          </section>
        </div>
      )}
    </div>
  );
}
