// Get the video and button elements
const video = document.getElementById('wildlifeVideo');
const btn = document.getElementById('toggleBtn');

function toggleVideo() {
  // If video is hidden, show it and play it
  if (video.style.display === 'none') {
    video.style.display = 'block';
    video.play();
    btn.textContent = 'Hide Video';
  } 
  // If video is visible and playing, hide it
  else if (!video.paused) {
    video.pause();
    video.style.display = 'none';
    btn.textContent = 'Show Video';
  } 
  // If video is visible but paused, play it
  else {
    video.play();
    btn.textContent = 'Hide Video';
  }
}
