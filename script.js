// Highlight active nav link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function() {
    document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});

// Mobile hamburger menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Detect device type
function isMobile() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

// Update button text depending on device
const emailBtn = document.getElementById("emailButton");
if (isMobile()) {
  emailBtn.textContent = "📧 Email Us via Gmail App";
} else {
  emailBtn.textContent = "📧 Email Us via Gmail Web";
}

// Gmail button with fallback + alert
emailBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const subject = encodeURIComponent("Excavator Rental Inquiry");
  const body = encodeURIComponent("Hello, I am interested in your excavator rental services.");
  const email = "atfittifaqenterprisemy@gmail.com";

  const gmailApp = `googlegmail://co?to=${email}&subject=${subject}&body=${body}`;
  const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;

  let opened = false;

  if (isMobile()) {
    // Try Gmail app first
    window.location.href = gmailApp;

    // Fallback to web after 1s
    setTimeout(() => {
      if (!opened) {
        try {
          window.open(gmailWeb, "_blank");
          opened = true;
        } catch (err) {
          alert("Could not open Gmail. Please send us an email directly at: " + email);
        }
      }
    }, 1000);

    // Final safeguard after 3s
    setTimeout(() => {
      if (!opened) {
        alert("Could not open Gmail. Please email us manually at: " + email);
      }
    }, 3000);

  } else {
    // Desktop → always open Gmail web
    window.open(gmailWeb, "_blank");
  }
});
