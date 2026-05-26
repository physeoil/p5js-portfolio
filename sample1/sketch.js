function setup() {
  createCanvas(600, 400);
  background(200);

  stroke(150);
  strokeWeight(2);

  
  // 분홍 사각형
  fill('#FFB6C1');
  rect(50, 60, 150, 100);

  // 하늘색 원
  fill('#50bcdb');
  ellipse(300, 100, 140, 140);

  // 초록 삼각형
  fill('#a5d6a7');
  triangle(230, 250, 350, 120, 420, 260);

  // 흰색 사각형
  fill(255);
  rect(380, 70, 150, 50);

  // 분홍 타원
  fill('#FF69B4');
  ellipse(470, 170, 120, 80);

  // 초록 원
  fill('#a5d6a7');
  ellipse(120, 300, 120, 120);

  // 흰색 arc
  fill(255);
  arc(120, 300, 120, 120, PI, TWO_PI);

  
  
  // 중심 포인트 원들
  noStroke();
  fill('#FFB6C1');
  ellipse(300, 220, 25, 25);

  fill('#50bcdb');
  ellipse(270, 250, 20, 20);

  fill('#a5d6a7');
  ellipse(330, 250, 20, 20);

  fill(255);
  ellipse(300, 260, 15, 15);

  
  
  // 곡선 라인
  noFill();
  strokeWeight(5);

  stroke(255, 120, 100);
  arc(300, 200, 180, 180, 0, HALF_PI);

  stroke(120, 120, 255);
  arc(300, 200, 230, 230, PI, PI + HALF_PI);

  stroke(120, 225, 120);
  arc(300, 200, 270, 270, HALF_PI, PI);

  
  // 선 분할
  stroke(80);
  strokeWeight(2);
  line(200, 50, 400, 350);
  line(100, 200, 550, 200);

  
  
  // 포인트 흰색 라인
  stroke(255);
  strokeWeight(4);
  line(60, 100, 180, 150);
  line(420, 90, 520, 90);

  
  
  // 테두리
  noFill();
  stroke(50);
  rect(10, 10, 580, 380);
}
