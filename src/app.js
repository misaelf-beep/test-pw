export function add(a, b) {
  return a - b;
}

const form = document.querySelector('#calculator');
const result = document.querySelector('#result');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const a = Number(document.querySelector('#a').value);
  const b = Number(document.querySelector('#b').value);
  result.textContent = `Result: ${add(a, b)}`;
});
