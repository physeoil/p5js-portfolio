function setup() {
  createCanvas(600, 400);
  colorMode(RGB, 255);
}

function draw() {
  background(200);
  stroke(150);
  strokeWeight(2);

  let t = millis() / 1000.0; // 초 단위 시간

  // 분홍 사각형 (좌우 이동 + 크기 변화)
  let rectX = 50 + sin(t * 1.2) * 15;
  let rectW = 150 + sin(t * 2) * 20;
  let rectH = 100 + cos(t * 2) * 15;
  fill('#FFB6C1');
  rect(rectX, 60, rectW, rectH);

  // 하늘색 원 (크기 + 색상 변화 - lerpColor 사용)
  let blueSize = 140 + sin(t * 1.5) * 25;
  let lerpedBlue = lerpColor(color('#50bcdb'), color('#7ee0c5'), (sin(t) + 1) / 2);
  fill(lerpedBlue);
  ellipse(300, 100, blueSize, blueSize);

  // 초록 삼각형 (꼭짓점 흔들림)
  let triOffset = sin(t * 1.3) * 10;
  fill('#a5d6a7');
  triangle(
    230 + triOffset, 250,
    350, 120 + cos(t * 1.3) * 15,
    420 - triOffset, 260
  );

  // 흰색 사각형 (가로 길이 변화)
  let whiteW = 150 + sin(t * 2.5) * 25;
  fill(255);
  rect(380, 70, whiteW, 50);

  // 분홍 타원 (상하 이동 + 색상 변화)
  let pinkY = 170 + sin(t * 2) * 12;
  let lerpedPink = lerpColor(color('#FF69B4'), color('#FFB6C1'), (cos(t * 1.5) + 1) / 2);
  fill(lerpedPink);
  ellipse(470, pinkY, 120, 80);

  // 초록 원 + 흰색 arc (크기 맥동)
  let greenSize = 120 + sin(t * 1.8) * 15;
  fill('#a5d6a7');
  ellipse(120, 300, greenSize, greenSize);
  fill(255);
  arc(120, 300, greenSize, greenSize, PI, TWO_PI);

  // 중심 포인트 원들 (맥동 효과)
  noStroke();
  let pulse = 1 + sin(t * 3) * 0.3;
  fill('#FFB6C1');
  ellipse(300, 220, 25 * pulse, 25 * pulse);
  fill('#50bcdb');
  ellipse(270, 250, 20 * pulse, 20 * pulse);
  fill('#a5d6a7');
  ellipse(330, 250, 20 * pulse, 20 * pulse);
  fill(255);
  ellipse(300, 260, 15 * pulse, 15 * pulse);

  // 곡선 라인 (회전)
  noFill();
  strokeWeight(5);
  let rot = t * 0.8;
  stroke(255, 120, 100);
  arc(300, 200, 180, 180, 0 + rot, HALF_PI + rot);
  stroke(120, 120, 255);
  arc(300, 200, 230, 230, PI + rot, PI + HALF_PI + rot);
  stroke(120, 225, 120);
  arc(300, 200, 270, 270, HALF_PI + rot, PI + rot);

  // 분할선 (색상 변화)
  let lineCol = lerpColor(color(80), color(180), (sin(t * 1.5) + 1) / 2);
  stroke(lineCol);
  strokeWeight(2);
  line(200, 50, 400, 350);
  line(100, 200, 550, 200);

  // 흰색 포인트 라인 (깜박임)
  let blink = 200 + sin(t * 4) * 55;
  stroke(blink);
  strokeWeight(4);
  line(60, 100, 180, 150);
  line(420, 90, 520, 90);

  // 테두리
  noFill();
  stroke(50);
  strokeWeight(2);
  rect(10, 10, 580, 380);
}