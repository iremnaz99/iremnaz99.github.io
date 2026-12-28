// AÇILIR PENCERELER

const openButtons = document.querySelectorAll("[data-open]");
const overlays = document.querySelectorAll(".window-overlay");
const closeButtons = document.querySelectorAll(".close-window");

function openWindow(id) {
    const windowElement = document.getElementById(id);

    if (windowElement) {
        windowElement.classList.add("show");
    }
}

function closeAllWindows() {
    overlays.forEach(windowElement => {
        windowElement.classList.remove("show");
    });
}

openButtons.forEach(button => {
    button.addEventListener("click", () => {
        openWindow(button.dataset.open);
    });
});

closeButtons.forEach(button => {
    button.addEventListener("click", closeAllWindows);
});

// PENCERE DIŞINA TIKLAYINCA KAPAT

overlays.forEach(overlay => {
    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            closeAllWindows();
        }
    });
});

// ESC TUŞUYLA KAPAT

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeAllWindows();
    }
});

// KLAVYE KISAYOLU: CTRL + K

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        const choice = prompt(
            "PORTFOLYO MENÜSÜ\n\n1 - Hakkımda\n2 - Projelerim\n3 - İletişim"
        );

        if (choice === "1") {
            window.location.href = "about.html";
        } else if (choice === "2") {
            window.location.href = "projects.html";
        } else if (choice === "3") {
            window.location.href = "contact.html";
        }
    }
});

// MOBİL MENÜ

const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// YAZI ANİMASYONU

const typingText = document.getElementById("typingText");

const words = [
    "Öğrencisi",
    "Yazılım Meraklısı",
    "Teknoloji Tutkunu",
    "Geleceğin Mühendisi"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1300;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeAnimation, speed);
}

if (typingText) {
    typeAnimation();
}

// NAVİGASYON MENÜSÜ

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");
    });
});

// SAYFA YÜKLENME KONSOLU

console.log("İremnaz Tura Portfolio initialized.");
console.log("Welcome to my digital world!");