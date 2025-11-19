
// Date and time in footer
function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };
  document.getElementById('datetime').textContent = now.toLocaleString('en-US', options);
}

// Update date time immediately and then every second
updateDateTime();
setInterval(updateDateTime, 1000);