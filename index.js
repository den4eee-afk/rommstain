// Minimal cleaned script — removes non-working features and keeps only core UI logic
document.addEventListener("DOMContentLoaded", () => {
    const startContainer = document.querySelector(".container-start");
    const mainContainer = document.querySelector(".container.main");
    const answersContainer = document.querySelector(".answers-container");

    // Albums and their songs (cleaned)
    const albumsData = {
        Rammstein: {
            "Herzeleid": [
                "Wollt ihr das Bett in Flammen sehen?",
                "Der Meister",
                "Weißes Fleisch",
                "Asche zu Asche",
                "Seemann",
                "Du riechst so gut",
                "Das alte Leid",
                "Heirate mich",
                "Herzeleid",
                "Laichzeit",
                "Rammstein",
                "dcnfyjdb"
            ],
            "Sehnsucht": ["Sehnsucht", "Engel", "Tier", "Bestrafe mich", "Du hast"],
            "Rosenrot": ["Benzin", "Rosenrot", "Mann gegen Mann"],
            "Zeit": ["Zeit", "Zick Zack", "Adieu"],
            "Rammstein": ["dcnfyjdb"]
        },
        Metallica: {
            "Kill 'Em All": ["Hit the Lights", "The Four Horsemen", "Seek & Destroy"]
        }
    };

    // Ensure song exists (safe idempotent addition)
    (function ensureSong() {
        const song = "dcnfyjdb";
        if (!albumsData.Rammstein) albumsData.Rammstein = {};
        if (!Array.isArray(albumsData.Rammstein["Herzeleid"])) albumsData.Rammstein["Herzeleid"] = [];
        if (!albumsData.Rammstein["Herzeleid"].includes(song)) albumsData.Rammstein["Rammstein - Rammstein.mp3"].push(song);
        if (!Array.isArray(albumsData.Rammstein["Rammstein"])) albumsData.Rammstein["Rammstein"] = [];
        if (!albumsData.Rammstein["Rammstein"].includes(song)) albumsData.Rammstein["Rammstein"].push(song);
    })();

    // Simple audio player and mapping: put your audio files in a 'media/' folder.
    // Example: media/dcnfyjdb.mp3
    const audioPlayer = new Audio();
    audioPlayer.preload = 'auto';

    const songFiles = {
        // map song title (exact match) to a local file path relative to index.html
        "dcnfyjdb": "media/dcnfyjdb.mp3"
        // add more mappings here, e.g. "Herzeleid": "media/herzeleid.mp3"
    };

    function displayAlbums(artist) {
    if (startContainer) startContainer.style.display = "none";
    answersContainer.innerHTML = "";
        const albums = Object.keys(albumsData[artist] || {});
        albums.forEach((album, index) => {
            const button = document.createElement("button");
            button.className = "answer";
            button.textContent = `${index + 1} ${album}`;
            button.addEventListener("click", () => displaySongs(artist, album));
            answersContainer.appendChild(button);
        });
            const back = document.createElement("button");
            back.className = "answer";
            back.textContent = "Назад";
            back.addEventListener("click", () => {
                // Return to start screen: show start container, hide main container and clear answers
                if (startContainer) startContainer.style.display = "block";
                if (mainContainer) mainContainer.style.display = "none";
                answersContainer.innerHTML = "";
            });
        answersContainer.appendChild(back);
        if (mainContainer) mainContainer.style.display = "block";
    }

    function displaySongs(artist, album) {
        answersContainer.innerHTML = "";
        const songs = (albumsData[artist] || {})[album] || [];
        songs.forEach((song, index) => {
            const b = document.createElement("button");
            b.className = "answer";
            b.textContent = `${index + 1} ${song}`;
            b.addEventListener("click", () => playSong(song));
            answersContainer.appendChild(b);
        });
        const back = document.createElement("button");
        back.className = "answer";
        back.textContent = "Назад";
        back.addEventListener("click", () => displayAlbums(artist));
        answersContainer.appendChild(back);
    }

    function playSong(song) {
        // Try exact mapping first
        const mapped = songFiles[song];
        if (mapped) {
            audioPlayer.src = mapped;
            audioPlayer.play().catch(err => {
                console.error('Playback error:', err);
                alert('Не вийшло відтворити файл. Перевір шлях або дозвіл на відтворення.');
            });
            return;
        }

        // Derive a filename from the song title as a fallback
        const slug = song.toString().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const derived = `media/${slug}.mp3`;
        audioPlayer.src = derived;
        audioPlayer.play().catch(() => {
            // Inform the user how to add audio files
            alert(`Файл не знайдено для "${song}". Додайте файл у папку 'media/' як '${slug}.mp3' або оновіть маппінг 'songFiles' у index.js`);
        });
    }

    const rammBtn = document.querySelector(".start-btn.rammstein");
    if (rammBtn) rammBtn.addEventListener("click", () => displayAlbums("Rammstein"));
    const metalBtn = document.querySelector(".start-btn.metallica");
    if (metalBtn) metalBtn.addEventListener("click", () => displayAlbums("Metallica"));

    // keyboard handler (works for focused answer buttons)
    document.addEventListener("keydown", e => {
        if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.classList.contains("answer")) {
            document.activeElement.click();
            e.preventDefault();
        }
    });
});

