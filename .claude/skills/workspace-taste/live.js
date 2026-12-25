// The live line: change the sentence and the kind of dots. Section 10 of style.css draws it; examples/live.html uses it.
//   const say = liveLine(document.querySelector('.live'));
//   say({ text: 'Comparing the two shelf plans', detail: 'plan.csv', kind: 'code' });
// kind is step, read or code. Without one it is step.
function liveLine(line) {
  const mark = line.querySelector('.live-mark');
  const box = line.querySelector('.live-text');
  const detail = line.querySelector('.live-detail');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const move = (el, frames, duration, more) => el.animate(frames, { duration, easing: 'cubic-bezier(.2, 0, 0, 1)', ...more }).finished;
  let kind = mark.dataset.kind ?? 'step';

  // The dots finish their round before they change. A step shorter than a round never changes them, so they do not flicker.
  mark.firstElementChild.addEventListener('animationiteration', () => {
    if (kind === (mark.dataset.kind ?? 'step') || mark.classList.contains('is-changing')) return;
    mark.classList.add('is-changing');
    setTimeout(() => {
      mark.dataset.kind = kind;
      mark.classList.remove('is-changing');
    }, 470);
  });

  return (step) => {
    kind = step.kind ?? 'step';
    detail.textContent = step.detail ?? '';
    const old = box.lastElementChild;
    if (old.textContent === step.text) return;
    if (still.matches) {
      old.textContent = step.text;
      return;
    }
    // The old sentence fades in 60ms and rises 3px. The new one starts 30ms later from 3px below. The width slides for 180ms.
    const next = old.cloneNode();
    const from = box.offsetWidth;
    next.textContent = step.text;
    box.append(next);
    move(old, { opacity: [1, 0], translate: ['0 0', '0 -3px'] }, 60, { fill: 'forwards' }).then(() => old.remove());
    move(next, { opacity: [0, 1], translate: ['0 3px', '0 0'] }, 150, { delay: 30, fill: 'backwards' });
    move(box, { width: [`${from}px`, `${next.offsetWidth}px`] }, 180).then(() => box.classList.remove('is-moving'));
    box.classList.add('is-moving');
  };
}
