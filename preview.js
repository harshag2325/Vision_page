const scan = document.querySelector('#scan');
const edit = document.querySelector('#edit');
const reset = document.querySelector('#reset');
const text = document.querySelector('textarea');
const sheet = document.querySelector('.sheet');
const hint = document.querySelector('#hint');
function count() {
  const words = text.value.trim().split(/\s+/).filter(Boolean).length;
  hint.textContent = words + (words === 1 ? ' word' : ' words') + ' · Local preview';
}
function switchView(editing) {
  scan.setAttribute('aria-pressed',String(!editing));
  edit.setAttribute('aria-pressed',String(editing));
  sheet.hidden = editing;
  text.hidden = reset.hidden = !editing;
  if (editing) {
    count();
    text.focus({preventScroll:true});
  } else {
    hint.textContent = 'Select Text to edit this example.';
  }
}
scan.onclick = () => switchView(false);
edit.onclick = () => switchView(true);
text.oninput = count;
reset.onclick = () => {
  text.value = text.defaultValue;
  switchView(true);
};
