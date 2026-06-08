export function generateLetters() {
  const total = 120;
  const minSize = 11;
  const maxSize = 130;
  const body = document.body;

  for (let i = 0; i < total; i++) {
    const div = document.createElement('div');

    const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    div.textContent = letter;

    const t = i / (total - 1); // 0 .. 1
    const size = minSize + t * (maxSize - minSize);
    div.style.fontSize = `${Math.round(size)}px`;

    const third = Math.floor(total / 3);
    let weight;
    if (i < third) weight = 300;
    else if (i < 2 * third) weight = 400;
    else weight = 600;
    div.style.fontWeight = String(weight);

    div.style.lineHeight = '1';
    div.style.display = 'flex';
    div.style.justifyContent = 'center';
    div.style.alignItems = 'center';

    body.append(div);
  }
}