(function(){
  const start = () => {
    const body = document.body;

    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.zIndex = '9999';
    canvas.style.background = 'black';
    body.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Game variables
    const paddleWidth = 10, paddleHeight = 100;
    let leftY = canvas.height/2 - paddleHeight/2;
    let rightY = canvas.height/2 - paddleHeight/2;
    let ballX = canvas.width/2, ballY = canvas.height/2;
    let ballSpeedX = 6, ballSpeedY = 4;
    const paddleSpeed = 8;
    const keys = {};

    let playerScore = 0;
    let aiScore = 0;

    // Keyboard input
    window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
    window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

    function drawRect(x,y,w,h,color){
      ctx.fillStyle = color;
      ctx.fillRect(x,y,w,h);
    }

    function drawBall(x,y,r,color){
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x,y,r,0,Math.PI*2);
      ctx.closePath();
      ctx.fill();
    }

    function drawText(text,x,y,color,size='30px'){
      ctx.fillStyle = color;
      ctx.font = `${size} Arial`;
      ctx.fillText(text,x,y);
    }

    function resetBall(){
      ballX = canvas.width/2;
      ballY = canvas.height/2;
      ballSpeedX = -ballSpeedX;
      ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * 4;
    }

    function update(){
      // Player paddle
      if(keys['w'] && leftY>0) leftY -= paddleSpeed;
      if(keys['s'] && leftY<canvas.height-paddleHeight) leftY += paddleSpeed;

      // AI paddle
      const aiCenter = rightY + paddleHeight/2;
      if(aiCenter < ballY - 10) rightY += paddleSpeed * 0.6; // AI speed factor
      if(aiCenter > ballY + 10) rightY -= paddleSpeed * 0.6;
      rightY = Math.max(0, Math.min(canvas.height-paddleHeight, rightY));

      // Move ball
      ballX += ballSpeedX;
      ballY += ballSpeedY;

      // Bounce off top/bottom
      if(ballY < 0 || ballY > canvas.height) ballSpeedY *= -1;

      // Paddle collisions
      if(ballX - 10 < paddleWidth && ballY > leftY && ballY < leftY + paddleHeight){
        ballSpeedX *= -1;
      }
      if(ballX + 10 > canvas.width - paddleWidth && ballY > rightY && ballY < rightY + paddleHeight){
        ballSpeedX *= -1;
      }

      // Score
      if(ballX < 0){
        aiScore++;
        resetBall();
      }
      if(ballX > canvas.width){
        playerScore++;
        resetBall();
      }
    }

    function draw(){
      drawRect(0,0,canvas.width,canvas.height,'black');
      drawRect(0,leftY,paddleWidth,paddleHeight,'white');        // Player
      drawRect(canvas.width - paddleWidth,rightY,paddleWidth,paddleHeight,'white'); // AI
      drawBall(ballX,ballY,10,'white');

      // Scores
      drawText(playerScore, canvas.width*0.25, 50, 'white');
      drawText(aiScore, canvas.width*0.75, 50, 'white');
    }

    function loop(){
      update();
      draw();
      requestAnimationFrame(loop);
    }

    loop();
  };

  if(document.body) start();
  else window.addEventListener('DOMContentLoaded', start);
})();
