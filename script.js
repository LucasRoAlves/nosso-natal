/* =========================================
   NOSSO NATAL
   CONFIGURAÇÕES INICIAIS
========================================= */

const pages = [
    ...document.querySelectorAll(".page")
];

const book = document.querySelector("#book");

const pageCounter =
    document.querySelector("#pageCounter");

const previousButton =
    document.querySelector("#previousPage");

const nextButton =
    document.querySelector("#nextPage");

const pageDots =
    document.querySelector("#pageDots");

const navigationHint =
    document.querySelector(".navigation-hint");

let currentPage = 0;


/* =========================================
   LUZES DE NATAL
========================================= */

const lightsContainer =
    document.querySelector("#lights");

for (let i = 0; i < 24; i++) {

    const light =
        document.createElement("span");

    light.classList.add("light");

    light.style.animationDelay =
        `${Math.random() * 3}s`;

    lightsContainer.appendChild(light);

}


/* =========================================
   PARTÍCULAS NATALINAS
========================================= */

const snowContainer =
    document.querySelector("#snow");

for (let i = 0; i < 35; i++) {

    const snowflake =
        document.createElement("span");

    const size =
        Math.random() * 4 + 2;

    snowflake.classList.add("snowflake");

    snowflake.style.left =
        `${Math.random() * 100}%`;

    snowflake.style.width =
        `${size}px`;

    snowflake.style.height =
        `${size}px`;

    snowflake.style.animationDuration =
        `${Math.random() * 10 + 8}s`;

    snowflake.style.animationDelay =
        `${Math.random() * -15}s`;

    snowContainer.appendChild(snowflake);

}


/* =========================================
   CRIAR INDICADORES DE PÁGINA
========================================= */

pages.forEach((page, index) => {

    const dot =
        document.createElement("button");

    dot.classList.add("page-dot");

    dot.type = "button";

    dot.setAttribute(
        "aria-label",
        `Página ${index + 1}: ${page.dataset.title}`
    );

    dot.addEventListener("click", () => {

        showPage(index);

    });

    pageDots.appendChild(dot);

});


/* =========================================
   CONTROLE DE PÁGINAS
========================================= */

function showPage(index, shouldScroll = true) {

    currentPage = Math.max(

        0,

        Math.min(index, pages.length - 1)

    );

    pages.forEach((page, pageIndex) => {

        page.hidden =
            pageIndex !== currentPage;

    });

    const formattedCurrent =
        String(currentPage + 1)
            .padStart(2, "0");

    const formattedTotal =
        String(pages.length)
            .padStart(2, "0");

    pageCounter.textContent =
        `${formattedCurrent} / ${formattedTotal}`;

    previousButton.disabled =
        currentPage === 0;

    nextButton.disabled =
        currentPage === pages.length - 1;


    /* ATUALIZAR INDICADORES */

    const dots =
        document.querySelectorAll(".page-dot");

    dots.forEach((dot, dotIndex) => {

        dot.classList.toggle(

            "active",

            dotIndex === currentPage

        );

        if (dotIndex === currentPage) {

            dot.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            dot.removeAttribute("aria-current");

        }

    });


    /* TEXTO DE CONTINUIDADE */

    if (currentPage === pages.length - 1) {

        navigationHint.textContent =
            "algumas histórias continuam fora destas páginas. ♡";

    } else {

        navigationHint.textContent =
            "nossa história continua na próxima página ♡";

    }


    /* ROLAR SUAVEMENTE */

    if (shouldScroll) {

        book.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

}


/* =========================================
   ABRIR CADERNO
========================================= */

const openBookButton =
    document.querySelector("#openBook");

openBookButton.addEventListener("click", () => {

    showPage(0);

});


/* =========================================
   PRÓXIMA PÁGINA
========================================= */

nextButton.addEventListener("click", () => {

    showPage(currentPage + 1);

});


/* =========================================
   PÁGINA ANTERIOR
========================================= */

previousButton.addEventListener("click", () => {

    showPage(currentPage - 1);

});


/* =========================================
   MÚSICA DE NATAL LOCAL
========================================= */

const christmasMusic =
    document.querySelector("#christmasMusic");

const musicToggle =
    document.querySelector("#musicToggle");

let backgroundPlaying = false;

async function startBackgroundMusic() {

    try {

        await christmasMusic.play();

        backgroundPlaying = true;

        musicToggle.textContent =
            "Ⅱ Pausar nossa música";

    } catch (error) {

        backgroundPlaying = false;

        musicToggle.textContent =
            "♫ Adicione natal.mp3 à pasta musicas";

    }

}


function stopBackgroundMusic() {

    christmasMusic.pause();

    backgroundPlaying = false;

    musicToggle.textContent =
        "♫ Nossa música de Natal";

}


musicToggle.addEventListener("click", () => {

    if (backgroundPlaying) {

        stopBackgroundMusic();

    } else {

        startBackgroundMusic();

    }

});


/* =========================================
   REVELAR MAIS FOTOGRAFIAS
========================================= */

const revealMemoriesButton =
    document.querySelector("#revealMemories");

const hiddenMemories =
    document.querySelector("#hiddenMemories");

revealMemoriesButton.addEventListener("click", () => {

    hiddenMemories.hidden =
        !hiddenMemories.hidden;

    const isOpen =
        !hiddenMemories.hidden;

    revealMemoriesButton.setAttribute(

        "aria-expanded",

        String(isOpen)

    );

    revealMemoriesButton.textContent = isOpen

        ? "Guardar lembranças ♡"

        : "Revelar mais lembranças ✦";

});


/* =========================================
   REVELAR COLAGEM ESCONDIDA
========================================= */

const showCollageButton =
    document.querySelector("#showCollage");

const secretCollage =
    document.querySelector("#secretCollage");

showCollageButton.addEventListener("click", () => {

    secretCollage.hidden =
        !secretCollage.hidden;

    const isOpen =
        !secretCollage.hidden;

    showCollageButton.setAttribute(

        "aria-expanded",

        String(isOpen)

    );

    showCollageButton.textContent = isOpen

        ? "Guardar essa lembrança ♡"

        : "Tem mais uma lembrança... ♡";

});


/* =========================================
   PLAYER DO YOUTUBE
========================================= */

const playChristmasButton =
    document.querySelector("#playChristmas");

const musicPlayer =
    document.querySelector("#musicPlayer");

const musicFrame =
    document.querySelector("#musicFrame");

const closeMusicButton =
    document.querySelector("#closeMusic");


playChristmasButton.addEventListener("click", () => {

    /* EVITAR DUAS MÚSICAS SIMULTÂNEAS */

    stopBackgroundMusic();

    musicPlayer.hidden = false;

    musicFrame.src =

        "https://www.youtube-nocookie.com/embed/yXQViqx6GMY?autoplay=1";

    playChristmasButton.hidden = true;

});


closeMusicButton.addEventListener("click", () => {

    musicFrame.removeAttribute("src");

    musicPlayer.hidden = true;

    playChristmasButton.hidden = false;

});


/* =========================================
   VÍDEO DE VOCÊS
========================================= */

const openVideoButton =
    document.querySelector("#openVideo");

const revealVideoButton =
    document.querySelector("#revealVideo");

const videoCover =
    document.querySelector("#videoCover");

const videoContainer =
    document.querySelector("#videoContainer");

const ourVideo =
    document.querySelector("#ourVideo");

const videoQuote =
    document.querySelector("#videoQuote");


function revealOurVideo() {

    stopBackgroundMusic();

    musicFrame.removeAttribute("src");

    musicPlayer.hidden = true;

    playChristmasButton.hidden = false;

    videoCover.hidden = true;

    revealVideoButton.hidden = true;

    videoContainer.hidden = false;


    /* REPRODUZIR VÍDEO */

    ourVideo.play().catch(() => {

        console.log(
            "Aguardando reprodução manual do vídeo."
        );

    });

}


openVideoButton.addEventListener(

    "click",

    revealOurVideo

);


revealVideoButton.addEventListener(

    "click",

    revealOurVideo

);


/* PAUSAR MÚSICA QUANDO VÍDEO COMEÇAR */

ourVideo.addEventListener("play", () => {

    stopBackgroundMusic();

    musicFrame.removeAttribute("src");

});


/* REVELAR MENSAGEM APÓS O VÍDEO */

ourVideo.addEventListener("ended", () => {

    videoQuote.hidden = false;

});


/* =========================================
   BILHETES DE AMOR
========================================= */

const loveNotes =
    document.querySelectorAll(".love-note");

const noteMessage =
    document.querySelector("#noteMessage");


loveNotes.forEach(note => {

    note.addEventListener("click", () => {

        const message =
            note.dataset.message;

        noteMessage.textContent =
            message;

        noteMessage.hidden = false;


        /* REINICIAR ANIMAÇÃO */

        noteMessage.style.animation = "none";

        void noteMessage.offsetWidth;

        noteMessage.style.animation =
            "revealMemory 0.5s ease both";


        /* DESTACAR BILHETE SELECIONADO */

        loveNotes.forEach(item => {

            item.style.outline = "none";

        });

        note.style.outline =
            "2px solid #a34349";

    });

});


/* =========================================
   ENVELOPE SECRETO
========================================= */

const envelope =
    document.querySelector("#envelope");

const openEnvelopeButton =
    document.querySelector("#openEnvelope");

const secretLetter =
    document.querySelector("#secretLetter");


openEnvelopeButton.addEventListener("click", () => {

    const isOpen =
        envelope.classList.toggle("open");

    openEnvelopeButton.setAttribute(

        "aria-expanded",

        String(isOpen)

    );

    if (isOpen) {

        openEnvelopeButton.textContent =
            "Guardar a carta ♡";

        setTimeout(() => {

            secretLetter.hidden = false;

        }, 500);

    } else {

        secretLetter.hidden = true;

        openEnvelopeButton.textContent =
            "Abrir o envelope ♡";

    }

});


/* =========================================
   AMPLIAR FOTOGRAFIAS E COLAGENS
========================================= */

const memoryImages =
    document.querySelectorAll(".memory-image");

const imageModal =
    document.querySelector("#imageModal");

const modalImage =
    document.querySelector("#modalImage");

const closeImageButton =
    document.querySelector("#closeImage");


function closeImageModal() {

    imageModal.hidden = true;

    modalImage.removeAttribute("src");

    document.body.style.overflow = "";

}


memoryImages.forEach(image => {

    image.addEventListener("click", () => {

        /* NÃO AMPLIAR IMAGENS AUSENTES */

        if (

            !image.complete ||

            image.naturalWidth === 0

        ) {

            return;

        }

        modalImage.src = image.src;

        modalImage.alt = image.alt;

        imageModal.hidden = false;

        document.body.style.overflow =
            "hidden";

    });

});


closeImageButton.addEventListener(

    "click",

    closeImageModal

);


imageModal.addEventListener("click", event => {

    if (event.target === imageModal) {

        closeImageModal();

    }

});


/* FECHAR COM ESC */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeImageModal();

    }

});


/* =========================================
   CONTROLE DE IMAGENS AUSENTES
========================================= */

memoryImages.forEach(image => {

    image.addEventListener("error", () => {

        image.style.background =

            "linear-gradient(135deg, #d9a4a0, #9e4652)";

        image.style.minHeight = "150px";

    });

});


/* =========================================
   INICIALIZAÇÃO
========================================= */

showPage(0, false);