// Home page: shows post cards with search and category filters.
const postList = document.getElementById('post-list');
const searchBox = document.getElementById('search');
const filterBar = document.getElementById('filters');
const noResults = document.getElementById('no-results');
let activeCategory = 'All';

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

  postList.innerHTML = matches.map((post) => `
    <a class="card" href="post.html?id=${post.id}">
      <span class="tag">${post.category}</span>
      <h2>${post.title}</h2>
      <p>${post.summary}</p>
    </a>`).join('');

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

searchBox.addEventListener('input', renderPosts);
renderPosts();
