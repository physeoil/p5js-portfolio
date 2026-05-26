function setup() {
  // 제약사항: 600 x 400 사이즈 설정
  createCanvas(600, 400);
}

function draw() {
  background('#b8e9c1'); // 배경색 초기화 (필요에 따라 변경 가능)

  // 머리카락
  noStroke();
  fill('#291c09');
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

  // 헤어삔 (요구사항: 자신을 표현하는 독특한 요소 / clipOffset 제거하고 고정)
  fill(255, 105, 180);
  rect(355, 120, 42, 12, 6);
  fill(255);
  ellipse(365, 125, 5, 5);
  ellipse(380, 125, 5, 5);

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

  // 볼 (blushSize 변수를 고정된 상수 40으로 변경)
  noStroke();
  fill(240, 140, 165);
  ellipse(250, 230, 40, 24);
  ellipse(350, 230, 40, 24);

  // 입
  fill(255, 150, 150);
  arc(300, 266, 50, 24, 0, PI);

  // 혀 (tongueX 변수를 중앙값인 310으로 고정)
  fill(270, 105, 180);
  arc(310, 272, 18, 16, 0, PI);
}