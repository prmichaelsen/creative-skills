import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';
import base from './base.html?raw';

// One shared base (markup + script) and one stylesheet per style. Every
// variation is `<style>` + the same base, so structure, copy and order
// cannot drift between styles. Files sort by name: 01-, 02-, ...
const sheets = import.meta.glob('./styles/*.css', {
  query: '?raw',
  import: 'default',
  eager: true
});

const labels = {
  '01-editorial-paper': 'Editorial paper',
  '02-handheld-lcd': 'Handheld LCD',
  '03-blueprint': 'Blueprint',
  '04-toy-box': 'Toy box',
  '05-dusk-glass': 'Dusk glass'
};

const variations = Object.keys(sheets).sort().map(path => {
  const key = path.split('/').pop().replace('.css', '');
  return { label: labels[key], html: `<style>\n${sheets[path]}</style>\n${base}` };
});

// <mock-gallery> reads <template> children once and then replaces its own
// contents: render it once, and set each template's content with
// dangerouslySetInnerHTML (JSX children of a <template> are not its content).
function App() {
  return (
    <mock-gallery>
      {variations.map(v => (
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
