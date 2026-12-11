const input = document.getElementById('bookmarkInput');
const addBtn = document.getElementById('addBookmarkBtn');
const list = document.getElementById('bookmarkList');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks'));

function saveAndRender() {
  localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  list.innerHTML = '';

  bookmarks.forEach((url, i) => {
    list.innerHTML += `
      <li>
        <a href="${url}" target="_blank">${url}</a>
        <div>
          <button onclick="editBookmark(${i})">Ред.</button>
          <button class="delete" onclick="deleteBookmark(${i})">X</button>
        </div>
      </li>
    `;
  });
}

function addBookmark() {
  if (!input.value.trim()) return;
  bookmarks.push(input.value.trim());
  input.value = '';
  saveAndRender();
}

window.deleteBookmark = (i) => {
  bookmarks.splice(i, 1);
  saveAndRender();
};

window.editBookmark = (i) => {
  const updated = prompt('Новий URL:', bookmarks[i]);
  if (updated) {
    bookmarks[i] = updated.trim();
    saveAndRender();
  }
};

addBtn.addEventListener('click', addBookmark);
saveAndRender();