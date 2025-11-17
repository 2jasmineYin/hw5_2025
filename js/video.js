var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	
	// Initialize the video element
	video = document.getElementById("player1");
	
	// Turn off autoplay and looping
	video.autoplay = false;
	video.loop = false;
	
	// Initialize volume to match slider value (100%)
	var slider = document.querySelector("#slider");
	video.volume = slider.value / 100;
	
	// Volume display should be blank before play - only update when play is clicked
	
	// Play button event listener
	document.querySelector("#play").addEventListener("click", function() {
		video.play();
		updateVolumeDisplay();
	});
	
	// Pause button event listener
	document.querySelector("#pause").addEventListener("click", function() {
		video.pause();
	});
	
	// Slow Down button event listener
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate *= 0.9;
		console.log("New speed is " + (video.playbackRate * 100).toFixed(2) + "%");
	});
	
	// Speed Up button event listener
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate /= 0.9;
		console.log("New speed is " + (video.playbackRate * 100).toFixed(2) + "%");
	});
	
	// Skip Ahead button event listener
	document.querySelector("#skip").addEventListener("click", function() {
		video.currentTime += 10;
		if (video.currentTime >= video.duration) {
			video.currentTime = 0;
		}
		console.log("Video current time is " + video.currentTime.toFixed(2));
	});
	
	// Mute button event listener
	document.querySelector("#mute").addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			document.querySelector("#mute").textContent = "Mute";
		} else {
			video.muted = true;
			document.querySelector("#mute").textContent = "Unmute";
		}
	});
	
	// Volume slider event listener
	document.querySelector("#slider").addEventListener("input", function() {
		video.volume = this.value / 100;
		updateVolumeDisplay();
	});
	
	// Old School (Styled) button event listener
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});
	
	// Original button event listener
	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});

// Helper function to update volume information display
function updateVolumeDisplay() {
	var volumePercent = Math.round(video.volume * 100);
	document.querySelector("#volume").textContent = volumePercent + "%";
}
