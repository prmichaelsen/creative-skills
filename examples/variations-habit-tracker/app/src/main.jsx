import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';

// Each variation is an HTML fragment file (its own <style>, markup, and
// <script>), imported as a string. Files sort by name: 01-, 02-, ...
const files = import.meta.glob('./variations/*.html', {
  query: '?raw',
  import: 'default',
  eager: true
});

const labels = {
  '01-progress-rings': 'Progress rings',
  '02-checklist': 'Checklist',
  '03-swipe-cards': 'Swipe cards',
  '04-compact-rows': 'Compact rows',
  '05-momentum-strip': 'Momentum strip'
};

const variations = Object.keys(files).sort().map(path => {
  const key = path.split('/').pop().replace('.html', '');
  return { label: labels[key], html: files[path] };
});

// <mock-gallery> reads <template> children once and then replaces its own
// contents, so render it once and never re-render. A <template>'s children
// are not its content, so the HTML goes in through dangerouslySetInnerHTML
// (which sets template.innerHTML, i.e. the content).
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
