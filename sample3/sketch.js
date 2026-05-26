function setup() {
  createCanvas(600, 400);
}

let blushSize = 20;
let clipOffset = 0;
let clipDir = 1;
let tongueX = 310;
let prevMouse = false;

function draw() {
  background('#b8e9c1');

  
  // 마우스를 클릭 시 볼터치가 커짐
  if (mouseIsPressed && !prevMouse) {
    blushSize += 6;
    if (blushSize > 42) {
      blushSize = 20;
    }
  }
  prevMouse = mouseIsPressed;

  //마우스 감지 시 헤어삔 움직임
  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
  clipOffset += 1.2 * clipDir;

  if (clipOffset > 6 || clipOffset < -6) {
    clipDir *= -1;
  }
} else {
  clipOffset *= 0.9;
}

  // 키보드 left, right 키 이용시 혀 움직임
  if (keyIsDown(LEFT_ARROW)) {
    tongueX -= 2;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    tongueX += 2;
  }

  // 범위 제한
  if (tongueX < 292) tongueX = 292;
  if (tongueX > 328) tongueX = 328;

  
  // 머리카락
  noStroke();
  fill('#291c09');;
  arc(300, 165, 230, 250, PI, TWO_PI);
  rect(185, 160, 85, 240);
  rect(330, 160, 85, 240);

  // 티셔츠
  fill(235);
  rect(175, 330, 250, 70);
 
  // 얼굴
  fill('#f9e6cc');
  ellipse(300, 195, 170, 215);

  // 목
  rect(267, 285, 68, 50, 8);

  // 헤어삔
  fill(255, 105, 180);
  rect(355 + clipOffset, 120, 42, 12, 6);
  fill(255);
  ellipse(365 + clipOffset, 125, 5, 5);
  ellipse(380 + clipOffset, 125, 5, 5);

  // 눈썹
  stroke(40);
  strokeWeight(2);
  line(235, 165, 275, 164);
  line(320, 164, 360, 165);

  // 눈
  noStroke();
  fill(255);
  ellipse(260, 200, 40, 28);
  ellipse(340, 200, 40, 28);

  fill(0);
  ellipse(260, 200, 20, 20);
  ellipse(340, 200, 20, 20);

  fill(255);
  ellipse(255, 195, 4, 4);
  ellipse(335, 195, 4, 4);

  // 속눈썹
  stroke(0);
  strokeWeight(2.5);

  // 왼쪽
  line(250, 187, 245, 182);
  line(260, 184, 260, 179);
  line(270, 187, 275, 182);

  // 오른쪽
  line(330, 187, 325, 182);
  line(340, 184, 340, 179);
  line(350, 187, 355, 182);

  // 코
  noFill();
  stroke(120);
  strokeWeight(2);
  arc(300, 228, 20, 16, 0, PI);

  // 볼
  noStroke();
  fill(240, 140, 165);
  ellipse(250, 230, blushSize, blushSize * 0.6);
  ellipse(350, 230, blushSize, blushSize * 0.6);

  // 입
  fill(255, 150, 150);
  arc(300, 266, 50, 24, 0, PI);

  // 혀
  fill(270, 105, 180);
  arc(tongueX, 272, 18, 16, 0, PI);
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 7);
  }
}