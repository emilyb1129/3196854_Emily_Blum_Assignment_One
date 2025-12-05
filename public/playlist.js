let songs = [
  "Genius of Love",
  "Wordy Rappinghood",
  "Tom Tom Theme",
  "On, On, On, On...",
  "Lorelei"
];

function renderSongs() {
  const songList = document.getElementById("songList");
  songList.innerHTML = "";
  songs.forEach(song => {
    const li = document.createElement("li");
    li.textContent = song;
    songList.appendChild(li);
  });
}

function shuffleSongs() {
  songs.sort(() => Math.random() - 0.5);
  renderSongs();
}

function addSong(event) {
  event.preventDefault();
  const newSongInput = document.getElementById("newSong");
  const value = newSongInput.value.trim();
  if (value) {
    songs.push(value);
    newSongInput.value = "";
    renderSongs();
  }
}

// Add event listeners after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const shuffleBtn = document.getElementById("shuffleBtn");
  const songForm = document.getElementById("songForm");

  shuffleBtn.addEventListener("click", shuffleSongs);
  songForm.addEventListener("submit", addSong);

  renderSongs();
});
