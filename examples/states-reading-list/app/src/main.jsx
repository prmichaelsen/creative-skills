import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';
import css from './component.css?raw';
import js from './component.js?raw';
import { CASES as ALL_CASES, BASE_COUNT } from './cases.js';

// VITE_BASE_ONLY=1 builds a throwaway file with the four base states, for
// the --strict quality check. It is never part of the output.
const CASES = import.meta.env.VITE_BASE_ONLY ? ALL_CASES.slice(0, BASE_COUNT) : ALL_CASES;

// One component, many cases. Each case becomes a self-contained fragment
// (the component's <style>, a mount point, and a <script> that mounts the
// component with that case's model), supplied through a <template>.
const CLOSE = '<' + '/script>';
const fragment = (model) =>
  `<style>${css}</style><div id="app"></div><script>${js}\nmount(document.getElementById('app'), ${JSON.stringify(model)});${CLOSE}`;

const variations = CASES.map(c => ({ label: c.label, html: fragment(c.model) }));

// <mock-gallery> reads <template> children once and then replaces its own
// contents, so render it once and never re-render. A <template>'s JSX
// children are not its content, so the HTML goes in through
// dangerouslySetInnerHTML.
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
