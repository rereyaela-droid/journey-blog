// Post page: reads ?id= from the URL and shows the matching post.
const postId = new URLSearchParams(window.location.search).get('id');
const index = POSTS.findIndex((post) => post.id === postId);
const article = document.getElementById('post');

if (index === -1) {
  article.innerHTML = '<h1>Post not found</h1><p><a href="index.html">Back to all posts</a></p>';
} else {
  const post = POSTS[index];
  document.title = `${post.title} | My CS Journey`;

  const sections = post.sections.map((section) => `
    <h2>${section.heading}</h2>
    <p class="body-text">${section.text}</p>`).join('');

  const wordCount = post.sections.map((section) => section.text).join(' ').split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));

  article.innerHTML = `
    <span class="tag">Chapter ${index + 1}</span>
    <h1>${post.title}</h1>
    <p><small>${minutes} min read</small></p>
    ${sections}`;

  // Previous and next links follow the order in posts.js
  const previous = POSTS[index - 1];
  const next = POSTS[index + 1];
  document.getElementById('post-nav').innerHTML = `
    ${previous ? `<a href="post.html?id=${previous.id}">&larr; ${previous.title}</a>` : '<span></span>'}
    ${next ? `<a href="post.html?id=${next.id}">${next.title} &rarr;</a>` : '<span></span>'}`;
}
