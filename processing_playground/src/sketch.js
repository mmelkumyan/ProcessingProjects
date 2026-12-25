function setup() {
  createCanvas(600, 600);
}

// function setup() {
//   createCanvas(100, 100);
//
//   // Use HSB color with values in the range 0-100.
//   colorMode(HSB, 100);
//
//   for (let x = 0; x < 100; x += 1) {
//     for (let y = 0; y < 100; y += 1) {
//       stroke(x, 100, 100);
//       point(x, y);
//       console.log(x);
//     }
//   }
//
//   describe('A rainbow gradient from left-to-right. Brightness transitions to white at the top.');
// }

let time = 0;

function dist(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

function draw() {
  time = time + deltaTime;

  // Set position
  let x = random(width);
  let y = random(height);
  let canvas_corner_dist = dist(0, 0, width / 2, height / 2);
  let circle_center_dist = dist(x, y, width / 2, height / 2);
  let r = width / 2 - circle_center_dist;
  r = r / 2;

  // Set color
  colorMode(HSB);
  // let h = (time / 25) % 360;  // Time hue
  let h = (circle_center_dist / canvas_corner_dist) * 360;
  let alpha = 1;
  fill(h, 100, 100, alpha);
  stroke(0, alpha);

  // Draw
  circle(x, y, r);
}
