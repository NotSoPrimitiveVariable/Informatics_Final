function setup() {
  createCanvas(400, 400);
  background("black");
  colorMode(HSB, 360, 100, 100);
  angleMode(DEGREES);

  translate(width / 2, height / 2);

  for (let i = 0; i < 10000; i += 10) {
    fill(i % 360, 100, 100);
    circle(i / 25, 0, 20);
    rotate(10);
  }
}
