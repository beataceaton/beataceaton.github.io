const dialog = document.querySelector('#preferences');
const form = document.querySelector('#preferences-form');
const courseField = document.querySelector('#course');
const error = document.querySelector('#settings-error');
const courseLink = document.querySelector('#course-link');
const defaultCourse = courseLink.href;

function readSetting(key) {
  try {
    return localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

function renderShortcuts() {
  const course = readSetting('violet.course');
  courseLink.href = course || defaultCourse;
}

function openSettings() {
  courseField.value = readSetting('violet.course') || defaultCourse;
  error.textContent = '';
  dialog.showModal();
}

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    const course = courseField.value.trim();
    if (course && !['https:', 'http:'].includes(new URL(course).protocol)) {
      throw new Error('Enter an HTTP or HTTPS course URL.');
    }
    localStorage.setItem('violet.course', course);
    renderShortcuts();
    dialog.close();
  } catch (problem) {
    error.textContent = problem.message;
  }
});

document.querySelector('#settings').addEventListener('click', openSettings);
document.querySelector('#cancel').addEventListener('click', () => dialog.close());

const photoPairs = [
  [
    ['sea.jpg', 'A sailboat fading into sea fog', 'a-sailboat-in-the-middle-of-the-ocean-on-a-foggy-day-pouxq3_dfng'],
    ['books.jpg', 'Antique books in a dim library', 'books-on-bookcase-K2Rrug-aWAg']
  ],
  [
    ['photos/coast.jpg', 'A white sail against a slate-blue coast', 'body-of-water-near-mountain-during-daytime-GegJkY-y1Ug'],
    ['photos/curtain.jpg', 'A room framed by a dusty pink curtain', 'a-living-room-filled-with-furniture-and-a-pink-curtain-mdx0hIuY8JI']
  ],
  [
    ['photos/tide.jpg', 'A small sailboat on misty water', 'boat-at-the-middle-of-the-sea-WGkh-wC3WDg'],
    ['photos/shelves.jpg', 'Rows of antique leather-bound books', 'rows-of-antique-books-fill-library-shelves-gz_abaSsT7g']
  ],
  [
    ['photos/sails.jpg', 'A pale sail on a foggy sea', 'a-sailboat-in-the-middle-of-the-ocean-on-a-foggy-day-3SOwNeaSD34'],
    ['photos/bust.jpg', 'A marble bust on a dark library shelf', 'a-bust-adorns-a-bookshelf-in-a-dark-library-pGNyLWkW1sM']
  ]
];
const photoSlots = document.querySelectorAll('.photos a');
const today = document.querySelector('#today');
const dateFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'long', month: 'long', day: 'numeric'
});
let dailyTimer;

function renderDailyPhotos() {
  const now = new Date();
  // Use the local calendar date so daylight saving does not skip a pair.
  const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000;
  const index = ((day % photoPairs.length) + photoPairs.length) % photoPairs.length;
  today.textContent = dateFormat.format(now);

  photoPairs[index].forEach(([src, alt, source], slot) => {
    const link = photoSlots[slot];
    const image = link.querySelector('img');
    image.src = src;
    image.alt = alt;
    link.href = `https://unsplash.com/photos/${source}`;
    link.setAttribute('aria-label', `${alt} · View on Unsplash`);
  });

  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  clearTimeout(dailyTimer);
  dailyTimer = setTimeout(renderDailyPhotos, midnight - now);
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renderDailyPhotos();
});
renderDailyPhotos();
renderShortcuts();
