let x, y, d, r, g, b, xDir, yDir, speed, colorAdjust;
let x2, y2, r2, g2, b2, xDir2, yDir2, speed2;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width/2;
  y = height/2;
  d = 100;

  x2 = width/2;
  y2 = height/2;

  xDir = random(-1,1);
  yDir = random(-1,1);
  xDir2 = random(-1,1);
  yDir2 = random(-1,1);

  speed = 10;
  speed2 = 5;

  r = 242;
  g = 193;
  b = 58;

  r2 = 200;
  g2 = 10;
  b2 = 180;

}

function draw() {

background(0);

fill(r,g,b);
noStroke();
circle(x,y,d);

fill (r2,g2,b2);
noStroke();
circle(x2,y2,d);


if ((x > width - d/2)||(x < d/2))
{
  xDir = -xDir;
  speed = random(10,20);
  r = random(10, 250);
  g = random(10, 250);
  b = random(10, 250);
}

if ((y > height - d/2)||(y < d/2))
{
  yDir = -yDir;
  speed = random(2,9);
  r = random(10, 250);
  g = random(10, 250);
  b = random(10, 250);
}

if ((x2 > width - d/2)||(x2 < d/2))
{
  xDir2 = -xDir2;
  speed2 = random(10,20);
  r2 = random(10, 250);
  g2 = random(10, 250);
  b2 = random(10, 250);
}

if ((y2 > height - d/2 + 1)||(y2 < d/2 - 1))
{
  yDir2 = -yDir2;
  speed2 = random(2,9);
  r2 = random(10, 250);
  g2 = random(10, 250);
  b2 = random(10, 250);
}

x += xDir*speed;
y += yDir*speed;

x2 += xDir2*speed;
y2 += yDir2*speed;

}
