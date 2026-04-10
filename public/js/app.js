let comics = [];
let currentComic = null;
let currentSpread = 0; // index into spreads (pairs of pages)

const dropdown = document.getElementById('comic-dropdown');
const placeholder = document.getElementById('placeholder');
const viewer = document.getElementById('book-viewer');
const imgLeft = document.getElementById('img-left');
const imgRight = document.getElementById('img-right');
const numLeft = document.getElementById('num-left');
const numRight = document.getElementById('num-right');
const pageLeft = document.getElementById('page-left');
const pageRight = document.getElementById('page-right');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const pageInfoText = document.getElementById('page-info-text');

async function loadComics() {
  const res = await fetch('/api/comics');
  comics = await res.json();
  comics.forEach(comic => {
    const opt = document.createElement('option');
    opt.value = comic.id;
    opt.textContent = `${comic.title} (${comic.pageCount} pages)`;
    dropdown.appendChild(opt);
  });
}

function selectComic(comicId) {
  currentComic = comics.find(c => c.id === comicId) || null;
  currentSpread = 0;

  if (!currentComic) {
    viewer.classList.add('hidden');
    placeholder.classList.remove('hidden');
    return;
  }

  placeholder.classList.add('hidden');
  viewer.classList.remove('hidden');
  renderSpread();
}

function renderSpread() {
  if (!currentComic) return;

  const pages = currentComic.pages;
  const leftIdx = currentSpread * 2;
  const rightIdx = leftIdx + 1;

  // Left page
  if (leftIdx < pages.length) {
    imgLeft.src = pages[leftIdx];
    imgLeft.classList.remove('hidden');
    numLeft.textContent = `Page ${leftIdx + 1}`;
    pageLeft.classList.remove('empty-page');
  } else {
    imgLeft.src = '';
    imgLeft.classList.add('hidden');
    numLeft.textContent = '';
    pageLeft.classList.add('empty-page');
  }

  // Right page
  if (rightIdx < pages.length) {
    imgRight.src = pages[rightIdx];
    imgRight.classList.remove('hidden');
    numRight.textContent = `Page ${rightIdx + 1}`;
    pageRight.classList.remove('empty-page');
  } else {
    imgRight.src = '';
    imgRight.classList.add('hidden');
    numRight.textContent = '';
    pageRight.classList.add('empty-page');
  }

  // Navigation state
  const totalSpreads = Math.ceil(pages.length / 2);
  prevBtn.disabled = currentSpread === 0;
  nextBtn.disabled = currentSpread >= totalSpreads - 1;

  pageInfoText.textContent = `Pages ${leftIdx + 1}–${Math.min(rightIdx + 1, pages.length)} of ${pages.length}`;
}

function prevPage() {
  if (currentSpread > 0) {
    currentSpread--;
    renderSpread();
  }
}

function nextPage() {
  const totalSpreads = Math.ceil(currentComic.pages.length / 2);
  if (currentSpread < totalSpreads - 1) {
    currentSpread++;
    renderSpread();
  }
}

// Event listeners
dropdown.addEventListener('change', (e) => selectComic(e.target.value));
prevBtn.addEventListener('click', prevPage);
nextBtn.addEventListener('click', nextPage);

document.addEventListener('keydown', (e) => {
  if (!currentComic) return;
  if (e.key === 'ArrowLeft') prevPage();
  if (e.key === 'ArrowRight') nextPage();
});

loadComics();
