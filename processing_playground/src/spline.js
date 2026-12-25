class Spline {
  constructor() {
    // Array to store control points
    this.points = [];
    // Number of points to interpolate between control points
    this.resolution = 100;
  }

  // Add a control point to the spline
  addPoint(x, y) {
    this.points.push(createVector(x, y));
  }

  // Remove a point at the specified index
  removePoint(index) {
    if (!(index >= 0 && index < this.points.length)) {
      return;
    }
    this.points.splice(index, 1);
  }

  // Get a point on the curve at t (0-1)
  getPoint(t) {
    // Need at least 4 points for cubic spline
    if (this.points.length < 4) return null;

    // Find the segment
    let p = (this.points.length - 1) * t;
    let i = Math.floor(p);
    if (i >= this.points.length - 3) i = this.points.length - 4;

    // Get the progress along this segment
    let lt = p - i;

    // Get the four points for this segment
    let p0 = this.points[i];
    let p1 = this.points[i + 1];
    let p2 = this.points[i + 2];
    let p3 = this.points[i + 3];

    // Catmull-Rom spline interpolation
    let t2 = lt * lt;
    let t3 = t2 * lt;

    // Catmull-Rom matrix
    let x =
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * lt +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);

    let y =
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * lt +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);

    return createVector(x, y);
  }

  // Draw the spline
  draw() {
    if (this.points.length < 4) return;

    beginShape();
    for (let i = 0; i <= this.resolution; i++) {
      let t = i / this.resolution;
      let p = this.getPoint(t);
      vertex(p.x, p.y);
    }
    endShape();
  }
}
