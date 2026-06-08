import { gossips } from './gossip-grid.data.js';

export function grid() {
  const body = document.querySelector('body');

  const rangesDiv = document.createElement('div');
  rangesDiv.className = 'ranges';

  const widthInput = document.createElement('input');
  widthInput.type = 'range';
  widthInput.className = 'range';
  widthInput.id = 'width';
  widthInput.min = 200;
  widthInput.max = 800;
  widthInput.value = 400;

  const fontSizeInput = document.createElement('input');
  fontSizeInput.type = 'range';
  fontSizeInput.className = 'range';
  fontSizeInput.id = 'fontSize';
  fontSizeInput.min = 20;
  fontSizeInput.max = 40;
  fontSizeInput.value = 25;

  const backgroundInput = document.createElement('input');
  backgroundInput.type = 'range';
  backgroundInput.className = 'range';
  backgroundInput.id = 'background';
  backgroundInput.min = 20;
  backgroundInput.max = 75;
  backgroundInput.value = 50; 

  rangesDiv.append(widthInput, fontSizeInput, backgroundInput);
  body.appendChild(rangesDiv);

  const container = document.createElement('div');
  container.className = 'gossips';

  const form = document.createElement('form');
  form.className = 'gossip';

  const textarea = document.createElement('textarea');
  textarea.placeholder = 'Share a gossip...';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Share gossip!';

  form.append(textarea, button);
  container.appendChild(form);

  gossips.forEach((text) => {
    const div = document.createElement('div');
    div.className = 'gossip';
    div.textContent = text;
    container.appendChild(div);
  });

  body.appendChild(container);

  function applyStyles() {
    const gossipDivs = container.querySelectorAll('div.gossip');
    gossipDivs.forEach((g) => {
      g.style.width = `${widthInput.value}px`;
      g.style.fontSize = `${fontSizeInput.value}px`;
      g.style.backgroundColor = `hsl(260, 50%, ${backgroundInput.value}%)`;
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = textarea.value.trim();
    if (!text) return;

    const newDiv = document.createElement('div');
    newDiv.className = 'gossip';
    newDiv.textContent = text;

    const firstDiv = container.querySelector('div.gossip');
    if (firstDiv) {
      container.insertBefore(newDiv, firstDiv);
    } else {
      container.appendChild(newDiv);
    }

    textarea.value = '';
    applyStyles();
  });

  [widthInput, fontSizeInput, backgroundInput].forEach((input) =>
    input.addEventListener('input', applyStyles)
  );

  applyStyles();
}