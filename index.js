const BACKGROUND = "rgba(0, 0, 0, 0.5)";
const FOREGROUND = "#aff8a7ff";
const GAMEEDGE = 990;

const game = document.getElementById("game");
console.log(game);
// game.width = GAMEEDGE
// game.height = 1200
game.width = window.innerWidth * 0.65;
game.height = window.innerHeight;

const ctx = game.getContext("2d");
console.log(ctx);

function clear() {
  ctx.fillStyle = BACKGROUND;
  ctx.fillRect(0, 0, game.width, game.height);
}
function point({ x, y }) {
  ctx.fillStyle = FOREGROUND;

  s = 0;
  // ctx.fillRect(x - s / 2, y - s / 2, s, s)
  // x, y are the center coordinates, s is the diameter (s/2 is the radius)
  const radius = s / 2;

  ctx.beginPath(); // Start a new path
  ctx.arc(x, y, radius, 0, 2 * Math.PI); // Create a full circle arc
  ctx.fill(); // Fill the path to make the circle visible
  // If you want an outline instead of a filled circle, use ctx.stroke();
}
function sscreen(p) {
  // -1..1=> 0...w or h
  return {
    x: ((p.x + 1) / 2) * game.width,
    y: (1 - (p.y + 1) / 2) * game.height,
  };
}

function project({ x, y, z }) {
  // Clamp z to avoid division by zero or negative values
  const zClamped = Math.max(z, 0.1);
  return {
    x: x / zClamped,
    y: y / zClamped,
  };
}

// const vs = [
//     { x: 0.5, y: 0.5, z: 0.5 },
//     { x: 0.5, y: -0.5, z: 0.5 },
//     { x: -0.5, y: -0.5, z: 0.5 },
//     { x: -0.5, y: 0.5, z: 0.5 },

//     { x: 0.5, y: 0.5, z: -0.5 },
//     { x: 0.5, y: -0.5, z: -0.5 },
//     { x: -0.5, y: -0.5, z: -0.5 },
//     { x: -0.5, y: 0.5, z: -0.5 },

// ]
// const fs = [
//     [0, 1, 2, 3],
//     [4, 5, 6, 7],
//     [0, 4],
//     [1, 5],
//     [2, 6],
//     [3, 7]

// ]

function line(p1, p2) {
  ctx.lineWidth = 0.5;
  ctx.strokeStyle = FOREGROUND;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
  // console.log("working")
}
function translate_z({ x, y, z }, dz) {
  return {
    x: x,
    y: y,
    z: z + dz,
  };
}

function rotate_aboutY({ x, y, z }, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);

  return {
    x: x * c - z * s,
    y: y,
    z: x * s + z * c,
  };
}

const FPS = 60;
let dz = 1;
let angle = 0;
let dz_speed = 0;
function frame() {
  const dt = 1 / (FPS * 5);
  // dz += 1 * dt

  // if (dz >= 1.5) {
  //     dz_speed = -1;
  // } else if (dz <= 0.5) {
  //     dz_speed = 1;
  // }

  // Update the line:
  dz += dz_speed * dt;
  angle += 2 * Math.PI * dt;

  clear();

  // point(sscreen({ x: 0, y: 0 }))
  // for (const v of vs) {

  //     // point(screen(project(translate_z(v, dz))))
  //     point(sscreen(project(translate_z(rotate_aboutY(v, angle), dz))))

  // }
  for (const f of fs) {
    for (let i = 0; i < f.length; ++i) {
      const a = vs[f[i]];
      const b = vs[f[(i + 1) % f.length]];
      line(
        sscreen(project(translate_z(rotate_aboutY(a, angle), dz))),
        sscreen(project(translate_z(rotate_aboutY(b, angle), dz))),
      );
      // console.log(line(sscreen(project(translate_z(rotate_aboutY(a, angle), dz))),
      //     sscreen(project(translate_z(rotate_aboutY(b, angle), dz)))
      // ))
    }
  }
  setTimeout(frame, 1000 / FPS);
}
setTimeout(frame, 1000 / FPS);

function testpoints() {
  clear();
  point(screen({ x: 0, y: 0 }));

  point(screen(project({ x: -0.5, y: -0.5, z: 0 })));
}

// here
