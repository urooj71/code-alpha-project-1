// ===== FILTER FUNCTIONALITY =====
const filterButtons = document.querySelectorAll(".filter-buttons button");
const images = document.querySelectorAll(".gallery img");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.getAttribute("data-filter");

    // Toggle active button
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // Show/hide images
    images.forEach(img => {
      if (category === "all" || img.dataset.category === category) {
        img.classList.remove("hidden");
      } else {
        img.classList.add("hidden");
      }
    });
  });
});

// ===== LIGHTBOX FUNCTIONALITY =====
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

// Convert NodeList to array for easier handling
const imageArray = Array.from(images);

// Open Lightbox on image click
imageArray.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    openLightbox(img.src);
  });
});

function openLightbox(src) {
  lightbox.style.display = "flex";
  lightboxImg.src = src;
}

function closeLightbox() {
  lightbox.style.display = "none";
}

// Navigation
function showImage(index) {
  if (index < 0) {
    index = imageArray.length - 1; // loop to last
  } else if (index >= imageArray.length) {
    index = 0; // loop to first
  }
  currentIndex = index;
  lightboxImg.src = imageArray[currentIndex].src;
}

// Event Listeners
closeBtn.addEventListener("click", closeLightbox);
prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {
    if (e.key === "ArrowLeft") {
      showImage(currentIndex - 1);
    } else if (e.key === "ArrowRight") {
      showImage(currentIndex + 1);
    } else if (e.key === "Escape") {
      closeLightbox();
    }
  }
});
