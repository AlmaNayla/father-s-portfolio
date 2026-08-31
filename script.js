function toggleModal(event) {
  // Prevent standard anchor link execution behavior
  if (event) {
    event.preventDefault();
  }
  
  const modal = document.getElementById('contact-modal');
  modal.classList.toggle('active');
}

// Close modal if clicking on the blurred background mesh
document.getElementById('contact-modal').addEventListener('click', function(e) {
  if (e.target === this) {
    toggleModal(e);
  }
});