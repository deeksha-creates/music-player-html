let currentMusic = 0;

const music = document.querySelector('#audio');

const seekBar = document.querySelector('.seek-bar');
const musicName = document.querySelector('.music-name');
const artistName = document.querySelector('.artist-name');
const disk = document.querySelector('.disk');
const currentTime = document.querySelector('.current-time');
const musicTime = document.querySelector('.music-time');
const playBtn = document.querySelector('.play-btn');
const forwardBtn = document.querySelector('.next-btn');
const backwardBtn = document.querySelector('.prev-btn');
const bgImage = document.querySelector('.background-image');

playBtn.addEventListener('click', () => {
	//things to do when button is clicked
	if (playBtn.className.includes('pause')){
		music.play();
	} else {
		music.pause();
	}
	
	//toggle is on or off ... like a switch
	playBtn.classList.toggle('pause');
	disk.classList.toggle('play');
})

//setup music

const setMusic = (i) => {
	currentMusic = i; // song index
	seekBar.value = 0; // restarting seekBar
	// start music by getting path from data.js
	music.src = songs[i].path;
	
	// setting up display
	musicName.innerHTML = songs[i].name;
	artistName.innerHTML = songs[i].artist;
	let song = songs[i]
	disk.style.backgroundImage = `url('${song.cover}')`;
	//bgImage.style.backgroundImage = `url('${song.cover}')`;
	
	// setting up timings
	currentTime.innerHTML = '00:00';
	setTimeout(() => {
		seekBar.max = music.duration;
		musicTime.innerHTML = formatTime(music.duration);
	}, 300);
}

setMusic(0);

// formatting time in mint and seconds format
const formatTime = (time) => {
	let mint = Math.floor(time / 60);
	if (mint < 10){
		mint = `0${mint}`;
	}
	let sec = Math.floor(time % 60);
	if (sec < 10){
		sec = `0${sec}`;
	}
	return `${mint}:${sec}`;
}

// SEEK BAR
// changing acc to song
setInterval(() => {
	seekBar.value = music.currentTime;
	currentTime.innerHTML = formatTime(music.currentTime);
	
	//to automatically play next song
	if (Math.floor(music.currentTime) == (Math.floor(seekBar.max))){
		forwardBtn.click();
	}
	
}, 500)
// manually changing seek bar
seekBar.addEventListener('change', () => {
	music.currentTime = seekBar.value;
})

// play music
const playMusic = () => {
	music.play();
	playBtn.classList.remove('pause');
	disk.classList.add('play');
}

// forward and backward buttons
forwardBtn.addEventListener('click', () => {
	if (currentMusic >= songs.length - 1){
		currentMusic = 0;
	} else {
	currentMusic++;
	}
	setMusic(currentMusic);
	playMusic();
})

backwardBtn.addEventListener('click', () => {
	if (currentMusic <= 0){
		currentMusic = songs.length - 1;
	} else {
		currentMusic--;
	}
	setMusic(currentMusic);
	playMusic();
})