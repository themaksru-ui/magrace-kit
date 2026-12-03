const clips = [
  ['longform', 'Монтаж длинного ролика'],
  ['rils', 'Рилс'],
  ['anim2d', '2D-анимация'],
  ['anim3d', '3D-анимация']
];
const video = document.querySelector('#film');
const choices = document.querySelector('#choices');
for (const [i, [key, title]] of clips.entries()) {
  const button = document.createElement('button');
  button.innerHTML = `<span aria-hidden="true">▶</span>${title}`;
  button.setAttribute('aria-pressed', String(i === 0));
  button.onclick = () => {
    video.poster = `assets/${key}.jpg`;
    video.src = `assets/${key}.mp4`;
    video.setAttribute('aria-label', title);
    for (const other of choices.children) other.setAttribute('aria-pressed', String(other === button));
    video.play().catch(() => {});
  };
  choices.append(button);
}
document.querySelector('#copy').onclick=async function(){const prompt=document.querySelector('#prompt');try{await navigator.clipboard.writeText(prompt.textContent);this.textContent='Скопировано ✓'}catch{const range=document.createRange();range.selectNodeContents(prompt);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);this.textContent='Текст выделен — скопируй его'}};
