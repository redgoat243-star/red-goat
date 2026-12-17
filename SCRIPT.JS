
function playSong(button) {
    const songCard = button.closest(".rg-song");
    const songAudio = songCard.querySelector("audio");
    const mainAudio = document.getElementById("mainAudio");
    const nowPlaying = document.getElementById("nowPlaying");

    const source = songAudio.querySelector("source");

    if (!source || !source.getAttribute("src")) {
        alert("Please add an MP3 file first.");
        return;
    }

    mainAudio.src = source.getAttribute("src");
    nowPlaying.textContent =
        songCard.querySelector("h3").textContent;

    mainAudio.play();
}

function filterMusic(category) {
    document.querySelectorAll(".rg-song").forEach(song => {
        song.style.display =
            category === "All" ||
            song.dataset.category === category
            ? "block" : "none";
    });
}

document.getElementById("musicSearch").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    document.querySelectorAll(".rg-song").forEach(song => {
        song.style.display =
            song.textContent.toLowerCase().includes(search)
            ? "block" : "none";
    });
});
