let spline;

function setup() {
  createCanvas(600, 600);
  spline = new Spline();

  // Add some initial control points
  // spline.addPoint(0, 0);
  // spline.addPoint(400, 200);
  // spline.addPoint(200, 400);
  // spline.addPoint(600, 600);

  let point_cnt = 10;
  for (let i = 0; i < point_cnt; i++) {
    spline.addPoint((i * width) / point_cnt, 0);
  }

  noFill();
  stroke(0);
}

function draw() {
  background(255);
  spline.draw();
}

// Optionally, add new points with mouse clicks
function mousePressed() {
  spline.addPoint(mouseX, mouseY);
  spline.removePoint(0);
}
