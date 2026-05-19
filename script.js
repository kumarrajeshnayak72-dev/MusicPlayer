class MusicPlayer{
    constructor(){
        this.songs = [];
        this.currentIndex = 0;

        this.audio = document.querySelector("#audio");

        this.songTitle = document.querySelector("#song-title");
        this.songArtist = document.querySelector("#song-artist");
        this.songImage = document.querySelector("#song-image");
    }

    addSong(song){
        this.songs.push(...song);
    }

    loadSong(index){
        let currentSong = this.songs[index];

        this.songTitle.innerHTML = currentSong.title;
        this.songArtist.innerHTML = currentSong.artist;
        this.songImage.src = currentSong.image;

        this.audio.src = currentSong.audio;
    }

    playSong(){
        this.audio.play();
    }

    pauseSong(){
        this.audio.pause();
    }

    nextSong(){
        this.currentIndex++;

        if(this.currentIndex >= this.songs.length){
            this.currentIndex = 0;
        }

        this.loadSong(this.currentIndex);
        this.playSong();
    }

    prevSong(){
        this.currentIndex--;

        if(this.currentIndex < 0){
            this.currentIndex = this.songs.length - 1;
        }

        this.loadSong(this.currentIndex);
        this.playSong();
    }
}

class Song{
    constructor(title, artist, image, audio){
        this.title = title;
        this.artist = artist;
        this.image = image;
        this.audio = audio;
    }
}

let player = new MusicPlayer();

let song1 = new Song(
    "Saiyara",
    "Arijit Singh",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",
    "song1"
);

let song2 = new Song(
    "Tumse Milke",
    "Arijit Singh",
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
    "song2"
);

let song3 = new Song(
    "Kesariya",
    "Arijit Singh",
    "https://images.unsplash.com/photo-1507838153414-b4b713384a76",
    "song3"
);

let song4 = new Song(
    "Apna Bana Le",
    "Arijit Singh",
    "https://images.unsplash.com/photo-1494232410401-ad00d5433cfa",
    "song4"
);

let song5 = new Song(
    "Perfect",
    "Ed Sheeran",
    "https://images.unsplash.com/photo-1516280440614-37939bbacd81",
    "song5"
);

let song6 = new Song(
    "Blinding Lights",
    "The Weeknd",
    "https://images.unsplash.com/photo-1506157786151-b8491531f063",
    "song6"
);

let song7 = new Song(
    "Shape of You",
    "Ed Sheeran",
    "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
    "song7"
);

let song8 = new Song(
    "Tum Hi Ho",
    "Arijit Singh",
    "https://images.unsplash.com/photo-1487180144351-b8472da7d491",
    "song8"
);

let song9 = new Song(
    "Faded",
    "Alan Walker",
    "https://images.unsplash.com/photo-1499364615650-ec38552f4f34",
    "song9"
);

let song10 = new Song(
    "Night Changes",
    "One Direction",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "song10"
);

player.addSong([song1, song2, song3, song4, song5, song6, song7, song8, song9, song10]);

player.loadSong(player.currentIndex);

let playBtn = document.querySelector("#play");

let isPlaying = false;

playBtn.addEventListener("click", ()=>{

    if(isPlaying){
        player.pauseSong();
        playBtn.innerHTML = "▶";
    }else{
        player.playSong();
        playBtn.innerHTML = "⏸";
    }

    isPlaying = !isPlaying;
});

document.querySelector("#next").addEventListener("click", ()=>{
    player.nextSong();
});

document.querySelector("#prev").addEventListener("click", ()=>{
    player.prevSong();
});