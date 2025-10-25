const loginBtn = document.getElementById("loginBtn");
const loginOverlay = document.getElementById("loginOverlay");
const loginForm = document.getElementById("loginForm");

// Show form on hover
loginBtn.addEventListener("mouseenter", () => {
  loginOverlay.style.display = "flex";
});

// Hide form slowly on submit
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  loginOverlay.style.transition = "opacity 0.5s";
  loginOverlay.style.opacity = "0";
  setTimeout(() => {
    loginOverlay.style.display = "none";
    loginOverlay.style.opacity = "1";
  }, 500);
});


function copyText() {
  // Example text to copy
  let text = "This is copied text";
  navigator.clipboard.writeText(text).then(() => {
    // Show modal after copy
    let myModal = new bootstrap.Modal(document.getElementById('copyModal'));
    myModal.show();
  });
}



// Enable popover
       document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (el) {
        new bootstrap.Popover(el);
      });