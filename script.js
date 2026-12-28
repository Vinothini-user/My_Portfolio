const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

const projectDialog = document.getElementById('projectDialog');
if (projectDialog) {
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogCategory = document.getElementById('dialogCategory');
  const dialogDescription = document.getElementById('dialogDescription');
  const dialogTags = document.getElementById('dialogTags');
  const closeDialog = projectDialog.querySelector('.dialog-close');

  const openProject = card => {
    dialogTitle.textContent = card.querySelector('h3').textContent;
    dialogCategory.textContent = card.querySelector('.project-number').textContent;
    dialogDescription.textContent = card.querySelector('.project-full-description')?.textContent.trim() || card.querySelector(':scope > p').textContent;
    dialogTags.replaceChildren(...[...card.querySelectorAll('.project-tags span')].map(tag => {
      const item = document.createElement('span');
      item.textContent = tag.textContent;
      return item;
    }));
    projectDialog.showModal();
  };

  document.querySelectorAll('.project-card[data-project]').forEach(card => {
    card.addEventListener('click', event => {
      if (!event.target.closest('a')) openProject(card);
    });
    card.addEventListener('keydown', event => {
      if (event.target === card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        openProject(card);
      }
    });
  });
  closeDialog.addEventListener('click', () => projectDialog.close());
  projectDialog.addEventListener('click', event => {
    if (event.target === projectDialog) projectDialog.close();
  });
}
