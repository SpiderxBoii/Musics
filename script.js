/* =========================================
   PRIVATE CINEMA
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================
       ELEMENTS
    ===================================== */

  const loadingScreen = document.getElementById("loadingScreen");

  const enterCinema = document.getElementById("enterCinema");

  const cinema = document.getElementById("cinema");

  const theater = document.getElementById("theater");

  const mainVideo = document.getElementById("mainVideo");

  const movieCards = document.querySelectorAll(".movie-card");

  const closeTheater = document.getElementById("closeTheater");

  const playPause = document.getElementById("playPause");

  const previousVideo = document.getElementById("previousVideo");

  const nextVideo = document.getElementById("nextVideo");

  const progressBar = document.getElementById("progressBar");

  const currentTime = document.getElementById("currentTime");

  const duration = document.getElementById("duration");

  const muteButton = document.getElementById("muteButton");

  const fullscreenButton = document.getElementById("fullscreenButton");

  const theaterTitle = document.getElementById("theaterTitle");

  const currentNumber = document.getElementById("currentNumber");

  const videoLoading = document.getElementById("videoLoading");

  const videoEnded = document.getElementById("videoEnded");

  const watchAgain = document.getElementById("watchAgain");

  const backToCinema = document.getElementById("backToCinema");

  const aboutButton = document.getElementById("aboutButton");

  const aboutModal = document.getElementById("aboutModal");

  const closeAbout = document.getElementById("closeAbout");

  const particles = document.getElementById("particles");

  /* =====================================
       MOVIE DATA
    ===================================== */

  const movies = [
    {
      title: "A Moment",
      subtitle: "The First Screening",
      video: "videos/song1.mp4",
    },

    {
      title: "Midnight",
      subtitle: "After Dark",
      video: "videos/song2.mp4",
    },

    {
      title: "Golden Hour",
      subtitle: "One Beautiful Evening",
      video: "videos/song3.mp4",
    },

    {
      title: "After Rain",
      subtitle: "A Quiet Story",
      video: "videos/song4.mp4",
    },

    {
      title: "The Memory",
      subtitle: "Somewhere Between",
      video: "videos/song5.mp4",
    },

    {
      title: "One More Song",
      subtitle: "Before We Leave",
      video: "videos/song6.mp4",
    },
  ];

  let currentMovie = 0;

  let cinemaEntered = false;

  /* =====================================
       INTRO
    ===================================== */

  enterCinema.addEventListener("click", () => {
    if (cinemaEntered) return;

    cinemaEntered = true;

    loadingScreen.classList.add("hide");

    setTimeout(() => {
      cinema.classList.remove("hidden");

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });
    }, 500);

    createParticles(25);
  });

  /* =====================================
       OPEN MOVIE
    ===================================== */

  movieCards.forEach((card) => {
    card.addEventListener("click", () => {
      const index = Number(card.dataset.index);

      openMovie(index);
    });
  });

  function openMovie(index) {
    if (!movies[index]) return;

    currentMovie = index;

    const movie = movies[currentMovie];

    /* Update information */

    theaterTitle.textContent = movie.title;

    currentNumber.textContent = String(currentMovie + 1).padStart(2, "0");

    /* Reset */

    videoEnded.classList.remove("show");

    videoLoading.classList.add("show");

    mainVideo.pause();

    mainVideo.currentTime = 0;

    mainVideo.src = movie.video;

    mainVideo.load();

    /* Open theater */

    theater.classList.add("active");

    document.body.style.overflow = "hidden";

    /* Play once video is ready */

    mainVideo.addEventListener("canplay", playVideo, { once: true });
  }

  function playVideo() {
    videoLoading.classList.remove("show");

    const playPromise = mainVideo.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        /*
                 Browser may block autoplay.
                 User can press play.
                */

        playPause.textContent = "▶";
      });
    }
  }

  /* =====================================
       CLOSE THEATER
    ===================================== */

  closeTheater.addEventListener("click", closeMovie);

  function closeMovie() {
    mainVideo.pause();

    theater.classList.remove("active");

    document.body.style.overflow = "";

    setTimeout(() => {
      mainVideo.removeAttribute("src");

      mainVideo.load();
    }, 700);
  }

  /* =====================================
       PLAY / PAUSE
    ===================================== */

  playPause.addEventListener("click", () => {
    if (mainVideo.paused) {
      mainVideo.play();
    } else {
      mainVideo.pause();
    }
  });

  mainVideo.addEventListener("play", () => {
    playPause.textContent = "❚❚";
  });

  mainVideo.addEventListener("pause", () => {
    playPause.textContent = "▶";
  });

  /* =====================================
       VIDEO TIME
    ===================================== */

  mainVideo.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(mainVideo.duration);

    progressBar.value = 0;
  });

  mainVideo.addEventListener("timeupdate", () => {
    if (!mainVideo.duration) return;

    const percentage = (mainVideo.currentTime / mainVideo.duration) * 100;

    progressBar.value = percentage;

    currentTime.textContent = formatTime(mainVideo.currentTime);
  });

  /* =====================================
       PROGRESS BAR
    ===================================== */

  progressBar.addEventListener("input", () => {
    if (!mainVideo.duration) return;

    const time = (progressBar.value / 100) * mainVideo.duration;

    mainVideo.currentTime = time;
  });

  /* =====================================
       FORMAT TIME
    ===================================== */

  function formatTime(seconds) {
    if (!seconds || isNaN(seconds)) {
      return "00:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(remainingSeconds).padStart(2, "0")
    );
  }

  /* =====================================
       MUTE
    ===================================== */

  muteButton.addEventListener("click", () => {
    mainVideo.muted = !mainVideo.muted;

    muteButton.textContent = mainVideo.muted ? "🔇" : "🔊";
  });

  /* =====================================
       FULLSCREEN
    ===================================== */

  fullscreenButton.addEventListener("click", () => {
    if (mainVideo.requestFullscreen) {
      mainVideo.requestFullscreen();
    } else if (mainVideo.webkitEnterFullscreen) {
      mainVideo.webkitEnterFullscreen();
    }
  });

  /* =====================================
       PREVIOUS MOVIE
    ===================================== */

  previousVideo.addEventListener("click", () => {
    let newIndex = currentMovie - 1;

    if (newIndex < 0) {
      newIndex = movies.length - 1;
    }

    openMovie(newIndex);
  });

  /* =====================================
       NEXT MOVIE
    ===================================== */

  nextVideo.addEventListener("click", () => {
    let newIndex = currentMovie + 1;

    if (newIndex >= movies.length) {
      newIndex = 0;
    }

    openMovie(newIndex);
  });

  /* =====================================
       VIDEO END
    ===================================== */

  mainVideo.addEventListener("ended", () => {
    videoEnded.classList.add("show");

    createParticles(50);
  });

  /* =====================================
       WATCH AGAIN
    ===================================== */

  watchAgain.addEventListener("click", () => {
    videoEnded.classList.remove("show");

    mainVideo.currentTime = 0;

    mainVideo.play();
  });

  /* =====================================
       BACK TO CINEMA
    ===================================== */

  backToCinema.addEventListener("click", () => {
    closeMovie();
  });

  /* =====================================
       ABOUT
    ===================================== */

  aboutButton.addEventListener("click", () => {
    aboutModal.classList.add("active");

    document.body.style.overflow = "hidden";
  });

  closeAbout.addEventListener("click", closeAboutModal);

  aboutModal.addEventListener("click", (event) => {
    if (event.target === aboutModal) {
      closeAboutModal();
    }
  });

  function closeAboutModal() {
    aboutModal.classList.remove("active");

    document.body.style.overflow = "";
  }

  /* =====================================
       ESCAPE KEY
    ===================================== */

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (aboutModal.classList.contains("active")) {
        closeAboutModal();
      } else if (theater.classList.contains("active")) {
        closeMovie();
      }
    }
  });

  /* =====================================
       KEYBOARD CONTROLS
    ===================================== */

  document.addEventListener("keydown", (event) => {
    if (!theater.classList.contains("active")) return;

    if (event.code === "Space") {
      event.preventDefault();

      if (mainVideo.paused) {
        mainVideo.play();
      } else {
        mainVideo.pause();
      }
    }

    if (event.code === "ArrowRight") {
      mainVideo.currentTime += 5;
    }

    if (event.code === "ArrowLeft") {
      mainVideo.currentTime -= 5;
    }
  });

  /* =====================================
       PARTICLE SYSTEM
    ===================================== */

  function createParticles(amount) {
    for (let i = 0; i < amount; i++) {
      const particle = document.createElement("div");

      particle.classList.add("particle");

      particle.style.left = Math.random() * 100 + "%";

      particle.style.top = 50 + Math.random() * 40 + "%";

      particle.style.animationDuration = 2 + Math.random() * 4 + "s";

      particle.style.animationDelay = Math.random() * 2 + "s";

      const size = 1 + Math.random() * 3;

      particle.style.width = size + "px";

      particle.style.height = size + "px";

      particles.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 7000);
    }
  }

  /* =====================================
       RANDOM AMBIENT PARTICLES
    ===================================== */

  setInterval(() => {
    if (cinemaEntered && !theater.classList.contains("active")) {
      createParticles(1);
    }
  }, 1200);
});
