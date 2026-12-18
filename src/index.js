import "./styles/index.scss";
import "./styles/effects.scss";
import "./styles/mediaQueries.scss";
import "./styles/inputSlider.scss";
import "./styles/modal.scss";
import "./styles/tracks.scss";
import "./styles/keyboard.scss";
import { toggleModal } from "./scripts/modal";
import toggleBackgrounds from "./scripts/backgrounds";
import { activateEffects, shuffleEffects } from "./scripts/effects";
import { startGame, endGame } from "./scripts/game";
import getPerformance from "./scripts/performance";
import { toggleSecretPlaylist, addMoreTracks } from "./scripts/playlist";
import { scrollSong } from "./scripts/animation";
import { displayTime, stopSong } from "./scripts/util";
import { activatePiano } from "./scripts/keyboard";
// import { activatePiano } from "./scripts/keyboard/keyboard";


window.addEventListener("DOMContentLoaded", main);

async function main() {
  toggleModal();
  toggleSecretPlaylist();
  toggleBackgrounds();
  activateEffects();

  document.getElementById("game").checked = true;

  const [effects] = document.getElementsByClassName("effects");
  let sounds = effects.querySelectorAll("audio");
  let images = effects.querySelectorAll("img");

  images.forEach(img => img.tabIndex++);

  const trippleImages = [...images, ...images, ...images];

  const [tracks] = document.getElementsByClassName("tracks");
  const songs = tracks.querySelectorAll("audio");
  const freestyle = document.getElementById("freestyle");

  let AudioContext = window.AudioContext || window.webkitAudioContext;
  this.ctx = new AudioContext();

  activatePiano(ctx);

  document.addEventListener("keydown", (e) => {
    if (e.code === "KeyR") {
      shuffleEffects();
      sounds = effects.querySelectorAll("audio");
      images = effects.querySelectorAll("img");
    }
  });

  addMoreTracks(tracks.firstElementChild, ctx);

  // Starting a song ends any other song's game (playing or paused).
  // "play" doesn't bubble, so listen in the capture phase; this also runs
  // before the new song's own play handler starts its game.
  document.addEventListener(
    "play",
    (e) => {
      // Ignore effect sounds on the board; only songs in the tracks list count.
      if (!tracks.contains(e.target)) return;
      tracks.querySelectorAll("audio").forEach((other) => {
        if (other !== e.target && (!other.paused || other.currentTime > 0)) {
          stopSong(other);
        }
      });
    },
    true
  );


  songs.forEach((song) => {
    let songTitle = song.nextElementSibling;

    song.onplay = function () {
      scrollSong(songTitle, Math.round(song.duration / 20), song);
      displayTime(song, songTitle);
      if (freestyle.checked) return;
      const start = new Date();

      startGame(
        song,
        sounds,
        effects,
        ctx,
        effects.querySelectorAll("img"),
        trippleImages
      );

      song.onended = () => {
        endGame(effects, start, tracks, song);
      };
    };
  });

  window.addEventListener("unhandledrejection", (e) => {
    e.preventDefault();
  });
}

getPerformance();
