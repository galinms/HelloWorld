const IMG = {
  face: "images/Roman/face.png",
  handup: "images/Roman/handup.png",
  eat1: "images/Roman/eat1.png",
  eat2: "images/Roman/eat22.png",
  a: "images/Roman/A.png",
  snowDown: "images/snow down.png",
  snow: "images/snow.png",
  snowman: "images/snowman.png",
  tree: "images/tree.png",
  tree2: "images/tree2.png",
  coca: "images/coca cola.png",
  arrow: "images/arrow.png",
  gift: "images/gift.png",
};

for (const src of Object.values(IMG)) {
  const img = new Image();
  img.src = src;
}

let id = (id) => document.getElementById(id);

let face = id("face"),
  faceA = id("faceA"),
  faceA2 = id("faceA2"),
  face2 = id("face2"),
  faceEat = id("faceEat"),
  snowman = id("snowman"),
  tree = id("tree"),
  down = id("down"),
  snow = id("snow"),
  snowS = id("snowS"),
  eatC = id("eatC"),
  coca = id("coca"),
  arrow = id("arrow");

let flags = [];

function playAudio(url) {
  if (flags.includes(url)) return;
  flags.push(url);

  let audio = new Audio(url);
  audio.loop = true;
  audio.play();
}

let mode = 0;

function anim() {
  switch (mode) {
    case 0: {
      playAudio("Other/music.mp3");
      coca.innerHTML =
        '<img src="images/coca cola.png" class="rotate" height="300">';
      arrow.innerHTML = "";
      romanClick();
      break;
    }
    case 5: {
      arrow.innerHTML = "";
      romanClick();
      break;
    }
    case 6:
    case 1: {
      snow1();
      break;
    }
    case 2:
    case 7: {
      snow2();
      break;
    }
    case 3: {
      snow3();
      break;
    }
    case 4: {
      snowman.innerHTML = '<img src="images/snowman.png" width="150">';
      faceA.innerHTML = "";
      setTimeout(() => {
        face.innerHTML =
          '<img src="images/Roman/face.png" width="300" onclick="anim()">';
        arrow.innerHTML =
          '<img src="images/arrow.png" class="arrowAnim" alt="" width="100">';
      }, 500);
      mode = 5;
      break;
    }
    case 8: {
      faceEat.innerHTML = "";
      faceA2.innerHTML = '<img src="images/Roman/A.png" width="150">';
      mode += 1;
      setTimeout(anim, 1000);
      break;
    }
    case 9: {
      tree.innerHTML = '<img src="images/tree.png" width="150">';
      gift.innerHTML =
        '<img src="images/gift.png" alt="" onclick="giftClick()" width="100">';
      faceA2.innerHTML = "";

      setTimeout(() => {
        face2.innerHTML =
          '<img src="images/Roman/face.png" width="300" onclick="anim()">';
      }, 500);
      mode += 1;

      break;
    }
    case 10: {
      romanClick2();
      break;
    }
    case 11: {
      face2.innerHTML =
        '<img src="images/Roman/face.png" width="300" onclick="anim()">';
      mode = 10;
      break;
    }
    default: {
      break;
    }
  }
}

let count = 0;

function romanClick() {
  if (count % 2 == 0)
    face.innerHTML = '<img src="images/Roman/handup.png" width="300">';
  else face.innerHTML = '<img src="images/Roman/face.png" width="300">';

  count += 1;
  if (count === 10) {
    count = 0;
    mode += 1;
    anim();
    return;
  }
  setTimeout(romanClick, 100);
}

function romanClick2() {
  if (count % 2 == 0)
    face2.innerHTML = '<img src="images/Roman/handup.png" width="300">';
  else face2.innerHTML = '<img src="images/Roman/face.png" width="300">';

  count += 1;
  if (count === 10) {
    count = 0;
    mode += 1;
    anim();
    return;
  }
  setTimeout(romanClick2, 100);
}

function snow1() {
  down.innerHTML =
    '<img src="images/snow down.png" class="animas" height="1000">';
  snow.innerHTML = '<img src="images/snow.png" class="animad" width="1000">';
  face.innerHTML = "";
  mode += 1;
  setTimeout(anim, 5000);
}

function snow2() {
  faceEat.innerHTML =
    '<div class="eat"><div id="eatC"><img src="images/Roman/eat1.png" width="300"></div></div>';
  snow.innerHTML = "";
  snowS.innerHTML = '<img src="images/snow.png" class="eat" width="1000">';

  eatC = id("eatC");
  romaneEat();
  mode += 1;
  setTimeout(anim, 5000);
}
function snow3() {
  faceEat.innerHTML = "";
  faceA.innerHTML = '<img src="images/Roman/A.png" width="150">';
  mode += 1;
  setTimeout(anim, 1000);
}

function romaneEat() {
  if (count % 2 === 0)
    eatC.innerHTML = '<img src="images/Roman/eat1.png" width="300">';
  else eatC.innerHTML = '<img src="images/Roman/eat22.png" width="300">';

  count += 1;
  if (count === 25) {
    count = 0;
    return;
  }
  setTimeout(romaneEat, 200);
}

let shakeCount = 0;

function giftClick() {
  if (shakeCount === 5) return;
  shakeCount += 1;

  gift.innerHTML =
    '<img src="images/gift.png" alt="" class="shake" width="100">';

  setTimeout(() => {
    if (shakeCount !== 5)
      gift.innerHTML =
        '<img src="images/gift.png" alt="" onclick="giftClick()" width="100">';
    else {
      gift.innerHTML = "";
      tree.innerHTML = '<img src="images/tree2.png" width="150">';
    }
  }, 500);
}
