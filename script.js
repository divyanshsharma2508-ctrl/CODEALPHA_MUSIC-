const songs = [
    {
        id: 1,
        title: "Midnight Dreams",
        artist: "SoundHelix",
        album: "Dream Collection",
        category: "Lo-fi",
        mood: "late",
        duration: "Instrumental",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        id: 2,
        title: "Ocean Eyes",
        artist: "SoundHelix",
        album: "Blue Horizon",
        category: "Relaxing",
        mood: "chill",
        cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        id: 3,
        title: "Golden Hour",
        artist: "SoundHelix",
        album: "Sunset Stories",
        category: "Romantic",
        mood: "romantic",
        cover: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        id: 4,
        title: "City Lights",
        artist: "SoundHelix",
        album: "Urban Nights",
        category: "Pop",
        mood: "popular",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        id: 5,
        title: "Lost In Love",
        artist: "SoundHelix",
        album: "Heartbeats",
        category: "Romantic",
        mood: "romantic",
        cover: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    },
    {
        id: 6,
        title: "Coffee & Rain",
        artist: "SoundHelix",
        album: "Soft Mornings",
        category: "Lo-fi",
        mood: "study",
        cover: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    },
    {
        id: 7,
        title: "Dreamscape",
        artist: "SoundHelix",
        album: "Cloud Nine",
        category: "Relaxing",
        mood: "chill",
        cover: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    },
    {
        id: 8,
        title: "Electric Soul",
        artist: "SoundHelix",
        album: "Neon Energy",
        category: "Pop",
        mood: "popular",
        cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    },
    {
        id: 9,
        title: "Forever Young",
        artist: "SoundHelix",
        album: "New Beginnings",
        category: "Motivational",
        mood: "popular",
        cover: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3"
    },
    {
        id: 10,
        title: "Starlight",
        artist: "SoundHelix",
        album: "Night Sky",
        category: "Relaxing",
        mood: "late",
        cover: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3"
    },
    {
        id: 11,
        title: "Better Days",
        artist: "SoundHelix",
        album: "New Journey",
        category: "Motivational",
        mood: "popular",
        cover: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3"
    },
    {
        id: 12,
        title: "Soft Whispers",
        artist: "SoundHelix",
        album: "Peaceful Mind",
        category: "Romantic",
        mood: "romantic",
        cover: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3"
    },
    {
        id: 13,
        title: "Focus Flow",
        artist: "SoundHelix",
        album: "Deep Focus",
        category: "Lo-fi",
        mood: "study",
        cover: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3"
    },
    {
        id: 14,
        title: "Summer Memories",
        artist: "SoundHelix",
        album: "Golden Memories",
        category: "Pop",
        mood: "chill",
        cover: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3"
    },
    {
        id: 15,
        title: "Peaceful Soul",
        artist: "SoundHelix",
        album: "Inner Peace",
        category: "Relaxing",
        mood: "chill",
        cover: "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=500",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3"
    }
];

const playlists = [
    {
        id: "late",
        name: "Late Night Vibes",
        icon: "☾",
        description: "For those peaceful late-night moments.",
        songs: [1, 10, 6, 7]
    },
    {
        id: "romantic",
        name: "Romantic Feelings",
        icon: "♡",
        description: "A collection of soft and romantic melodies.",
        songs: [3, 5, 12]
    },
    {
        id: "chill",
        name: "Chill & Relax",
        icon: "☁",
        description: "Slow down, relax and enjoy the moment.",
        songs: [2, 7, 14, 15]
    },
    {
        id: "study",
        name: "Study Mode",
        icon: "✎",
        description: "Focus on your goals with peaceful sounds.",
        songs: [6, 13, 1]
    },
    {
        id: "popular",
        name: "Trending Music",
        icon: "✦",
        description: "Explore energetic and uplifting music.",
        songs: [4, 8, 9, 11]
    }
];

const audio = document.getElementById("audioPlayer");
const playButton = document.getElementById("playButton");
const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");
const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");
const volumeBar = document.getElementById("volumeBar");
const equalizer = document.getElementById("equalizer");
const toast = document.getElementById("toast");

let currentSong = null;
let currentQueue = [...songs];
let currentIndex = -1;
let isPlaying = false;
let isShuffle = false;
let repeatMode = 0;
let activeFilter = "all";
let activeView = "home";
let toastTimer;

let favorites = JSON.parse(localStorage.getItem("melodyFavorites") || "[]");
let recent = JSON.parse(localStorage.getItem("melodyRecent") || "[]");

const themes = ["midnight", "lavender", "ocean", "sunset", "rose"];

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);
    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function getSong(id) {
    return songs.find(song => song.id === id);
}

function saveFavorites() {
    localStorage.setItem("melodyFavorites", JSON.stringify(favorites));
}

function saveRecent() {
    localStorage.setItem("melodyRecent", JSON.stringify(recent));
}

function setTheme(theme) {
    if (!themes.includes(theme)) return;

    document.body.dataset.theme = theme;
    localStorage.setItem("melodyTheme", theme);

    document.querySelectorAll("[data-theme-choice]").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.themeChoice === theme
        );
    });
}

function initializeTheme() {
    const savedTheme = localStorage.getItem("melodyTheme") || "midnight";
    setTheme(savedTheme);
}

function toggleThemePanel() {
    document.getElementById("themePanel").classList.toggle("hidden");
}

function renderPlaylists() {
    const homeContainer = document.getElementById("homePlaylists");
    const sideContainer = document.getElementById("playlistLinks");

    homeContainer.innerHTML = "";
    sideContainer.innerHTML = "";

    playlists.forEach((playlist, index) => {
        const card = document.createElement("button");
        card.className = `mood-card mood-${index + 1}`;
        card.dataset.playlist = playlist.id;

        card.innerHTML = `
            <span class="mood-icon">${playlist.icon}</span>
            <strong>${playlist.name}</strong>
            <span>${playlist.songs.length} tracks · Explore ↗</span>
        `;

        homeContainer.appendChild(card);

        const link = document.createElement("button");
        link.className = "playlist-link";
        link.dataset.playlist = playlist.id;
        link.textContent = `${playlist.icon}  ${playlist.name}`;

        sideContainer.appendChild(link);
    });
}

function songCard(song) {
    const liked = favorites.includes(song.id);

    return `
        <article class="song-card">
            <div class="cover-wrap">
                <img src="${song.cover}" alt="${song.title} album artwork" loading="lazy">
                <button class="card-play" data-play="${song.id}" aria-label="Play ${song.title}">▶</button>
            </div>
            <span class="card-title">${song.title}</span>
            <span class="card-artist">${song.artist} · ${song.album}</span>
            <div class="card-bottom">
                <span class="card-category">${song.category}</span>
                <button class="card-heart ${liked ? "liked" : ""}" data-favorite="${song.id}" aria-label="Toggle favorite">
                    ${liked ? "♥" : "♡"}
                </button>
            </div>
        </article>
    `;
}

function renderCards(container, songArray, message) {
    if (!songArray.length) {
        container.innerHTML = `
            <div class="empty-state">
                <span>♫</span>
                <h3>${message}</h3>
                <p>Your next favorite melody is waiting to be discovered.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = songArray.map(songCard).join("");
}

function songRow(song) {
    return `
        <div class="song-row">
            <img src="${song.cover}" alt="${song.title}" loading="lazy">
            <div class="row-info">
                <strong>${song.title}</strong>
                <span>${song.artist} · ${song.album}</span>
            </div>
            <span class="row-category">${song.category}</span>
            <button class="row-play" data-play="${song.id}" aria-label="Play ${song.title}">▶</button>
        </div>
    `;
}

function renderSongList(container, songArray) {
    if (!songArray.length) {
        container.innerHTML = `
            <div class="empty-state">
                <span>♫</span>
                <h3>No songs here yet</h3>
                <p>Explore music to fill this space.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = songArray.map(songRow).join("");
}

function renderHome() {
    renderCards(
        document.getElementById("featuredSongs"),
        songs.slice(0, 5),
        "No featured songs"
    );

    renderSongList(
        document.getElementById("popularSongs"),
        songs.slice(5, 11)
    );
}

function renderFavorites() {
    const favoriteSongs = favorites
        .map(getSong)
        .filter(Boolean);

    renderCards(
        document.getElementById("favoriteSongs"),
        favoriteSongs,
        "No favorites added yet"
    );
}

function renderRecent() {
    const recentSongs = recent
        .map(getSong)
        .filter(Boolean);

    renderCards(
        document.getElementById("recentSongs"),
        recentSongs,
        "Your listening history is empty"
    );
}

function renderSearch(query = "") {
    const searchTerm = query.toLowerCase().trim();

    const filteredSongs = songs.filter(song => {
        const matchesSearch =
            song.title.toLowerCase().includes(searchTerm) ||
            song.artist.toLowerCase().includes(searchTerm) ||
            song.album.toLowerCase().includes(searchTerm);

        const matchesFilter =
            activeFilter === "all" ||
            song.category === activeFilter;

        return matchesSearch && matchesFilter;
    });

    renderCards(
        document.getElementById("searchResults"),
        filteredSongs,
        "No music found"
    );
}

function showView(view) {
    activeView = view;

    document.querySelectorAll(".page-view").forEach(section => {
        section.classList.add("hidden");
    });

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.view === view
        );
    });

    const heading = document.getElementById("pageHeading");

    if (view === "playlist") {
        document.getElementById("playlistView").classList.remove("hidden");
        heading.textContent = "Your personal playlist.";
        return;
    }

    const viewElement = document.getElementById(`${view}View`);

    if (viewElement) {
        viewElement.classList.remove("hidden");
    }

    const headings = {
        home: "Good vibes, good music.",
        search: "Find your next favorite.",
        favorites: "Your favorite melodies.",
        recent: "Music you have enjoyed."
    };

    heading.textContent = headings[view] || "Melody Vibes";

    if (view === "favorites") renderFavorites();
    if (view === "recent") renderRecent();
    if (view === "search") renderSearch(
        document.getElementById("searchInput").value
    );
}

function openPlaylist(playlistId) {
    const playlist = playlists.find(item => item.id === playlistId);

    if (!playlist) return;

    const playlistSongs = playlist.songs
        .map(getSong)
        .filter(Boolean);

    currentQueue = playlistSongs;

    document.getElementById("playlistHeader").innerHTML = `
        <span class="eyebrow">YOUR PERSONAL COLLECTION</span>
        <h2>${playlist.icon} ${playlist.name}</h2>
        <p>${playlist.description}</p>
        <button class="primary-button" id="playlistPlayButton">▶ Play Playlist</button>
    `;

    renderSongList(
        document.getElementById("playlistSongs"),
        playlistSongs
    );

    showView("playlist");

    document.getElementById("playlistPlayButton").addEventListener("click", () => {
        playSong(playlistSongs[0].id, playlistSongs);
    });
}

function updatePlayerUI() {
    if (!currentSong) return;

    playerTitle.textContent = currentSong.title;
    playerArtist.textContent = currentSong.artist;
    playerCover.src = currentSong.cover;

    const liked = favorites.includes(currentSong.id);

    document.getElementById("playerFavorite").textContent =
        liked ? "♥" : "♡";

    document.getElementById("playerFavorite").classList.toggle(
        "liked",
        liked
    );

    playButton.textContent = isPlaying ? "Ⅱ" : "▶";

    equalizer.classList.toggle("playing", isPlaying);
}

function updateProgress() {
    if (!audio.duration || !Number.isFinite(audio.duration)) return;

    const percentage = (audio.currentTime / audio.duration) * 100;

    progressBar.value = percentage;
    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);
}

async function playSong(id, queue = currentQueue) {
    const song = getSong(id);

    if (!song) return;

    currentQueue = queue.length ? [...queue] : [...songs];
    currentSong = song;
    currentIndex = currentQueue.findIndex(item => item.id === id);

    if (currentIndex === -1) {
        currentQueue = [...songs];
        currentIndex = currentQueue.findIndex(item => item.id === id);
    }

    audio.pause();
    audio.src = song.audio;
    audio.load();

    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    recent = [song.id, ...recent.filter(item => item !== song.id)].slice(0, 10);
    saveRecent();

    updatePlayerUI();

    try {
        await audio.play();
        isPlaying = true;
        updatePlayerUI();
    } catch (error) {
        isPlaying = false;
        updatePlayerUI();
        showToast("Unable to play this track. Please check your connection.");
    }
}

function togglePlay() {
    if (!currentSong) {
        playSong(songs[0].id, songs);
        return;
    }

    if (audio.paused) {
        audio.play().then(() => {
            isPlaying = true;
            updatePlayerUI();
        }).catch(() => {
            showToast("Playback could not start.");
        });
    } else {
        audio.pause();
        isPlaying = false;
        updatePlayerUI();
    }
}

function nextSong() {
    if (!currentQueue.length) return;

    let nextIndex;

    if (isShuffle && currentQueue.length > 1) {
        do {
            nextIndex = Math.floor(Math.random() * currentQueue.length);
        } while (nextIndex === currentIndex);
    } else {
        nextIndex = currentIndex + 1;

        if (nextIndex >= currentQueue.length) {
            if (repeatMode === 2) {
                nextIndex = 0;
            } else {
                audio.pause();
                audio.currentTime = 0;
                isPlaying = false;
                updatePlayerUI();
                return;
            }
        }
    }

    playSong(currentQueue[nextIndex].id, currentQueue);
}

function previousSong() {
    if (!currentSong) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
        previousIndex = currentQueue.length - 1;
    }

    playSong(currentQueue[previousIndex].id, currentQueue);
}

function toggleShuffle() {
    isShuffle = !isShuffle;

    document.getElementById("shuffleButton").classList.toggle(
        "active",
        isShuffle
    );

    showToast(isShuffle ? "Shuffle enabled" : "Shuffle disabled");
}

function toggleRepeat() {
    repeatMode = (repeatMode + 1) % 3;

    const button = document.getElementById("repeatButton");

    button.classList.toggle("active", repeatMode !== 0);

    button.textContent = repeatMode === 1 ? "↻¹" : "↻";

    showToast(
        repeatMode === 0
            ? "Repeat off"
            : repeatMode === 1
                ? "Repeat one"
                : "Repeat all"
    );
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
        showToast("Removed from favorites");
    } else {
        favorites.push(id);
        showToast("Added to favorites ♥");
    }

    saveFavorites();

    if (currentSong && currentSong.id === id) {
        updatePlayerUI();
    }

    refreshCurrentView();
}

function refreshCurrentView() {
    renderHome();

    if (activeView === "favorites") renderFavorites();
    if (activeView === "recent") renderRecent();

    if (activeView === "search") {
        renderSearch(document.getElementById("searchInput").value);
    }
}

function toggleMute() {
    audio.muted = !audio.muted;

    document.getElementById("muteButton").textContent =
        audio.muted ? "♪" : "♫";

    showToast(audio.muted ? "Muted" : "Sound on");
}

function initializePlayer() {
    audio.volume = 0.7;

    volumeBar.value = 0.7;

    audio.addEventListener("timeupdate", updateProgress);

    audio.addEventListener("loadedmetadata", () => {
        duration.textContent = formatTime(audio.duration);