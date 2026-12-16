import { createRoot } from 'react-dom/client';
import './mock-gallery.css';
import './mock-gallery.js';
import baseCss from './base.css?raw';
import dataJs from './data.js?raw';

// Each model is an HTML fragment (its own <style>, markup and <script>).
// <!--@base--> and <!--@data--> are replaced with the shared stylesheet and
// the shared data, so all five models show the same feature in the same look.
const files = import.meta.glob('./variations/*.html', {
  query: '?raw',
  import: 'default',
  eager: true
});

const labels = {
  '01-sentence': 'Sentence',
  '02-command': 'Command line',
  '03-seatmap': 'Seat map',
  '04-board': 'Open-slots board',
  '05-proposals': 'Proposals'
};

const inject = html => html
  .replace('<!--@base-->', () => '<style>' + baseCss + '</style>')
  .replace('<!--@data-->', () => '<script>' + dataJs + '</script>');

const variations = Object.keys(files).sort().map(path => {
  const key = path.split('/').pop().replace('.html', '');
  return { label: labels[key], html: inject(files[path]) };
});

// <mock-gallery> reads its <template> children once and then replaces its
// own contents: render it once, never re-render. HTML goes in through
// dangerouslySetInnerHTML because JSX children of a <template> are not its
// content.
function App() {
  return (
    <mock-gallery>
      {variations.map(v => (
        <template key={v.label} data-label={v.label}
          dangerouslySetInnerHTML={{ __html: v.html }} />
      ))}
    </mock-gallery>
  );
}

createRoot(document.getElementById('root')).render(<App />);
