// Home page: shows post cards with search and category filters.
const postList = document.getElementById('post-list');
const searchBox = document.getElementById('search');
const filterBar = document.getElementById('filters');
const noResults = document.getElementById('no-results');
let activeCategory = 'All';

// Adds the small line above the title and the two buttons below the subtitle
const hero = document.querySelector('.hero');
hero.insertAdjacentHTML('afterbegin', '<p class="eyebrow">Learning the code, one chapter at a time</p>');
hero.insertAdjacentHTML('beforeend', `
  <div class="actions">
    <a class="btn primary" href="#chapters">Open the chapters</a>
    <a class="btn" href="about.html">Meet the author</a>
  </div>`);

// Joins all the text of a post so the search can check it
function getSearchText(post) {
  const body = post.sections.map((section) => section.text).join(' ');
  return `${post.title} ${post.summary} ${body}`.toLowerCase();
}

function renderPosts() {
  const query = searchBox.value.trim().toLowerCase();
  const matches = POSTS.filter((post) => {
    const inCategory = activeCategory === 'All' || post.category === activeCategory;
    return inCategory && getSearchText(post).includes(query);
  });

  // The chapter number follows the post's position in posts.js
  postList.innerHTML = matches.map((post) => {
    const chapter = POSTS.indexOf(post) + 1;
    return `
    <a class="card" href="post.html?id=${post.id}">
      <span class="seal" aria-hidden="true">${chapter}</span>
      <span class="tag">Chapter ${chapter} / ${post.category}</span>
      <h2>${post.title}</h2>
      <p>${post.summary}</p>
      <span class="read">Open the chapter &rarr;</span>
    </a>`;
  }).join('');

  noResults.hidden = matches.length > 0;
}

// Builds one filter button for each category
const categories = ['All', ...new Set(POSTS.map((post) => post.category))];
categories.forEach((category) => {
  const button = document.createElement('button');
  button.textContent = category;
  button.setAttribute('aria-pressed', category === activeCategory);
  button.addEventListener('click', () => {
    activeCategory = category;
    filterBar.querySelectorAll('button').forEach((other) => {
      other.setAttribute('aria-pressed', other === button);
    });
    renderPosts();
  });
  filterBar.appendChild(button);
});

// Journey map: each stop selects the matching filter button
const filterSection = searchBox.parentElement;
filterSection.id = 'chapters';

const stops = categories.slice(1).map((category, i) => `
  <li><button data-category="${category}">
    <span class="seal" aria-hidden="true">${i + 1}</span>${category}
  </button></li>`).join('');

filterSection.insertAdjacentHTML('beforebegin', `
  <section class="map-section">
    <h2>The Path</h2>
    <ol class="map">${stops}</ol>
  </section>`);
filterSection.insertAdjacentHTML('afterbegin', '<h2>The Chapters</h2>');

document.querySelectorAll('.map button').forEach((stop) => {
  stop.addEventListener('click', () => {
    [...filterBar.children].find((b) => b.textContent === stop.dataset.category).click();
    filterSection.scrollIntoView();
  });
});

searchBox.addEventListener('input', renderPosts);
renderPosts();

// Sparks that follow the mouse (off when the visitor prefers reduced motion)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastSpark = 0;

document.addEventListener('pointermove', (event) => {
  // Limit how often a new spark is created
  if (reduceMotion || event.pointerType !== 'mouse' || Date.now() - lastSpark < 60) return;
  lastSpark = Date.now();

  const spark = document.createElement('span');
  spark.className = 'spark';
  spark.textContent = '✦';
  spark.setAttribute('aria-hidden', 'true');
  spark.style.left = `${event.clientX + 8}px`;
  spark.style.top = `${event.clientY + 8}px`;
  document.body.appendChild(spark);
  setTimeout(() => spark.remove(), 700);
});