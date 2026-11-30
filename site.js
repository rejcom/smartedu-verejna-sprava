const toolbar = document.querySelector('.toolbar');
const filters = [...toolbar.querySelectorAll('[data-filter]')];
const search = document.querySelector('#search');
const courses = [...document.querySelectorAll('[data-category]')];
const empty = document.querySelector('.empty');
const inquiry = document.querySelector('#inquiry');
const topic = inquiry.elements.topic;
let selected = 'all';

function normalize(text) {
  return text.toLocaleLowerCase('cs').normalize('NFD').replace(/\p{M}/gu, '');
}

function updateCatalog() {
  const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  let visibleCount = 0;
  for (const course of courses) {
    const matchesCategory = selected === 'all' || course.dataset.category === selected;
    const matchesTerms = terms.every(term => normalize(course.textContent).includes(term));
    course.hidden = !(matchesCategory && matchesTerms);
    visibleCount += Number(!course.hidden);
  }

  empty.hidden = visibleCount > 0;
  empty.textContent = visibleCount ? '' : 'Žádné školení neodpovídá hledání. Zkuste jiné téma nebo upravte filtr.';
}

for (const filter of filters) {
  filter.addEventListener('click', () => {
    selected = filter.dataset.filter;
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    updateCatalog();
  });
}

search.addEventListener('input', updateCatalog);
for (const link of document.querySelectorAll('[data-course]')) {
  link.addEventListener('click', () => {
    topic.value = link.dataset.course;
  });
}

inquiry.addEventListener('submit', event => {
  event.preventDefault();
  const organization = inquiry.elements.organization.value.trim();
  const details = inquiry.elements.message.value.trim();
  const subject = topic.value.trim() || 'Školení pro veřejnou správu';
  const body = ['Dobrý den,', '', 'máme zájem o školení.', '', 'Téma: ' + subject,
    'Organizace: ' + organization, 'Podrobnosti: ' + details, '', 'Děkuji.'].join('\r\n');
  window.location.href = 'mailto:rejthar@smartedu.eu?subject='
    + encodeURIComponent('Poptávka školení – ' + subject) + '&body=' + encodeURIComponent(body);
});

toolbar.hidden = false;
inquiry.hidden = false;
