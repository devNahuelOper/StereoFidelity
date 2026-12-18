import { createCanvas, updateCanvas } from "./canvas";
import { makeScore, makeFrame, randInRange } from "./util";

function lowerVolume(...soundArgs) {
  for (let sound of soundArgs) sound.volume = 0.3;
}

const mediaSources = new WeakMap();
// One live game per song, so pause/resume reuse it instead of creating a new frame.
const sessions = new WeakMap();
// Puts cleared sounds back on the board. Kept after teardown so endGame can
// call it once it has counted the remaining icons.
const restorers = new WeakMap();

export function restoreBoard(song) {
  const restore = restorers.get(song);
  if (restore) {
    restorers.delete(song);
    restore();
  }
}

export function startGame(song, sounds, effects, ctx, images, trippleImages) {
  const existing = sessions.get(song);
  if (existing) {
    existing.paused = false;
    return;
  }
  const session = { paused: false, cleared: [] };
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
      if (prev) prev.after(node);
      else effects.prepend(node);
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

  const frame = makeFrame(effects, pic1, pic2, pic3);
  const score = makeScore(effects);
  score.innerHTML = "Sounds Cleared: 0";

  let canvas = createCanvas(effects, 'beforebegin');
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
    images.forEach((image) => {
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

    hue = randInRange(1, 360);
    opacity = Math.random().toFixed(1);

    let data = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteFrequencyData(data);

    updateCanvas(canvas, canvasCtx, data, hue);

    let currentImages = effects.querySelectorAll("img");

    try {
      pic1.src = trippleImages[Math.floor(Math.random() * data[0])].src;
      pic2.src = currentImages[Math.round(Math.random() * 100)].src;
      pic3.src = trippleImages[data[0]].src;

      let iconsLeft = currentImages.length;
      const slots = [pic1.src, pic2.src, pic3.src];

      images.forEach((image) => {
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
                song.playbackRate = Number(
                  (song.playbackRate - 0.1).toFixed(1)
                );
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

export function endGame(effects, start, tracks, song) {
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
           YOU...who cleared ALL <strong>${
             100 - iconsLeft
           }</strong> sounds off the board, and <br/>
           YOU who racked up <strong>${bonus}</strong> bonus points in the process.`;
    msg.classList.add("msg100");
  } else if (iconsLeft <= 15) {
    bonus = Math.round((song.duration - diff) * (100 - iconsLeft));
    msg.innerHTML = `You cleared <strong>${
      100 - iconsLeft
    }</strong> sounds off the board
           like a true baw$$!!<br/> And as if that weren't enough, 
           you got <strong>${bonus}</strong> bonus points for waving your mouse extra maniacally...<br/>Don't let it get to your head now.`;
    msg.classList.add("msg85");
  } else if (iconsLeft <= 30) {
    bonus = Math.round((song.duration / diff) * (100 - iconsLeft));
    msg.innerHTML = `You cleared <strong>${
      100 - iconsLeft
    }</strong> sounds off the board like a maybe soon to be baw$$, not bad.<br/> 
           You got <strong>${bonus}</strong> bonus points for efficiency.`;
    msg.classList.add("msg70");
  } else if (iconsLeft <= 50) {
    bonus = Math.round(song.duration - diff);
    msg.innerHTML = `You cleared <strong>${
      100 - iconsLeft
    }</strong> sound like a true average Joe, just enough to get by.<br/> 
           You get <strong>${bonus}</strong> bonus points for existing.`;
    msg.classList.add("msg50");
  } else if (iconsLeft <= 75) {
    bonus = Math.round(song.duration / diff);
    msg.innerHTML = `Hmm, you only cleared <strong>${
      100 - iconsLeft
    }</strong> sounds...
           You umm, got something on your mind?<br/> 
           eh it could be worse, at least you got a little pocket change.<br/>  
           Here, take these <strong>${bonus}</strong> bonus points and go buy yourself a soup or something.`;
    msg.classList.add("msg25");
  } else {
    bonus = Math.round(diff - song.duration - 10);
    msg.innerHTML = `Whoa whoa whoa...are you a bot? Maybe you saw a mouse and
           you had to go deal with that during the song? <br/> If not, then it might be time for
           some serious self-reflection and ask yourself, <br/> "how much longer do I want to be the
           person who only clears <strong>${
             100 - iconsLeft
           }</strong> sounds off the board"? <br/>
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
    ul.addEventListener("click", (e) => {
      if (!e.target.contains(pre)) {
        ul.classList.remove("hs-minimized");
      }
    });
  }
}

window.showHighScores = showHighScores;
