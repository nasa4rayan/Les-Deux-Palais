// ================================================
// NAVIGATION FUNCTIONALITY
// ================================================

// Navbar scroll effect
const navbar = document.getElementById("navbar");
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
burger.addEventListener("click", () => {
  burger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close mobile menu when clicking on a link
const navLinkItems = document.querySelectorAll(".nav-links a");
navLinkItems.forEach((link) => {
  link.addEventListener("click", () => {
    burger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
    burger.classList.remove("active");
    navLinks.classList.remove("active");
  }
});

// ================================================
// SMOOTH SCROLL
// ================================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ================================================
// FADE-IN ANIMATION ON SCROLL
// ================================================

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

// Observe all fade-in elements
const fadeElements = document.querySelectorAll(".fade-in");
fadeElements.forEach((el) => observer.observe(el));

// ================================================
// MENU FILTERING
// ================================================

const categoryBtns = document.querySelectorAll(".category-btn");
const menuItems = document.querySelectorAll(".menu-item");

categoryBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    categoryBtns.forEach((b) => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");

    const category = btn.dataset.category;

    menuItems.forEach((item) => {
      // Reset animation
      item.style.animation = "none";

      setTimeout(() => {
        if (category === "all" || item.dataset.category === category) {
          item.style.display = "block";
          // Trigger animation
          item.style.animation = "fadeInUp 0.6s ease forwards";
        } else {
          item.style.display = "none";
        }
      }, 10);
    });
  });
});

// ================================================
// STATS COUNTER ANIMATION
// ================================================

const stats = document.querySelectorAll(".stat-number");
const statsSection = document.querySelector(".stats-bar");

let hasAnimated = false;

const animateStats = () => {
  if (hasAnimated) return;

  stats.forEach((stat) => {
    const target = parseFloat(stat.textContent);
    const isDecimal = stat.textContent.includes(".");
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps

    let current = 0;

    const updateStat = () => {
      current += increment;
      if (current < target) {
        stat.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
        requestAnimationFrame(updateStat);
      } else {
        stat.textContent = isDecimal ? target.toFixed(1) : target;
      }
    };

    updateStat();
  });

  hasAnimated = true;
};

// Trigger stats animation when section is in view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStats();
      }
    });
  },
  { threshold: 0.5 }
);

if (statsSection) {
  statsObserver.observe(statsSection);
}

// ================================================
// GALLERY LIGHTBOX EFFECT
// ================================================

const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    // Add a subtle feedback animation
    item.style.transform = "scale(0.95)";
    setTimeout(() => {
      item.style.transform = "";
    }, 200);
  });
});

// ================================================
// PARALLAX EFFECT FOR HERO
// ================================================

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroContent = document.querySelector(".hero-content");
  const heroOverlay = document.querySelector(".hero-overlay");

  if (heroContent) {
    heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
    heroContent.style.opacity = 1 - scrolled / 600;
  }

  if (heroOverlay) {
    heroOverlay.style.opacity = 0.7 + scrolled / 1000;
  }
});

// ================================================
// HOVER GLOW EFFECTS FOR MENU ITEMS
// ================================================

menuItems.forEach((item) => {
  item.addEventListener("mouseenter", function (e) {
    this.style.boxShadow = "0 25px 60px rgba(212, 175, 55, 0.25)";
  });

  item.addEventListener("mouseleave", function (e) {
    this.style.boxShadow = "";
  });
});

// ================================================
// MOROCCAN PATTERN ANIMATION
// ================================================

const heroPattern = document.querySelector(".hero-pattern");
if (heroPattern) {
  let rotation = 0;
  setInterval(() => {
    rotation += 0.1;
    heroPattern.style.transform = `rotate(${rotation}deg)`;
  }, 50);
}

// ================================================
// CALL-TO-ACTION BUTTON RIPPLE EFFECT
// ================================================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.classList.add("ripple");

    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple styles dynamically
const style = document.createElement("style");
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.5);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ================================================
// REVIEW CARDS STAGGER ANIMATION
// ================================================

const reviewCards = document.querySelectorAll(".review-card");
reviewCards.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.2}s`;
});

// ================================================
// AUTOMATIC SOCIAL PROOF NOTIFICATIONS
// ================================================

const notifications = [
  {
    name: "Ahmed M.",
    action: "vient de commander des Grillades",
    time: "2 min",
  },
  { name: "Fatima K.", action: "a réservé une table", time: "5 min" },
  { name: "Youssef B.", action: "a commandé un Tajine", time: "8 min" },
  { name: "Sara L.", action: "a laissé un avis 5★", time: "12 min" },
];

let notificationIndex = 0;

function showNotification() {
  const notification = notifications[notificationIndex];

  const notifElement = document.createElement("div");
  notifElement.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: linear-gradient(135deg, var(--black-deep), var(--moroccan-teal));
        color: var(--gold-light);
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
        z-index: 9999;
        font-family: var(--font-body);
        font-size: 0.9rem;
        border-left: 4px solid var(--gold-primary);
        animation: slideInLeft 0.5s ease, slideOutLeft 0.5s ease 4.5s;
        max-width: 300px;
    `;

  notifElement.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.8rem;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--gold-primary); display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--black-deep);">
                ${notification.name.charAt(0)}
            </div>
            <div>
                <div style="font-weight: 600; margin-bottom: 0.2rem;">${
                  notification.name
                }</div>
                <div style="font-size: 0.85rem; opacity: 0.9;">${
                  notification.action
                }</div>
                <div style="font-size: 0.75rem; color: var(--gold-primary); margin-top: 0.2rem;">Il y a ${
                  notification.time
                }</div>
            </div>
        </div>
    `;

  document.body.appendChild(notifElement);

  setTimeout(() => {
    notifElement.remove();
  }, 5000);

  notificationIndex = (notificationIndex + 1) % notifications.length;
}

// Add notification animations
const notifStyle = document.createElement("style");
notifStyle.textContent = `
    @keyframes slideInLeft {
        from {
            transform: translateX(-400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutLeft {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(-400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notifStyle);

// Show first notification after 5 seconds, then every 15 seconds
setTimeout(() => {
  showNotification();
  setInterval(showNotification, 15000);
}, 5000);

// ================================================
// FLOATING ANIMATION FOR CTA BUTTONS
// ================================================

const ctaButtons = document.querySelectorAll(".hero-cta .btn");
ctaButtons.forEach((btn, index) => {
  btn.style.animation = `float 3s ease-in-out ${index * 0.2}s infinite`;
});

// ================================================
// CURSOR TRAIL EFFECT (PREMIUM TOUCH)
// ================================================

const coords = { x: 0, y: 0 };
const circles = [];
const colors = ["#D4AF37", "#FFD700", "#B8941C", "#F4E4C1"];

// Create trailing circles
for (let i = 0; i < 12; i++) {
  const circle = document.createElement("div");
  circle.style.cssText = `
        position: fixed;
        width: ${8 - i * 0.5}px;
        height: ${8 - i * 0.5}px;
        border-radius: 50%;
        background: ${colors[i % colors.length]};
        pointer-events: none;
        z-index: 99999;
        opacity: ${0.8 - i * 0.06};
        transition: opacity 0.5s;
    `;
  document.body.appendChild(circle);
  circles.push(circle);
}

// Update cursor position
window.addEventListener("mousemove", (e) => {
  coords.x = e.clientX;
  coords.y = e.clientY;
});

// Animate trailing circles
function animateCircles() {
  let x = coords.x;
  let y = coords.y;

  circles.forEach((circle, index) => {
    circle.style.left = x - circle.offsetWidth / 2 + "px";
    circle.style.top = y - circle.offsetHeight / 2 + "px";

    const nextCircle = circles[index + 1] || circles[0];
    x += (parseInt(nextCircle.style.left) - x) * 0.3;
    y += (parseInt(nextCircle.style.top) - y) * 0.3;
  });

  requestAnimationFrame(animateCircles);
}

animateCircles();

// Hide trails on mobile
if (window.innerWidth < 768) {
  circles.forEach((circle) => (circle.style.display = "none"));
}

// ================================================
// PAGE LOAD ANIMATION
// ================================================

window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// ================================================
// CONSOLE MESSAGE (EASTER EGG)
// ================================================

console.log(
  "%c🏰 Les Deux Palais 🏰",
  "font-size: 24px; font-weight: bold; color: #D4AF37; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);"
);
console.log(
  "%cBienvenue sur notre site! 🍽️",
  "font-size: 16px; color: #2C5F6F;"
);
console.log(
  "%cVous cherchez quelque chose? 👀",
  "font-size: 14px; color: #666;"
);

// ================================================
// PERFORMANCE OPTIMIZATION
// ================================================

// Lazy load images when they come into view
const lazyImages = document.querySelectorAll("img[data-src]");
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      imageObserver.unobserve(img);
    }
  });
});

lazyImages.forEach((img) => imageObserver.observe(img));

console.log("✨ Les Deux Palais website loaded successfully!");
