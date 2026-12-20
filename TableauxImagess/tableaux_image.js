// ===== Lightbox avec navigation =====
(function () {
    // Récupérer toutes les miniatures du tableau
    var images = document.querySelectorAll("table img");
    var currentIndex = 0;

    // -- Créer le DOM de la lightbox --
    var overlay    = document.createElement("div");
    var container  = document.createElement("div");
    var fullImg    = document.createElement("img");
    var btnBar     = document.createElement("div");
    var btnPrev    = document.createElement("button");
    var btnNext    = document.createElement("button");

    overlay.id   = "lightbox-overlay";
    container.id = "lightbox-container";
    fullImg.id   = "lightbox-img";
    btnBar.id    = "lightbox-buttons";
    btnPrev.id   = "btn-prev";
    btnNext.id   = "btn-next";

    btnPrev.textContent = "◀ Précédent";
    btnNext.textContent = "Suivant ▶";

    btnBar.appendChild(btnPrev);
    btnBar.appendChild(btnNext);
    container.appendChild(fullImg);
    container.appendChild(btnBar);
    overlay.appendChild(container);
    document.body.appendChild(overlay);

    // -- Afficher une image par index --
    function showImage(index) {
        currentIndex = index;
        fullImg.src = images[currentIndex].src;
    }

    // -- Ouvrir la lightbox au clic sur une miniature --
    images.forEach(function (img, i) {
        img.addEventListener("click", function (e) {
            e.preventDefault();
            showImage(i);
            overlay.classList.add("visible");
        });
    });

    // -- Navigation : Précédent --
    btnPrev.addEventListener("click", function (e) {
        e.stopPropagation();
        showImage((currentIndex - 1 + images.length) % images.length);
    });

    // -- Navigation : Suivant --
    btnNext.addEventListener("click", function (e) {
        e.stopPropagation();
        showImage((currentIndex + 1) % images.length);
    });

    // -- Fermer au clic sur le fond uniquement --
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) {
            overlay.classList.remove("visible");
            fullImg.src = "";
        }
    });
})();
