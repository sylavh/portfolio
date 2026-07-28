const text = "Sila Al Viyah";
const typingElement = document.getElementById("typing");

let index = 0;
let isDeleting = false;

function typeEffect() {

    if (!isDeleting) {
        typingElement.textContent = text.substring(0, index + 1);
        index++;

        if (index === text.length) {
            isDeleting = true;

            // berhenti sebentar setelah selesai mengetik
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {
        typingElement.textContent = text.substring(0, index - 1);
        index--;

        if (index === 0) {
            isDeleting = false;
        }
    }

    const speed = isDeleting ? 80 : 150;

    setTimeout(typeEffect, speed);
}

typeEffect();