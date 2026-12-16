import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';
import skeleton from './skeleton.html?raw';
import fields from './fields.json';

// One JSON file per voice: { "_voice": "Label", "<field.key>": "copy", ... }.
// Files sort by name: 01-, 02-, ...
const files = import.meta.glob('./voices/*.json', { eager: true, import: 'default' });

const escapeHtml = s =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Fill every {{field.key}} slot in the skeleton with the voice's copy. The
// layout (markup, styles, script) is the skeleton, identical for every voice.
// A missing field throws, so a half-rewritten voice can never ship.
function render(copy) {
  return skeleton.replace(/\{\{([\w.]+)\}\}/g, (_, key) => {
    if (typeof copy[key] !== 'string') throw new Error(`voice "${copy._voice}" is missing field ${key}`);
    return escapeHtml(copy[key]);
  });
}

for (const key of Object.keys(fields)) {
  if (!skeleton.includes(`{{${key}}}`)) throw new Error(`skeleton has no slot for ${key}`);
}

const voices = Object.keys(files).sort().map(path => ({
  label: files[path]._voice,
  html: render(files[path])
}));

// <mock-gallery> reads <template> children once and then replaces its own
// contents, so render it once and never re-render. A <template>'s children
// are not its content, so the HTML goes in through dangerouslySetInnerHTML
// (which sets template.innerHTML, i.e. the content).
function App() {
  return (
    <mock-gallery>
      {voices.map(v => (
        <template
          key={v.label}
          data-label={v.label}
          dangerouslySetInnerHTML={{ __html: v.html }}
        />
      ))}
    </mock-gallery>
  );
}

createRoot(document.getElementById('root')).render(<App />);
