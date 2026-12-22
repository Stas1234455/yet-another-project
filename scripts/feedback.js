const form = document.querySelector('.feedback__form');
const status = form.querySelector('.feedback__status');
const list = form.querySelector('.feedback__comments');
const key = 'learn-to-learn-comments';
let comments = [];
try { comments = JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { comments = []; }
if (!Array.isArray(comments)) comments = [];
function render() {
  list.replaceChildren();
  comments.slice(-5).reverse().forEach(({name, comment}) => {
    const item = document.createElement('p');
    item.className = 'feedback__comment';
    item.textContent = name + ': ' + comment;
    list.append(item);
  });
}
render();
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name')).trim();
  const comment = String(data.get('comment')).trim();
  if (!name || !comment) { status.textContent = 'Заполните оба поля.'; return; }
  comments.push({name, comment});
  try { localStorage.setItem(key, JSON.stringify(comments)); status.textContent = 'Комментарий сохранён в этом браузере.'; }
  catch (_) { status.textContent = 'Комментарий добавлен, но браузер не разрешил сохранить его после закрытия страницы.'; }
  render(); form.reset();
});
