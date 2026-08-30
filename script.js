const audio = document.getElementById("audio");

const albumCover = document.getElementById("albumCover");

const songTitle = document.getElementById("songTitle");

const artistName = document.getElementById("artistName");

const playBtn = document.getElementById("playBtn");

const previousBtn = document.getElementById("previousBtn");

const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");

const currentTimeElement =
    document.getElementById("currentTime");

const durationElement =
    document.getElementById("duration");

const volumeControl =
    document.getElementById("volumeControl");

const playlistContainer =
    document.getElementById("playlistContainer");

const autoplayBtn =
    document.getElementById("autoplayBtn");

const musicPlayer =
    document.querySelector(".music-player");


// Playlist

const songs = [

    {
        title: "Summer Vibes",
        artist: "Alex Morgan",
        src: "music/song1.mp3",
        cover:
            "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80"
    },

    {
        title: "Night Drive",
        artist: "James Carter",
        src: "music/song2.mp3",
        cover:
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80"
    },

    {
        title: "Dream Away",
        artist: "Luna",
        src: "music/song3.mp3",
        cover:
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=600&q=80"
    }

];


let currentSongIndex = 0;

let isPlaying = false;

let autoplay = false;


// Load Song

function loadSong(index) {

    const song = songs[index];

    currentSongIndex = index;

    audio.src = song.src;

    albumCover.src = song.cover;

    songTitle.textContent = song.title;

    artistName.textContent = song.artist;

    progressBar.value = 0;

    currentTimeElement.textContent = "0:00";

    durationElement.textContent = "0:00";

    updatePlaylist();

}


// Play Song

function playSong() {

    audio.play()
        .then(() => {

            isPlaying = true;

            playBtn.textContent = "⏸";

            musicPlayer.classList.add("playing");

        })
        .catch(error => {

            console.log("Audio could not play:", error);

        });

}


// Pause Song

function pauseSong() {

    audio.pause();

    isPlaying = false;

    playBtn.textContent = "▶";

    musicPlayer.classList.remove("playing");

}


// Toggle Play / Pause

function togglePlay() {

    if (isPlaying) {

        pauseSong();

    } else {

        playSong();

    }

}


// Next Song

function nextSong() {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }

    loadSong(currentSongIndex);

    playSong();

}


// Previous Song

function previousSong() {

    currentSongIndex--;

    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }

    loadSong(currentSongIndex);

    playSong();

}


// Format Time

function formatTime(seconds) {

    if (isNaN(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${remainingSeconds
        .toString()
        .padStart(2, "0")}`;
}


// Update Progress

function updateProgress() {

    if (!audio.duration) {
        return;
    }

    const progress =
        (audio.currentTime / audio.duration) * 100;

    progressBar.value = progress;

    currentTimeElement.textContent =
        formatTime(audio.currentTime);

    durationElement.textContent =
        formatTime(audio.duration);

}


// Change Progress

function changeProgress() {

    if (!audio.duration) {
        return;
    }

    const newTime =
        (progressBar.value / 100) *
        audio.duration;

    audio.currentTime = newTime;

}


// Volume Control

function changeVolume() {

    audio.volume = volumeControl.value;

}


// Create Playlist

function createPlaylist() {

    playlistContainer.innerHTML = "";

    songs.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.classList.add("playlist-item");

        item.innerHTML = `
            <div class="playlist-number">
                ${index + 1}
            </div>

            <div class="playlist-details">

                <div class="playlist-title">
                    ${song.title}
                </div>

                <div class="playlist-artist">
                    ${song.artist}
                </div>

            </div>
        `;


        item.addEventListener("click", () => {

            loadSong(index);

            playSong();

        });


        playlistContainer.appendChild(item);

    });

}


// Update Playlist

function updatePlaylist() {

    const items =
        document.querySelectorAll(".playlist-item");

    items.forEach((item, index) => {

        item.classList.toggle(
            "active",
            index === currentSongIndex
        );

    });

}


// Toggle Autoplay

function toggleAutoplay() {

    autoplay = !autoplay;

    if (autoplay) {

        autoplayBtn.textContent =
            "Autoplay: ON";

        autoplayBtn.classList.add("active");

    } else {

        autoplayBtn.textContent =
            "Autoplay: OFF";

        autoplayBtn.classList.remove("active");

    }

}


// Song Ended

audio.addEventListener("ended", () => {

    if (autoplay) {

        nextSong();

    } else {

        pauseSong();

    }

});


// Play Button

playBtn.addEventListener(
    "click",
    togglePlay
);


// Next Button

nextBtn.addEventListener(
    "click",
    nextSong
);


// Previous Button

previousBtn.addEventListener(
    "click",
    previousSong
);


// Progress Update

audio.addEventListener(
    "timeupdate",
    updateProgress
);


// When Metadata Loads

audio.addEventListener(
    "loadedmetadata",
    updateProgress
);


// Progress Bar

progressBar.addEventListener(
    "input",
    changeProgress
);


// Volume

volumeControl.addEventListener(
    "input",
    changeVolume
);


// Autoplay

autoplayBtn.addEventListener(
    "click",
    toggleAutoplay
);


// Keyboard Controls

document.addEventListener("keydown", event => {

    // Space = Play / Pause

    if (event.code === "Space") {

        event.preventDefault();

        togglePlay();

    }


    // Arrow Right = Next

    if (event.code === "ArrowRight") {

        nextSong();

    }


    // Arrow Left = Previous

    if (event.code === "ArrowLeft") {

        previousSong();

    }

});


// Initial Setup

audio.volume = volumeControl.value;

createPlaylist();

loadSong(0);