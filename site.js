const dialog = document.querySelector('#menu');
const opener = document.querySelector('.toggle');
const closer = dialog.querySelector('button');
opener.onclick = () => {
  dialog.showModal();
  opener.setAttribute('aria-expanded', 'true');
  closer.focus();
};
closer.onclick = () => dialog.close();
dialog.onclose = () => {
  opener.setAttribute('aria-expanded', 'false');
  opener.focus();
};
dialog.onkeydown = event => {
  if (event.key !== 'Tab') return;
  const last = dialog.querySelector('nav a:last-child');
  if (document.activeElement !== (event.shiftKey ? closer : last)) return;
  event.preventDefault();
  (event.shiftKey ? last : closer).focus();
};
const chat = document.querySelector('.float');
const contact = document.querySelector('.primary');
const opening = document.querySelector('.hero');
function updateChat() {
  const rect = contact.getBoundingClientRect();
  chat.inert = chat.hidden = opening.getBoundingClientRect().bottom > 0 || (rect.top < innerHeight && rect.bottom > 0);
}
new IntersectionObserver(updateChat).observe(contact);
new IntersectionObserver(updateChat).observe(opening);
addEventListener('scroll', updateChat, {passive:true});
if (chat.matches('button')) chat.onclick = () => contact.click();
const art = document.querySelector('[data-wide-alt]');
if (art) {
  const screen = matchMedia('(min-width:800px)');
  const describe = () => art.alt = screen.matches ? art.dataset.wideAlt : art.dataset.mobileAlt;
  screen.addEventListener('change', describe);
  describe();
}
