const triggers = document.querySelectorAll(".lightbox-trigger");
const lightbox = document.getElementById("lightbox");

if (lightbox) {
    const lightboxImage = lightbox.querySelector("img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeButton = lightbox.querySelector(".lightbox-close");

    triggers.forEach(item => {
        const image = item.querySelector("img");

        if (!image) return;

        image.addEventListener("click", () => {
            lightboxImage.src = item.dataset.full || image.src;
            lightboxImage.alt = image.alt;
            lightbox.classList.add("active");
        });
    });
    
    function closeLightbox() {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeLightbox();
        }
    });
}