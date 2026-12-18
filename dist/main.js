/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/scripts/animation.js"
/*!**********************************!*\
  !*** ./src/scripts/animation.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   diagonalTiming: () => (/* binding */ diagonalTiming),
/* harmony export */   diagonalZoom: () => (/* binding */ diagonalZoom),
/* harmony export */   mobileDiagonalZoom: () => (/* binding */ mobileDiagonalZoom),
/* harmony export */   scrollSong: () => (/* binding */ scrollSong),
/* harmony export */   setMorph: () => (/* binding */ setMorph),
/* harmony export */   setZoom: () => (/* binding */ setZoom)
/* harmony export */ });
const colorMorph = [{
  filter: "hue-rotate(0deg) drop-shadow(2px 4px 6px currentColor)",
  transform: "scale3d(1, 1, 1)"
}, {
  filter: "hue-rotate(90deg) drop-shadow(2px 4px 7px currentColor) saturate(1)",
  transform: "scale3d(1.05, 1.05, 1.05)"
}, {
  filter: "hue-rotate(180deg) drop-shadow(2px 4px 8px currentColor) saturate(1.5)",
  transform: "scale3d(1.1, 1.1, 1.1)"
}, {
  filter: "hue-rotate(270deg) drop-shadow(2px 4px 7px currentColor) saturate(1)",
  transform: "scale3d(1.05, 1.05, 1.05)"
}, {
  filter: "hue-rotate(360deg) drop-shadow(2px 4px 6px currentColor)",
  transform: "scale3d(1, 1, 1)"
}];
const morphTiming = {
  duration: 20000,
  iterations: Infinity
};
function setMorph(...elements) {
  for (let ele of elements) {
    return ele.animate(colorMorph, morphTiming);
  }
}
function setZoom(ele, pers, tranZ, dur = 10, fill = "forwards", iterations = Infinity) {
  return ele.animate([{
    transform: `perspective(${pers * (15 / 100)}px) translateZ(${tranZ * 0.25}px)`
  }, {
    transform: `perspective(${pers}px) translateZ(${tranZ + 1}px)`
  }, {
    transform: `perspective(${pers}px) translateZ(${tranZ}px)`
  }, {
    transform: `perspective(${pers}px) translateZ(${tranZ + 1}px)`
  }, {
    transform: `perspective(${pers * (15 / 100)}px) translateZ(${tranZ * 0.25}px)`
  }], {
    duration: dur * 1000,
    iterations,
    fill
  });
}
const diagonalZoom = [{
  transform: "scale(1) translate(0px)"
}, {
  transform: "perspective(500px) scale3d(0.06, 0.06, 0.2) translate3d(7200px, -3350px, 700px)"
}];
const mobileDiagonalZoom = [{
  transform: "scale(1) translate(0px)"
}, {
  transform: "perspective(500px) scale3d(0.2, 0.2, 1) translate3d(820px, -960px, -80px)"
}];
const diagonalTiming = {
  duration: 1000,
  iterations: 1,
  easing: "ease-in-out",
  fill: "both"
};
const scrollAnimations = new WeakMap();
function scrollSong(elem, iterations = Infinity, song) {
  // Replace any earlier scroll (e.g. from a previous play/resume).
  const previous = scrollAnimations.get(elem);
  if (previous) previous.cancel();
  const padScroll = [{
    paddingLeft: "5%"
  }, {
    paddingLeft: `${Math.round(180 / elem.textContent.length)}%`
  }, {
    paddingLeft: "5%"
  }];
  const padScrollTiming = {
    duration: 20000,
    iterations
  };
  const animation = elem.animate(padScroll, padScrollTiming);
  scrollAnimations.set(elem, animation);

  // Stop button: halt the side-to-side motion.
  if (song) {
    song.addEventListener("gamestop", () => animation.cancel(), {
      once: true
    });
  }
  return animation;
}

/***/ },

/***/ "./src/scripts/backgrounds.js"
/*!************************************!*\
  !*** ./src/scripts/backgrounds.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function toggleBackgrounds() {
  const backgrounds = ["src/assets/images/headphones.jpg", "src/assets/images/face.jpg", "src/assets/images/waves.jpg", "src/assets/images/deadmau5.jpg", "src/assets/images/buttons.jpg", "src/assets/images/turntable.png", "src/assets/images/mixing.jpg"];
  function randomBg() {
    let num = Math.floor(Math.random(backgrounds) * backgrounds.length);
    document.body.style.backgroundImage = "url('" + backgrounds[num] + "')";
  }
  const bgtoggle = document.getElementById("bgtoggle");
  const [bgcontainer] = document.getElementsByClassName("bgtoggle-container");
  bgtoggle.onclick = function () {
    randomBg();
  };
  function showBackgrounds() {
    let ul = document.createElement("ul");
    ul.className = "bg-list";
    for (let bg of backgrounds) {
      let li = document.createElement("li");
      let img = document.createElement("img");
      img.src = bg;
      li.append(img);
      ul.append(li);
      img.onclick = function () {
        document.body.style.backgroundImage = "url('" + bg + "')";
      };
    }
    return ul;
  }
  let bglist;
  bgtoggle.onpointerover = function () {
    if (bglist) return;
    bglist = showBackgrounds();
    bgcontainer.append(bglist);
    bglist.scrollIntoView();
  };
  bgcontainer.onpointerout = function (event) {
    let target = event.relatedTarget;
    let inContainer = bgcontainer.contains(target);
    if (bglist && !inContainer) {
      bglist.remove();
      bglist = null;
    }
  };
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (toggleBackgrounds);

/***/ },

/***/ "./src/scripts/canvas.js"
/*!*******************************!*\
  !*** ./src/scripts/canvas.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createCanvas: () => (/* binding */ createCanvas),
/* harmony export */   updateCanvas: () => (/* binding */ updateCanvas)
/* harmony export */ });
// class canvasExample {
//   constructor(props) {
//     this.coords = [10, 10, 150, 100];
//     this.animationDir = 1;
//     this.fillColor = `green`;
//     this.canvas = document.createElement("canvas");
//     this.canvas.width = window.innerWidth * 0.75;
//     this.canvas.height = this.canvas.width / 2;
//     this.ctx = this.canvas.getContext("2d");
//   }
//   createCanvas() {
//     document.body.append(this.canvas);
//   }
//   drawSquare() {
//     this.ctx.fillStyle = this.fillColor;
//     this.ctx.fillRect(...this.coords);
//   }
//   updateSquare() {
//     this.coords = this.coords.map((coord) => (coord += 1 * this.animationDir));
//   }

//   clearSquare() {
//     this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
//   }

//   reverseAnimation() {
//     this.animationDir *= -1;
//   }

//   setColor(color) {
//     this.fillColor = color;
//     document.body.style.backgroundColor = color;
//     document.body.style.filter = `brightness(150%)`;
//   }
// }

// window.canvasExample = canvasExample;

// export default canvasExample;

function createCanvas(el, pos) {
  let canvas = document.createElement("canvas");
  canvas.id = "canvas";
  canvas.classList.add("canvas");
  canvas.width = window.innerWidth / 2.5;
  canvas.height = window.innerHeight / 3;
  el.insertAdjacentElement(pos, canvas);
  return canvas;
}
function updateCanvas(canvas, ctx, data, hue) {
  try {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    draw(canvas, ctx, data, hue);
    hue += 1;
    requestAnimationFrame(updateCanvas);
  } catch (e) {
    return true;
  }
}
function draw(canvas, ctx, data, hue, opacity = Math.random().toFixed(1)) {
  ctx.beginPath();
  let freqWidth = canvas.width * 1.0 / data.length;
  let pointX = 0;
  for (let i = 0; i < data.length; i++) {
    let v = data[i] / 86.0;
    let y = v * 200 / 2;
    if (i === 0) {
      ctx.moveTo(pointX, y);
    } else {
      ctx.lineTo(pointX, y);
    }
    pointX += freqWidth;
  }
  ctx.strokeStyle = `hsla(${hue}, 100%, 40%, ${opacity})`;
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.lineWidth = 2;
  ctx.stroke();
}

/***/ },

/***/ "./src/scripts/effects.js"
/*!********************************!*\
  !*** ./src/scripts/effects.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   activateEffects: () => (/* binding */ activateEffects),
/* harmony export */   shuffleEffects: () => (/* binding */ shuffleEffects)
/* harmony export */ });
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./animation */ "./src/scripts/animation.js");

function activateEffects() {
  const [effects] = document.getElementsByClassName("effects");
  const stage = document.querySelector("main");
  const modal = document.getElementById("myModal");
  effects.onpointerover = function (event) {
    const target = event.target;
    if (target.tagName != "IMG") return;
    if (modal.classList.contains("modal-hide")) {
      target.previousElementSibling.play();
    }
  };
  effects.onpointerout = function (event) {
    const target = event.target;
    if (target.tagName != "IMG") return;
    target.previousElementSibling.currentTime = 0;
  };
  effects.onpointerdown = function (event) {
    const target = event.target;
    if (target.tagName != "IMG") return;
    makeDraggable(target);
  };
  const playOnFocus = e => {
    const activeElem = document.activeElement;
    const activeSound = activeElem.previousElementSibling;
    if (e.key === 'Tab') {
      if (effects.contains(activeElem)) {
        if (activeSound && activeSound.tagName === 'AUDIO') {
          activeSound.play();
        }
      }
    }
  };
  document.addEventListener('keyup', playOnFocus);
  function makeDraggable(elem) {
    const audio = elem.previousElementSibling;
    elem.onpointerdown = function (event) {
      elem.classList.add("draggingImg");
      const shiftX = event.clientX - elem.getBoundingClientRect().left;
      const shiftY = event.clientY - elem.getBoundingClientRect().top;
      elem.style.position = "absolute";
      elem.style.zIndex = 1000;
      elem.style.width = 3 + "%";
      audio.style = elem.style;
      document.body.append(audio, elem);
      moveAt(event.pageX, event.pageY);
      function moveAt(pageX, pageY) {
        elem.style.left = pageX - shiftX + "px";
        elem.style.top = pageY - shiftY + "px";
        audio.style = elem.style;
      }
      function onMouseMove(event) {
        moveAt(event.pageX, event.pageY);
      }
      document.addEventListener("mousemove", onMouseMove);
      elem.onpointerup = function () {
        elem.classList.remove("draggingImg");
        elem.classList.add("draggedImg");
        document.removeEventListener("mousemove", onMouseMove);
        elem.onpointerup = null;
      };
    };
    elem.ondragstart = () => false;
    elem.ondragend = () => elem.onpointerdown = null;
    elem.onpointerover = () => audio.play();
    elem.onpointerout = () => audio.currentTime = 0;
    elem.oncontextmenu = function () {
      effects.append(audio, elem);
      elem.classList.remove("draggedImg");
      elem.style.position = "";
      elem.onpointerup = null;
    };
  }

  // Dragged image proximity checker.
  // Used for switching cursor to DJ Spinhand lg when within 40px.

  function proximityCheck(event) {
    const [x, y] = [event.clientX, event.clientY];
    const element = document.elementFromPoint(x, y);
    const elemLeft = document.elementFromPoint(x - 40, y);
    const elemLeftDown = document.elementFromPoint(x - 40, y - 40);
    const elemLeftUp = document.elementFromPoint(x - 40, y + 40);
    const elemRight = document.elementFromPoint(x + 40, y);
    const elemRightDown = document.elementFromPoint(x + 40, y - 40);
    const elemRightUp = document.elementFromPoint(x + 40, y + 40);
    const elemUp = document.elementFromPoint(x, y - 40);
    const elemDown = document.elementFromPoint(x, y + 40);
    const dirs = [element, elemLeft, elemLeftDown, elemLeftUp, elemRight, elemRightDown, elemRightUp, elemUp, elemDown];
    const nearby = dirs.find(dir => dir.classList.contains("draggedImg"));
    if (nearby) {
      stage.classList.add("near-dragged");
    } else {
      stage.classList.remove("near-dragged");
    }
  }
  function connectProxCheck() {
    let connected = false;
    if (document.querySelector(".draggedImg")) {
      document.addEventListener("pointermove", proximityCheck);
      connected = true;
    } else {
      if (connected) {
        document.removeEventListener("pointermove", proximityCheck);
        connected = false;
      }
    }
  }
  document.addEventListener("pointermove", connectProxCheck);
}

// Shuffle effect icons, along with corresponding sounds

function shuffleEffects() {
  function zip(arr1, arr2) {
    let zipped = [];
    if (arr1.length !== arr2.length) return;
    for (let i = 0; i < arr1.length; i++) {
      zipped.push([arr1[i], arr2[i]]);
    }
    return zipped;
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
    return arr;
  }
  function shuffEfx() {
    const sounds = effects.querySelectorAll("audio");
    const images = effects.querySelectorAll("img");
    const zipped = zip(sounds, images);
    const shuffled = shuffle(zip(sounds, images));
    for (let i = 0; i < zipped.length; i++) {
      const [aud, img] = [zipped[i][0], zipped[i][1]];
      const [subAud, subImg] = [shuffled[i][0], shuffled[i][1]];
      aud.replaceWith(subAud.cloneNode());
      img.replaceWith(subImg.cloneNode());
    }
    for (let j = 0; j < images.length; j++) {
      const img = effects.querySelectorAll("img")[j];
      setTimeout(() => (0,_animation__WEBPACK_IMPORTED_MODULE_0__.setZoom)(img, 500, 100, 1, "forwards", 1), j * 20);
    }
  }
  function preWave() {
    const images = effects.querySelectorAll("img");
    for (let i = images.length - 1; i >= 0; i--) {
      setTimeout(() => (0,_animation__WEBPACK_IMPORTED_MODULE_0__.setZoom)(images[i], 500, -200, 1, "backwards", 1), (images.length - i) * 10);
    }
  }
  preWave();
  setTimeout(() => shuffEfx(), 1500);
}

/***/ },

/***/ "./src/scripts/game.js"
/*!*****************************!*\
  !*** ./src/scripts/game.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   endGame: () => (/* binding */ endGame),
/* harmony export */   restoreBoard: () => (/* binding */ restoreBoard),
/* harmony export */   startGame: () => (/* binding */ startGame)
/* harmony export */ });
/* harmony import */ var _canvas__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./canvas */ "./src/scripts/canvas.js");
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./util */ "./src/scripts/util.js");


function lowerVolume(...soundArgs) {
  for (let sound of soundArgs) sound.volume = 0.3;
}
const mediaSources = new WeakMap();
// One live game per song, so pause/resume reuse it instead of creating a new frame.
const sessions = new WeakMap();
// Puts cleared sounds back on the board. Kept after teardown so endGame can
// call it once it has counted the remaining icons.
const restorers = new WeakMap();
function restoreBoard(song) {
  const restore = restorers.get(song);
  if (restore) {
    restorers.delete(song);
    restore();
  }
}
function startGame(song, sounds, effects, ctx, images, trippleImages) {
  const existing = sessions.get(song);
  if (existing) {
    existing.paused = false;
    return;
  }
  const session = {
    paused: false,
    cleared: []
  };
  sessions.set(song, session);

  // Board order at game start, used to put cleared sounds back where they were.
  const boardOrder = Array.from(effects.children);
  restorers.set(song, () => {
    const cleared = new Set(session.cleared);
    boardOrder.forEach((node, i) => {
      if (!cleared.has(node) || node.isConnected) return;
      let prev = null;
      for (let j = i - 1; j >= 0; j--) {
        if (boardOrder[j].parentNode === effects) {
          prev = boardOrder[j];
          break;
        }
      }
      if (prev) prev.after(node);else effects.prepend(node);
      if (node.tagName === "IMG") {
        node.classList.remove("imageMatch", "imageNoMatch");
      }
    });
    session.cleared = [];
  });

  // Browsers create AudioContexts suspended until a user gesture; a suspended
  // context silences any media element routed through it.
  if (ctx.state === "suspended") ctx.resume();
  lowerVolume(...sounds);
  effects.classList.add("playing");
  const pic1 = document.createElement("img");
  const pic2 = document.createElement("img");
  const pic3 = document.createElement("img");
  const frame = (0,_util__WEBPACK_IMPORTED_MODULE_1__.makeFrame)(effects, pic1, pic2, pic3);
  const score = (0,_util__WEBPACK_IMPORTED_MODULE_1__.makeScore)(effects);
  score.innerHTML = "Sounds Cleared: 0";
  let canvas = (0,_canvas__WEBPACK_IMPORTED_MODULE_0__.createCanvas)(effects, 'beforebegin');
  let canvasCtx = canvas.getContext("2d");
  let hue, opacity;

  // An <audio> element can only be wrapped in a source node once.
  let audioSrc = mediaSources.get(song);
  if (!audioSrc) {
    audioSrc = ctx.createMediaElementSource(song);
    mediaSources.set(song, audioSrc);
  }
  audioSrc.connect(ctx.destination);
  let processor = ctx.createScriptProcessor(1024);
  let analyser = ctx.createAnalyser();
  processor.connect(ctx.destination);
  analyser.connect(processor);
  analyser.smoothingTimeConstant = 0.1;
  analyser.fftSize = 512;
  audioSrc.connect(analyser);
  processor.addEventListener("audioprocess", matchFrame);
  let scrolled = false;
  function teardown() {
    processor.removeEventListener("audioprocess", matchFrame);
    try {
      audioSrc.disconnect(analyser);
    } catch (e) {}
    analyser.disconnect();
    processor.disconnect();
    sessions.delete(song);
    song.removeEventListener("pause", onPause);
    song.removeEventListener("ended", onEnded);
    song.removeEventListener("gamestop", onStop);
  }
  function onPause() {
    session.paused = true;
  }
  function onEnded() {
    teardown();
    setTimeout(() => score.remove(), 3000);
  }
  function onStop() {
    teardown();
    frame.remove();
    canvas.remove();
    score.remove();
    effects.classList.remove("playing");
    images.forEach(image => {
      image.onmouseenter = null;
      image.classList.remove("imageMatch", "imageNoMatch");
    });
    restoreBoard(song);
  }
  song.addEventListener("pause", onPause);
  song.addEventListener("ended", onEnded);
  song.addEventListener("gamestop", onStop);
  function matchFrame() {
    if (session.paused) return;
    if (!scrolled) {
      effects.scrollIntoView();
      scrolled = true;
    }
    hue = (0,_util__WEBPACK_IMPORTED_MODULE_1__.randInRange)(1, 360);
    opacity = Math.random().toFixed(1);
    let data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);
    (0,_canvas__WEBPACK_IMPORTED_MODULE_0__.updateCanvas)(canvas, canvasCtx, data, hue);
    let currentImages = effects.querySelectorAll("img");
    try {
      pic1.src = trippleImages[Math.floor(Math.random() * data[0])].src;
      pic2.src = currentImages[Math.round(Math.random() * 100)].src;
      pic3.src = trippleImages[data[0]].src;
      let iconsLeft = currentImages.length;
      const slots = [pic1.src, pic2.src, pic3.src];
      images.forEach(image => {
        image.classList.add("imageNoMatch");
        if (slots.includes(image.src)) {
          image.classList.remove("imageNoMatch");
          image.classList.add("imageMatch");
        } else {
          image.classList.add("imageNoMatch");
          image.classList.remove("imageMatch");
        }
        image.onmouseenter = function () {
          if (session.paused) return;
          if (slots.includes(image.src)) {
            session.cleared.push(image.previousElementSibling, image);
            image.previousElementSibling.remove();
            image.remove();
            // song.playbackRate -= 1.0;
            if (iconsLeft <= 60 && song.playbackRate >= 0.1) {
              if (song.playbackRate >= 0.8) {
                song.playbackRate = Number((song.playbackRate - 0.8).toFixed(1));
                // song.playbackRate -= 0.8;
              } else {
                song.playbackRate = Number((song.playbackRate - 0.1).toFixed(1));
                // song.playbackRate -= 0.1;
              }
            }
          } else {
            if (iconsLeft <= 60 && song.playbackRate <= 15.9) {
              song.playbackRate = Number((song.playbackRate + 0.1).toFixed(1));
              // song.playbackRate += 0.1;
            }
          }
          score.innerHTML = `Sounds Cleared: ${101 - iconsLeft}`;
        };
      });
    } catch (e) {
      return;
    }
  }
}

// function endEarly(song) {
//   song.volume -= 0.3;
//   song.playbackRate += 1;
//   setTimeout(() => (song.currentTime += timeRemaining(song) - 10), 2000);
// }

// const timeRemaining = (song) => song.duration - song.currentTime;

function endGame(effects, start, tracks, song) {
  document.getElementById("gameFrame").remove();
  document.getElementById('canvas').remove();
  let iconsLeft = effects.querySelectorAll("img").length;
  // Score is based on what was cleared; now refill the board for the next game.
  restoreBoard(song);
  const end = new Date();
  const diff = (end - start) / 1000;
  let bonus;
  const msg = document.createElement("h1");
  msg.className = "msg";
  tracks.insertAdjacentElement("afterend", msg);
  // console.log(`icons left: ${iconsLeft}`);

  if (iconsLeft <= 0) {
    bonus = Math.round(song.duration * diff * (100 - iconsLeft));
    msg.innerHTML = `The Wheel. Electricity. The Automobile. Flight. The Moonlanding. Computers. The Internet.<br/> 
           And now there's YOU, who brings one more entry onto the list of some of mankind’s greatest acheivements.<br/>
           YOU...who cleared ALL <strong>${100 - iconsLeft}</strong> sounds off the board, and <br/>
           YOU who racked up <strong>${bonus}</strong> bonus points in the process.`;
    msg.classList.add("msg100");
  } else if (iconsLeft <= 15) {
    bonus = Math.round((song.duration - diff) * (100 - iconsLeft));
    msg.innerHTML = `You cleared <strong>${100 - iconsLeft}</strong> sounds off the board
           like a true baw$$!!<br/> And as if that weren't enough, 
           you got <strong>${bonus}</strong> bonus points for waving your mouse extra maniacally...<br/>Don't let it get to your head now.`;
    msg.classList.add("msg85");
  } else if (iconsLeft <= 30) {
    bonus = Math.round(song.duration / diff * (100 - iconsLeft));
    msg.innerHTML = `You cleared <strong>${100 - iconsLeft}</strong> sounds off the board like a maybe soon to be baw$$, not bad.<br/> 
           You got <strong>${bonus}</strong> bonus points for efficiency.`;
    msg.classList.add("msg70");
  } else if (iconsLeft <= 50) {
    bonus = Math.round(song.duration - diff);
    msg.innerHTML = `You cleared <strong>${100 - iconsLeft}</strong> sound like a true average Joe, just enough to get by.<br/> 
           You get <strong>${bonus}</strong> bonus points for existing.`;
    msg.classList.add("msg50");
  } else if (iconsLeft <= 75) {
    bonus = Math.round(song.duration / diff);
    msg.innerHTML = `Hmm, you only cleared <strong>${100 - iconsLeft}</strong> sounds...
           You umm, got something on your mind?<br/> 
           eh it could be worse, at least you got a little pocket change.<br/>  
           Here, take these <strong>${bonus}</strong> bonus points and go buy yourself a soup or something.`;
    msg.classList.add("msg25");
  } else {
    bonus = Math.round(diff - song.duration - 10);
    msg.innerHTML = `Whoa whoa whoa...are you a bot? Maybe you saw a mouse and
           you had to go deal with that during the song? <br/> If not, then it might be time for
           some serious self-reflection and ask yourself, <br/> "how much longer do I want to be the
           person who only clears <strong>${100 - iconsLeft}</strong> sounds off the board"? <br/>
           Well here, take these  <strong>${bonus}</strong> bonus -- oh wait, no, it looks like you owe me points.`;
    msg.classList.add("msg0");
  }
  setTimeout(() => highScoreCheck(bonus), 2000);
  window.addEventListener("click", () => {
    msg.hidden = true;
  });
}
function highScoreCheck(num) {
  if (!localStorage.scores) localStorage.scores = '{"":0," ":0,"  ":0}';
  let scores = JSON.parse(localStorage.scores);
  let entries = Object.entries(scores);
  let i = 0;
  for (let [key, val] of entries) {
    if (num > val) {
      let name = prompt("Enter your name: ");
      name = dupCheck(name, scores);
      entries.splice(i, 0, [name, num]);
      if (entries.length > 3) entries.pop();
      scores = Object.fromEntries(entries);
      localStorage.scores = JSON.stringify(scores);
      break;
    }
    i++;
  }
  showHighScores();
  return localStorage.scores;
}
function dupCheck(name, obj) {
  if (name in obj) name = dupCheck(name + 0, obj);
  return name;
}
function showHighScores() {
  const highScores = document.querySelector(".highScores");
  const scoresPresent = Boolean(highScores);
  const scores = JSON.parse(localStorage.scores);
  const ul = document.createElement("ul");
  ul.className = "highScores";
  ul.innerHTML = '<h1 id="scoreHeader">High Scores</h1>';
  const pre = document.createElement("pre");
  pre.innerHTML = "x";
  ul.prepend(pre);
  pre.onclick = () => closeHighScores();
  for (let [name, score] of Object.entries(scores)) {
    if (name.trim()) {
      let li = document.createElement("li");
      li.innerHTML = `<b>${name.replace(/0/g, "")} </b>  ${score}`;
      ul.append(li);
    }
  }
  if (scoresPresent) highScores.remove();
  document.body.append(ul);
  function closeHighScores() {
    ul.classList.add("hs-minimized");
    ul.addEventListener("click", e => {
      if (!e.target.contains(pre)) {
        ul.classList.remove("hs-minimized");
      }
    });
  }
}
window.showHighScores = showHighScores;

/***/ },

/***/ "./src/scripts/keyboard.js"
/*!*********************************!*\
  !*** ./src/scripts/keyboard.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   activatePiano: () => (/* binding */ activatePiano)
/* harmony export */ });
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./util */ "./src/scripts/util.js");
/* harmony import */ var _keyboard_noteFreq__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./keyboard/noteFreq */ "./src/scripts/keyboard/noteFreq.js");


const activatePiano = audioCtx => {
  let oscillator, distortion, reverb, keyboard, kbContainer, pianoControls;
  function makePiano() {
    oscillator = makeOscillator(audioCtx);
    oscillator.start();
    keyboard = document.createElement("div"), kbContainer = document.createElement("div"), pianoControls = document.createElement("fieldset");
    (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(keyboard, {
      id: "keyboard",
      class: "keyboard"
    });
    (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(kbContainer, {
      id: "keyboardContainer",
      class: "kbc"
    });
    pianoControls.setAttribute("class", "pianoControls");
    for (const key of _keyboard_noteFreq__WEBPACK_IMPORTED_MODULE_1__.keys) {
      const span = document.createElement("span");
      span.id = key.note;
      span.dataset["freq"] = key.freq;
      if (key.note.includes("#")) {
        span.className = "sharp";
        (0,_util__WEBPACK_IMPORTED_MODULE_0__.runOnKeys)(() => setFreq(key.freq), 'ShiftLeft', `Key${key.note[0]}`, `Digit${key.note[2]}`);
      } else {
        span.className = "whole";
        span.classList.add(key.note[0]);
        (0,_util__WEBPACK_IMPORTED_MODULE_0__.runOnKeys)(() => setFreq(key.freq), `Key${key.note[0]}`, `Digit${key.note[1]}`);
      }
      span.classList.add(`note${key.note.slice(-1)}`);
      span.innerHTML = `${key.note.slice(0, -1)} <sub class=sub${key.note.slice(-1)} style="color: lightgrey;">${key.note.slice(-1)}</sub>`;
      span.addEventListener("mousedown", () => setFreq(key.freq));
      keyboard.append(span);
    }
    kbContainer.append(pianoControls, keyboard);
    const [distRange, reverbButtons] = [addDistortionRange(), addReverbButtons()];
    pianoControls.append(distRange, reverbButtons);
    document.body.append(kbContainer);
    document.addEventListener("keydown", e => {
      if (e.code === "KeyT") {
        if (!keyboard.classList.contains("keyboard-top")) {
          keyboard.classList.add("keyboard-top");
          kbContainer.classList.add("kbc-top");
          effects.classList.add("shifted");
          stage.insertBefore(keyboardContainer, effects);
        } else {
          keyboard.classList.remove("keyboard-top");
          kbContainer.classList.remove("kbc-top");
          effects.classList.remove("shifted");
          // stage.insertBefore(effects, keyboardContainer);
          stage.insertAdjacentElement("afterend", keyboardContainer);
          document.body.insertBefore(footer, keyboardContainer);
        }
      }
    });
    keyboard.addEventListener("mouseover", playWholes);
    document.addEventListener("mousemove", e => {
      if (kbContainer.contains(e.target)) return;
      oscillator.disconnect();
    });
    function setFreq(hz) {
      oscillator.frequency.setValueAtTime(hz, audioCtx.currentTime);
    }
    function playWholes(event) {
      const target = event.target;
      if (!target.classList.contains("whole")) return;
      setFreq(target.dataset["freq"]);
      connectOscillator();
    }
  }
  document.addEventListener("keydown", e => {
    if (e.code === "KeyP") {
      if (document.getElementById("keyboard")) return;
      makePiano();
    }
    if (e.code === "KeyQ") {
      hidePiano();
    }
  });
  function hidePiano() {
    if (kbContainer) {
      kbContainer.remove();
      oscillator.disconnect();
    }
  }
  function makeOscillator(audioCtx) {
    const oscillator = audioCtx.createOscillator();
    const sineTerms = new Float32Array([0, 0, 1, 0, 1]);
    const cosineTerms = new Float32Array(sineTerms.length);
    const customWave = audioCtx.createPeriodicWave(cosineTerms, sineTerms);
    oscillator.setPeriodicWave(customWave);
    return oscillator;
  }
  function connectOscillator() {
    const nodes = [audioCtx.destination, distortion, reverb];
    for (const node of nodes) oscillator.connect(node);
  }
  function makeDistortion(amt) {
    distortion = audioCtx.createWaveShaper();
    distortion.connect(audioCtx.destination);
    oscillator.connect(distortion);
    distortion.oversample = "4x";
    distortion.curve = makeDistortionCurve(amt);
    return distortion;
  }
  function makeDistortionCurve(amount) {
    let k = typeof amount === "number" ? amount : 50,
      n_samples = 44100,
      curve = new Float32Array(n_samples),
      deg = Math.PI / 180,
      i = 0,
      x;
    for (; i < n_samples; ++i) {
      x = i * 2 / n_samples - 1;
      curve[i] = (3 + k) * x * 20 * deg / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }
  function addDistortionRange() {
    const distRange = document.createElement("input");
    (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(distRange, {
      id: "distRange",
      type: "range",
      name: "distortion",
      min: 0,
      max: 1000,
      step: 1
    });
    distRange.oninput = () => {
      makeDistortion(distRange.value);
    };
    return (0,_util__WEBPACK_IMPORTED_MODULE_0__.addLabel)(distRange);
  }
  function addReverbButtons() {
    const reverbs = ["Bottle Hall", "Deep Space", "Going Home", "In The Silo", "Masonic Lodge", "Nice Drum Room", "On a Star", "Parking Garage", "Rays", "Vocal Duo"];
    const ul = document.createElement("ul");
    (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(ul, {
      id: "reverbButtons",
      class: "reverbButtons"
    });
    for (const reverb of reverbs) {
      const li = document.createElement("li");
      (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(li, {
        id: reverb.replace(/\s/g, ""),
        class: "reverb"
      });
      li.innerHTML = reverb;
      li.onclick = () => {
        connectReverb(reverb);
        markReverbSelected(li);
      };
      ul.append(li);
    }
    const fragment = document.createDocumentFragment();
    fragment.append(ul);
    ul.insertAdjacentHTML("beforebegin", '<h1 id="reverbTitle">Reverb</h1>');
    return fragment;
  }
  async function connectReverb(sound) {
    const reverbFolder = "https://stereo-fidelity.s3.amazonaws.com/reverb/";
    async function createReverb() {
      const convolver = audioCtx.createConvolver();
      const response = await fetch(`${_util__WEBPACK_IMPORTED_MODULE_0__.proxyUrl}${reverbFolder}${sound.replace(/\s/g, "+")}.wav`);
      const arrayBuffer = await response.arrayBuffer();
      convolver.buffer = await audioCtx.decodeAudioData(arrayBuffer);
      return convolver;
    }
    reverb = await createReverb();
    oscillator.connect(reverb);
    reverb.connect(audioCtx.destination);
  }
  function markReverbSelected(rev) {
    if (!document.getElementsByClassName("reverb")) return;
    const reverbs = document.getElementsByClassName("reverb");
    for (const reverb of reverbs) {
      if (reverb.classList.contains("selected")) {
        reverb.classList.remove("selected");
      }
    }
    rev.classList.add("selected");
  }
};

/***/ },

/***/ "./src/scripts/keyboard/noteFreq.js"
/*!******************************************!*\
  !*** ./src/scripts/keyboard/noteFreq.js ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   keys: () => (/* binding */ keys),
/* harmony export */   setFreq: () => (/* binding */ setFreq)
/* harmony export */ });
const noteFreq = [16.3516, 17.32391, 18.35405, 19.44544, 20.60172, 21.82676, 23.12465, 24.49971, 25.95654, 27.5, 29.13523509488062, 30.867706328507754, 32.70319566257483, 34.64782887210901, 36.70809598967595, 38.890872965260115, 41.20344461410874, 43.653528929125486, 46.2493028389543, 48.99942949771866, 51.91308719749314, 55, 58.27047018976124, 61.735412657015516, 65.40639, 69.29566, 73.41619, 77.78175, 82.40689, 87.30706, 92.49861, 97.99886, 103.8262, 110, 116.5409, 123.4708, 130.8128, 138.5913, 146.8324, 155.5635, 164.8138, 174.6141, 184.9972, 195.9977, 207.6523, 220, 233.0819, 246.9417, 261.6256, 277.1826, 293.6648, 311.127, 329.6276, 349.2282, 369.9944, 391.9954, 415.3047, 440, 466.1638, 493.8833, 523.2511, 554.3653, 587.3295, 622.254, 659.2551, 698.4565, 739.9888, 783.9909, 830.6094, 880, 932.3275, 987.7666, 1046.502, 1108.731, 1174.659, 1244.508, 1318.51, 1396.913, 1479.978, 1567.982, 1661.219, 1760, 1864.655, 1975.533, 2093.004522404789, 2217.4610478149766, 2349.3181433392606, 2489.0158697766474, 2637.0204553029594, 2793.825851464031, 2959.955381693075, 3135.963487853994, 3322.437580639561, 3520, 3729.3100921447194, 3951.066410048993, 4186.009044809578, 4434.922, 4698.636, 4978.032, 5274.041, 5587.652, 5919.911, 6271.927, 6644.875, 7040, 7458.62, 7902.133];
const notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const keys = noteFreq.map((freq, i) => {
  let key = {};
  key["note"] = notes[i % notes.length].concat(Math.floor(i / 12));
  key["freq"] = freq;
  return key;
});
const setFreq = (audioCtx, oscillator, hz) => {
  oscillator.frequency.setValueAtTime(hz, audioCtx.currentTime);
};

// export const playWholes = (event, playCtx, playOsc) => {
//   let target = event.target;
//   if (!target.classList.contains("whole")) return;
//   setFreq(playCtx, playOsc, target.dataset["freq"]);
// }

/***/ },

/***/ "./src/scripts/modal.js"
/*!******************************!*\
  !*** ./src/scripts/modal.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   toggleModal: () => (/* binding */ toggleModal)
/* harmony export */ });
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./animation */ "./src/scripts/animation.js");

function toggleModal() {
  const modal = document.getElementById("myModal");
  const [modalWrapper] = document.getElementsByClassName("modal-wrapper");
  const [modalContent] = document.getElementsByClassName("modal-content");
  const welcome = document.getElementById("welcome");
  const strong = modal.querySelectorAll("strong");
  const [close] = document.getElementsByClassName("close");
  const about = document.getElementById("about");
  const frame = document.getElementById("frameAppear");
  const match = document.getElementById("matchAppear");
  window.setMorph = _animation__WEBPACK_IMPORTED_MODULE_0__.setMorph;
  window.setZoom = _animation__WEBPACK_IMPORTED_MODULE_0__.setZoom;
  const morph = (0,_animation__WEBPACK_IMPORTED_MODULE_0__.setMorph)(modal);
  const zoomWrap = (0,_animation__WEBPACK_IMPORTED_MODULE_0__.setZoom)(modalWrapper, 20, -2);
  const zoomContent = (0,_animation__WEBPACK_IMPORTED_MODULE_0__.setZoom)(modalContent, 500, 25.5, 20);
  window.morphZoom = [morph, zoomWrap, zoomContent];
  function stopAnimations() {
    const animations = [morph, zoomWrap, zoomContent];
    for (let anim of animations) anim.cancel();
    const modalItems = [modal, modalWrapper, welcome, close, ...strong];
    for (let item of modalItems) item.classList.add("modal-freeze");
  }
  window.stopAnimations = stopAnimations;
  function playAnimations() {
    let animations = [morph, zoomWrap, zoomContent];
    // let animations = [morph, zoomContent];
    for (let anim of animations) anim.play();
  }
  let modalToggle = window.innerWidth > 450 ? _animation__WEBPACK_IMPORTED_MODULE_0__.diagonalZoom : _animation__WEBPACK_IMPORTED_MODULE_0__.mobileDiagonalZoom;
  window.onresize = () => {
    modalToggle = window.innerWidth > 450 ? _animation__WEBPACK_IMPORTED_MODULE_0__.diagonalZoom : _animation__WEBPACK_IMPORTED_MODULE_0__.mobileDiagonalZoom;
  };
  const modalView = {
    open() {
      modal.classList.remove("modal-hide");
      about.classList.remove("about-show");
      let openModal = modal.animate(modalToggle, _animation__WEBPACK_IMPORTED_MODULE_0__.diagonalTiming).reverse();
      modalContent.scrollTo(0, 0);
    },
    close() {
      let closeModal = modal.animate(modalToggle, _animation__WEBPACK_IMPORTED_MODULE_0__.diagonalTiming);
      closeModal.onfinish = () => {
        modal.classList.add("modal-hide");
        about.classList.add("about-show");
      };
    }
  };
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modalView.close();
    }
    if (event.code === "KeyH") {
      modalView.open();
    }
  });
  modal.onpointerover = stopAnimations;
  modal.onpointerout = function () {
    if (frame.paused && match.paused) {
      playAnimations();
      const modalItems = [modal, modalWrapper, welcome, close, ...strong];
      for (let item of modalItems) {
        item.classList.remove("modal-freeze");
      }
    }
  };
  window.onpointerdown = function (event) {
    let inModal = modal.contains(event.target);
    let inAbout = about.contains(event.target);
    if (!inModal && !inAbout) {
      modalView.close();
    }
  };
  close.onclick = function () {
    modalView.close();
  };
  about.onclick = function () {
    modalView.open();
  };
  const freestyle = {
    title: "<h2 class='freestyle-header'>FREESTYLE MODE</h2>",
    drag: "<strong>Drag</strong> icons anywhere off the board to isolate your favorite sounds.",
    rClick: "<strong>Right-Click</strong> dragged icon to send it back to the board.",
    optZ: "Press <strong>OPTION/ALT + Z</strong> to show secret playlist (these songs will not trigger a game start).",
    keyboard: "<h2 class='freestyle-header'>OTHER KEYBOARD TRICKS</h2>",
    shuffle: "Press <strong>R</strong> to Shuffle Effects!",
    modal: "Press <strong>H</strong> to Show, <strong>ESC</strong> to Hide Instructions",
    piano: "Press <strong>P</strong> for a 🎹 PIANO 🎹...<strong>Q</strong> to hide it and <strong>T</strong> to move it."
  };
  function addFreestyle() {
    let items = Object.values(freestyle);
    let ul = document.createElement("ul");
    ul.classList.add("instructions", "freestyle-wrap");
    for (let item of items) {
      let li = document.createElement("li");
      li.className = "freestyle";
      li.innerHTML = item;
      ul.appendChild(li);
    }
    modalContent.insertBefore(ul, close);
  }
  modalContent.onscroll = () => {
    addFreestyle();
    modalContent.onscroll = null;
  };
  frame.ontimeupdate = () => {
    if (frame.currentTime > 3 && frame.currentTime < 5) {
      frame.classList.add("frame-zoom");
    } else {
      frame.classList.remove("frame-zoom");
    }
  };
  const videos = document.getElementsByClassName("frame-still");
  for (let video of videos) {
    video.onplay = () => viewFrameVideo(video);
    video.onended = () => endFrameVideo(video);
  }
  function viewFrameVideo(ele) {
    ele.classList.add("frame-view");
    modal.classList.add("modal-freeze");
    modalWrapper.classList.add("modal-freeze");
  }
  function endFrameVideo(ele) {
    ele.classList.remove("frame-view");
  }
}

/***/ },

/***/ "./src/scripts/performance.js"
/*!************************************!*\
  !*** ./src/scripts/performance.js ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function getPerformance() {
  const times = [];
  document.addEventListener("readystatechange", function () {
    // console.log(`Performance: ${performance.now()}`);
    const timestamp = Date.now();
    times.push(timestamp);
    if (document.readyState == "complete") {
      const diff = times[1] - times[0];
      console.log(`loaded in ${diff / 1000} seconds`);
    }
  });
  window.onunload = function () {
    document.removeEventListener("DOMContentLoaded", main);
  };
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getPerformance);

/***/ },

/***/ "./src/scripts/playlist.js"
/*!*********************************!*\
  !*** ./src/scripts/playlist.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addMoreTracks: () => (/* binding */ addMoreTracks),
/* harmony export */   toggleSecretPlaylist: () => (/* binding */ toggleSecretPlaylist)
/* harmony export */ });
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./util */ "./src/scripts/util.js");
/* harmony import */ var _game__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./game */ "./src/scripts/game.js");
/* harmony import */ var _animation__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./animation */ "./src/scripts/animation.js");



// import { displayTime } from "./util";

function addMoreTracks(tracks) {
  const url = "https://denizen-confidant-seeds.s3.amazonaws.com/songs/";
  const songs = ["Millenium Bug", "404", "Atmosphere", "On Off", "Breaking The Habit (Linkin Park Cover)", "LIVID", "The Drop", "Zombie (Gammer Flip)"];
  const links = songs.map(song => `${_util__WEBPACK_IMPORTED_MODULE_0__.proxyUrl}${url}${song.replace(/\s/g, "+")}.mp3`);
  function createSongs() {
    links.forEach((link, i) => {
      const article = document.createElement("article");
      article.className = "track";
      // article.classList.add("addedTrack");

      const songTitle = makeSongTitle(songs[i]);
      const song = makeSong(link, songs[i]);
      const controls = makeControls(song);
      article.append(songTitle, song, controls);
      tracks.appendChild(article);
      const [sounds, images] = [document.querySelectorAll(".effects audio"), document.querySelectorAll(".effects img")];
      song.addEventListener("play", () => {
        (0,_animation__WEBPACK_IMPORTED_MODULE_2__.scrollSong)(songTitle, Math.round(song.duration / 20), song);
        (0,_util__WEBPACK_IMPORTED_MODULE_0__.displayTime)(song, songTitle);
        if (document.getElementById("freestyle").checked) return;
        const start = Date.now();
        (0,_game__WEBPACK_IMPORTED_MODULE_1__.startGame)(song, sounds, document.querySelector(".effects"), ctx, images, [...images, ...images, ...images]);
        song.onended = () => {
          (0,_game__WEBPACK_IMPORTED_MODULE_1__.endGame)(document.querySelector(".effects"), start, tracks.parentElement, song);
        };
      });
    });
  }
  function makeControls(song) {
    const ctrl = document.createElement("div");
    ctrl.className = "playerControls";
    const buttons = {
      play: {
        src: "dist/images/play-button.png",
        action: () => song.play()
      },
      pause: {
        src: "dist/images/pause-button.png",
        action: () => song.pause()
      },
      stop: {
        src: "dist/images/stop-button.png",
        action: () => (0,_util__WEBPACK_IMPORTED_MODULE_0__.stopSong)(song)
      },
      rewind: {
        src: "dist/images/rewind.png",
        action: () => song.currentTime -= 5
      },
      forward: {
        src: "dist/images/forward.png",
        action: () => song.currentTime += 5
      }
    };
    for (const btn in buttons) {
      const img = document.createElement("img");
      img.id = btn;
      img.src = buttons[btn].src;
      img.onclick = buttons[btn].action;
      ctrl.append(img);
    }
    const sliders = () => {
      const fieldset = document.createElement("fieldset");
      fieldset.className = "slider-hold";
      const hr = document.createElement("hr");
      const volume = document.createElement("input");
      const tempo = document.createElement("input");
      volume.type = tempo.type = "range";
      (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(volume, {
        id: "volume-slider",
        title: "Volume",
        min: "0",
        max: "1",
        step: "0.1",
        value: "0.5"
      });
      (0,_util__WEBPACK_IMPORTED_MODULE_0__.setAttributes)(tempo, {
        id: "tempo-slider",
        title: "Tempo",
        min: "0.1",
        max: "2",
        step: "0.1",
        value: "1"
      });
      volume.oninput = () => song.volume = volume.value;
      tempo.oninput = () => song.playbackRate = tempo.value;
      fieldset.append(volume, hr, tempo);
      return fieldset;
    };
    ctrl.append(sliders());
    return ctrl;
  }
  function makeSong(url = "", song = "") {
    const audio = document.createElement("audio");
    audio.src = url;
    audio.id = song.split(" ")[0].toLowerCase();
    // console.log(totalTime(audio));
    // console.dir(audio);
    audio.crossOrigin = "";
    return audio;
  }
  function makeSongTitle(song) {
    const span = document.createElement("span");
    span.innerHTML = song.replace(/\(.*\)/, "").trim();
    span.className = "songTitle";
    return span;
  }
  tracks.onscroll = () => {
    createSongs();
    tracks.onscroll = null;
  };
}
function totalTime(song) {
  const mins = Math.trunc(song.duration / 60);
  let secs = Math.trunc(60 * (song.duration / 60 % mins));
  secs = secs < 10 ? `0${secs}` : secs;
  return `${mins}:${secs}`;
}
function toggleSecretPlaylist() {
  const playlist = document.getElementById("playlist");
  playlist.hidden = true;
  document.addEventListener("keydown", function (event) {
    if (event.code === "KeyZ" && event.altKey) {
      playlist.hidden = !playlist.hidden;
    }
  });
}

// async function playExternalAudio(path) {
//   const audio = new Audio(path);
//   audio.type = "audio/mp3";

//   try {
//     await audio.play();
//     console.log("Playing...");
//   } catch (err) {
//     console.log(`Failed to play...${err}`);
//   }
// }

/***/ },

/***/ "./src/scripts/util.js"
/*!*****************************!*\
  !*** ./src/scripts/util.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   addLabel: () => (/* binding */ addLabel),
/* harmony export */   churchReverb: () => (/* binding */ churchReverb),
/* harmony export */   compress: () => (/* binding */ compress),
/* harmony export */   displayTime: () => (/* binding */ displayTime),
/* harmony export */   makeFrame: () => (/* binding */ makeFrame),
/* harmony export */   makeScore: () => (/* binding */ makeScore),
/* harmony export */   proxyUrl: () => (/* binding */ proxyUrl),
/* harmony export */   randInRange: () => (/* binding */ randInRange),
/* harmony export */   runOnKeys: () => (/* binding */ runOnKeys),
/* harmony export */   setAttributes: () => (/* binding */ setAttributes),
/* harmony export */   stopSong: () => (/* binding */ stopSong),
/* harmony export */   timeRemaining: () => (/* binding */ timeRemaining)
/* harmony export */ });
const setAttributes = (ele, attrs) => {
  for (const key in attrs) ele.setAttribute(key, attrs[key]);
};
window.setAttributes = setAttributes;
const randInRange = (min, max) => Math.floor(Math.random() * (max - min) + min);
const proxyUrl = "https://cors-anywhere.herokuapp.com/";
window.proxyUrl = proxyUrl;
const churchReverb = "https://www.dropbox.com/home/IMreverbs?preview=St+Nicolaes+Church.wav";
window.churchReverb = churchReverb;
const timeRemaining = song => {
  const mins = Math.trunc((song.duration - song.currentTime) / 60);
  let secs = mins >= 1 ? Math.trunc(60 * ((song.duration - song.currentTime) / 60 % mins)) : Math.trunc(song.duration - song.currentTime);
  secs = secs < 10 ? `0${secs}` : secs;
  return `${mins}:${secs}`;
};
const displayTime = (song, songTitle) => {
  // Resuming after a pause reuses the existing time element and listeners.
  if (songTitle.querySelector("time")) return;
  const time = document.createElement("time");
  time.innerHTML = timeRemaining(song);
  songTitle.append(time);
  songTitle.classList.add("songPlaying");
  song.ontimeupdate = () => {
    time.innerHTML = timeRemaining(song);
  };
  const clear = () => {
    time.remove();
    songTitle.classList.remove("songPlaying");
    song.removeEventListener("ended", clear);
    song.removeEventListener("gamestop", clear);
  };
  song.addEventListener("ended", clear);
  song.addEventListener("gamestop", clear);
};

// Stops a song, resets it to the start, and tells listeners (game, timer) to clean up.
const stopSong = song => {
  song.pause();
  song.currentTime = 0;
  song.dispatchEvent(new Event("gamestop"));
};
window.stopSong = stopSong;
const makeFrame = (el, ...pics) => {
  const frame = document.createElement("aside");
  frame.id = "gameFrame";
  for (const pic of pics) {
    pic.classList.add("framePic");
    frame.appendChild(pic);
  }
  el.insertAdjacentElement("beforebegin", frame);
  return frame;
};
const makeScore = el => {
  const score = document.createElement("h1");
  score.id = "score";
  el.insertAdjacentElement("beforeend", score);
  return score;
};
function addLabel(ele) {
  const label = document.createElement("label");
  label.htmlFor = label.id = ele.name;
  label.innerHTML = ele.name + "</br>";
  label.append(ele);
  return label;
}
window.addLabel = addLabel;
function compress(audioCtx, source) {
  const compressor = audioCtx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-50, audioCtx.currentTime);
  compressor.knee.setValueAtTime(40, audioCtx.currentTime);
  compressor.ratio.setValueAtTime(12, audioCtx.currentTime);
  compressor.attack.setValueAtTime(0, audioCtx.currentTime);
  compressor.release.setValueAtTime(0.25, audioCtx.currentTime);
  compressor.connect(audioCtx.destination);
  source.connect(compressor);
}
window.compress = compress;
function runOnKeys(func, ...codes) {
  const pressed = new Set();
  document.addEventListener("keydown", event => {
    pressed.add(event.code);
    for (const code of codes) {
      if (!pressed.has(code)) {
        return;
      }
    }
    pressed.clear();
    func();
  });
  document.addEventListener("keyup", event => {
    pressed.delete(event.code);
  });
}
window.runOnKeys = runOnKeys;
// const audio = "dist/sounds/2448.mp3";
// const constraints = { audio: true, video: { width: 1280, height: 720 } };

// navigator.mediaDevices
//   .getUserMedia(constraints)
//   .then((mediaStream) => {
//     const video = document.createElement(video);
//     document.body.append(video);
//     video.srcObject = mediaStream;
//     video.onloadedmetadata = () => video.play();
//   })
//   .catch((err) => console.log(err));

/***/ },

/***/ "./src/styles/effects.scss"
/*!*********************************!*\
  !*** ./src/styles/effects.scss ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/index.scss"
/*!*******************************!*\
  !*** ./src/styles/index.scss ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/inputSlider.scss"
/*!*************************************!*\
  !*** ./src/styles/inputSlider.scss ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/keyboard.scss"
/*!**********************************!*\
  !*** ./src/styles/keyboard.scss ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/mediaQueries.scss"
/*!**************************************!*\
  !*** ./src/styles/mediaQueries.scss ***!
  \**************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/modal.scss"
/*!*******************************!*\
  !*** ./src/styles/modal.scss ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/styles/tracks.scss"
/*!********************************!*\
  !*** ./src/styles/tracks.scss ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _styles_index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./styles/index.scss */ "./src/styles/index.scss");
/* harmony import */ var _styles_effects_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styles/effects.scss */ "./src/styles/effects.scss");
/* harmony import */ var _styles_mediaQueries_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./styles/mediaQueries.scss */ "./src/styles/mediaQueries.scss");
/* harmony import */ var _styles_inputSlider_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./styles/inputSlider.scss */ "./src/styles/inputSlider.scss");
/* harmony import */ var _styles_modal_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./styles/modal.scss */ "./src/styles/modal.scss");
/* harmony import */ var _styles_tracks_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./styles/tracks.scss */ "./src/styles/tracks.scss");
/* harmony import */ var _styles_keyboard_scss__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./styles/keyboard.scss */ "./src/styles/keyboard.scss");
/* harmony import */ var _scripts_modal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./scripts/modal */ "./src/scripts/modal.js");
/* harmony import */ var _scripts_backgrounds__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./scripts/backgrounds */ "./src/scripts/backgrounds.js");
/* harmony import */ var _scripts_effects__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./scripts/effects */ "./src/scripts/effects.js");
/* harmony import */ var _scripts_game__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./scripts/game */ "./src/scripts/game.js");
/* harmony import */ var _scripts_performance__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./scripts/performance */ "./src/scripts/performance.js");
/* harmony import */ var _scripts_playlist__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./scripts/playlist */ "./src/scripts/playlist.js");
/* harmony import */ var _scripts_animation__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./scripts/animation */ "./src/scripts/animation.js");
/* harmony import */ var _scripts_util__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./scripts/util */ "./src/scripts/util.js");
/* harmony import */ var _scripts_keyboard__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./scripts/keyboard */ "./src/scripts/keyboard.js");
















// import { activatePiano } from "./scripts/keyboard/keyboard";

window.addEventListener("DOMContentLoaded", main);
async function main() {
  (0,_scripts_modal__WEBPACK_IMPORTED_MODULE_7__.toggleModal)();
  (0,_scripts_playlist__WEBPACK_IMPORTED_MODULE_12__.toggleSecretPlaylist)();
  (0,_scripts_backgrounds__WEBPACK_IMPORTED_MODULE_8__["default"])();
  (0,_scripts_effects__WEBPACK_IMPORTED_MODULE_9__.activateEffects)();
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
  (0,_scripts_keyboard__WEBPACK_IMPORTED_MODULE_15__.activatePiano)(ctx);
  document.addEventListener("keydown", e => {
    if (e.code === "KeyR") {
      (0,_scripts_effects__WEBPACK_IMPORTED_MODULE_9__.shuffleEffects)();
      sounds = effects.querySelectorAll("audio");
      images = effects.querySelectorAll("img");
    }
  });
  (0,_scripts_playlist__WEBPACK_IMPORTED_MODULE_12__.addMoreTracks)(tracks.firstElementChild, ctx);

  // Starting a song ends any other song's game (playing or paused).
  // "play" doesn't bubble, so listen in the capture phase; this also runs
  // before the new song's own play handler starts its game.
  document.addEventListener("play", e => {
    // Ignore effect sounds on the board; only songs in the tracks list count.
    if (!tracks.contains(e.target)) return;
    tracks.querySelectorAll("audio").forEach(other => {
      if (other !== e.target && (!other.paused || other.currentTime > 0)) {
        (0,_scripts_util__WEBPACK_IMPORTED_MODULE_14__.stopSong)(other);
      }
    });
  }, true);
  songs.forEach(song => {
    let songTitle = song.nextElementSibling;
    song.onplay = function () {
      (0,_scripts_animation__WEBPACK_IMPORTED_MODULE_13__.scrollSong)(songTitle, Math.round(song.duration / 20), song);
      (0,_scripts_util__WEBPACK_IMPORTED_MODULE_14__.displayTime)(song, songTitle);
      if (freestyle.checked) return;
      const start = new Date();
      (0,_scripts_game__WEBPACK_IMPORTED_MODULE_10__.startGame)(song, sounds, effects, ctx, effects.querySelectorAll("img"), trippleImages);
      song.onended = () => {
        (0,_scripts_game__WEBPACK_IMPORTED_MODULE_10__.endGame)(effects, start, tracks, song);
      };
    };
  });
  window.addEventListener("unhandledrejection", e => {
    e.preventDefault();
  });
}
;(0,_scripts_performance__WEBPACK_IMPORTED_MODULE_11__["default"])();
})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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LENBQUN5QyxPQUFPLEVBQUU7TUFDdkIsTUFBTXpMLEtBQUssR0FBRyxJQUFJRyxJQUFJLENBQUMsQ0FBQztNQUV4QjdELHlEQUFTLENBQ1AzSyxJQUFJLEVBQ0ptSixNQUFNLEVBQ04vRCxPQUFPLEVBQ1ByQixHQUFHLEVBQ0hxQixPQUFPLENBQUNnRSxnQkFBZ0IsQ0FBQyxLQUFLLENBQUMsRUFDL0J3QixhQUNGLENBQUM7TUFFRDVLLElBQUksQ0FBQ3FZLE9BQU8sR0FBRyxNQUFNO1FBQ25CakssdURBQU8sQ0FBQ2hKLE9BQU8sRUFBRWlKLEtBQUssRUFBRUMsTUFBTSxFQUFFdE8sSUFBSSxDQUFDO01BQ3ZDLENBQUM7SUFDSCxDQUFDO0VBQ0gsQ0FBQyxDQUFDO0VBRUZ5RCxNQUFNLENBQUM1QyxnQkFBZ0IsQ0FBQyxvQkFBb0IsRUFBR3dELENBQUMsSUFBSztJQUNuREEsQ0FBQyxDQUFDOFksY0FBYyxDQUFDLENBQUM7RUFDcEIsQ0FBQyxDQUFDO0FBQ0o7QUFFQTVFLGtFQUFjLENBQUMsQ0FBQyxDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc2NyaXB0cy9hbmltYXRpb24uanMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc2NyaXB0cy9iYWNrZ3JvdW5kcy5qcyIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9zY3JpcHRzL2NhbnZhcy5qcyIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9zY3JpcHRzL2VmZmVjdHMuanMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc2NyaXB0cy9nYW1lLmpzIiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5Ly4vc3JjL3NjcmlwdHMva2V5Ym9hcmQuanMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc2NyaXB0cy9rZXlib2FyZC9ub3RlRnJlcS5qcyIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9zY3JpcHRzL21vZGFsLmpzIiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5Ly4vc3JjL3NjcmlwdHMvcGVyZm9ybWFuY2UuanMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc2NyaXB0cy9wbGF5bGlzdC5qcyIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9zY3JpcHRzL3V0aWwuanMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc3R5bGVzL2VmZmVjdHMuc2Nzcz82ODI0Iiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5Ly4vc3JjL3N0eWxlcy9pbmRleC5zY3NzPzcwODMiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc3R5bGVzL2lucHV0U2xpZGVyLnNjc3M/NzA2ZiIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9zdHlsZXMva2V5Ym9hcmQuc2Nzcz80MGFmIiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5Ly4vc3JjL3N0eWxlcy9tZWRpYVF1ZXJpZXMuc2Nzcz9mMGRmIiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5Ly4vc3JjL3N0eWxlcy9tb2RhbC5zY3NzPzM5ODIiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvLi9zcmMvc3R5bGVzL3RyYWNrcy5zY3NzPzNhNGYiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3N0ZXJlb2ZpZGVsaXR5L3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vc3RlcmVvZmlkZWxpdHkvd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9zdGVyZW9maWRlbGl0eS8uL3NyYy9pbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBjb2xvck1vcnBoID0gW1xuICB7XG4gICAgZmlsdGVyOiBcImh1ZS1yb3RhdGUoMGRlZykgZHJvcC1zaGFkb3coMnB4IDRweCA2cHggY3VycmVudENvbG9yKVwiLFxuICAgIHRyYW5zZm9ybTogXCJzY2FsZTNkKDEsIDEsIDEpXCIsXG4gIH0sXG4gIHtcbiAgICBmaWx0ZXI6XG4gICAgICBcImh1ZS1yb3RhdGUoOTBkZWcpIGRyb3Atc2hhZG93KDJweCA0cHggN3B4IGN1cnJlbnRDb2xvcikgc2F0dXJhdGUoMSlcIixcbiAgICB0cmFuc2Zvcm06IFwic2NhbGUzZCgxLjA1LCAxLjA1LCAxLjA1KVwiLFxuICB9LFxuICB7XG4gICAgZmlsdGVyOlxuICAgICAgXCJodWUtcm90YXRlKDE4MGRlZykgZHJvcC1zaGFkb3coMnB4IDRweCA4cHggY3VycmVudENvbG9yKSBzYXR1cmF0ZSgxLjUpXCIsXG4gICAgdHJhbnNmb3JtOiBcInNjYWxlM2QoMS4xLCAxLjEsIDEuMSlcIixcbiAgfSxcbiAge1xuICAgIGZpbHRlcjpcbiAgICAgIFwiaHVlLXJvdGF0ZSgyNzBkZWcpIGRyb3Atc2hhZG93KDJweCA0cHggN3B4IGN1cnJlbnRDb2xvcikgc2F0dXJhdGUoMSlcIixcbiAgICB0cmFuc2Zvcm06IFwic2NhbGUzZCgxLjA1LCAxLjA1LCAxLjA1KVwiLFxuICB9LFxuICB7XG4gICAgZmlsdGVyOiBcImh1ZS1yb3RhdGUoMzYwZGVnKSBkcm9wLXNoYWRvdygycHggNHB4IDZweCBjdXJyZW50Q29sb3IpXCIsXG4gICAgdHJhbnNmb3JtOiBcInNjYWxlM2QoMSwgMSwgMSlcIixcbiAgfSxcbl07XG5cbmNvbnN0IG1vcnBoVGltaW5nID0ge1xuICBkdXJhdGlvbjogMjAwMDAsXG4gIGl0ZXJhdGlvbnM6IEluZmluaXR5LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHNldE1vcnBoKC4uLmVsZW1lbnRzKSB7XG4gIGZvciAobGV0IGVsZSBvZiBlbGVtZW50cykge1xuICAgIHJldHVybiBlbGUuYW5pbWF0ZShjb2xvck1vcnBoLCBtb3JwaFRpbWluZyk7XG4gIH1cbn1cblxuXG5leHBvcnQgZnVuY3Rpb24gc2V0Wm9vbShlbGUsIHBlcnMsIHRyYW5aLCBkdXIgPSAxMCwgZmlsbCA9IFwiZm9yd2FyZHNcIiwgaXRlcmF0aW9ucyA9IEluZmluaXR5KSB7XG4gIHJldHVybiBlbGUuYW5pbWF0ZShcbiAgICBbXG4gICAgICB7XG4gICAgICAgIHRyYW5zZm9ybTogYHBlcnNwZWN0aXZlKCR7cGVycyAqICgxNSAvIDEwMCl9cHgpIHRyYW5zbGF0ZVooJHtcbiAgICAgICAgICB0cmFuWiAqIDAuMjVcbiAgICAgICAgfXB4KWAsXG4gICAgICB9LFxuICAgICAgeyB0cmFuc2Zvcm06IGBwZXJzcGVjdGl2ZSgke3BlcnN9cHgpIHRyYW5zbGF0ZVooJHt0cmFuWiArIDF9cHgpYCB9LFxuICAgICAgeyB0cmFuc2Zvcm06IGBwZXJzcGVjdGl2ZSgke3BlcnN9cHgpIHRyYW5zbGF0ZVooJHt0cmFuWn1weClgIH0sXG4gICAgICB7IHRyYW5zZm9ybTogYHBlcnNwZWN0aXZlKCR7cGVyc31weCkgdHJhbnNsYXRlWigke3RyYW5aICsgMX1weClgIH0sXG4gICAgICB7XG4gICAgICAgIHRyYW5zZm9ybTogYHBlcnNwZWN0aXZlKCR7cGVycyAqICgxNSAvIDEwMCl9cHgpIHRyYW5zbGF0ZVooJHtcbiAgICAgICAgICB0cmFuWiAqIDAuMjVcbiAgICAgICAgfXB4KWAsXG4gICAgICB9LFxuICAgIF0sXG4gICAge1xuICAgICAgZHVyYXRpb246IGR1ciAqIDEwMDAsXG4gICAgICBpdGVyYXRpb25zLFxuICAgICAgZmlsbCxcbiAgICB9XG4gICk7XG59XG5cblxuXG5leHBvcnQgY29uc3QgZGlhZ29uYWxab29tID0gW1xuICB7IHRyYW5zZm9ybTogXCJzY2FsZSgxKSB0cmFuc2xhdGUoMHB4KVwiIH0sXG4gIHtcbiAgICB0cmFuc2Zvcm06XG4gICAgICBcInBlcnNwZWN0aXZlKDUwMHB4KSBzY2FsZTNkKDAuMDYsIDAuMDYsIDAuMikgdHJhbnNsYXRlM2QoNzIwMHB4LCAtMzM1MHB4LCA3MDBweClcIixcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBtb2JpbGVEaWFnb25hbFpvb20gPSBbXG4gIHsgdHJhbnNmb3JtOiBcInNjYWxlKDEpIHRyYW5zbGF0ZSgwcHgpXCIgfSxcbiAge1xuICAgIHRyYW5zZm9ybTpcbiAgICAgIFwicGVyc3BlY3RpdmUoNTAwcHgpIHNjYWxlM2QoMC4yLCAwLjIsIDEpIHRyYW5zbGF0ZTNkKDgyMHB4LCAtOTYwcHgsIC04MHB4KVwiLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IGRpYWdvbmFsVGltaW5nID0ge1xuXHQgIGR1cmF0aW9uOiAxMDAwLFxuICAgIGl0ZXJhdGlvbnM6IDEsXG4gICAgZWFzaW5nOiBcImVhc2UtaW4tb3V0XCIsXG4gICAgZmlsbDogXCJib3RoXCJcbn1cbiBcblxuXG5cbmNvbnN0IHNjcm9sbEFuaW1hdGlvbnMgPSBuZXcgV2Vha01hcCgpO1xuXG5leHBvcnQgZnVuY3Rpb24gc2Nyb2xsU29uZyhlbGVtLCBpdGVyYXRpb25zID0gSW5maW5pdHksIHNvbmcpIHtcbiAgLy8gUmVwbGFjZSBhbnkgZWFybGllciBzY3JvbGwgKGUuZy4gZnJvbSBhIHByZXZpb3VzIHBsYXkvcmVzdW1lKS5cbiAgY29uc3QgcHJldmlvdXMgPSBzY3JvbGxBbmltYXRpb25zLmdldChlbGVtKTtcbiAgaWYgKHByZXZpb3VzKSBwcmV2aW91cy5jYW5jZWwoKTtcblxuICBjb25zdCBwYWRTY3JvbGwgPSBbXG4gICAgeyBwYWRkaW5nTGVmdDogXCI1JVwiIH0sXG4gICAgeyBwYWRkaW5nTGVmdDogYCR7TWF0aC5yb3VuZCgxODAgLyBlbGVtLnRleHRDb250ZW50Lmxlbmd0aCl9JWAgfSxcbiAgICB7IHBhZGRpbmdMZWZ0OiBcIjUlXCIgfSxcbiAgXTtcblxuICBjb25zdCBwYWRTY3JvbGxUaW1pbmcgPSB7XG4gICAgZHVyYXRpb246IDIwMDAwLFxuICAgIGl0ZXJhdGlvbnNcbiAgfTtcblxuICBjb25zdCBhbmltYXRpb24gPSBlbGVtLmFuaW1hdGUocGFkU2Nyb2xsLCBwYWRTY3JvbGxUaW1pbmcpO1xuICBzY3JvbGxBbmltYXRpb25zLnNldChlbGVtLCBhbmltYXRpb24pO1xuXG4gIC8vIFN0b3AgYnV0dG9uOiBoYWx0IHRoZSBzaWRlLXRvLXNpZGUgbW90aW9uLlxuICBpZiAoc29uZykge1xuICAgIHNvbmcuYWRkRXZlbnRMaXN0ZW5lcihcImdhbWVzdG9wXCIsICgpID0+IGFuaW1hdGlvbi5jYW5jZWwoKSwgeyBvbmNlOiB0cnVlIH0pO1xuICB9XG5cbiAgcmV0dXJuIGFuaW1hdGlvbjtcbn1cblxuXG4iLCJmdW5jdGlvbiB0b2dnbGVCYWNrZ3JvdW5kcygpIHtcbiAgY29uc3QgYmFja2dyb3VuZHMgPSBbXG4gICAgXCJzcmMvYXNzZXRzL2ltYWdlcy9oZWFkcGhvbmVzLmpwZ1wiLFxuICAgIFwic3JjL2Fzc2V0cy9pbWFnZXMvZmFjZS5qcGdcIixcbiAgICBcInNyYy9hc3NldHMvaW1hZ2VzL3dhdmVzLmpwZ1wiLFxuICAgIFwic3JjL2Fzc2V0cy9pbWFnZXMvZGVhZG1hdTUuanBnXCIsXG4gICAgXCJzcmMvYXNzZXRzL2ltYWdlcy9idXR0b25zLmpwZ1wiLFxuICAgIFwic3JjL2Fzc2V0cy9pbWFnZXMvdHVybnRhYmxlLnBuZ1wiLFxuICAgIFwic3JjL2Fzc2V0cy9pbWFnZXMvbWl4aW5nLmpwZ1wiLFxuICBdO1xuXG4gIGZ1bmN0aW9uIHJhbmRvbUJnKCkge1xuICAgIGxldCBudW0gPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKGJhY2tncm91bmRzKSAqIGJhY2tncm91bmRzLmxlbmd0aCk7XG4gICAgZG9jdW1lbnQuYm9keS5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBcInVybCgnXCIgKyBiYWNrZ3JvdW5kc1tudW1dICsgXCInKVwiO1xuICB9XG5cbiAgY29uc3QgYmd0b2dnbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImJndG9nZ2xlXCIpO1xuICBjb25zdCBbYmdjb250YWluZXJdID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImJndG9nZ2xlLWNvbnRhaW5lclwiKTtcblxuICBiZ3RvZ2dsZS5vbmNsaWNrID0gZnVuY3Rpb24gKCkge1xuICAgIHJhbmRvbUJnKCk7XG4gIH07XG5cbiAgZnVuY3Rpb24gc2hvd0JhY2tncm91bmRzKCkge1xuICAgIGxldCB1bCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ1bFwiKTtcbiAgICB1bC5jbGFzc05hbWUgPSBcImJnLWxpc3RcIjtcblxuICAgIGZvciAobGV0IGJnIG9mIGJhY2tncm91bmRzKSB7XG4gICAgICBsZXQgbGkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgICBsZXQgaW1nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgICAgIGltZy5zcmMgPSBiZztcbiAgICAgIGxpLmFwcGVuZChpbWcpO1xuICAgICAgdWwuYXBwZW5kKGxpKTtcblxuICAgICAgaW1nLm9uY2xpY2sgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGRvY3VtZW50LmJvZHkuc3R5bGUuYmFja2dyb3VuZEltYWdlID0gXCJ1cmwoJ1wiICsgYmcgKyBcIicpXCI7XG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gdWw7XG4gIH1cblxuICBsZXQgYmdsaXN0O1xuICBiZ3RvZ2dsZS5vbnBvaW50ZXJvdmVyID0gZnVuY3Rpb24gKCkge1xuICAgIGlmIChiZ2xpc3QpIHJldHVybjtcbiAgICBiZ2xpc3QgPSBzaG93QmFja2dyb3VuZHMoKTtcbiAgICBiZ2NvbnRhaW5lci5hcHBlbmQoYmdsaXN0KTtcbiAgICBiZ2xpc3Quc2Nyb2xsSW50b1ZpZXcoKTtcbiAgfTtcblxuICBiZ2NvbnRhaW5lci5vbnBvaW50ZXJvdXQgPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICBsZXQgdGFyZ2V0ID0gZXZlbnQucmVsYXRlZFRhcmdldDtcbiAgICBsZXQgaW5Db250YWluZXIgPSBiZ2NvbnRhaW5lci5jb250YWlucyh0YXJnZXQpO1xuXG4gICAgaWYgKGJnbGlzdCAmJiAhaW5Db250YWluZXIpIHtcbiAgICAgIGJnbGlzdC5yZW1vdmUoKTtcbiAgICAgIGJnbGlzdCA9IG51bGw7XG4gICAgfVxuICB9O1xufVxuXG5leHBvcnQgZGVmYXVsdCB0b2dnbGVCYWNrZ3JvdW5kcztcbiIsIi8vIGNsYXNzIGNhbnZhc0V4YW1wbGUge1xuLy8gICBjb25zdHJ1Y3Rvcihwcm9wcykge1xuLy8gICAgIHRoaXMuY29vcmRzID0gWzEwLCAxMCwgMTUwLCAxMDBdO1xuLy8gICAgIHRoaXMuYW5pbWF0aW9uRGlyID0gMTtcbi8vICAgICB0aGlzLmZpbGxDb2xvciA9IGBncmVlbmA7XG4vLyAgICAgdGhpcy5jYW52YXMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiY2FudmFzXCIpO1xuLy8gICAgIHRoaXMuY2FudmFzLndpZHRoID0gd2luZG93LmlubmVyV2lkdGggKiAwLjc1O1xuLy8gICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IHRoaXMuY2FudmFzLndpZHRoIC8gMjtcbi8vICAgICB0aGlzLmN0eCA9IHRoaXMuY2FudmFzLmdldENvbnRleHQoXCIyZFwiKTtcbi8vICAgfVxuLy8gICBjcmVhdGVDYW52YXMoKSB7XG4vLyAgICAgZG9jdW1lbnQuYm9keS5hcHBlbmQodGhpcy5jYW52YXMpO1xuLy8gICB9XG4vLyAgIGRyYXdTcXVhcmUoKSB7XG4vLyAgICAgdGhpcy5jdHguZmlsbFN0eWxlID0gdGhpcy5maWxsQ29sb3I7XG4vLyAgICAgdGhpcy5jdHguZmlsbFJlY3QoLi4udGhpcy5jb29yZHMpO1xuLy8gICB9XG4vLyAgIHVwZGF0ZVNxdWFyZSgpIHtcbi8vICAgICB0aGlzLmNvb3JkcyA9IHRoaXMuY29vcmRzLm1hcCgoY29vcmQpID0+IChjb29yZCArPSAxICogdGhpcy5hbmltYXRpb25EaXIpKTtcbi8vICAgfVxuXG4vLyAgIGNsZWFyU3F1YXJlKCkge1xuLy8gICAgIHRoaXMuY3R4LmNsZWFyUmVjdCgwLCAwLCB0aGlzLmNhbnZhcy53aWR0aCwgdGhpcy5jYW52YXMuaGVpZ2h0KTtcbi8vICAgfVxuXG4vLyAgIHJldmVyc2VBbmltYXRpb24oKSB7XG4vLyAgICAgdGhpcy5hbmltYXRpb25EaXIgKj0gLTE7XG4vLyAgIH1cblxuLy8gICBzZXRDb2xvcihjb2xvcikge1xuLy8gICAgIHRoaXMuZmlsbENvbG9yID0gY29sb3I7XG4vLyAgICAgZG9jdW1lbnQuYm9keS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSBjb2xvcjtcbi8vICAgICBkb2N1bWVudC5ib2R5LnN0eWxlLmZpbHRlciA9IGBicmlnaHRuZXNzKDE1MCUpYDtcbi8vICAgfVxuLy8gfVxuXG4vLyB3aW5kb3cuY2FudmFzRXhhbXBsZSA9IGNhbnZhc0V4YW1wbGU7XG5cbi8vIGV4cG9ydCBkZWZhdWx0IGNhbnZhc0V4YW1wbGU7XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVDYW52YXMoZWwsIHBvcykge1xuICBsZXQgY2FudmFzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImNhbnZhc1wiKTtcbiAgY2FudmFzLmlkID0gXCJjYW52YXNcIjtcbiAgY2FudmFzLmNsYXNzTGlzdC5hZGQoXCJjYW52YXNcIik7XG4gIGNhbnZhcy53aWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoIC8gMi41O1xuICBjYW52YXMuaGVpZ2h0ID0gd2luZG93LmlubmVySGVpZ2h0IC8gMztcbiAgZWwuaW5zZXJ0QWRqYWNlbnRFbGVtZW50KHBvcywgY2FudmFzKTtcbiAgcmV0dXJuIGNhbnZhcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVwZGF0ZUNhbnZhcyhjYW52YXMsIGN0eCwgZGF0YSwgaHVlKSB7XG4gIHRyeSB7XG4gICAgY3R4LmNsZWFyUmVjdCgwLCAwLCBjYW52YXMud2lkdGgsIGNhbnZhcy5oZWlnaHQpO1xuICAgIGRyYXcoY2FudmFzLCBjdHgsIGRhdGEsIGh1ZSk7XG4gICAgaHVlICs9IDE7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVwZGF0ZUNhbnZhcyk7XG4gIH0gY2F0Y2ggKGUpe1xuICAgIHJldHVybiB0cnVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIGRyYXcoY2FudmFzLCBjdHgsIGRhdGEsIGh1ZSwgb3BhY2l0eSA9IE1hdGgucmFuZG9tKCkudG9GaXhlZCgxKSkge1xuICBjdHguYmVnaW5QYXRoKCk7XG4gIGxldCBmcmVxV2lkdGggPSAoY2FudmFzLndpZHRoICogMS4wKSAvIGRhdGEubGVuZ3RoO1xuXG4gIGxldCBwb2ludFggPSAwO1xuXG4gIGZvciAobGV0IGkgPSAwOyBpIDwgZGF0YS5sZW5ndGg7IGkrKykge1xuICAgIGxldCB2ID0gZGF0YVtpXSAvIDg2LjA7XG4gICAgbGV0IHkgPSAodiAqIDIwMCkgLyAyO1xuXG4gICAgaWYgKGkgPT09IDApIHtcbiAgICAgIGN0eC5tb3ZlVG8ocG9pbnRYLCB5KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY3R4LmxpbmVUbyhwb2ludFgsIHkpO1xuICAgIH1cblxuICAgIHBvaW50WCArPSBmcmVxV2lkdGg7XG4gIH1cblxuICBjdHguc3Ryb2tlU3R5bGUgPSBgaHNsYSgke2h1ZX0sIDEwMCUsIDQwJSwgJHtvcGFjaXR5fSlgO1xuICBjdHgubGluZVRvKGNhbnZhcy53aWR0aCwgY2FudmFzLmhlaWdodCAvIDIpO1xuICBjdHgubGluZVdpZHRoID0gMjtcbiAgY3R4LnN0cm9rZSgpO1xufVxuIiwiaW1wb3J0IHsgc2V0Wm9vbSB9IGZyb20gXCIuL2FuaW1hdGlvblwiO1xuXG5leHBvcnQgZnVuY3Rpb24gYWN0aXZhdGVFZmZlY3RzKCkge1xuICBjb25zdCBbZWZmZWN0c10gPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwiZWZmZWN0c1wiKTtcbiAgY29uc3Qgc3RhZ2UgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwibWFpblwiKTtcbiAgY29uc3QgbW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm15TW9kYWxcIik7XG5cbiAgZWZmZWN0cy5vbnBvaW50ZXJvdmVyID0gZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0O1xuICAgIGlmICh0YXJnZXQudGFnTmFtZSAhPSBcIklNR1wiKSByZXR1cm47XG4gICAgaWYgKG1vZGFsLmNsYXNzTGlzdC5jb250YWlucyhcIm1vZGFsLWhpZGVcIikpIHtcbiAgICAgIHRhcmdldC5wcmV2aW91c0VsZW1lbnRTaWJsaW5nLnBsYXkoKTtcbiAgICB9XG4gIH07XG5cbiAgZWZmZWN0cy5vbnBvaW50ZXJvdXQgPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICBjb25zdCB0YXJnZXQgPSBldmVudC50YXJnZXQ7XG4gICAgaWYgKHRhcmdldC50YWdOYW1lICE9IFwiSU1HXCIpIHJldHVybjtcbiAgICB0YXJnZXQucHJldmlvdXNFbGVtZW50U2libGluZy5jdXJyZW50VGltZSA9IDA7XG4gIH07XG5cbiAgZWZmZWN0cy5vbnBvaW50ZXJkb3duID0gZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0O1xuICAgIGlmICh0YXJnZXQudGFnTmFtZSAhPSBcIklNR1wiKSByZXR1cm47XG4gICAgbWFrZURyYWdnYWJsZSh0YXJnZXQpO1xuICB9O1xuXG4gIGNvbnN0IHBsYXlPbkZvY3VzID0gZSA9PiB7XG4gICAgY29uc3QgYWN0aXZlRWxlbSA9IGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQ7XG4gICAgY29uc3QgYWN0aXZlU291bmQgPSBhY3RpdmVFbGVtLnByZXZpb3VzRWxlbWVudFNpYmxpbmc7XG4gICAgaWYgKGUua2V5ID09PSAnVGFiJykge1xuICAgICAgaWYgKGVmZmVjdHMuY29udGFpbnMoYWN0aXZlRWxlbSkpIHtcbiAgICAgICAgaWYgKGFjdGl2ZVNvdW5kICYmIGFjdGl2ZVNvdW5kLnRhZ05hbWUgPT09ICdBVURJTycpIHtcbiAgICAgICAgICBhY3RpdmVTb3VuZC5wbGF5KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnLCBwbGF5T25Gb2N1cyk7XG5cbiAgZnVuY3Rpb24gbWFrZURyYWdnYWJsZShlbGVtKSB7XG4gICAgY29uc3QgYXVkaW8gPSBlbGVtLnByZXZpb3VzRWxlbWVudFNpYmxpbmc7XG5cbiAgICBlbGVtLm9ucG9pbnRlcmRvd24gPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICAgIGVsZW0uY2xhc3NMaXN0LmFkZChcImRyYWdnaW5nSW1nXCIpO1xuXG4gICAgICBjb25zdCBzaGlmdFggPSBldmVudC5jbGllbnRYIC0gZWxlbS5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS5sZWZ0O1xuICAgICAgY29uc3Qgc2hpZnRZID0gZXZlbnQuY2xpZW50WSAtIGVsZW0uZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCkudG9wO1xuXG4gICAgICBlbGVtLnN0eWxlLnBvc2l0aW9uID0gXCJhYnNvbHV0ZVwiO1xuICAgICAgZWxlbS5zdHlsZS56SW5kZXggPSAxMDAwO1xuICAgICAgZWxlbS5zdHlsZS53aWR0aCA9IDMgKyBcIiVcIjtcblxuICAgICAgYXVkaW8uc3R5bGUgPSBlbGVtLnN0eWxlO1xuICAgICAgZG9jdW1lbnQuYm9keS5hcHBlbmQoYXVkaW8sIGVsZW0pO1xuXG4gICAgICBtb3ZlQXQoZXZlbnQucGFnZVgsIGV2ZW50LnBhZ2VZKTtcblxuICAgICAgZnVuY3Rpb24gbW92ZUF0KHBhZ2VYLCBwYWdlWSkge1xuICAgICAgICBlbGVtLnN0eWxlLmxlZnQgPSBwYWdlWCAtIHNoaWZ0WCArIFwicHhcIjtcbiAgICAgICAgZWxlbS5zdHlsZS50b3AgPSBwYWdlWSAtIHNoaWZ0WSArIFwicHhcIjtcbiAgICAgICAgYXVkaW8uc3R5bGUgPSBlbGVtLnN0eWxlO1xuICAgICAgfVxuXG4gICAgICBmdW5jdGlvbiBvbk1vdXNlTW92ZShldmVudCkge1xuICAgICAgICBtb3ZlQXQoZXZlbnQucGFnZVgsIGV2ZW50LnBhZ2VZKTtcbiAgICAgIH1cblxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcIm1vdXNlbW92ZVwiLCBvbk1vdXNlTW92ZSk7XG5cbiAgICAgIGVsZW0ub25wb2ludGVydXAgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIGVsZW0uY2xhc3NMaXN0LnJlbW92ZShcImRyYWdnaW5nSW1nXCIpO1xuICAgICAgICBlbGVtLmNsYXNzTGlzdC5hZGQoXCJkcmFnZ2VkSW1nXCIpO1xuICAgICAgICBkb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwibW91c2Vtb3ZlXCIsIG9uTW91c2VNb3ZlKTtcbiAgICAgICAgZWxlbS5vbnBvaW50ZXJ1cCA9IG51bGw7XG4gICAgICB9O1xuICAgIH07XG5cbiAgICBlbGVtLm9uZHJhZ3N0YXJ0ID0gKCkgPT4gZmFsc2U7XG4gICAgZWxlbS5vbmRyYWdlbmQgPSAoKSA9PiBlbGVtLm9ucG9pbnRlcmRvd24gPSBudWxsO1xuXG4gICAgZWxlbS5vbnBvaW50ZXJvdmVyID0gKCkgPT4gYXVkaW8ucGxheSgpO1xuICAgIGVsZW0ub25wb2ludGVyb3V0ID0gKCkgPT4gYXVkaW8uY3VycmVudFRpbWUgPSAwO1xuXG4gICAgZWxlbS5vbmNvbnRleHRtZW51ID0gZnVuY3Rpb24gKCkge1xuICAgICAgZWZmZWN0cy5hcHBlbmQoYXVkaW8sIGVsZW0pO1xuICAgICAgZWxlbS5jbGFzc0xpc3QucmVtb3ZlKFwiZHJhZ2dlZEltZ1wiKTtcbiAgICAgIGVsZW0uc3R5bGUucG9zaXRpb24gPSBcIlwiO1xuICAgICAgZWxlbS5vbnBvaW50ZXJ1cCA9IG51bGw7XG4gICAgfTtcbiAgfVxuXG4gIC8vIERyYWdnZWQgaW1hZ2UgcHJveGltaXR5IGNoZWNrZXIuXG4gIC8vIFVzZWQgZm9yIHN3aXRjaGluZyBjdXJzb3IgdG8gREogU3BpbmhhbmQgbGcgd2hlbiB3aXRoaW4gNDBweC5cblxuICBmdW5jdGlvbiBwcm94aW1pdHlDaGVjayhldmVudCkge1xuICAgIGNvbnN0IFt4LCB5XSA9IFtldmVudC5jbGllbnRYLCBldmVudC5jbGllbnRZXTtcbiAgICBjb25zdCBlbGVtZW50ID0gZG9jdW1lbnQuZWxlbWVudEZyb21Qb2ludCh4LCB5KTtcbiAgICBjb25zdCBlbGVtTGVmdCA9IGRvY3VtZW50LmVsZW1lbnRGcm9tUG9pbnQoeCAtIDQwLCB5KTtcbiAgICBjb25zdCBlbGVtTGVmdERvd24gPSBkb2N1bWVudC5lbGVtZW50RnJvbVBvaW50KHggLSA0MCwgeSAtIDQwKTtcbiAgICBjb25zdCBlbGVtTGVmdFVwID0gZG9jdW1lbnQuZWxlbWVudEZyb21Qb2ludCh4IC0gNDAsIHkgKyA0MCk7XG4gICAgY29uc3QgZWxlbVJpZ2h0ID0gZG9jdW1lbnQuZWxlbWVudEZyb21Qb2ludCh4ICsgNDAsIHkpO1xuICAgIGNvbnN0IGVsZW1SaWdodERvd24gPSBkb2N1bWVudC5lbGVtZW50RnJvbVBvaW50KHggKyA0MCwgeSAtIDQwKTtcbiAgICBjb25zdCBlbGVtUmlnaHRVcCA9IGRvY3VtZW50LmVsZW1lbnRGcm9tUG9pbnQoeCArIDQwLCB5ICsgNDApO1xuICAgIGNvbnN0IGVsZW1VcCA9IGRvY3VtZW50LmVsZW1lbnRGcm9tUG9pbnQoeCwgeSAtIDQwKTtcbiAgICBjb25zdCBlbGVtRG93biA9IGRvY3VtZW50LmVsZW1lbnRGcm9tUG9pbnQoeCwgeSArIDQwKTtcblxuICAgIGNvbnN0IGRpcnMgPSBbXG4gICAgICBlbGVtZW50LFxuICAgICAgZWxlbUxlZnQsXG4gICAgICBlbGVtTGVmdERvd24sXG4gICAgICBlbGVtTGVmdFVwLFxuICAgICAgZWxlbVJpZ2h0LFxuICAgICAgZWxlbVJpZ2h0RG93bixcbiAgICAgIGVsZW1SaWdodFVwLFxuICAgICAgZWxlbVVwLFxuICAgICAgZWxlbURvd24sXG4gICAgXTtcblxuICAgIGNvbnN0IG5lYXJieSA9IGRpcnMuZmluZCgoZGlyKSA9PiBkaXIuY2xhc3NMaXN0LmNvbnRhaW5zKFwiZHJhZ2dlZEltZ1wiKSk7XG5cbiAgICBpZiAobmVhcmJ5KSB7XG4gICAgICBzdGFnZS5jbGFzc0xpc3QuYWRkKFwibmVhci1kcmFnZ2VkXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzdGFnZS5jbGFzc0xpc3QucmVtb3ZlKFwibmVhci1kcmFnZ2VkXCIpO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIGNvbm5lY3RQcm94Q2hlY2soKSB7XG4gICAgbGV0IGNvbm5lY3RlZCA9IGZhbHNlO1xuICAgIGlmIChkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmRyYWdnZWRJbWdcIikpIHtcbiAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBwcm94aW1pdHlDaGVjayk7XG4gICAgICBjb25uZWN0ZWQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAoY29ubmVjdGVkKSB7XG4gICAgICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBwcm94aW1pdHlDaGVjayk7XG4gICAgICAgIGNvbm5lY3RlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJwb2ludGVybW92ZVwiLCBjb25uZWN0UHJveENoZWNrKTtcbn1cblxuLy8gU2h1ZmZsZSBlZmZlY3QgaWNvbnMsIGFsb25nIHdpdGggY29ycmVzcG9uZGluZyBzb3VuZHNcblxuZXhwb3J0IGZ1bmN0aW9uIHNodWZmbGVFZmZlY3RzKCkge1xuICBmdW5jdGlvbiB6aXAoYXJyMSwgYXJyMikge1xuICAgIGxldCB6aXBwZWQgPSBbXTtcbiAgICBpZiAoYXJyMS5sZW5ndGggIT09IGFycjIubGVuZ3RoKSByZXR1cm47XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFycjEubGVuZ3RoOyBpKyspIHtcbiAgICAgIHppcHBlZC5wdXNoKFthcnIxW2ldLCBhcnIyW2ldXSk7XG4gICAgfVxuICAgIHJldHVybiB6aXBwZWQ7XG4gIH1cblxuICBmdW5jdGlvbiBzaHVmZmxlKGFycikge1xuICAgIGZvciAobGV0IGkgPSBhcnIubGVuZ3RoIC0gMTsgaSA+IDA7IGktLSkge1xuICAgICAgbGV0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICAgIGxldCB0ZW1wID0gYXJyW2ldO1xuICAgICAgYXJyW2ldID0gYXJyW2pdO1xuICAgICAgYXJyW2pdID0gdGVtcDtcbiAgICB9XG4gICAgcmV0dXJuIGFycjtcbiAgfVxuXG4gIGZ1bmN0aW9uIHNodWZmRWZ4KCkge1xuICAgIGNvbnN0IHNvdW5kcyA9IGVmZmVjdHMucXVlcnlTZWxlY3RvckFsbChcImF1ZGlvXCIpO1xuICAgIGNvbnN0IGltYWdlcyA9IGVmZmVjdHMucXVlcnlTZWxlY3RvckFsbChcImltZ1wiKTtcbiAgICBjb25zdCB6aXBwZWQgPSB6aXAoc291bmRzLCBpbWFnZXMpO1xuICAgIGNvbnN0IHNodWZmbGVkID0gc2h1ZmZsZSh6aXAoc291bmRzLCBpbWFnZXMpKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgemlwcGVkLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBbYXVkLCBpbWddID0gW3ppcHBlZFtpXVswXSwgemlwcGVkW2ldWzFdXTtcbiAgICAgIGNvbnN0IFtzdWJBdWQsIHN1YkltZ10gPSBbc2h1ZmZsZWRbaV1bMF0sIHNodWZmbGVkW2ldWzFdXTtcbiAgICAgIGF1ZC5yZXBsYWNlV2l0aChzdWJBdWQuY2xvbmVOb2RlKCkpO1xuICAgICAgaW1nLnJlcGxhY2VXaXRoKHN1YkltZy5jbG9uZU5vZGUoKSk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgaiA9IDA7IGogPCBpbWFnZXMubGVuZ3RoOyBqKyspIHtcbiAgICAgIGNvbnN0IGltZyA9IGVmZmVjdHMucXVlcnlTZWxlY3RvckFsbChcImltZ1wiKVtqXTtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4gc2V0Wm9vbShpbWcsIDUwMCwgMTAwLCAxLCBcImZvcndhcmRzXCIsIDEpLCBqICogMjApO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHByZVdhdmUoKSB7XG4gICAgY29uc3QgaW1hZ2VzID0gZWZmZWN0cy5xdWVyeVNlbGVjdG9yQWxsKFwiaW1nXCIpO1xuICAgIGZvciAobGV0IGkgPSBpbWFnZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4gc2V0Wm9vbShpbWFnZXNbaV0sIDUwMCwgLTIwMCwgMSwgXCJiYWNrd2FyZHNcIiwgMSksIChpbWFnZXMubGVuZ3RoIC0gaSkgKiAxMCk7XG4gICAgfVxuICB9XG4gIFxuICBwcmVXYXZlKCk7XG4gIHNldFRpbWVvdXQoKCkgPT4gc2h1ZmZFZngoKSwgMTUwMCk7XG59XG4iLCJpbXBvcnQgeyBjcmVhdGVDYW52YXMsIHVwZGF0ZUNhbnZhcyB9IGZyb20gXCIuL2NhbnZhc1wiO1xuaW1wb3J0IHsgbWFrZVNjb3JlLCBtYWtlRnJhbWUsIHJhbmRJblJhbmdlIH0gZnJvbSBcIi4vdXRpbFwiO1xuXG5mdW5jdGlvbiBsb3dlclZvbHVtZSguLi5zb3VuZEFyZ3MpIHtcbiAgZm9yIChsZXQgc291bmQgb2Ygc291bmRBcmdzKSBzb3VuZC52b2x1bWUgPSAwLjM7XG59XG5cbmNvbnN0IG1lZGlhU291cmNlcyA9IG5ldyBXZWFrTWFwKCk7XG4vLyBPbmUgbGl2ZSBnYW1lIHBlciBzb25nLCBzbyBwYXVzZS9yZXN1bWUgcmV1c2UgaXQgaW5zdGVhZCBvZiBjcmVhdGluZyBhIG5ldyBmcmFtZS5cbmNvbnN0IHNlc3Npb25zID0gbmV3IFdlYWtNYXAoKTtcbi8vIFB1dHMgY2xlYXJlZCBzb3VuZHMgYmFjayBvbiB0aGUgYm9hcmQuIEtlcHQgYWZ0ZXIgdGVhcmRvd24gc28gZW5kR2FtZSBjYW5cbi8vIGNhbGwgaXQgb25jZSBpdCBoYXMgY291bnRlZCB0aGUgcmVtYWluaW5nIGljb25zLlxuY29uc3QgcmVzdG9yZXJzID0gbmV3IFdlYWtNYXAoKTtcblxuZXhwb3J0IGZ1bmN0aW9uIHJlc3RvcmVCb2FyZChzb25nKSB7XG4gIGNvbnN0IHJlc3RvcmUgPSByZXN0b3JlcnMuZ2V0KHNvbmcpO1xuICBpZiAocmVzdG9yZSkge1xuICAgIHJlc3RvcmVycy5kZWxldGUoc29uZyk7XG4gICAgcmVzdG9yZSgpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGFydEdhbWUoc29uZywgc291bmRzLCBlZmZlY3RzLCBjdHgsIGltYWdlcywgdHJpcHBsZUltYWdlcykge1xuICBjb25zdCBleGlzdGluZyA9IHNlc3Npb25zLmdldChzb25nKTtcbiAgaWYgKGV4aXN0aW5nKSB7XG4gICAgZXhpc3RpbmcucGF1c2VkID0gZmFsc2U7XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHNlc3Npb24gPSB7IHBhdXNlZDogZmFsc2UsIGNsZWFyZWQ6IFtdIH07XG4gIHNlc3Npb25zLnNldChzb25nLCBzZXNzaW9uKTtcblxuICAvLyBCb2FyZCBvcmRlciBhdCBnYW1lIHN0YXJ0LCB1c2VkIHRvIHB1dCBjbGVhcmVkIHNvdW5kcyBiYWNrIHdoZXJlIHRoZXkgd2VyZS5cbiAgY29uc3QgYm9hcmRPcmRlciA9IEFycmF5LmZyb20oZWZmZWN0cy5jaGlsZHJlbik7XG4gIHJlc3RvcmVycy5zZXQoc29uZywgKCkgPT4ge1xuICAgIGNvbnN0IGNsZWFyZWQgPSBuZXcgU2V0KHNlc3Npb24uY2xlYXJlZCk7XG4gICAgYm9hcmRPcmRlci5mb3JFYWNoKChub2RlLCBpKSA9PiB7XG4gICAgICBpZiAoIWNsZWFyZWQuaGFzKG5vZGUpIHx8IG5vZGUuaXNDb25uZWN0ZWQpIHJldHVybjtcbiAgICAgIGxldCBwcmV2ID0gbnVsbDtcbiAgICAgIGZvciAobGV0IGogPSBpIC0gMTsgaiA+PSAwOyBqLS0pIHtcbiAgICAgICAgaWYgKGJvYXJkT3JkZXJbal0ucGFyZW50Tm9kZSA9PT0gZWZmZWN0cykge1xuICAgICAgICAgIHByZXYgPSBib2FyZE9yZGVyW2pdO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAocHJldikgcHJldi5hZnRlcihub2RlKTtcbiAgICAgIGVsc2UgZWZmZWN0cy5wcmVwZW5kKG5vZGUpO1xuICAgICAgaWYgKG5vZGUudGFnTmFtZSA9PT0gXCJJTUdcIikge1xuICAgICAgICBub2RlLmNsYXNzTGlzdC5yZW1vdmUoXCJpbWFnZU1hdGNoXCIsIFwiaW1hZ2VOb01hdGNoXCIpO1xuICAgICAgfVxuICAgIH0pO1xuICAgIHNlc3Npb24uY2xlYXJlZCA9IFtdO1xuICB9KTtcblxuICAvLyBCcm93c2VycyBjcmVhdGUgQXVkaW9Db250ZXh0cyBzdXNwZW5kZWQgdW50aWwgYSB1c2VyIGdlc3R1cmU7IGEgc3VzcGVuZGVkXG4gIC8vIGNvbnRleHQgc2lsZW5jZXMgYW55IG1lZGlhIGVsZW1lbnQgcm91dGVkIHRocm91Z2ggaXQuXG4gIGlmIChjdHguc3RhdGUgPT09IFwic3VzcGVuZGVkXCIpIGN0eC5yZXN1bWUoKTtcbiAgbG93ZXJWb2x1bWUoLi4uc291bmRzKTtcbiAgZWZmZWN0cy5jbGFzc0xpc3QuYWRkKFwicGxheWluZ1wiKTtcblxuICBjb25zdCBwaWMxID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImltZ1wiKTtcbiAgY29uc3QgcGljMiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbWdcIik7XG4gIGNvbnN0IHBpYzMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xuXG4gIGNvbnN0IGZyYW1lID0gbWFrZUZyYW1lKGVmZmVjdHMsIHBpYzEsIHBpYzIsIHBpYzMpO1xuICBjb25zdCBzY29yZSA9IG1ha2VTY29yZShlZmZlY3RzKTtcbiAgc2NvcmUuaW5uZXJIVE1MID0gXCJTb3VuZHMgQ2xlYXJlZDogMFwiO1xuXG4gIGxldCBjYW52YXMgPSBjcmVhdGVDYW52YXMoZWZmZWN0cywgJ2JlZm9yZWJlZ2luJyk7XG4gIGxldCBjYW52YXNDdHggPSBjYW52YXMuZ2V0Q29udGV4dChcIjJkXCIpO1xuICBsZXQgaHVlLCBvcGFjaXR5O1xuXG4gIC8vIEFuIDxhdWRpbz4gZWxlbWVudCBjYW4gb25seSBiZSB3cmFwcGVkIGluIGEgc291cmNlIG5vZGUgb25jZS5cbiAgbGV0IGF1ZGlvU3JjID0gbWVkaWFTb3VyY2VzLmdldChzb25nKTtcbiAgaWYgKCFhdWRpb1NyYykge1xuICAgIGF1ZGlvU3JjID0gY3R4LmNyZWF0ZU1lZGlhRWxlbWVudFNvdXJjZShzb25nKTtcbiAgICBtZWRpYVNvdXJjZXMuc2V0KHNvbmcsIGF1ZGlvU3JjKTtcbiAgfVxuICBhdWRpb1NyYy5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG5cbiAgbGV0IHByb2Nlc3NvciA9IGN0eC5jcmVhdGVTY3JpcHRQcm9jZXNzb3IoMTAyNCk7XG4gIGxldCBhbmFseXNlciA9IGN0eC5jcmVhdGVBbmFseXNlcigpO1xuICBwcm9jZXNzb3IuY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICBhbmFseXNlci5jb25uZWN0KHByb2Nlc3Nvcik7XG4gIGFuYWx5c2VyLnNtb290aGluZ1RpbWVDb25zdGFudCA9IDAuMTtcbiAgYW5hbHlzZXIuZmZ0U2l6ZSA9IDUxMjtcblxuICBhdWRpb1NyYy5jb25uZWN0KGFuYWx5c2VyKTtcblxuICBwcm9jZXNzb3IuYWRkRXZlbnRMaXN0ZW5lcihcImF1ZGlvcHJvY2Vzc1wiLCBtYXRjaEZyYW1lKTtcblxuICBsZXQgc2Nyb2xsZWQgPSBmYWxzZTtcblxuICBmdW5jdGlvbiB0ZWFyZG93bigpIHtcbiAgICBwcm9jZXNzb3IucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImF1ZGlvcHJvY2Vzc1wiLCBtYXRjaEZyYW1lKTtcbiAgICB0cnkge1xuICAgICAgYXVkaW9TcmMuZGlzY29ubmVjdChhbmFseXNlcik7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICBhbmFseXNlci5kaXNjb25uZWN0KCk7XG4gICAgcHJvY2Vzc29yLmRpc2Nvbm5lY3QoKTtcbiAgICBzZXNzaW9ucy5kZWxldGUoc29uZyk7XG4gICAgc29uZy5yZW1vdmVFdmVudExpc3RlbmVyKFwicGF1c2VcIiwgb25QYXVzZSk7XG4gICAgc29uZy5yZW1vdmVFdmVudExpc3RlbmVyKFwiZW5kZWRcIiwgb25FbmRlZCk7XG4gICAgc29uZy5yZW1vdmVFdmVudExpc3RlbmVyKFwiZ2FtZXN0b3BcIiwgb25TdG9wKTtcbiAgfVxuXG4gIGZ1bmN0aW9uIG9uUGF1c2UoKSB7XG4gICAgc2Vzc2lvbi5wYXVzZWQgPSB0cnVlO1xuICB9XG5cbiAgZnVuY3Rpb24gb25FbmRlZCgpIHtcbiAgICB0ZWFyZG93bigpO1xuICAgIHNldFRpbWVvdXQoKCkgPT4gc2NvcmUucmVtb3ZlKCksIDMwMDApO1xuICB9XG5cbiAgZnVuY3Rpb24gb25TdG9wKCkge1xuICAgIHRlYXJkb3duKCk7XG4gICAgZnJhbWUucmVtb3ZlKCk7XG4gICAgY2FudmFzLnJlbW92ZSgpO1xuICAgIHNjb3JlLnJlbW92ZSgpO1xuICAgIGVmZmVjdHMuY2xhc3NMaXN0LnJlbW92ZShcInBsYXlpbmdcIik7XG4gICAgaW1hZ2VzLmZvckVhY2goKGltYWdlKSA9PiB7XG4gICAgICBpbWFnZS5vbm1vdXNlZW50ZXIgPSBudWxsO1xuICAgICAgaW1hZ2UuY2xhc3NMaXN0LnJlbW92ZShcImltYWdlTWF0Y2hcIiwgXCJpbWFnZU5vTWF0Y2hcIik7XG4gICAgfSk7XG4gICAgcmVzdG9yZUJvYXJkKHNvbmcpO1xuICB9XG5cbiAgc29uZy5hZGRFdmVudExpc3RlbmVyKFwicGF1c2VcIiwgb25QYXVzZSk7XG4gIHNvbmcuYWRkRXZlbnRMaXN0ZW5lcihcImVuZGVkXCIsIG9uRW5kZWQpO1xuICBzb25nLmFkZEV2ZW50TGlzdGVuZXIoXCJnYW1lc3RvcFwiLCBvblN0b3ApO1xuXG4gIGZ1bmN0aW9uIG1hdGNoRnJhbWUoKSB7XG4gICAgaWYgKHNlc3Npb24ucGF1c2VkKSByZXR1cm47XG4gICAgaWYgKCFzY3JvbGxlZCkge1xuICAgICAgZWZmZWN0cy5zY3JvbGxJbnRvVmlldygpO1xuICAgICAgc2Nyb2xsZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIGh1ZSA9IHJhbmRJblJhbmdlKDEsIDM2MCk7XG4gICAgb3BhY2l0eSA9IE1hdGgucmFuZG9tKCkudG9GaXhlZCgxKTtcblxuICAgIGxldCBkYXRhID0gbmV3IFVpbnQ4QXJyYXkoYW5hbHlzZXIuZnJlcXVlbmN5QmluQ291bnQpO1xuICAgIGFuYWx5c2VyLmdldEJ5dGVGcmVxdWVuY3lEYXRhKGRhdGEpO1xuXG4gICAgdXBkYXRlQ2FudmFzKGNhbnZhcywgY2FudmFzQ3R4LCBkYXRhLCBodWUpO1xuXG4gICAgbGV0IGN1cnJlbnRJbWFnZXMgPSBlZmZlY3RzLnF1ZXJ5U2VsZWN0b3JBbGwoXCJpbWdcIik7XG5cbiAgICB0cnkge1xuICAgICAgcGljMS5zcmMgPSB0cmlwcGxlSW1hZ2VzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGRhdGFbMF0pXS5zcmM7XG4gICAgICBwaWMyLnNyYyA9IGN1cnJlbnRJbWFnZXNbTWF0aC5yb3VuZChNYXRoLnJhbmRvbSgpICogMTAwKV0uc3JjO1xuICAgICAgcGljMy5zcmMgPSB0cmlwcGxlSW1hZ2VzW2RhdGFbMF1dLnNyYztcblxuICAgICAgbGV0IGljb25zTGVmdCA9IGN1cnJlbnRJbWFnZXMubGVuZ3RoO1xuICAgICAgY29uc3Qgc2xvdHMgPSBbcGljMS5zcmMsIHBpYzIuc3JjLCBwaWMzLnNyY107XG5cbiAgICAgIGltYWdlcy5mb3JFYWNoKChpbWFnZSkgPT4ge1xuICAgICAgICBpbWFnZS5jbGFzc0xpc3QuYWRkKFwiaW1hZ2VOb01hdGNoXCIpO1xuICAgICAgICBpZiAoc2xvdHMuaW5jbHVkZXMoaW1hZ2Uuc3JjKSkge1xuICAgICAgICAgIGltYWdlLmNsYXNzTGlzdC5yZW1vdmUoXCJpbWFnZU5vTWF0Y2hcIik7XG4gICAgICAgICAgaW1hZ2UuY2xhc3NMaXN0LmFkZChcImltYWdlTWF0Y2hcIik7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgaW1hZ2UuY2xhc3NMaXN0LmFkZChcImltYWdlTm9NYXRjaFwiKTtcbiAgICAgICAgICBpbWFnZS5jbGFzc0xpc3QucmVtb3ZlKFwiaW1hZ2VNYXRjaFwiKTtcbiAgICAgICAgfVxuICAgICAgICBpbWFnZS5vbm1vdXNlZW50ZXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgaWYgKHNlc3Npb24ucGF1c2VkKSByZXR1cm47XG4gICAgICAgICAgaWYgKHNsb3RzLmluY2x1ZGVzKGltYWdlLnNyYykpIHtcbiAgICAgICAgICAgIHNlc3Npb24uY2xlYXJlZC5wdXNoKGltYWdlLnByZXZpb3VzRWxlbWVudFNpYmxpbmcsIGltYWdlKTtcbiAgICAgICAgICAgIGltYWdlLnByZXZpb3VzRWxlbWVudFNpYmxpbmcucmVtb3ZlKCk7XG4gICAgICAgICAgICBpbWFnZS5yZW1vdmUoKTtcbiAgICAgICAgICAgIC8vIHNvbmcucGxheWJhY2tSYXRlIC09IDEuMDtcbiAgICAgICAgICAgIGlmIChpY29uc0xlZnQgPD0gNjAgJiYgc29uZy5wbGF5YmFja1JhdGUgPj0gMC4xKSB7XG4gICAgICAgICAgICAgIGlmIChzb25nLnBsYXliYWNrUmF0ZSA+PSAwLjgpIHtcbiAgICAgICAgICAgICAgICBzb25nLnBsYXliYWNrUmF0ZSA9IE51bWJlcigoc29uZy5wbGF5YmFja1JhdGUgLSAwLjgpLnRvRml4ZWQoMSkpO1xuICAgICAgICAgICAgICAgIC8vIHNvbmcucGxheWJhY2tSYXRlIC09IDAuODtcbiAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBzb25nLnBsYXliYWNrUmF0ZSA9IE51bWJlcihcbiAgICAgICAgICAgICAgICAgIChzb25nLnBsYXliYWNrUmF0ZSAtIDAuMSkudG9GaXhlZCgxKVxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgLy8gc29uZy5wbGF5YmFja1JhdGUgLT0gMC4xO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGlmIChpY29uc0xlZnQgPD0gNjAgJiYgc29uZy5wbGF5YmFja1JhdGUgPD0gMTUuOSkge1xuICAgICAgICAgICAgICBzb25nLnBsYXliYWNrUmF0ZSA9IE51bWJlcigoc29uZy5wbGF5YmFja1JhdGUgKyAwLjEpLnRvRml4ZWQoMSkpO1xuICAgICAgICAgICAgICAvLyBzb25nLnBsYXliYWNrUmF0ZSArPSAwLjE7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHNjb3JlLmlubmVySFRNTCA9IGBTb3VuZHMgQ2xlYXJlZDogJHsxMDEgLSBpY29uc0xlZnR9YDtcbiAgICAgICAgfTtcbiAgICAgIH0pO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH1cbn1cblxuLy8gZnVuY3Rpb24gZW5kRWFybHkoc29uZykge1xuLy8gICBzb25nLnZvbHVtZSAtPSAwLjM7XG4vLyAgIHNvbmcucGxheWJhY2tSYXRlICs9IDE7XG4vLyAgIHNldFRpbWVvdXQoKCkgPT4gKHNvbmcuY3VycmVudFRpbWUgKz0gdGltZVJlbWFpbmluZyhzb25nKSAtIDEwKSwgMjAwMCk7XG4vLyB9XG5cbi8vIGNvbnN0IHRpbWVSZW1haW5pbmcgPSAoc29uZykgPT4gc29uZy5kdXJhdGlvbiAtIHNvbmcuY3VycmVudFRpbWU7XG5cbmV4cG9ydCBmdW5jdGlvbiBlbmRHYW1lKGVmZmVjdHMsIHN0YXJ0LCB0cmFja3MsIHNvbmcpIHtcbiAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJnYW1lRnJhbWVcIikucmVtb3ZlKCk7XG4gIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYW52YXMnKS5yZW1vdmUoKTtcblxuICBsZXQgaWNvbnNMZWZ0ID0gZWZmZWN0cy5xdWVyeVNlbGVjdG9yQWxsKFwiaW1nXCIpLmxlbmd0aDtcbiAgLy8gU2NvcmUgaXMgYmFzZWQgb24gd2hhdCB3YXMgY2xlYXJlZDsgbm93IHJlZmlsbCB0aGUgYm9hcmQgZm9yIHRoZSBuZXh0IGdhbWUuXG4gIHJlc3RvcmVCb2FyZChzb25nKTtcblxuICBjb25zdCBlbmQgPSBuZXcgRGF0ZSgpO1xuICBjb25zdCBkaWZmID0gKGVuZCAtIHN0YXJ0KSAvIDEwMDA7XG5cbiAgbGV0IGJvbnVzO1xuXG4gIGNvbnN0IG1zZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgbXNnLmNsYXNzTmFtZSA9IFwibXNnXCI7XG4gIHRyYWNrcy5pbnNlcnRBZGphY2VudEVsZW1lbnQoXCJhZnRlcmVuZFwiLCBtc2cpO1xuICAvLyBjb25zb2xlLmxvZyhgaWNvbnMgbGVmdDogJHtpY29uc0xlZnR9YCk7XG5cbiAgaWYgKGljb25zTGVmdCA8PSAwKSB7XG4gICAgYm9udXMgPSBNYXRoLnJvdW5kKHNvbmcuZHVyYXRpb24gKiBkaWZmICogKDEwMCAtIGljb25zTGVmdCkpO1xuICAgIG1zZy5pbm5lckhUTUwgPSBgVGhlIFdoZWVsLiBFbGVjdHJpY2l0eS4gVGhlIEF1dG9tb2JpbGUuIEZsaWdodC4gVGhlIE1vb25sYW5kaW5nLiBDb21wdXRlcnMuIFRoZSBJbnRlcm5ldC48YnIvPiBcbiAgICAgICAgICAgQW5kIG5vdyB0aGVyZSdzIFlPVSwgd2hvIGJyaW5ncyBvbmUgbW9yZSBlbnRyeSBvbnRvIHRoZSBsaXN0IG9mIHNvbWUgb2YgbWFua2luZOKAmXMgZ3JlYXRlc3QgYWNoZWl2ZW1lbnRzLjxici8+XG4gICAgICAgICAgIFlPVS4uLndobyBjbGVhcmVkIEFMTCA8c3Ryb25nPiR7XG4gICAgICAgICAgICAgMTAwIC0gaWNvbnNMZWZ0XG4gICAgICAgICAgIH08L3N0cm9uZz4gc291bmRzIG9mZiB0aGUgYm9hcmQsIGFuZCA8YnIvPlxuICAgICAgICAgICBZT1Ugd2hvIHJhY2tlZCB1cCA8c3Ryb25nPiR7Ym9udXN9PC9zdHJvbmc+IGJvbnVzIHBvaW50cyBpbiB0aGUgcHJvY2Vzcy5gO1xuICAgIG1zZy5jbGFzc0xpc3QuYWRkKFwibXNnMTAwXCIpO1xuICB9IGVsc2UgaWYgKGljb25zTGVmdCA8PSAxNSkge1xuICAgIGJvbnVzID0gTWF0aC5yb3VuZCgoc29uZy5kdXJhdGlvbiAtIGRpZmYpICogKDEwMCAtIGljb25zTGVmdCkpO1xuICAgIG1zZy5pbm5lckhUTUwgPSBgWW91IGNsZWFyZWQgPHN0cm9uZz4ke1xuICAgICAgMTAwIC0gaWNvbnNMZWZ0XG4gICAgfTwvc3Ryb25nPiBzb3VuZHMgb2ZmIHRoZSBib2FyZFxuICAgICAgICAgICBsaWtlIGEgdHJ1ZSBiYXckJCEhPGJyLz4gQW5kIGFzIGlmIHRoYXQgd2VyZW4ndCBlbm91Z2gsIFxuICAgICAgICAgICB5b3UgZ290IDxzdHJvbmc+JHtib251c308L3N0cm9uZz4gYm9udXMgcG9pbnRzIGZvciB3YXZpbmcgeW91ciBtb3VzZSBleHRyYSBtYW5pYWNhbGx5Li4uPGJyLz5Eb24ndCBsZXQgaXQgZ2V0IHRvIHlvdXIgaGVhZCBub3cuYDtcbiAgICBtc2cuY2xhc3NMaXN0LmFkZChcIm1zZzg1XCIpO1xuICB9IGVsc2UgaWYgKGljb25zTGVmdCA8PSAzMCkge1xuICAgIGJvbnVzID0gTWF0aC5yb3VuZCgoc29uZy5kdXJhdGlvbiAvIGRpZmYpICogKDEwMCAtIGljb25zTGVmdCkpO1xuICAgIG1zZy5pbm5lckhUTUwgPSBgWW91IGNsZWFyZWQgPHN0cm9uZz4ke1xuICAgICAgMTAwIC0gaWNvbnNMZWZ0XG4gICAgfTwvc3Ryb25nPiBzb3VuZHMgb2ZmIHRoZSBib2FyZCBsaWtlIGEgbWF5YmUgc29vbiB0byBiZSBiYXckJCwgbm90IGJhZC48YnIvPiBcbiAgICAgICAgICAgWW91IGdvdCA8c3Ryb25nPiR7Ym9udXN9PC9zdHJvbmc+IGJvbnVzIHBvaW50cyBmb3IgZWZmaWNpZW5jeS5gO1xuICAgIG1zZy5jbGFzc0xpc3QuYWRkKFwibXNnNzBcIik7XG4gIH0gZWxzZSBpZiAoaWNvbnNMZWZ0IDw9IDUwKSB7XG4gICAgYm9udXMgPSBNYXRoLnJvdW5kKHNvbmcuZHVyYXRpb24gLSBkaWZmKTtcbiAgICBtc2cuaW5uZXJIVE1MID0gYFlvdSBjbGVhcmVkIDxzdHJvbmc+JHtcbiAgICAgIDEwMCAtIGljb25zTGVmdFxuICAgIH08L3N0cm9uZz4gc291bmQgbGlrZSBhIHRydWUgYXZlcmFnZSBKb2UsIGp1c3QgZW5vdWdoIHRvIGdldCBieS48YnIvPiBcbiAgICAgICAgICAgWW91IGdldCA8c3Ryb25nPiR7Ym9udXN9PC9zdHJvbmc+IGJvbnVzIHBvaW50cyBmb3IgZXhpc3RpbmcuYDtcbiAgICBtc2cuY2xhc3NMaXN0LmFkZChcIm1zZzUwXCIpO1xuICB9IGVsc2UgaWYgKGljb25zTGVmdCA8PSA3NSkge1xuICAgIGJvbnVzID0gTWF0aC5yb3VuZChzb25nLmR1cmF0aW9uIC8gZGlmZik7XG4gICAgbXNnLmlubmVySFRNTCA9IGBIbW0sIHlvdSBvbmx5IGNsZWFyZWQgPHN0cm9uZz4ke1xuICAgICAgMTAwIC0gaWNvbnNMZWZ0XG4gICAgfTwvc3Ryb25nPiBzb3VuZHMuLi5cbiAgICAgICAgICAgWW91IHVtbSwgZ290IHNvbWV0aGluZyBvbiB5b3VyIG1pbmQ/PGJyLz4gXG4gICAgICAgICAgIGVoIGl0IGNvdWxkIGJlIHdvcnNlLCBhdCBsZWFzdCB5b3UgZ290IGEgbGl0dGxlIHBvY2tldCBjaGFuZ2UuPGJyLz4gIFxuICAgICAgICAgICBIZXJlLCB0YWtlIHRoZXNlIDxzdHJvbmc+JHtib251c308L3N0cm9uZz4gYm9udXMgcG9pbnRzIGFuZCBnbyBidXkgeW91cnNlbGYgYSBzb3VwIG9yIHNvbWV0aGluZy5gO1xuICAgIG1zZy5jbGFzc0xpc3QuYWRkKFwibXNnMjVcIik7XG4gIH0gZWxzZSB7XG4gICAgYm9udXMgPSBNYXRoLnJvdW5kKGRpZmYgLSBzb25nLmR1cmF0aW9uIC0gMTApO1xuICAgIG1zZy5pbm5lckhUTUwgPSBgV2hvYSB3aG9hIHdob2EuLi5hcmUgeW91IGEgYm90PyBNYXliZSB5b3Ugc2F3IGEgbW91c2UgYW5kXG4gICAgICAgICAgIHlvdSBoYWQgdG8gZ28gZGVhbCB3aXRoIHRoYXQgZHVyaW5nIHRoZSBzb25nPyA8YnIvPiBJZiBub3QsIHRoZW4gaXQgbWlnaHQgYmUgdGltZSBmb3JcbiAgICAgICAgICAgc29tZSBzZXJpb3VzIHNlbGYtcmVmbGVjdGlvbiBhbmQgYXNrIHlvdXJzZWxmLCA8YnIvPiBcImhvdyBtdWNoIGxvbmdlciBkbyBJIHdhbnQgdG8gYmUgdGhlXG4gICAgICAgICAgIHBlcnNvbiB3aG8gb25seSBjbGVhcnMgPHN0cm9uZz4ke1xuICAgICAgICAgICAgIDEwMCAtIGljb25zTGVmdFxuICAgICAgICAgICB9PC9zdHJvbmc+IHNvdW5kcyBvZmYgdGhlIGJvYXJkXCI/IDxici8+XG4gICAgICAgICAgIFdlbGwgaGVyZSwgdGFrZSB0aGVzZSAgPHN0cm9uZz4ke2JvbnVzfTwvc3Ryb25nPiBib251cyAtLSBvaCB3YWl0LCBubywgaXQgbG9va3MgbGlrZSB5b3Ugb3dlIG1lIHBvaW50cy5gO1xuICAgIG1zZy5jbGFzc0xpc3QuYWRkKFwibXNnMFwiKTtcbiAgfVxuXG4gIHNldFRpbWVvdXQoKCkgPT4gaGlnaFNjb3JlQ2hlY2soYm9udXMpLCAyMDAwKTtcblxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsICgpID0+IHtcbiAgICBtc2cuaGlkZGVuID0gdHJ1ZTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGhpZ2hTY29yZUNoZWNrKG51bSkge1xuICBpZiAoIWxvY2FsU3RvcmFnZS5zY29yZXMpIGxvY2FsU3RvcmFnZS5zY29yZXMgPSAne1wiXCI6MCxcIiBcIjowLFwiICBcIjowfSc7XG5cbiAgbGV0IHNjb3JlcyA9IEpTT04ucGFyc2UobG9jYWxTdG9yYWdlLnNjb3Jlcyk7XG4gIGxldCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXMoc2NvcmVzKTtcblxuICBsZXQgaSA9IDA7XG4gIGZvciAobGV0IFtrZXksIHZhbF0gb2YgZW50cmllcykge1xuICAgIGlmIChudW0gPiB2YWwpIHtcbiAgICAgIGxldCBuYW1lID0gcHJvbXB0KFwiRW50ZXIgeW91ciBuYW1lOiBcIik7XG4gICAgICBuYW1lID0gZHVwQ2hlY2sobmFtZSwgc2NvcmVzKTtcblxuICAgICAgZW50cmllcy5zcGxpY2UoaSwgMCwgW25hbWUsIG51bV0pO1xuICAgICAgaWYgKGVudHJpZXMubGVuZ3RoID4gMykgZW50cmllcy5wb3AoKTtcblxuICAgICAgc2NvcmVzID0gT2JqZWN0LmZyb21FbnRyaWVzKGVudHJpZXMpO1xuICAgICAgbG9jYWxTdG9yYWdlLnNjb3JlcyA9IEpTT04uc3RyaW5naWZ5KHNjb3Jlcyk7XG4gICAgICBicmVhaztcbiAgICB9XG4gICAgaSsrO1xuICB9XG4gIHNob3dIaWdoU2NvcmVzKCk7XG4gIHJldHVybiBsb2NhbFN0b3JhZ2Uuc2NvcmVzO1xufVxuXG5mdW5jdGlvbiBkdXBDaGVjayhuYW1lLCBvYmopIHtcbiAgaWYgKG5hbWUgaW4gb2JqKSBuYW1lID0gZHVwQ2hlY2sobmFtZSArIDAsIG9iaik7XG4gIHJldHVybiBuYW1lO1xufVxuXG5mdW5jdGlvbiBzaG93SGlnaFNjb3JlcygpIHtcbiAgY29uc3QgaGlnaFNjb3JlcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuaGlnaFNjb3Jlc1wiKTtcbiAgY29uc3Qgc2NvcmVzUHJlc2VudCA9IEJvb2xlYW4oaGlnaFNjb3Jlcyk7XG5cbiAgY29uc3Qgc2NvcmVzID0gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2Uuc2NvcmVzKTtcblxuICBjb25zdCB1bCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJ1bFwiKTtcbiAgdWwuY2xhc3NOYW1lID0gXCJoaWdoU2NvcmVzXCI7XG4gIHVsLmlubmVySFRNTCA9ICc8aDEgaWQ9XCJzY29yZUhlYWRlclwiPkhpZ2ggU2NvcmVzPC9oMT4nO1xuXG4gIGNvbnN0IHByZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwcmVcIik7XG4gIHByZS5pbm5lckhUTUwgPSBcInhcIjtcbiAgdWwucHJlcGVuZChwcmUpO1xuICBwcmUub25jbGljayA9ICgpID0+IGNsb3NlSGlnaFNjb3JlcygpO1xuXG4gIGZvciAobGV0IFtuYW1lLCBzY29yZV0gb2YgT2JqZWN0LmVudHJpZXMoc2NvcmVzKSkge1xuICAgIGlmIChuYW1lLnRyaW0oKSkge1xuICAgICAgbGV0IGxpID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgICAgbGkuaW5uZXJIVE1MID0gYDxiPiR7bmFtZS5yZXBsYWNlKC8wL2csIFwiXCIpfSA8L2I+ICAke3Njb3JlfWA7XG4gICAgICB1bC5hcHBlbmQobGkpO1xuICAgIH1cbiAgfVxuXG4gIGlmIChzY29yZXNQcmVzZW50KSBoaWdoU2NvcmVzLnJlbW92ZSgpO1xuICBkb2N1bWVudC5ib2R5LmFwcGVuZCh1bCk7XG5cbiAgZnVuY3Rpb24gY2xvc2VIaWdoU2NvcmVzKCkge1xuICAgIHVsLmNsYXNzTGlzdC5hZGQoXCJocy1taW5pbWl6ZWRcIik7XG4gICAgdWwuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIChlKSA9PiB7XG4gICAgICBpZiAoIWUudGFyZ2V0LmNvbnRhaW5zKHByZSkpIHtcbiAgICAgICAgdWwuY2xhc3NMaXN0LnJlbW92ZShcImhzLW1pbmltaXplZFwiKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuXG53aW5kb3cuc2hvd0hpZ2hTY29yZXMgPSBzaG93SGlnaFNjb3JlcztcbiIsImltcG9ydCB7IGFkZExhYmVsLCBzZXRBdHRyaWJ1dGVzLCBwcm94eVVybCwgcnVuT25LZXlzIH0gZnJvbSBcIi4vdXRpbFwiO1xuaW1wb3J0IHsga2V5cyB9IGZyb20gXCIuL2tleWJvYXJkL25vdGVGcmVxXCI7XG5cbmV4cG9ydCBjb25zdCBhY3RpdmF0ZVBpYW5vID0gKGF1ZGlvQ3R4KSA9PiB7XG4gIGxldCBvc2NpbGxhdG9yLCBkaXN0b3J0aW9uLCByZXZlcmIsIGtleWJvYXJkLCBrYkNvbnRhaW5lciwgcGlhbm9Db250cm9scztcblxuICBmdW5jdGlvbiBtYWtlUGlhbm8oKSB7XG4gICAgb3NjaWxsYXRvciA9IG1ha2VPc2NpbGxhdG9yKGF1ZGlvQ3R4KTtcbiAgICBvc2NpbGxhdG9yLnN0YXJ0KCk7XG5cbiAgICAoa2V5Ym9hcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpKSxcbiAgICAgIChrYkNvbnRhaW5lciA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIikpLFxuICAgICAgKHBpYW5vQ29udHJvbHMgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZmllbGRzZXRcIikpO1xuXG4gICAgc2V0QXR0cmlidXRlcyhrZXlib2FyZCwgeyBpZDogXCJrZXlib2FyZFwiLCBjbGFzczogXCJrZXlib2FyZFwiIH0pO1xuICAgIHNldEF0dHJpYnV0ZXMoa2JDb250YWluZXIsIHsgaWQ6IFwia2V5Ym9hcmRDb250YWluZXJcIiwgY2xhc3M6IFwia2JjXCIgfSk7XG4gICAgcGlhbm9Db250cm9scy5zZXRBdHRyaWJ1dGUoXCJjbGFzc1wiLCBcInBpYW5vQ29udHJvbHNcIik7XG5cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBrZXlzKSB7XG4gICAgICBjb25zdCBzcGFuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgICBzcGFuLmlkID0ga2V5Lm5vdGU7XG4gICAgICBzcGFuLmRhdGFzZXRbXCJmcmVxXCJdID0ga2V5LmZyZXE7XG5cbiAgICAgIGlmIChrZXkubm90ZS5pbmNsdWRlcyhcIiNcIikpIHtcbiAgICAgICAgc3Bhbi5jbGFzc05hbWUgPSBcInNoYXJwXCI7XG4gICAgICAgIHJ1bk9uS2V5cyhcbiAgICAgICAgICAoKSA9PiBzZXRGcmVxKGtleS5mcmVxKSxcbiAgICAgICAgICAnU2hpZnRMZWZ0JyxcbiAgICAgICAgICBgS2V5JHtrZXkubm90ZVswXX1gLFxuICAgICAgICAgIGBEaWdpdCR7a2V5Lm5vdGVbMl19YFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3Bhbi5jbGFzc05hbWUgPSBcIndob2xlXCI7XG4gICAgICAgIHNwYW4uY2xhc3NMaXN0LmFkZChrZXkubm90ZVswXSk7XG4gICAgICAgIHJ1bk9uS2V5cygoKSA9PiBzZXRGcmVxKGtleS5mcmVxKSwgYEtleSR7a2V5Lm5vdGVbMF19YCwgYERpZ2l0JHtrZXkubm90ZVsxXX1gKTtcbiAgICAgIH1cbiAgICAgIHNwYW4uY2xhc3NMaXN0LmFkZChgbm90ZSR7a2V5Lm5vdGUuc2xpY2UoLTEpfWApO1xuXG4gICAgICBzcGFuLmlubmVySFRNTCA9IGAke2tleS5ub3RlLnNsaWNlKDAsIC0xKX0gPHN1YiBjbGFzcz1zdWIke2tleS5ub3RlLnNsaWNlKFxuICAgICAgICAtMVxuICAgICAgKX0gc3R5bGU9XCJjb2xvcjogbGlnaHRncmV5O1wiPiR7a2V5Lm5vdGUuc2xpY2UoLTEpfTwvc3ViPmA7XG4gICAgICBzcGFuLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZWRvd25cIiwgKCkgPT4gc2V0RnJlcShrZXkuZnJlcSkpO1xuICAgICAga2V5Ym9hcmQuYXBwZW5kKHNwYW4pO1xuICAgIH1cblxuICAgIGtiQ29udGFpbmVyLmFwcGVuZChwaWFub0NvbnRyb2xzLCBrZXlib2FyZCk7XG4gICAgY29uc3QgW2Rpc3RSYW5nZSwgcmV2ZXJiQnV0dG9uc10gPSBbYWRkRGlzdG9ydGlvblJhbmdlKCksIGFkZFJldmVyYkJ1dHRvbnMoKV07XG4gICAgcGlhbm9Db250cm9scy5hcHBlbmQoZGlzdFJhbmdlLCByZXZlcmJCdXR0b25zKTtcbiAgICBkb2N1bWVudC5ib2R5LmFwcGVuZChrYkNvbnRhaW5lcik7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZSkgPT4ge1xuICAgICAgaWYgKGUuY29kZSA9PT0gXCJLZXlUXCIpIHtcbiAgICAgICAgaWYgKCFrZXlib2FyZC5jbGFzc0xpc3QuY29udGFpbnMoXCJrZXlib2FyZC10b3BcIikpIHtcbiAgICAgICAgICBrZXlib2FyZC5jbGFzc0xpc3QuYWRkKFwia2V5Ym9hcmQtdG9wXCIpO1xuICAgICAgICAgIGtiQ29udGFpbmVyLmNsYXNzTGlzdC5hZGQoXCJrYmMtdG9wXCIpO1xuICAgICAgICAgIGVmZmVjdHMuY2xhc3NMaXN0LmFkZChcInNoaWZ0ZWRcIik7XG4gICAgICAgICAgc3RhZ2UuaW5zZXJ0QmVmb3JlKGtleWJvYXJkQ29udGFpbmVyLCBlZmZlY3RzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBrZXlib2FyZC5jbGFzc0xpc3QucmVtb3ZlKFwia2V5Ym9hcmQtdG9wXCIpO1xuICAgICAgICAgIGtiQ29udGFpbmVyLmNsYXNzTGlzdC5yZW1vdmUoXCJrYmMtdG9wXCIpO1xuICAgICAgICAgIGVmZmVjdHMuY2xhc3NMaXN0LnJlbW92ZShcInNoaWZ0ZWRcIik7XG4gICAgICAgICAgLy8gc3RhZ2UuaW5zZXJ0QmVmb3JlKGVmZmVjdHMsIGtleWJvYXJkQ29udGFpbmVyKTtcbiAgICAgICAgICBzdGFnZS5pbnNlcnRBZGphY2VudEVsZW1lbnQoXCJhZnRlcmVuZFwiLCBrZXlib2FyZENvbnRhaW5lcik7XG4gICAgICAgICAgZG9jdW1lbnQuYm9keS5pbnNlcnRCZWZvcmUoZm9vdGVyLCBrZXlib2FyZENvbnRhaW5lcik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGtleWJvYXJkLmFkZEV2ZW50TGlzdGVuZXIoXCJtb3VzZW92ZXJcIiwgcGxheVdob2xlcyk7XG5cbiAgICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwibW91c2Vtb3ZlXCIsIChlKSA9PiB7XG4gICAgICBpZiAoa2JDb250YWluZXIuY29udGFpbnMoZS50YXJnZXQpKSByZXR1cm47XG4gICAgICBvc2NpbGxhdG9yLmRpc2Nvbm5lY3QoKTtcbiAgICB9KTtcblxuICAgIGZ1bmN0aW9uIHNldEZyZXEoaHopIHtcbiAgICAgIG9zY2lsbGF0b3IuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGh6LCBhdWRpb0N0eC5jdXJyZW50VGltZSk7XG4gICAgfVxuXG4gICAgZnVuY3Rpb24gcGxheVdob2xlcyhldmVudCkge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gZXZlbnQudGFyZ2V0O1xuICAgICAgaWYgKCF0YXJnZXQuY2xhc3NMaXN0LmNvbnRhaW5zKFwid2hvbGVcIikpIHJldHVybjtcbiAgICAgIHNldEZyZXEodGFyZ2V0LmRhdGFzZXRbXCJmcmVxXCJdKTtcbiAgICAgIGNvbm5lY3RPc2NpbGxhdG9yKCk7XG4gICAgfVxuICB9XG5cbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgKGUpID0+IHtcbiAgICBpZiAoZS5jb2RlID09PSBcIktleVBcIikge1xuICAgICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwia2V5Ym9hcmRcIikpIHJldHVybjtcbiAgICAgIG1ha2VQaWFubygpO1xuICAgIH1cbiAgICBpZiAoZS5jb2RlID09PSBcIktleVFcIikge1xuICAgICAgaGlkZVBpYW5vKCk7XG4gICAgfVxuICB9KTtcblxuICBmdW5jdGlvbiBoaWRlUGlhbm8oKSB7XG4gICAgaWYgKGtiQ29udGFpbmVyKSB7XG4gICAgICBrYkNvbnRhaW5lci5yZW1vdmUoKTtcbiAgICAgIG9zY2lsbGF0b3IuZGlzY29ubmVjdCgpO1xuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIG1ha2VPc2NpbGxhdG9yKGF1ZGlvQ3R4KSB7XG4gICAgY29uc3Qgb3NjaWxsYXRvciA9IGF1ZGlvQ3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcblxuICAgIGNvbnN0IHNpbmVUZXJtcyA9IG5ldyBGbG9hdDMyQXJyYXkoWzAsIDAsIDEsIDAsIDFdKTtcbiAgICBjb25zdCBjb3NpbmVUZXJtcyA9IG5ldyBGbG9hdDMyQXJyYXkoc2luZVRlcm1zLmxlbmd0aCk7XG4gICAgY29uc3QgY3VzdG9tV2F2ZSA9IGF1ZGlvQ3R4LmNyZWF0ZVBlcmlvZGljV2F2ZShjb3NpbmVUZXJtcywgc2luZVRlcm1zKTtcbiAgICBvc2NpbGxhdG9yLnNldFBlcmlvZGljV2F2ZShjdXN0b21XYXZlKTtcbiAgICByZXR1cm4gb3NjaWxsYXRvcjtcbiAgfVxuXG4gIGZ1bmN0aW9uIGNvbm5lY3RPc2NpbGxhdG9yKCkge1xuICAgIGNvbnN0IG5vZGVzID0gW2F1ZGlvQ3R4LmRlc3RpbmF0aW9uLCBkaXN0b3J0aW9uLCByZXZlcmJdO1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBub2Rlcykgb3NjaWxsYXRvci5jb25uZWN0KG5vZGUpO1xuICB9XG5cbiAgZnVuY3Rpb24gbWFrZURpc3RvcnRpb24oYW10KSB7XG4gICAgZGlzdG9ydGlvbiA9IGF1ZGlvQ3R4LmNyZWF0ZVdhdmVTaGFwZXIoKTtcbiAgICBkaXN0b3J0aW9uLmNvbm5lY3QoYXVkaW9DdHguZGVzdGluYXRpb24pO1xuICAgIG9zY2lsbGF0b3IuY29ubmVjdChkaXN0b3J0aW9uKTtcbiAgICBkaXN0b3J0aW9uLm92ZXJzYW1wbGUgPSBcIjR4XCI7XG4gICAgZGlzdG9ydGlvbi5jdXJ2ZSA9IG1ha2VEaXN0b3J0aW9uQ3VydmUoYW10KTtcbiAgICByZXR1cm4gZGlzdG9ydGlvbjtcbiAgfVxuXG4gIGZ1bmN0aW9uIG1ha2VEaXN0b3J0aW9uQ3VydmUoYW1vdW50KSB7XG4gICAgbGV0IGsgPSB0eXBlb2YgYW1vdW50ID09PSBcIm51bWJlclwiID8gYW1vdW50IDogNTAsXG4gICAgICBuX3NhbXBsZXMgPSA0NDEwMCxcbiAgICAgIGN1cnZlID0gbmV3IEZsb2F0MzJBcnJheShuX3NhbXBsZXMpLFxuICAgICAgZGVnID0gTWF0aC5QSSAvIDE4MCxcbiAgICAgIGkgPSAwLFxuICAgICAgeDtcbiAgICBmb3IgKDsgaSA8IG5fc2FtcGxlczsgKytpKSB7XG4gICAgICB4ID0gKGkgKiAyKSAvIG5fc2FtcGxlcyAtIDE7XG4gICAgICBjdXJ2ZVtpXSA9ICgoMyArIGspICogeCAqIDIwICogZGVnKSAvIChNYXRoLlBJICsgayAqIE1hdGguYWJzKHgpKTtcbiAgICB9XG4gICAgcmV0dXJuIGN1cnZlO1xuICB9XG5cbiAgZnVuY3Rpb24gYWRkRGlzdG9ydGlvblJhbmdlKCkge1xuICAgIGNvbnN0IGRpc3RSYW5nZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbnB1dFwiKTtcbiAgICBzZXRBdHRyaWJ1dGVzKGRpc3RSYW5nZSwge1xuICAgICAgaWQ6IFwiZGlzdFJhbmdlXCIsXG4gICAgICB0eXBlOiBcInJhbmdlXCIsXG4gICAgICBuYW1lOiBcImRpc3RvcnRpb25cIixcbiAgICAgIG1pbjogMCxcbiAgICAgIG1heDogMTAwMCxcbiAgICAgIHN0ZXA6IDEsXG4gICAgfSk7XG5cbiAgICBkaXN0UmFuZ2Uub25pbnB1dCA9ICgpID0+IHtcbiAgICAgIG1ha2VEaXN0b3J0aW9uKGRpc3RSYW5nZS52YWx1ZSk7XG4gICAgfTtcblxuICAgIHJldHVybiBhZGRMYWJlbChkaXN0UmFuZ2UpO1xuICB9XG5cbiAgZnVuY3Rpb24gYWRkUmV2ZXJiQnV0dG9ucygpIHtcbiAgICBjb25zdCByZXZlcmJzID0gW1xuICAgICAgXCJCb3R0bGUgSGFsbFwiLFxuICAgICAgXCJEZWVwIFNwYWNlXCIsXG4gICAgICBcIkdvaW5nIEhvbWVcIixcbiAgICAgIFwiSW4gVGhlIFNpbG9cIixcbiAgICAgIFwiTWFzb25pYyBMb2RnZVwiLFxuICAgICAgXCJOaWNlIERydW0gUm9vbVwiLFxuICAgICAgXCJPbiBhIFN0YXJcIixcbiAgICAgIFwiUGFya2luZyBHYXJhZ2VcIixcbiAgICAgIFwiUmF5c1wiLFxuICAgICAgXCJWb2NhbCBEdW9cIixcbiAgICBdO1xuICAgIGNvbnN0IHVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInVsXCIpO1xuICAgIHNldEF0dHJpYnV0ZXModWwsIHsgaWQ6IFwicmV2ZXJiQnV0dG9uc1wiLCBjbGFzczogXCJyZXZlcmJCdXR0b25zXCIgfSk7XG5cbiAgICBmb3IgKGNvbnN0IHJldmVyYiBvZiByZXZlcmJzKSB7XG4gICAgICBjb25zdCBsaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICAgIHNldEF0dHJpYnV0ZXMobGksIHsgaWQ6IHJldmVyYi5yZXBsYWNlKC9cXHMvZywgXCJcIiksIGNsYXNzOiBcInJldmVyYlwiIH0pO1xuICAgICAgbGkuaW5uZXJIVE1MID0gcmV2ZXJiO1xuXG4gICAgICBsaS5vbmNsaWNrID0gKCkgPT4ge1xuICAgICAgICBjb25uZWN0UmV2ZXJiKHJldmVyYik7XG4gICAgICAgIG1hcmtSZXZlcmJTZWxlY3RlZChsaSk7XG4gICAgICB9O1xuICAgICAgdWwuYXBwZW5kKGxpKTtcbiAgICB9XG5cbiAgICBjb25zdCBmcmFnbWVudCA9IGRvY3VtZW50LmNyZWF0ZURvY3VtZW50RnJhZ21lbnQoKTtcbiAgICBmcmFnbWVudC5hcHBlbmQodWwpO1xuICAgIHVsLmluc2VydEFkamFjZW50SFRNTChcImJlZm9yZWJlZ2luXCIsICc8aDEgaWQ9XCJyZXZlcmJUaXRsZVwiPlJldmVyYjwvaDE+Jyk7XG5cbiAgICByZXR1cm4gZnJhZ21lbnQ7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBjb25uZWN0UmV2ZXJiKHNvdW5kKSB7XG4gICAgY29uc3QgcmV2ZXJiRm9sZGVyID0gXCJodHRwczovL3N0ZXJlby1maWRlbGl0eS5zMy5hbWF6b25hd3MuY29tL3JldmVyYi9cIjtcbiAgICBhc3luYyBmdW5jdGlvbiBjcmVhdGVSZXZlcmIoKSB7XG4gICAgICBjb25zdCBjb252b2x2ZXIgPSBhdWRpb0N0eC5jcmVhdGVDb252b2x2ZXIoKTtcbiAgICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2goXG4gICAgICAgIGAke3Byb3h5VXJsfSR7cmV2ZXJiRm9sZGVyfSR7c291bmQucmVwbGFjZSgvXFxzL2csIFwiK1wiKX0ud2F2YFxuICAgICAgKTtcbiAgICAgIGNvbnN0IGFycmF5QnVmZmVyID0gYXdhaXQgcmVzcG9uc2UuYXJyYXlCdWZmZXIoKTtcbiAgICAgIGNvbnZvbHZlci5idWZmZXIgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYXJyYXlCdWZmZXIpO1xuXG4gICAgICByZXR1cm4gY29udm9sdmVyO1xuICAgIH1cbiAgICByZXZlcmIgPSBhd2FpdCBjcmVhdGVSZXZlcmIoKTtcbiAgICBvc2NpbGxhdG9yLmNvbm5lY3QocmV2ZXJiKTtcbiAgICByZXZlcmIuY29ubmVjdChhdWRpb0N0eC5kZXN0aW5hdGlvbik7XG4gIH1cblxuICBmdW5jdGlvbiBtYXJrUmV2ZXJiU2VsZWN0ZWQocmV2KSB7XG4gICAgaWYgKCFkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwicmV2ZXJiXCIpKSByZXR1cm47XG4gICAgY29uc3QgcmV2ZXJicyA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJyZXZlcmJcIik7XG4gICAgZm9yIChjb25zdCByZXZlcmIgb2YgcmV2ZXJicykge1xuICAgICAgaWYgKHJldmVyYi5jbGFzc0xpc3QuY29udGFpbnMoXCJzZWxlY3RlZFwiKSkge1xuICAgICAgICByZXZlcmIuY2xhc3NMaXN0LnJlbW92ZShcInNlbGVjdGVkXCIpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXYuY2xhc3NMaXN0LmFkZChcInNlbGVjdGVkXCIpO1xuICB9XG59O1xuIiwiY29uc3Qgbm90ZUZyZXEgPSBbXG4gIDE2LjM1MTYsXG4gIDE3LjMyMzkxLFxuICAxOC4zNTQwNSxcbiAgMTkuNDQ1NDQsXG4gIDIwLjYwMTcyLFxuICAyMS44MjY3NixcbiAgMjMuMTI0NjUsXG4gIDI0LjQ5OTcxLFxuICAyNS45NTY1NCxcbiAgMjcuNSxcbiAgMjkuMTM1MjM1MDk0ODgwNjIsXG4gIDMwLjg2NzcwNjMyODUwNzc1NCxcbiAgMzIuNzAzMTk1NjYyNTc0ODMsXG4gIDM0LjY0NzgyODg3MjEwOTAxLFxuICAzNi43MDgwOTU5ODk2NzU5NSxcbiAgMzguODkwODcyOTY1MjYwMTE1LFxuICA0MS4yMDM0NDQ2MTQxMDg3NCxcbiAgNDMuNjUzNTI4OTI5MTI1NDg2LFxuICA0Ni4yNDkzMDI4Mzg5NTQzLFxuICA0OC45OTk0Mjk0OTc3MTg2NixcbiAgNTEuOTEzMDg3MTk3NDkzMTQsXG4gIDU1LFxuICA1OC4yNzA0NzAxODk3NjEyNCxcbiAgNjEuNzM1NDEyNjU3MDE1NTE2LFxuICA2NS40MDYzOSxcbiAgNjkuMjk1NjYsXG4gIDczLjQxNjE5LFxuICA3Ny43ODE3NSxcbiAgODIuNDA2ODksXG4gIDg3LjMwNzA2LFxuICA5Mi40OTg2MSxcbiAgOTcuOTk4ODYsXG4gIDEwMy44MjYyLFxuICAxMTAsXG4gIDExNi41NDA5LFxuICAxMjMuNDcwOCxcbiAgMTMwLjgxMjgsXG4gIDEzOC41OTEzLFxuICAxNDYuODMyNCxcbiAgMTU1LjU2MzUsXG4gIDE2NC44MTM4LFxuICAxNzQuNjE0MSxcbiAgMTg0Ljk5NzIsXG4gIDE5NS45OTc3LFxuICAyMDcuNjUyMyxcbiAgMjIwLFxuICAyMzMuMDgxOSxcbiAgMjQ2Ljk0MTcsXG4gIDI2MS42MjU2LFxuICAyNzcuMTgyNixcbiAgMjkzLjY2NDgsXG4gIDMxMS4xMjcsXG4gIDMyOS42Mjc2LFxuICAzNDkuMjI4MixcbiAgMzY5Ljk5NDQsXG4gIDM5MS45OTU0LFxuICA0MTUuMzA0NyxcbiAgNDQwLFxuICA0NjYuMTYzOCxcbiAgNDkzLjg4MzMsXG4gIDUyMy4yNTExLFxuICA1NTQuMzY1MyxcbiAgNTg3LjMyOTUsXG4gIDYyMi4yNTQsXG4gIDY1OS4yNTUxLFxuICA2OTguNDU2NSxcbiAgNzM5Ljk4ODgsXG4gIDc4My45OTA5LFxuICA4MzAuNjA5NCxcbiAgODgwLFxuICA5MzIuMzI3NSxcbiAgOTg3Ljc2NjYsXG4gIDEwNDYuNTAyLFxuICAxMTA4LjczMSxcbiAgMTE3NC42NTksXG4gIDEyNDQuNTA4LFxuICAxMzE4LjUxLFxuICAxMzk2LjkxMyxcbiAgMTQ3OS45NzgsXG4gIDE1NjcuOTgyLFxuICAxNjYxLjIxOSxcbiAgMTc2MCxcbiAgMTg2NC42NTUsXG4gIDE5NzUuNTMzLFxuICAyMDkzLjAwNDUyMjQwNDc4OSxcbiAgMjIxNy40NjEwNDc4MTQ5NzY2LFxuICAyMzQ5LjMxODE0MzMzOTI2MDYsXG4gIDI0ODkuMDE1ODY5Nzc2NjQ3NCxcbiAgMjYzNy4wMjA0NTUzMDI5NTk0LFxuICAyNzkzLjgyNTg1MTQ2NDAzMSxcbiAgMjk1OS45NTUzODE2OTMwNzUsXG4gIDMxMzUuOTYzNDg3ODUzOTk0LFxuICAzMzIyLjQzNzU4MDYzOTU2MSxcbiAgMzUyMCxcbiAgMzcyOS4zMTAwOTIxNDQ3MTk0LFxuICAzOTUxLjA2NjQxMDA0ODk5MyxcblxuICA0MTg2LjAwOTA0NDgwOTU3OCxcbiAgNDQzNC45MjIsXG4gIDQ2OTguNjM2LFxuICA0OTc4LjAzMixcbiAgNTI3NC4wNDEsXG4gIDU1ODcuNjUyLFxuICA1OTE5LjkxMSxcbiAgNjI3MS45MjcsXG4gIDY2NDQuODc1LFxuICA3MDQwLFxuICA3NDU4LjYyLFxuICA3OTAyLjEzMyxcbl07XG5cbmNvbnN0IG5vdGVzID0gW1wiQ1wiLCBcIkMjXCIsIFwiRFwiLCBcIkQjXCIsIFwiRVwiLCBcIkZcIiwgXCJGI1wiLCBcIkdcIiwgXCJHI1wiLCBcIkFcIiwgXCJBI1wiLCBcIkJcIl07XG5cbmV4cG9ydCBjb25zdCBrZXlzID0gbm90ZUZyZXEubWFwKChmcmVxLCBpKSA9PiB7XG4gIGxldCBrZXkgPSB7fTtcbiAga2V5W1wibm90ZVwiXSA9IG5vdGVzW2kgJSBub3Rlcy5sZW5ndGhdLmNvbmNhdChNYXRoLmZsb29yKGkgLyAxMikpO1xuICBrZXlbXCJmcmVxXCJdID0gZnJlcTtcbiAgcmV0dXJuIGtleTtcbn0pO1xuXG5leHBvcnQgY29uc3Qgc2V0RnJlcSA9IChhdWRpb0N0eCwgb3NjaWxsYXRvciwgaHopID0+IHtcbiAgb3NjaWxsYXRvci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoaHosIGF1ZGlvQ3R4LmN1cnJlbnRUaW1lKTtcbn07XG5cbi8vIGV4cG9ydCBjb25zdCBwbGF5V2hvbGVzID0gKGV2ZW50LCBwbGF5Q3R4LCBwbGF5T3NjKSA9PiB7XG4vLyAgIGxldCB0YXJnZXQgPSBldmVudC50YXJnZXQ7XG4vLyAgIGlmICghdGFyZ2V0LmNsYXNzTGlzdC5jb250YWlucyhcIndob2xlXCIpKSByZXR1cm47XG4vLyAgIHNldEZyZXEocGxheUN0eCwgcGxheU9zYywgdGFyZ2V0LmRhdGFzZXRbXCJmcmVxXCJdKTtcbi8vIH1cbiIsImltcG9ydCB7XG4gIHNldE1vcnBoLFxuICBzZXRab29tLFxuICBkaWFnb25hbFpvb20sXG4gIGRpYWdvbmFsVGltaW5nLFxuICBtb2JpbGVEaWFnb25hbFpvb20sXG59IGZyb20gXCIuL2FuaW1hdGlvblwiO1xuXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlTW9kYWwoKSB7XG4gIGNvbnN0IG1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJteU1vZGFsXCIpO1xuICBjb25zdCBbbW9kYWxXcmFwcGVyXSA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJtb2RhbC13cmFwcGVyXCIpO1xuICBjb25zdCBbbW9kYWxDb250ZW50XSA9IGRvY3VtZW50LmdldEVsZW1lbnRzQnlDbGFzc05hbWUoXCJtb2RhbC1jb250ZW50XCIpO1xuICBjb25zdCB3ZWxjb21lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ3ZWxjb21lXCIpO1xuICBjb25zdCBzdHJvbmcgPSBtb2RhbC5xdWVyeVNlbGVjdG9yQWxsKFwic3Ryb25nXCIpO1xuICBjb25zdCBbY2xvc2VdID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImNsb3NlXCIpO1xuICBjb25zdCBhYm91dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYWJvdXRcIik7XG4gIGNvbnN0IGZyYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmcmFtZUFwcGVhclwiKTtcbiAgY29uc3QgbWF0Y2ggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcIm1hdGNoQXBwZWFyXCIpO1xuXG4gIHdpbmRvdy5zZXRNb3JwaCA9IHNldE1vcnBoO1xuICB3aW5kb3cuc2V0Wm9vbSA9IHNldFpvb207XG5cbiAgY29uc3QgbW9ycGggPSBzZXRNb3JwaChtb2RhbCk7XG4gIGNvbnN0IHpvb21XcmFwID0gc2V0Wm9vbShtb2RhbFdyYXBwZXIsIDIwLCAtMik7XG4gIGNvbnN0IHpvb21Db250ZW50ID0gc2V0Wm9vbShtb2RhbENvbnRlbnQsIDUwMCwgMjUuNSwgMjApO1xuXG4gIHdpbmRvdy5tb3JwaFpvb20gPSBbbW9ycGgsIHpvb21XcmFwLCB6b29tQ29udGVudF07XG5cbiAgZnVuY3Rpb24gc3RvcEFuaW1hdGlvbnMoKSB7XG4gICAgY29uc3QgYW5pbWF0aW9ucyA9IFttb3JwaCwgem9vbVdyYXAsIHpvb21Db250ZW50XTtcbiAgICBmb3IgKGxldCBhbmltIG9mIGFuaW1hdGlvbnMpIGFuaW0uY2FuY2VsKCk7XG5cbiAgICBjb25zdCBtb2RhbEl0ZW1zID0gW21vZGFsLCBtb2RhbFdyYXBwZXIsIHdlbGNvbWUsIGNsb3NlLCAuLi5zdHJvbmddO1xuICAgIGZvciAobGV0IGl0ZW0gb2YgbW9kYWxJdGVtcykgaXRlbS5jbGFzc0xpc3QuYWRkKFwibW9kYWwtZnJlZXplXCIpO1xuICB9XG5cbiAgd2luZG93LnN0b3BBbmltYXRpb25zID0gc3RvcEFuaW1hdGlvbnM7XG5cbiAgZnVuY3Rpb24gcGxheUFuaW1hdGlvbnMoKSB7XG4gICAgbGV0IGFuaW1hdGlvbnMgPSBbbW9ycGgsIHpvb21XcmFwLCB6b29tQ29udGVudF07XG4gICAgLy8gbGV0IGFuaW1hdGlvbnMgPSBbbW9ycGgsIHpvb21Db250ZW50XTtcbiAgICBmb3IgKGxldCBhbmltIG9mIGFuaW1hdGlvbnMpIGFuaW0ucGxheSgpO1xuICB9XG5cbiAgbGV0IG1vZGFsVG9nZ2xlID0gd2luZG93LmlubmVyV2lkdGggPiA0NTAgPyBkaWFnb25hbFpvb20gOiBtb2JpbGVEaWFnb25hbFpvb207XG5cbiAgd2luZG93Lm9ucmVzaXplID0gKCkgPT4ge1xuICAgIG1vZGFsVG9nZ2xlID0gd2luZG93LmlubmVyV2lkdGggPiA0NTAgPyBkaWFnb25hbFpvb20gOiBtb2JpbGVEaWFnb25hbFpvb207XG4gIH07XG5cbiAgY29uc3QgbW9kYWxWaWV3ID0ge1xuICAgIG9wZW4oKSB7XG4gICAgICBtb2RhbC5jbGFzc0xpc3QucmVtb3ZlKFwibW9kYWwtaGlkZVwiKTtcbiAgICAgIGFib3V0LmNsYXNzTGlzdC5yZW1vdmUoXCJhYm91dC1zaG93XCIpO1xuICAgICAgbGV0IG9wZW5Nb2RhbCA9IG1vZGFsLmFuaW1hdGUobW9kYWxUb2dnbGUsIGRpYWdvbmFsVGltaW5nKS5yZXZlcnNlKCk7XG4gICAgICBtb2RhbENvbnRlbnQuc2Nyb2xsVG8oMCwgMCk7XG4gICAgfSxcbiAgICBjbG9zZSgpIHtcbiAgICAgIGxldCBjbG9zZU1vZGFsID0gbW9kYWwuYW5pbWF0ZShtb2RhbFRvZ2dsZSwgZGlhZ29uYWxUaW1pbmcpO1xuICAgICAgY2xvc2VNb2RhbC5vbmZpbmlzaCA9ICgpID0+IHtcbiAgICAgICAgbW9kYWwuY2xhc3NMaXN0LmFkZChcIm1vZGFsLWhpZGVcIik7XG4gICAgICAgIGFib3V0LmNsYXNzTGlzdC5hZGQoXCJhYm91dC1zaG93XCIpO1xuICAgICAgfTtcbiAgICB9LFxuICB9O1xuXG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoXCJrZXlkb3duXCIsIGZ1bmN0aW9uIChldmVudCkge1xuICAgIGlmIChldmVudC5rZXkgPT09IFwiRXNjYXBlXCIpIHtcbiAgICAgIG1vZGFsVmlldy5jbG9zZSgpO1xuICAgIH1cblxuICAgIGlmIChldmVudC5jb2RlID09PSBcIktleUhcIikge1xuICAgICAgbW9kYWxWaWV3Lm9wZW4oKTtcbiAgICB9XG4gIH0pO1xuXG4gIG1vZGFsLm9ucG9pbnRlcm92ZXIgPSBzdG9wQW5pbWF0aW9ucztcblxuICBtb2RhbC5vbnBvaW50ZXJvdXQgPSBmdW5jdGlvbiAoKSB7XG4gICAgaWYgKGZyYW1lLnBhdXNlZCAmJiBtYXRjaC5wYXVzZWQpIHtcbiAgICAgIHBsYXlBbmltYXRpb25zKCk7XG4gICAgICBjb25zdCBtb2RhbEl0ZW1zID0gW21vZGFsLCBtb2RhbFdyYXBwZXIsIHdlbGNvbWUsIGNsb3NlLCAuLi5zdHJvbmddO1xuICAgICAgZm9yIChsZXQgaXRlbSBvZiBtb2RhbEl0ZW1zKSB7XG4gICAgICAgIGl0ZW0uY2xhc3NMaXN0LnJlbW92ZShcIm1vZGFsLWZyZWV6ZVwiKTtcbiAgICAgIH1cbiAgICB9XG4gIH07XG5cbiAgd2luZG93Lm9ucG9pbnRlcmRvd24gPSBmdW5jdGlvbiAoZXZlbnQpIHtcbiAgICBsZXQgaW5Nb2RhbCA9IG1vZGFsLmNvbnRhaW5zKGV2ZW50LnRhcmdldCk7XG4gICAgbGV0IGluQWJvdXQgPSBhYm91dC5jb250YWlucyhldmVudC50YXJnZXQpO1xuICAgIGlmICghaW5Nb2RhbCAmJiAhaW5BYm91dCkge1xuICAgICAgbW9kYWxWaWV3LmNsb3NlKCk7XG4gICAgfVxuICB9O1xuXG4gIGNsb3NlLm9uY2xpY2sgPSBmdW5jdGlvbiAoKSB7XG4gICAgbW9kYWxWaWV3LmNsb3NlKCk7XG4gIH07XG5cbiAgYWJvdXQub25jbGljayA9IGZ1bmN0aW9uICgpIHtcbiAgICBtb2RhbFZpZXcub3BlbigpO1xuICB9O1xuXG4gIGNvbnN0IGZyZWVzdHlsZSA9IHtcbiAgICB0aXRsZTogXCI8aDIgY2xhc3M9J2ZyZWVzdHlsZS1oZWFkZXInPkZSRUVTVFlMRSBNT0RFPC9oMj5cIixcbiAgICBkcmFnOiBcIjxzdHJvbmc+RHJhZzwvc3Ryb25nPiBpY29ucyBhbnl3aGVyZSBvZmYgdGhlIGJvYXJkIHRvIGlzb2xhdGUgeW91ciBmYXZvcml0ZSBzb3VuZHMuXCIsXG4gICAgckNsaWNrOlxuICAgICAgXCI8c3Ryb25nPlJpZ2h0LUNsaWNrPC9zdHJvbmc+IGRyYWdnZWQgaWNvbiB0byBzZW5kIGl0IGJhY2sgdG8gdGhlIGJvYXJkLlwiLFxuICAgIG9wdFo6IFwiUHJlc3MgPHN0cm9uZz5PUFRJT04vQUxUICsgWjwvc3Ryb25nPiB0byBzaG93IHNlY3JldCBwbGF5bGlzdCAodGhlc2Ugc29uZ3Mgd2lsbCBub3QgdHJpZ2dlciBhIGdhbWUgc3RhcnQpLlwiLFxuICAgIGtleWJvYXJkOiBcIjxoMiBjbGFzcz0nZnJlZXN0eWxlLWhlYWRlcic+T1RIRVIgS0VZQk9BUkQgVFJJQ0tTPC9oMj5cIixcbiAgICBzaHVmZmxlOiBcIlByZXNzIDxzdHJvbmc+Ujwvc3Ryb25nPiB0byBTaHVmZmxlIEVmZmVjdHMhXCIsXG4gICAgbW9kYWw6XG4gICAgICBcIlByZXNzIDxzdHJvbmc+SDwvc3Ryb25nPiB0byBTaG93LCA8c3Ryb25nPkVTQzwvc3Ryb25nPiB0byBIaWRlIEluc3RydWN0aW9uc1wiLFxuICAgIHBpYW5vOlxuICAgICAgXCJQcmVzcyA8c3Ryb25nPlA8L3N0cm9uZz4gZm9yIGEg8J+OuSBQSUFOTyDwn465Li4uPHN0cm9uZz5RPC9zdHJvbmc+IHRvIGhpZGUgaXQgYW5kIDxzdHJvbmc+VDwvc3Ryb25nPiB0byBtb3ZlIGl0LlwiLFxuICB9O1xuXG4gIGZ1bmN0aW9uIGFkZEZyZWVzdHlsZSgpIHtcbiAgICBsZXQgaXRlbXMgPSBPYmplY3QudmFsdWVzKGZyZWVzdHlsZSk7XG4gICAgbGV0IHVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInVsXCIpO1xuICAgIHVsLmNsYXNzTGlzdC5hZGQoXCJpbnN0cnVjdGlvbnNcIiwgXCJmcmVlc3R5bGUtd3JhcFwiKTtcblxuICAgIGZvciAobGV0IGl0ZW0gb2YgaXRlbXMpIHtcbiAgICAgIGxldCBsaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsaVwiKTtcbiAgICAgIGxpLmNsYXNzTmFtZSA9IFwiZnJlZXN0eWxlXCI7XG4gICAgICBsaS5pbm5lckhUTUwgPSBpdGVtO1xuICAgICAgdWwuYXBwZW5kQ2hpbGQobGkpO1xuICAgIH1cbiAgICBtb2RhbENvbnRlbnQuaW5zZXJ0QmVmb3JlKHVsLCBjbG9zZSk7XG4gIH1cblxuICBtb2RhbENvbnRlbnQub25zY3JvbGwgPSAoKSA9PiB7XG4gICAgYWRkRnJlZXN0eWxlKCk7XG4gICAgbW9kYWxDb250ZW50Lm9uc2Nyb2xsID0gbnVsbDtcbiAgfTtcblxuICBmcmFtZS5vbnRpbWV1cGRhdGUgPSAoKSA9PiB7XG4gICAgaWYgKGZyYW1lLmN1cnJlbnRUaW1lID4gMyAmJiBmcmFtZS5jdXJyZW50VGltZSA8IDUpIHtcbiAgICAgIGZyYW1lLmNsYXNzTGlzdC5hZGQoXCJmcmFtZS16b29tXCIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBmcmFtZS5jbGFzc0xpc3QucmVtb3ZlKFwiZnJhbWUtem9vbVwiKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgdmlkZW9zID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImZyYW1lLXN0aWxsXCIpO1xuXG4gIGZvciAobGV0IHZpZGVvIG9mIHZpZGVvcykge1xuICAgIHZpZGVvLm9ucGxheSA9ICgpID0+IHZpZXdGcmFtZVZpZGVvKHZpZGVvKTtcbiAgICB2aWRlby5vbmVuZGVkID0gKCkgPT4gZW5kRnJhbWVWaWRlbyh2aWRlbyk7XG4gIH1cblxuICBmdW5jdGlvbiB2aWV3RnJhbWVWaWRlbyhlbGUpIHtcbiAgICBlbGUuY2xhc3NMaXN0LmFkZChcImZyYW1lLXZpZXdcIik7XG4gICAgbW9kYWwuY2xhc3NMaXN0LmFkZChcIm1vZGFsLWZyZWV6ZVwiKTtcbiAgICBtb2RhbFdyYXBwZXIuY2xhc3NMaXN0LmFkZChcIm1vZGFsLWZyZWV6ZVwiKTtcbiAgfVxuICBmdW5jdGlvbiBlbmRGcmFtZVZpZGVvKGVsZSkge1xuICAgIGVsZS5jbGFzc0xpc3QucmVtb3ZlKFwiZnJhbWUtdmlld1wiKTtcbiAgfVxufVxuIiwiXG5mdW5jdGlvbiBnZXRQZXJmb3JtYW5jZSgpIHtcbiAgY29uc3QgdGltZXMgPSBbXTtcblxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwicmVhZHlzdGF0ZWNoYW5nZVwiLCBmdW5jdGlvbiAoKSB7XG4gICAgLy8gY29uc29sZS5sb2coYFBlcmZvcm1hbmNlOiAke3BlcmZvcm1hbmNlLm5vdygpfWApO1xuICAgIGNvbnN0IHRpbWVzdGFtcCA9IERhdGUubm93KCk7XG4gICAgdGltZXMucHVzaCh0aW1lc3RhbXApO1xuXG4gICAgaWYgKGRvY3VtZW50LnJlYWR5U3RhdGUgPT0gXCJjb21wbGV0ZVwiKSB7XG4gICAgICBjb25zdCBkaWZmID0gdGltZXNbMV0gLSB0aW1lc1swXTtcbiAgICAgIGNvbnNvbGUubG9nKGBsb2FkZWQgaW4gJHtkaWZmIC8gMTAwMH0gc2Vjb25kc2ApO1xuICAgIH1cbiAgfSk7XG5cbiAgd2luZG93Lm9udW5sb2FkID0gZnVuY3Rpb24gKCkge1xuICAgIGRvY3VtZW50LnJlbW92ZUV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsIG1haW4pO1xuICB9O1xufVxuXG5leHBvcnQgZGVmYXVsdCBnZXRQZXJmb3JtYW5jZTsiLCJpbXBvcnQgeyBzZXRBdHRyaWJ1dGVzLCBwcm94eVVybCwgZGlzcGxheVRpbWUsIHN0b3BTb25nIH0gZnJvbSBcIi4vdXRpbFwiO1xuaW1wb3J0IHsgc3RhcnRHYW1lLCBlbmRHYW1lIH0gZnJvbSBcIi4vZ2FtZVwiO1xuaW1wb3J0IHsgc2Nyb2xsU29uZyB9IGZyb20gXCIuL2FuaW1hdGlvblwiO1xuLy8gaW1wb3J0IHsgZGlzcGxheVRpbWUgfSBmcm9tIFwiLi91dGlsXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRNb3JlVHJhY2tzKHRyYWNrcykge1xuICBjb25zdCB1cmwgPSBcImh0dHBzOi8vZGVuaXplbi1jb25maWRhbnQtc2VlZHMuczMuYW1hem9uYXdzLmNvbS9zb25ncy9cIjtcbiAgY29uc3Qgc29uZ3MgPSBbXG4gICAgXCJNaWxsZW5pdW0gQnVnXCIsXG4gICAgXCI0MDRcIixcbiAgICBcIkF0bW9zcGhlcmVcIixcbiAgICBcIk9uIE9mZlwiLFxuICAgIFwiQnJlYWtpbmcgVGhlIEhhYml0IChMaW5raW4gUGFyayBDb3ZlcilcIixcbiAgICBcIkxJVklEXCIsXG4gICAgXCJUaGUgRHJvcFwiLFxuICAgIFwiWm9tYmllIChHYW1tZXIgRmxpcClcIixcbiAgXTtcbiAgY29uc3QgbGlua3MgPSBzb25ncy5tYXAoXG4gICAgKHNvbmcpID0+IGAke3Byb3h5VXJsfSR7dXJsfSR7c29uZy5yZXBsYWNlKC9cXHMvZywgXCIrXCIpfS5tcDNgXG4gICk7XG5cbiAgZnVuY3Rpb24gY3JlYXRlU29uZ3MoKSB7XG4gICAgbGlua3MuZm9yRWFjaCgobGluaywgaSkgPT4ge1xuICAgICAgY29uc3QgYXJ0aWNsZSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJhcnRpY2xlXCIpO1xuICAgICAgYXJ0aWNsZS5jbGFzc05hbWUgPSBcInRyYWNrXCI7XG4gICAgICAvLyBhcnRpY2xlLmNsYXNzTGlzdC5hZGQoXCJhZGRlZFRyYWNrXCIpO1xuXG4gICAgICBjb25zdCBzb25nVGl0bGUgPSBtYWtlU29uZ1RpdGxlKHNvbmdzW2ldKTtcbiAgICAgIGNvbnN0IHNvbmcgPSBtYWtlU29uZyhsaW5rLCBzb25nc1tpXSk7XG4gICAgICBjb25zdCBjb250cm9scyA9IG1ha2VDb250cm9scyhzb25nKTtcblxuICAgICAgYXJ0aWNsZS5hcHBlbmQoc29uZ1RpdGxlLCBzb25nLCBjb250cm9scyk7XG4gICAgICB0cmFja3MuYXBwZW5kQ2hpbGQoYXJ0aWNsZSk7XG5cbiAgICAgIGNvbnN0IFtzb3VuZHMsIGltYWdlc10gPSBbXG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuZWZmZWN0cyBhdWRpb1wiKSxcbiAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5lZmZlY3RzIGltZ1wiKSxcbiAgICAgIF07XG5cbiAgICAgIHNvbmcuYWRkRXZlbnRMaXN0ZW5lcihcInBsYXlcIiwgKCkgPT4ge1xuICAgICAgICBzY3JvbGxTb25nKHNvbmdUaXRsZSwgTWF0aC5yb3VuZChzb25nLmR1cmF0aW9uIC8gMjApLCBzb25nKTtcbiAgICAgICAgZGlzcGxheVRpbWUoc29uZywgc29uZ1RpdGxlKTtcbiAgICAgICAgaWYgKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZnJlZXN0eWxlXCIpLmNoZWNrZWQpIHJldHVybjtcbiAgICAgICAgY29uc3Qgc3RhcnQgPSBEYXRlLm5vdygpO1xuXG4gICAgICAgIHN0YXJ0R2FtZShcbiAgICAgICAgICBzb25nLFxuICAgICAgICAgIHNvdW5kcyxcbiAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLmVmZmVjdHNcIiksXG4gICAgICAgICAgY3R4LFxuICAgICAgICAgIGltYWdlcyxcbiAgICAgICAgICBbLi4uaW1hZ2VzLCAuLi5pbWFnZXMsIC4uLmltYWdlc11cbiAgICAgICAgKTtcblxuICAgICAgICBzb25nLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgICAgZW5kR2FtZShcbiAgICAgICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIuZWZmZWN0c1wiKSxcbiAgICAgICAgICAgIHN0YXJ0LFxuICAgICAgICAgICAgdHJhY2tzLnBhcmVudEVsZW1lbnQsXG4gICAgICAgICAgICBzb25nXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIG1ha2VDb250cm9scyhzb25nKSB7XG4gICAgY29uc3QgY3RybCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgY3RybC5jbGFzc05hbWUgPSBcInBsYXllckNvbnRyb2xzXCI7XG5cbiAgICBjb25zdCBidXR0b25zID0ge1xuICAgICAgcGxheTogeyBzcmM6IFwiZGlzdC9pbWFnZXMvcGxheS1idXR0b24ucG5nXCIsIGFjdGlvbjogKCkgPT4gc29uZy5wbGF5KCkgfSxcbiAgICAgIHBhdXNlOiB7XG4gICAgICAgIHNyYzogXCJkaXN0L2ltYWdlcy9wYXVzZS1idXR0b24ucG5nXCIsXG4gICAgICAgIGFjdGlvbjogKCkgPT4gc29uZy5wYXVzZSgpLFxuICAgICAgfSxcbiAgICAgIHN0b3A6IHtcbiAgICAgICAgc3JjOiBcImRpc3QvaW1hZ2VzL3N0b3AtYnV0dG9uLnBuZ1wiLFxuICAgICAgICBhY3Rpb246ICgpID0+IHN0b3BTb25nKHNvbmcpLFxuICAgICAgfSxcbiAgICAgIHJld2luZDoge1xuICAgICAgICBzcmM6IFwiZGlzdC9pbWFnZXMvcmV3aW5kLnBuZ1wiLFxuICAgICAgICBhY3Rpb246ICgpID0+IChzb25nLmN1cnJlbnRUaW1lIC09IDUpLFxuICAgICAgfSxcbiAgICAgIGZvcndhcmQ6IHtcbiAgICAgICAgc3JjOiBcImRpc3QvaW1hZ2VzL2ZvcndhcmQucG5nXCIsXG4gICAgICAgIGFjdGlvbjogKCkgPT4gKHNvbmcuY3VycmVudFRpbWUgKz0gNSksXG4gICAgICB9LFxuICAgIH07XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBpbiBidXR0b25zKSB7XG4gICAgICBjb25zdCBpbWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW1nXCIpO1xuICAgICAgaW1nLmlkID0gYnRuO1xuICAgICAgaW1nLnNyYyA9IGJ1dHRvbnNbYnRuXS5zcmM7XG4gICAgICBpbWcub25jbGljayA9IGJ1dHRvbnNbYnRuXS5hY3Rpb247XG4gICAgICBjdHJsLmFwcGVuZChpbWcpO1xuICAgIH1cblxuICAgIGNvbnN0IHNsaWRlcnMgPSAoKSA9PiB7XG4gICAgICBjb25zdCBmaWVsZHNldCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJmaWVsZHNldFwiKTtcbiAgICAgIGZpZWxkc2V0LmNsYXNzTmFtZSA9IFwic2xpZGVyLWhvbGRcIjtcbiAgICAgIGNvbnN0IGhyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImhyXCIpO1xuXG4gICAgICBjb25zdCB2b2x1bWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaW5wdXRcIik7XG4gICAgICBjb25zdCB0ZW1wbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJpbnB1dFwiKTtcbiAgICAgIHZvbHVtZS50eXBlID0gdGVtcG8udHlwZSA9IFwicmFuZ2VcIjtcblxuICAgICAgc2V0QXR0cmlidXRlcyh2b2x1bWUsIHtcbiAgICAgICAgaWQ6IFwidm9sdW1lLXNsaWRlclwiLFxuICAgICAgICB0aXRsZTogXCJWb2x1bWVcIixcbiAgICAgICAgbWluOiBcIjBcIixcbiAgICAgICAgbWF4OiBcIjFcIixcbiAgICAgICAgc3RlcDogXCIwLjFcIixcbiAgICAgICAgdmFsdWU6IFwiMC41XCIsXG4gICAgICB9KTtcbiAgICAgIHNldEF0dHJpYnV0ZXModGVtcG8sIHtcbiAgICAgICAgaWQ6IFwidGVtcG8tc2xpZGVyXCIsXG4gICAgICAgIHRpdGxlOiBcIlRlbXBvXCIsXG4gICAgICAgIG1pbjogXCIwLjFcIixcbiAgICAgICAgbWF4OiBcIjJcIixcbiAgICAgICAgc3RlcDogXCIwLjFcIixcbiAgICAgICAgdmFsdWU6IFwiMVwiLFxuICAgICAgfSk7XG5cbiAgICAgIHZvbHVtZS5vbmlucHV0ID0gKCkgPT4gKHNvbmcudm9sdW1lID0gdm9sdW1lLnZhbHVlKTtcbiAgICAgIHRlbXBvLm9uaW5wdXQgPSAoKSA9PiAoc29uZy5wbGF5YmFja1JhdGUgPSB0ZW1wby52YWx1ZSk7XG5cbiAgICAgIGZpZWxkc2V0LmFwcGVuZCh2b2x1bWUsIGhyLCB0ZW1wbyk7XG4gICAgICByZXR1cm4gZmllbGRzZXQ7XG4gICAgfTtcblxuICAgIGN0cmwuYXBwZW5kKHNsaWRlcnMoKSk7XG5cbiAgICByZXR1cm4gY3RybDtcbiAgfVxuXG4gIGZ1bmN0aW9uIG1ha2VTb25nKHVybCA9IFwiXCIsIHNvbmcgPSBcIlwiKSB7XG4gICAgY29uc3QgYXVkaW8gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYXVkaW9cIik7XG4gICAgYXVkaW8uc3JjID0gdXJsO1xuICAgIGF1ZGlvLmlkID0gc29uZy5zcGxpdChcIiBcIilbMF0udG9Mb3dlckNhc2UoKTtcbiAgICAvLyBjb25zb2xlLmxvZyh0b3RhbFRpbWUoYXVkaW8pKTtcbiAgICAvLyBjb25zb2xlLmRpcihhdWRpbyk7XG4gICAgYXVkaW8uY3Jvc3NPcmlnaW4gPSBcIlwiO1xuICAgIHJldHVybiBhdWRpbztcbiAgfVxuXG4gIGZ1bmN0aW9uIG1ha2VTb25nVGl0bGUoc29uZykge1xuICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICBzcGFuLmlubmVySFRNTCA9IHNvbmcucmVwbGFjZSgvXFwoLipcXCkvLCBcIlwiKS50cmltKCk7XG4gICAgc3Bhbi5jbGFzc05hbWUgPSBcInNvbmdUaXRsZVwiO1xuICAgIHJldHVybiBzcGFuO1xuICB9XG5cbiAgdHJhY2tzLm9uc2Nyb2xsID0gKCkgPT4ge1xuICAgIGNyZWF0ZVNvbmdzKCk7XG4gICAgdHJhY2tzLm9uc2Nyb2xsID0gbnVsbDtcbiAgfTtcbn1cblxuZnVuY3Rpb24gdG90YWxUaW1lKHNvbmcpIHtcbiAgY29uc3QgbWlucyA9IE1hdGgudHJ1bmMoc29uZy5kdXJhdGlvbiAvIDYwKTtcbiAgbGV0IHNlY3MgPSBNYXRoLnRydW5jKDYwICogKChzb25nLmR1cmF0aW9uIC8gNjApICUgbWlucykpO1xuICBzZWNzID0gc2VjcyA8IDEwID8gYDAke3NlY3N9YCA6IHNlY3M7XG4gIHJldHVybiBgJHttaW5zfToke3NlY3N9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvZ2dsZVNlY3JldFBsYXlsaXN0KCkge1xuICBjb25zdCBwbGF5bGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwicGxheWxpc3RcIik7XG4gIHBsYXlsaXN0LmhpZGRlbiA9IHRydWU7XG5cbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImtleWRvd25cIiwgZnVuY3Rpb24gKGV2ZW50KSB7XG4gICAgaWYgKGV2ZW50LmNvZGUgPT09IFwiS2V5WlwiICYmIGV2ZW50LmFsdEtleSkge1xuICAgICAgcGxheWxpc3QuaGlkZGVuID0gIXBsYXlsaXN0LmhpZGRlbjtcbiAgICB9XG4gIH0pO1xufVxuXG4vLyBhc3luYyBmdW5jdGlvbiBwbGF5RXh0ZXJuYWxBdWRpbyhwYXRoKSB7XG4vLyAgIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvKHBhdGgpO1xuLy8gICBhdWRpby50eXBlID0gXCJhdWRpby9tcDNcIjtcblxuLy8gICB0cnkge1xuLy8gICAgIGF3YWl0IGF1ZGlvLnBsYXkoKTtcbi8vICAgICBjb25zb2xlLmxvZyhcIlBsYXlpbmcuLi5cIik7XG4vLyAgIH0gY2F0Y2ggKGVycikge1xuLy8gICAgIGNvbnNvbGUubG9nKGBGYWlsZWQgdG8gcGxheS4uLiR7ZXJyfWApO1xuLy8gICB9XG4vLyB9XG4iLCJleHBvcnQgY29uc3Qgc2V0QXR0cmlidXRlcyA9IChlbGUsIGF0dHJzKSA9PiB7XG4gIGZvciAoY29uc3Qga2V5IGluIGF0dHJzKSBlbGUuc2V0QXR0cmlidXRlKGtleSwgYXR0cnNba2V5XSk7XG59O1xuXG53aW5kb3cuc2V0QXR0cmlidXRlcyA9IHNldEF0dHJpYnV0ZXM7XG5cbmV4cG9ydCBjb25zdCByYW5kSW5SYW5nZSA9IChtaW4sIG1heCkgPT4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogKG1heCAtIG1pbikgKyBtaW4pO1xuXG5leHBvcnQgY29uc3QgcHJveHlVcmwgPSBcImh0dHBzOi8vY29ycy1hbnl3aGVyZS5oZXJva3VhcHAuY29tL1wiO1xud2luZG93LnByb3h5VXJsID0gcHJveHlVcmw7XG5cbmV4cG9ydCBjb25zdCBjaHVyY2hSZXZlcmIgPVxuICBcImh0dHBzOi8vd3d3LmRyb3Bib3guY29tL2hvbWUvSU1yZXZlcmJzP3ByZXZpZXc9U3QrTmljb2xhZXMrQ2h1cmNoLndhdlwiO1xuICB3aW5kb3cuY2h1cmNoUmV2ZXJiID0gY2h1cmNoUmV2ZXJiO1xuXG5leHBvcnQgY29uc3QgdGltZVJlbWFpbmluZyA9IChzb25nKSA9PiB7XG4gIGNvbnN0IG1pbnMgPSBNYXRoLnRydW5jKChzb25nLmR1cmF0aW9uIC0gc29uZy5jdXJyZW50VGltZSkgLyA2MCk7XG4gIGxldCBzZWNzID1cbiAgICBtaW5zID49IDFcbiAgICAgID8gTWF0aC50cnVuYyg2MCAqICgoKHNvbmcuZHVyYXRpb24gLSBzb25nLmN1cnJlbnRUaW1lKSAvIDYwKSAlIG1pbnMpKVxuICAgICAgOiBNYXRoLnRydW5jKHNvbmcuZHVyYXRpb24gLSBzb25nLmN1cnJlbnRUaW1lKTtcbiAgc2VjcyA9IHNlY3MgPCAxMCA/IGAwJHtzZWNzfWAgOiBzZWNzO1xuICByZXR1cm4gYCR7bWluc306JHtzZWNzfWA7XG59O1xuXG5leHBvcnQgY29uc3QgZGlzcGxheVRpbWUgPSAoc29uZywgc29uZ1RpdGxlKSA9PiB7XG4gIC8vIFJlc3VtaW5nIGFmdGVyIGEgcGF1c2UgcmV1c2VzIHRoZSBleGlzdGluZyB0aW1lIGVsZW1lbnQgYW5kIGxpc3RlbmVycy5cbiAgaWYgKHNvbmdUaXRsZS5xdWVyeVNlbGVjdG9yKFwidGltZVwiKSkgcmV0dXJuO1xuXG4gIGNvbnN0IHRpbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwidGltZVwiKTtcbiAgdGltZS5pbm5lckhUTUwgPSB0aW1lUmVtYWluaW5nKHNvbmcpO1xuICBzb25nVGl0bGUuYXBwZW5kKHRpbWUpO1xuICBzb25nVGl0bGUuY2xhc3NMaXN0LmFkZChcInNvbmdQbGF5aW5nXCIpO1xuXG4gIHNvbmcub250aW1ldXBkYXRlID0gKCkgPT4ge1xuICAgIHRpbWUuaW5uZXJIVE1MID0gdGltZVJlbWFpbmluZyhzb25nKTtcbiAgfTtcblxuICBjb25zdCBjbGVhciA9ICgpID0+IHtcbiAgICB0aW1lLnJlbW92ZSgpO1xuICAgIHNvbmdUaXRsZS5jbGFzc0xpc3QucmVtb3ZlKFwic29uZ1BsYXlpbmdcIik7XG4gICAgc29uZy5yZW1vdmVFdmVudExpc3RlbmVyKFwiZW5kZWRcIiwgY2xlYXIpO1xuICAgIHNvbmcucmVtb3ZlRXZlbnRMaXN0ZW5lcihcImdhbWVzdG9wXCIsIGNsZWFyKTtcbiAgfTtcbiAgc29uZy5hZGRFdmVudExpc3RlbmVyKFwiZW5kZWRcIiwgY2xlYXIpO1xuICBzb25nLmFkZEV2ZW50TGlzdGVuZXIoXCJnYW1lc3RvcFwiLCBjbGVhcik7XG59O1xuXG4vLyBTdG9wcyBhIHNvbmcsIHJlc2V0cyBpdCB0byB0aGUgc3RhcnQsIGFuZCB0ZWxscyBsaXN0ZW5lcnMgKGdhbWUsIHRpbWVyKSB0byBjbGVhbiB1cC5cbmV4cG9ydCBjb25zdCBzdG9wU29uZyA9IChzb25nKSA9PiB7XG4gIHNvbmcucGF1c2UoKTtcbiAgc29uZy5jdXJyZW50VGltZSA9IDA7XG4gIHNvbmcuZGlzcGF0Y2hFdmVudChuZXcgRXZlbnQoXCJnYW1lc3RvcFwiKSk7XG59O1xud2luZG93LnN0b3BTb25nID0gc3RvcFNvbmc7XG5cbmV4cG9ydCBjb25zdCBtYWtlRnJhbWUgPSAoZWwsIC4uLnBpY3MpID0+IHtcbiAgY29uc3QgZnJhbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiYXNpZGVcIik7XG4gIGZyYW1lLmlkID0gXCJnYW1lRnJhbWVcIjtcblxuICBmb3IgKGNvbnN0IHBpYyBvZiBwaWNzKSB7XG4gICAgcGljLmNsYXNzTGlzdC5hZGQoXCJmcmFtZVBpY1wiKTtcbiAgICBmcmFtZS5hcHBlbmRDaGlsZChwaWMpO1xuICB9XG5cbiAgZWwuaW5zZXJ0QWRqYWNlbnRFbGVtZW50KFwiYmVmb3JlYmVnaW5cIiwgZnJhbWUpO1xuICByZXR1cm4gZnJhbWU7XG59O1xuXG5leHBvcnQgY29uc3QgbWFrZVNjb3JlID0gKGVsKSA9PiB7XG4gIGNvbnN0IHNjb3JlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICBzY29yZS5pZCA9IFwic2NvcmVcIjtcbiAgZWwuaW5zZXJ0QWRqYWNlbnRFbGVtZW50KFwiYmVmb3JlZW5kXCIsIHNjb3JlKTtcbiAgcmV0dXJuIHNjb3JlO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGFkZExhYmVsKGVsZSkge1xuICBjb25zdCBsYWJlbCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJsYWJlbFwiKTtcbiAgbGFiZWwuaHRtbEZvciA9IGxhYmVsLmlkID0gZWxlLm5hbWU7XG4gIGxhYmVsLmlubmVySFRNTCA9IGVsZS5uYW1lICsgXCI8L2JyPlwiO1xuICBsYWJlbC5hcHBlbmQoZWxlKTtcbiAgcmV0dXJuIGxhYmVsO1xufVxuXG53aW5kb3cuYWRkTGFiZWwgPSBhZGRMYWJlbDtcblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXByZXNzKGF1ZGlvQ3R4LCBzb3VyY2UpIHtcbiAgY29uc3QgY29tcHJlc3NvciA9IGF1ZGlvQ3R4LmNyZWF0ZUR5bmFtaWNzQ29tcHJlc3NvcigpO1xuICBjb21wcmVzc29yLnRocmVzaG9sZC5zZXRWYWx1ZUF0VGltZSgtNTAsIGF1ZGlvQ3R4LmN1cnJlbnRUaW1lKTtcbiAgY29tcHJlc3Nvci5rbmVlLnNldFZhbHVlQXRUaW1lKDQwLCBhdWRpb0N0eC5jdXJyZW50VGltZSk7XG4gIGNvbXByZXNzb3IucmF0aW8uc2V0VmFsdWVBdFRpbWUoMTIsIGF1ZGlvQ3R4LmN1cnJlbnRUaW1lKTtcbiAgY29tcHJlc3Nvci5hdHRhY2suc2V0VmFsdWVBdFRpbWUoMCwgYXVkaW9DdHguY3VycmVudFRpbWUpO1xuICBjb21wcmVzc29yLnJlbGVhc2Uuc2V0VmFsdWVBdFRpbWUoMC4yNSwgYXVkaW9DdHguY3VycmVudFRpbWUpO1xuICBjb21wcmVzc29yLmNvbm5lY3QoYXVkaW9DdHguZGVzdGluYXRpb24pO1xuICBzb3VyY2UuY29ubmVjdChjb21wcmVzc29yKTtcbn1cblxud2luZG93LmNvbXByZXNzID0gY29tcHJlc3M7XG5cbmV4cG9ydCBmdW5jdGlvbiBydW5PbktleXMoZnVuYywgLi4uY29kZXMpIHtcbiAgY29uc3QgcHJlc3NlZCA9IG5ldyBTZXQoKTtcblxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZXZlbnQpID0+IHtcbiAgICBwcmVzc2VkLmFkZChldmVudC5jb2RlKTtcblxuICAgIGZvciAoY29uc3QgY29kZSBvZiBjb2Rlcykge1xuICAgICAgaWYgKCFwcmVzc2VkLmhhcyhjb2RlKSkge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgcHJlc3NlZC5jbGVhcigpO1xuICAgIGZ1bmMoKTtcbiAgfSk7XG5cbiAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihcImtleXVwXCIsIChldmVudCkgPT4ge1xuICAgIHByZXNzZWQuZGVsZXRlKGV2ZW50LmNvZGUpO1xuICB9KTtcbn1cbndpbmRvdy5ydW5PbktleXMgPSBydW5PbktleXM7XG4vLyBjb25zdCBhdWRpbyA9IFwiZGlzdC9zb3VuZHMvMjQ0OC5tcDNcIjtcbi8vIGNvbnN0IGNvbnN0cmFpbnRzID0geyBhdWRpbzogdHJ1ZSwgdmlkZW86IHsgd2lkdGg6IDEyODAsIGhlaWdodDogNzIwIH0gfTtcblxuLy8gbmF2aWdhdG9yLm1lZGlhRGV2aWNlc1xuLy8gICAuZ2V0VXNlck1lZGlhKGNvbnN0cmFpbnRzKVxuLy8gICAudGhlbigobWVkaWFTdHJlYW0pID0+IHtcbi8vICAgICBjb25zdCB2aWRlbyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQodmlkZW8pO1xuLy8gICAgIGRvY3VtZW50LmJvZHkuYXBwZW5kKHZpZGVvKTtcbi8vICAgICB2aWRlby5zcmNPYmplY3QgPSBtZWRpYVN0cmVhbTtcbi8vICAgICB2aWRlby5vbmxvYWRlZG1ldGFkYXRhID0gKCkgPT4gdmlkZW8ucGxheSgpO1xuLy8gICB9KVxuLy8gICAuY2F0Y2goKGVycikgPT4gY29uc29sZS5sb2coZXJyKSk7XG4iLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBleHRyYWN0ZWQgYnkgbWluaS1jc3MtZXh0cmFjdC1wbHVnaW5cbmV4cG9ydCB7fTsiLCIvLyBUaGUgbW9kdWxlIGNhY2hlXG5jb25zdCBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdGNvbnN0IGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHRjb25zdCBtb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdID0ge1xuXHRcdC8vIG5vIG1vZHVsZS5pZCBuZWVkZWRcblx0XHQvLyBubyBtb2R1bGUubG9hZGVkIG5lZWRlZFxuXHRcdGV4cG9ydHM6IHt9XG5cdH07XG5cblx0Ly8gRXhlY3V0ZSB0aGUgbW9kdWxlIGZ1bmN0aW9uXG5cdGlmICghKG1vZHVsZUlkIGluIF9fd2VicGFja19tb2R1bGVzX18pKSB7XG5cdFx0ZGVsZXRlIF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdFx0Y29uc3QgZSA9IG5ldyBFcnJvcihcIkNhbm5vdCBmaW5kIG1vZHVsZSAnXCIgKyBtb2R1bGVJZCArIFwiJ1wiKTtcblx0XHRlLmNvZGUgPSAnTU9EVUxFX05PVF9GT1VORCc7XG5cdFx0dGhyb3cgZTtcblx0fVxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIvdmFsdWUgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSk7IiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0T2JqZWN0LmRlZmluZVByb3BlcnRpZXMoZXhwb3J0cywgeyBbU3ltYm9sLnRvU3RyaW5nVGFnXTogeyB2YWx1ZTogJ01vZHVsZScgfSwgX19lc01vZHVsZTogeyB2YWx1ZTogdHJ1ZSB9IH0pO1xufTsiLCJpbXBvcnQgXCIuL3N0eWxlcy9pbmRleC5zY3NzXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy9lZmZlY3RzLnNjc3NcIjtcbmltcG9ydCBcIi4vc3R5bGVzL21lZGlhUXVlcmllcy5zY3NzXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy9pbnB1dFNsaWRlci5zY3NzXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy9tb2RhbC5zY3NzXCI7XG5pbXBvcnQgXCIuL3N0eWxlcy90cmFja3Muc2Nzc1wiO1xuaW1wb3J0IFwiLi9zdHlsZXMva2V5Ym9hcmQuc2Nzc1wiO1xuaW1wb3J0IHsgdG9nZ2xlTW9kYWwgfSBmcm9tIFwiLi9zY3JpcHRzL21vZGFsXCI7XG5pbXBvcnQgdG9nZ2xlQmFja2dyb3VuZHMgZnJvbSBcIi4vc2NyaXB0cy9iYWNrZ3JvdW5kc1wiO1xuaW1wb3J0IHsgYWN0aXZhdGVFZmZlY3RzLCBzaHVmZmxlRWZmZWN0cyB9IGZyb20gXCIuL3NjcmlwdHMvZWZmZWN0c1wiO1xuaW1wb3J0IHsgc3RhcnRHYW1lLCBlbmRHYW1lIH0gZnJvbSBcIi4vc2NyaXB0cy9nYW1lXCI7XG5pbXBvcnQgZ2V0UGVyZm9ybWFuY2UgZnJvbSBcIi4vc2NyaXB0cy9wZXJmb3JtYW5jZVwiO1xuaW1wb3J0IHsgdG9nZ2xlU2VjcmV0UGxheWxpc3QsIGFkZE1vcmVUcmFja3MgfSBmcm9tIFwiLi9zY3JpcHRzL3BsYXlsaXN0XCI7XG5pbXBvcnQgeyBzY3JvbGxTb25nIH0gZnJvbSBcIi4vc2NyaXB0cy9hbmltYXRpb25cIjtcbmltcG9ydCB7IGRpc3BsYXlUaW1lLCBzdG9wU29uZyB9IGZyb20gXCIuL3NjcmlwdHMvdXRpbFwiO1xuaW1wb3J0IHsgYWN0aXZhdGVQaWFubyB9IGZyb20gXCIuL3NjcmlwdHMva2V5Ym9hcmRcIjtcbi8vIGltcG9ydCB7IGFjdGl2YXRlUGlhbm8gfSBmcm9tIFwiLi9zY3JpcHRzL2tleWJvYXJkL2tleWJvYXJkXCI7XG5cblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJET01Db250ZW50TG9hZGVkXCIsIG1haW4pO1xuXG5hc3luYyBmdW5jdGlvbiBtYWluKCkge1xuICB0b2dnbGVNb2RhbCgpO1xuICB0b2dnbGVTZWNyZXRQbGF5bGlzdCgpO1xuICB0b2dnbGVCYWNrZ3JvdW5kcygpO1xuICBhY3RpdmF0ZUVmZmVjdHMoKTtcblxuICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImdhbWVcIikuY2hlY2tlZCA9IHRydWU7XG5cbiAgY29uc3QgW2VmZmVjdHNdID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeUNsYXNzTmFtZShcImVmZmVjdHNcIik7XG4gIGxldCBzb3VuZHMgPSBlZmZlY3RzLnF1ZXJ5U2VsZWN0b3JBbGwoXCJhdWRpb1wiKTtcbiAgbGV0IGltYWdlcyA9IGVmZmVjdHMucXVlcnlTZWxlY3RvckFsbChcImltZ1wiKTtcblxuICBpbWFnZXMuZm9yRWFjaChpbWcgPT4gaW1nLnRhYkluZGV4KyspO1xuXG4gIGNvbnN0IHRyaXBwbGVJbWFnZXMgPSBbLi4uaW1hZ2VzLCAuLi5pbWFnZXMsIC4uLmltYWdlc107XG5cbiAgY29uc3QgW3RyYWNrc10gPSBkb2N1bWVudC5nZXRFbGVtZW50c0J5Q2xhc3NOYW1lKFwidHJhY2tzXCIpO1xuICBjb25zdCBzb25ncyA9IHRyYWNrcy5xdWVyeVNlbGVjdG9yQWxsKFwiYXVkaW9cIik7XG4gIGNvbnN0IGZyZWVzdHlsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiZnJlZXN0eWxlXCIpO1xuXG4gIGxldCBBdWRpb0NvbnRleHQgPSB3aW5kb3cuQXVkaW9Db250ZXh0IHx8IHdpbmRvdy53ZWJraXRBdWRpb0NvbnRleHQ7XG4gIHRoaXMuY3R4ID0gbmV3IEF1ZGlvQ29udGV4dCgpO1xuXG4gIGFjdGl2YXRlUGlhbm8oY3R4KTtcblxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFwia2V5ZG93blwiLCAoZSkgPT4ge1xuICAgIGlmIChlLmNvZGUgPT09IFwiS2V5UlwiKSB7XG4gICAgICBzaHVmZmxlRWZmZWN0cygpO1xuICAgICAgc291bmRzID0gZWZmZWN0cy5xdWVyeVNlbGVjdG9yQWxsKFwiYXVkaW9cIik7XG4gICAgICBpbWFnZXMgPSBlZmZlY3RzLnF1ZXJ5U2VsZWN0b3JBbGwoXCJpbWdcIik7XG4gICAgfVxuICB9KTtcblxuICBhZGRNb3JlVHJhY2tzKHRyYWNrcy5maXJzdEVsZW1lbnRDaGlsZCwgY3R4KTtcblxuICAvLyBTdGFydGluZyBhIHNvbmcgZW5kcyBhbnkgb3RoZXIgc29uZydzIGdhbWUgKHBsYXlpbmcgb3IgcGF1c2VkKS5cbiAgLy8gXCJwbGF5XCIgZG9lc24ndCBidWJibGUsIHNvIGxpc3RlbiBpbiB0aGUgY2FwdHVyZSBwaGFzZTsgdGhpcyBhbHNvIHJ1bnNcbiAgLy8gYmVmb3JlIHRoZSBuZXcgc29uZydzIG93biBwbGF5IGhhbmRsZXIgc3RhcnRzIGl0cyBnYW1lLlxuICBkb2N1bWVudC5hZGRFdmVudExpc3RlbmVyKFxuICAgIFwicGxheVwiLFxuICAgIChlKSA9PiB7XG4gICAgICAvLyBJZ25vcmUgZWZmZWN0IHNvdW5kcyBvbiB0aGUgYm9hcmQ7IG9ubHkgc29uZ3MgaW4gdGhlIHRyYWNrcyBsaXN0IGNvdW50LlxuICAgICAgaWYgKCF0cmFja3MuY29udGFpbnMoZS50YXJnZXQpKSByZXR1cm47XG4gICAgICB0cmFja3MucXVlcnlTZWxlY3RvckFsbChcImF1ZGlvXCIpLmZvckVhY2goKG90aGVyKSA9PiB7XG4gICAgICAgIGlmIChvdGhlciAhPT0gZS50YXJnZXQgJiYgKCFvdGhlci5wYXVzZWQgfHwgb3RoZXIuY3VycmVudFRpbWUgPiAwKSkge1xuICAgICAgICAgIHN0b3BTb25nKG90aGVyKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSxcbiAgICB0cnVlXG4gICk7XG5cblxuICBzb25ncy5mb3JFYWNoKChzb25nKSA9PiB7XG4gICAgbGV0IHNvbmdUaXRsZSA9IHNvbmcubmV4dEVsZW1lbnRTaWJsaW5nO1xuXG4gICAgc29uZy5vbnBsYXkgPSBmdW5jdGlvbiAoKSB7XG4gICAgICBzY3JvbGxTb25nKHNvbmdUaXRsZSwgTWF0aC5yb3VuZChzb25nLmR1cmF0aW9uIC8gMjApLCBzb25nKTtcbiAgICAgIGRpc3BsYXlUaW1lKHNvbmcsIHNvbmdUaXRsZSk7XG4gICAgICBpZiAoZnJlZXN0eWxlLmNoZWNrZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gbmV3IERhdGUoKTtcblxuICAgICAgc3RhcnRHYW1lKFxuICAgICAgICBzb25nLFxuICAgICAgICBzb3VuZHMsXG4gICAgICAgIGVmZmVjdHMsXG4gICAgICAgIGN0eCxcbiAgICAgICAgZWZmZWN0cy5xdWVyeVNlbGVjdG9yQWxsKFwiaW1nXCIpLFxuICAgICAgICB0cmlwcGxlSW1hZ2VzXG4gICAgICApO1xuXG4gICAgICBzb25nLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGVuZEdhbWUoZWZmZWN0cywgc3RhcnQsIHRyYWNrcywgc29uZyk7XG4gICAgICB9O1xuICAgIH07XG4gIH0pO1xuXG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKFwidW5oYW5kbGVkcmVqZWN0aW9uXCIsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcbn1cblxuZ2V0UGVyZm9ybWFuY2UoKTtcbiJdLCJuYW1lcyI6WyJjb2xvck1vcnBoIiwiZmlsdGVyIiwidHJhbnNmb3JtIiwibW9ycGhUaW1pbmciLCJkdXJhdGlvbiIsIml0ZXJhdGlvbnMiLCJJbmZpbml0eSIsInNldE1vcnBoIiwiZWxlbWVudHMiLCJlbGUiLCJhbmltYXRlIiwic2V0Wm9vbSIsInBlcnMiLCJ0cmFuWiIsImR1ciIsImZpbGwiLCJkaWFnb25hbFpvb20iLCJtb2JpbGVEaWFnb25hbFpvb20iLCJkaWFnb25hbFRpbWluZyIsImVhc2luZyIsInNjcm9sbEFuaW1hdGlvbnMiLCJXZWFrTWFwIiwic2Nyb2xsU29uZyIsImVsZW0iLCJzb25nIiwicHJldmlvdXMiLCJnZXQiLCJjYW5jZWwiLCJwYWRTY3JvbGwiLCJwYWRkaW5nTGVmdCIsIk1hdGgiLCJyb3VuZCIsInRleHRDb250ZW50IiwibGVuZ3RoIiwicGFkU2Nyb2xsVGltaW5nIiwiYW5pbWF0aW9uIiwic2V0IiwiYWRkRXZlbnRMaXN0ZW5lciIsIm9uY2UiLCJ0b2dnbGVCYWNrZ3JvdW5kcyIsImJhY2tncm91bmRzIiwicmFuZG9tQmciLCJudW0iLCJmbG9vciIsInJhbmRvbSIsImRvY3VtZW50IiwiYm9keSIsInN0eWxlIiwiYmFja2dyb3VuZEltYWdlIiwiYmd0b2dnbGUiLCJnZXRFbGVtZW50QnlJZCIsImJnY29udGFpbmVyIiwiZ2V0RWxlbWVudHNCeUNsYXNzTmFtZSIsIm9uY2xpY2siLCJzaG93QmFja2dyb3VuZHMiLCJ1bCIsImNyZWF0ZUVsZW1lbnQiLCJjbGFzc05hbWUiLCJiZyIsImxpIiwiaW1nIiwic3JjIiwiYXBwZW5kIiwiYmdsaXN0Iiwib25wb2ludGVyb3ZlciIsInNjcm9sbEludG9WaWV3Iiwib25wb2ludGVyb3V0IiwiZXZlbnQiLCJ0YXJnZXQiLCJyZWxhdGVkVGFyZ2V0IiwiaW5Db250YWluZXIiLCJjb250YWlucyIsInJlbW92ZSIsImNyZWF0ZUNhbnZhcyIsImVsIiwicG9zIiwiY2FudmFzIiwiaWQiLCJjbGFzc0xpc3QiLCJhZGQiLCJ3aWR0aCIsIndpbmRvdyIsImlubmVyV2lkdGgiLCJoZWlnaHQiLCJpbm5lckhlaWdodCIsImluc2VydEFkamFjZW50RWxlbWVudCIsInVwZGF0ZUNhbnZhcyIsImN0eCIsImRhdGEiLCJodWUiLCJjbGVhclJlY3QiLCJkcmF3IiwicmVxdWVzdEFuaW1hdGlvbkZyYW1lIiwiZSIsIm9wYWNpdHkiLCJ0b0ZpeGVkIiwiYmVnaW5QYXRoIiwiZnJlcVdpZHRoIiwicG9pbnRYIiwiaSIsInYiLCJ5IiwibW92ZVRvIiwibGluZVRvIiwic3Ryb2tlU3R5bGUiLCJsaW5lV2lkdGgiLCJzdHJva2UiLCJhY3RpdmF0ZUVmZmVjdHMiLCJlZmZlY3RzIiwic3RhZ2UiLCJxdWVyeVNlbGVjdG9yIiwibW9kYWwiLCJ0YWdOYW1lIiwicHJldmlvdXNFbGVtZW50U2libGluZyIsInBsYXkiLCJjdXJyZW50VGltZSIsIm9ucG9pbnRlcmRvd24iLCJtYWtlRHJhZ2dhYmxlIiwicGxheU9uRm9jdXMiLCJhY3RpdmVFbGVtIiwiYWN0aXZlRWxlbWVudCIsImFjdGl2ZVNvdW5kIiwia2V5IiwiYXVkaW8iLCJzaGlmdFgiLCJjbGllbnRYIiwiZ2V0Qm91bmRpbmdDbGllbnRSZWN0IiwibGVmdCIsInNoaWZ0WSIsImNsaWVudFkiLCJ0b3AiLCJwb3NpdGlvbiIsInpJbmRleCIsIm1vdmVBdCIsInBhZ2VYIiwicGFnZVkiLCJvbk1vdXNlTW92ZSIsIm9ucG9pbnRlcnVwIiwicmVtb3ZlRXZlbnRMaXN0ZW5lciIsIm9uZHJhZ3N0YXJ0Iiwib25kcmFnZW5kIiwib25jb250ZXh0bWVudSIsInByb3hpbWl0eUNoZWNrIiwieCIsImVsZW1lbnQiLCJlbGVtZW50RnJvbVBvaW50IiwiZWxlbUxlZnQiLCJlbGVtTGVmdERvd24iLCJlbGVtTGVmdFVwIiwiZWxlbVJpZ2h0IiwiZWxlbVJpZ2h0RG93biIsImVsZW1SaWdodFVwIiwiZWxlbVVwIiwiZWxlbURvd24iLCJkaXJzIiwibmVhcmJ5IiwiZmluZCIsImRpciIsImNvbm5lY3RQcm94Q2hlY2siLCJjb25uZWN0ZWQiLCJzaHVmZmxlRWZmZWN0cyIsInppcCIsImFycjEiLCJhcnIyIiwiemlwcGVkIiwicHVzaCIsInNodWZmbGUiLCJhcnIiLCJqIiwidGVtcCIsInNodWZmRWZ4Iiwic291bmRzIiwicXVlcnlTZWxlY3RvckFsbCIsImltYWdlcyIsInNodWZmbGVkIiwiYXVkIiwic3ViQXVkIiwic3ViSW1nIiwicmVwbGFjZVdpdGgiLCJjbG9uZU5vZGUiLCJzZXRUaW1lb3V0IiwicHJlV2F2ZSIsIm1ha2VTY29yZSIsIm1ha2VGcmFtZSIsInJhbmRJblJhbmdlIiwibG93ZXJWb2x1bWUiLCJzb3VuZEFyZ3MiLCJzb3VuZCIsInZvbHVtZSIsIm1lZGlhU291cmNlcyIsInNlc3Npb25zIiwicmVzdG9yZXJzIiwicmVzdG9yZUJvYXJkIiwicmVzdG9yZSIsImRlbGV0ZSIsInN0YXJ0R2FtZSIsInRyaXBwbGVJbWFnZXMiLCJleGlzdGluZyIsInBhdXNlZCIsInNlc3Npb24iLCJjbGVhcmVkIiwiYm9hcmRPcmRlciIsIkFycmF5IiwiZnJvbSIsImNoaWxkcmVuIiwiU2V0IiwiZm9yRWFjaCIsIm5vZGUiLCJoYXMiLCJpc0Nvbm5lY3RlZCIsInByZXYiLCJwYXJlbnROb2RlIiwiYWZ0ZXIiLCJwcmVwZW5kIiwic3RhdGUiLCJyZXN1bWUiLCJwaWMxIiwicGljMiIsInBpYzMiLCJmcmFtZSIsInNjb3JlIiwiaW5uZXJIVE1MIiwiY2FudmFzQ3R4IiwiZ2V0Q29udGV4dCIsImF1ZGlvU3JjIiwiY3JlYXRlTWVkaWFFbGVtZW50U291cmNlIiwiY29ubmVjdCIsImRlc3RpbmF0aW9uIiwicHJvY2Vzc29yIiwiY3JlYXRlU2NyaXB0UHJvY2Vzc29yIiwiYW5hbHlzZXIiLCJjcmVhdGVBbmFseXNlciIsInNtb290aGluZ1RpbWVDb25zdGFudCIsImZmdFNpemUiLCJtYXRjaEZyYW1lIiwic2Nyb2xsZWQiLCJ0ZWFyZG93biIsImRpc2Nvbm5lY3QiLCJvblBhdXNlIiwib25FbmRlZCIsIm9uU3RvcCIsImltYWdlIiwib25tb3VzZWVudGVyIiwiVWludDhBcnJheSIsImZyZXF1ZW5jeUJpbkNvdW50IiwiZ2V0Qnl0ZUZyZXF1ZW5jeURhdGEiLCJjdXJyZW50SW1hZ2VzIiwiaWNvbnNMZWZ0Iiwic2xvdHMiLCJpbmNsdWRlcyIsInBsYXliYWNrUmF0ZSIsIk51bWJlciIsImVuZEdhbWUiLCJzdGFydCIsInRyYWNrcyIsImVuZCIsIkRhdGUiLCJkaWZmIiwiYm9udXMiLCJtc2ciLCJoaWdoU2NvcmVDaGVjayIsImhpZGRlbiIsImxvY2FsU3RvcmFnZSIsInNjb3JlcyIsIkpTT04iLCJwYXJzZSIsImVudHJpZXMiLCJPYmplY3QiLCJ2YWwiLCJuYW1lIiwicHJvbXB0IiwiZHVwQ2hlY2siLCJzcGxpY2UiLCJwb3AiLCJmcm9tRW50cmllcyIsInN0cmluZ2lmeSIsInNob3dIaWdoU2NvcmVzIiwib2JqIiwiaGlnaFNjb3JlcyIsInNjb3Jlc1ByZXNlbnQiLCJCb29sZWFuIiwicHJlIiwiY2xvc2VIaWdoU2NvcmVzIiwidHJpbSIsInJlcGxhY2UiLCJhZGRMYWJlbCIsInNldEF0dHJpYnV0ZXMiLCJwcm94eVVybCIsInJ1bk9uS2V5cyIsImtleXMiLCJhY3RpdmF0ZVBpYW5vIiwiYXVkaW9DdHgiLCJvc2NpbGxhdG9yIiwiZGlzdG9ydGlvbiIsInJldmVyYiIsImtleWJvYXJkIiwia2JDb250YWluZXIiLCJwaWFub0NvbnRyb2xzIiwibWFrZVBpYW5vIiwibWFrZU9zY2lsbGF0b3IiLCJjbGFzcyIsInNldEF0dHJpYnV0ZSIsInNwYW4iLCJub3RlIiwiZGF0YXNldCIsImZyZXEiLCJzZXRGcmVxIiwic2xpY2UiLCJkaXN0UmFuZ2UiLCJyZXZlcmJCdXR0b25zIiwiYWRkRGlzdG9ydGlvblJhbmdlIiwiYWRkUmV2ZXJiQnV0dG9ucyIsImNvZGUiLCJpbnNlcnRCZWZvcmUiLCJrZXlib2FyZENvbnRhaW5lciIsImZvb3RlciIsInBsYXlXaG9sZXMiLCJoeiIsImZyZXF1ZW5jeSIsInNldFZhbHVlQXRUaW1lIiwiY29ubmVjdE9zY2lsbGF0b3IiLCJoaWRlUGlhbm8iLCJjcmVhdGVPc2NpbGxhdG9yIiwic2luZVRlcm1zIiwiRmxvYXQzMkFycmF5IiwiY29zaW5lVGVybXMiLCJjdXN0b21XYXZlIiwiY3JlYXRlUGVyaW9kaWNXYXZlIiwic2V0UGVyaW9kaWNXYXZlIiwibm9kZXMiLCJtYWtlRGlzdG9ydGlvbiIsImFtdCIsImNyZWF0ZVdhdmVTaGFwZXIiLCJvdmVyc2FtcGxlIiwiY3VydmUiLCJtYWtlRGlzdG9ydGlvbkN1cnZlIiwiYW1vdW50IiwiayIsIm5fc2FtcGxlcyIsImRlZyIsIlBJIiwiYWJzIiwidHlwZSIsIm1pbiIsIm1heCIsInN0ZXAiLCJvbmlucHV0IiwidmFsdWUiLCJyZXZlcmJzIiwiY29ubmVjdFJldmVyYiIsIm1hcmtSZXZlcmJTZWxlY3RlZCIsImZyYWdtZW50IiwiY3JlYXRlRG9jdW1lbnRGcmFnbWVudCIsImluc2VydEFkamFjZW50SFRNTCIsInJldmVyYkZvbGRlciIsImNyZWF0ZVJldmVyYiIsImNvbnZvbHZlciIsImNyZWF0ZUNvbnZvbHZlciIsInJlc3BvbnNlIiwiZmV0Y2giLCJhcnJheUJ1ZmZlciIsImJ1ZmZlciIsImRlY29kZUF1ZGlvRGF0YSIsInJldiIsIm5vdGVGcmVxIiwibm90ZXMiLCJtYXAiLCJjb25jYXQiLCJ0b2dnbGVNb2RhbCIsIm1vZGFsV3JhcHBlciIsIm1vZGFsQ29udGVudCIsIndlbGNvbWUiLCJzdHJvbmciLCJjbG9zZSIsImFib3V0IiwibWF0Y2giLCJtb3JwaCIsInpvb21XcmFwIiwiem9vbUNvbnRlbnQiLCJtb3JwaFpvb20iLCJzdG9wQW5pbWF0aW9ucyIsImFuaW1hdGlvbnMiLCJhbmltIiwibW9kYWxJdGVtcyIsIml0ZW0iLCJwbGF5QW5pbWF0aW9ucyIsIm1vZGFsVG9nZ2xlIiwib25yZXNpemUiLCJtb2RhbFZpZXciLCJvcGVuIiwib3Blbk1vZGFsIiwicmV2ZXJzZSIsInNjcm9sbFRvIiwiY2xvc2VNb2RhbCIsIm9uZmluaXNoIiwiaW5Nb2RhbCIsImluQWJvdXQiLCJmcmVlc3R5bGUiLCJ0aXRsZSIsImRyYWciLCJyQ2xpY2siLCJvcHRaIiwicGlhbm8iLCJhZGRGcmVlc3R5bGUiLCJpdGVtcyIsInZhbHVlcyIsImFwcGVuZENoaWxkIiwib25zY3JvbGwiLCJvbnRpbWV1cGRhdGUiLCJ2aWRlb3MiLCJ2aWRlbyIsIm9ucGxheSIsInZpZXdGcmFtZVZpZGVvIiwib25lbmRlZCIsImVuZEZyYW1lVmlkZW8iLCJnZXRQZXJmb3JtYW5jZSIsInRpbWVzIiwidGltZXN0YW1wIiwibm93IiwicmVhZHlTdGF0ZSIsImNvbnNvbGUiLCJsb2ciLCJvbnVubG9hZCIsIm1haW4iLCJkaXNwbGF5VGltZSIsInN0b3BTb25nIiwiYWRkTW9yZVRyYWNrcyIsInVybCIsInNvbmdzIiwibGlua3MiLCJjcmVhdGVTb25ncyIsImxpbmsiLCJhcnRpY2xlIiwic29uZ1RpdGxlIiwibWFrZVNvbmdUaXRsZSIsIm1ha2VTb25nIiwiY29udHJvbHMiLCJtYWtlQ29udHJvbHMiLCJjaGVja2VkIiwicGFyZW50RWxlbWVudCIsImN0cmwiLCJidXR0b25zIiwiYWN0aW9uIiwicGF1c2UiLCJzdG9wIiwicmV3aW5kIiwiZm9yd2FyZCIsImJ0biIsInNsaWRlcnMiLCJmaWVsZHNldCIsImhyIiwidGVtcG8iLCJzcGxpdCIsInRvTG93ZXJDYXNlIiwiY3Jvc3NPcmlnaW4iLCJ0b3RhbFRpbWUiLCJtaW5zIiwidHJ1bmMiLCJzZWNzIiwidG9nZ2xlU2VjcmV0UGxheWxpc3QiLCJwbGF5bGlzdCIsImFsdEtleSIsImF0dHJzIiwiY2h1cmNoUmV2ZXJiIiwidGltZVJlbWFpbmluZyIsInRpbWUiLCJjbGVhciIsImRpc3BhdGNoRXZlbnQiLCJFdmVudCIsInBpY3MiLCJwaWMiLCJsYWJlbCIsImh0bWxGb3IiLCJjb21wcmVzcyIsInNvdXJjZSIsImNvbXByZXNzb3IiLCJjcmVhdGVEeW5hbWljc0NvbXByZXNzb3IiLCJ0aHJlc2hvbGQiLCJrbmVlIiwicmF0aW8iLCJhdHRhY2siLCJyZWxlYXNlIiwiZnVuYyIsImNvZGVzIiwicHJlc3NlZCIsInRhYkluZGV4IiwiQXVkaW9Db250ZXh0Iiwid2Via2l0QXVkaW9Db250ZXh0IiwiZmlyc3RFbGVtZW50Q2hpbGQiLCJvdGhlciIsIm5leHRFbGVtZW50U2libGluZyIsInByZXZlbnREZWZhdWx0Il0sInNvdXJjZVJvb3QiOiIifQ==