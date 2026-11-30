paper.setup(document.getElementById('mainCanvas'));

const canvas = document.getElementById('mainCanvas');
const nodes = Array.from(document.querySelectorAll('.node'));

const connections = [
  [0, 1],
  [0, 2]
];

const lines = [];

function getCenter(node) {
  const rect = node.getBoundingClientRect();
  const canvasRect = canvas.getBoundingClientRect();

  return new paper.Point(
    rect.left + rect.width / 2 - canvasRect.left,
    rect.top + rect.height / 2 - canvasRect.top
  );
}

connections.forEach(function(pair) {
  const line = new paper.Path.Line(
    getCenter(nodes[pair[0]]),
    getCenter(nodes[pair[1]])
  );

  line.strokeColor = '#888';
  line.strokeWidth = 2;

  lines.push({
    path: line,
    pair: pair
  });
});

function updateLines() {
  lines.forEach(function(item) {
    item.path.segments[0].point =
      getCenter(nodes[item.pair[0]]);

    item.path.segments[1].point =
      getCenter(nodes[item.pair[1]]);
  });
}

// Update connections when text changes.
nodes.forEach(function(node) {
  const input = node.querySelector('input');

  if (input) {
    input.addEventListener('input', updateLines);
  }
});

// Update connections when the browser window resizes.
window.addEventListener('resize', updateLines);

// Recalculate after fonts or other layout changes.
if ('ResizeObserver' in window) {
  const observer = new ResizeObserver(updateLines);

  nodes.forEach(function(node) {
    observer.observe(node);
  });
}

updateLines();