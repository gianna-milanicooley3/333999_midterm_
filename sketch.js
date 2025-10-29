      let colors;
      let circleX, circleY;
      let gridSize = 2; // number of columns and rows

      function setup() {
        // Create a canvas that fills the entire browser window
        createCanvas(600, 800);
        noLoop();

        // Define color palette
        colors = {
          red: color(255, 60, 0),
          yellow: color(255, 200, 0),
          blue: color(0, 90, 255),
          pink: color(255, 160, 200),
          black: color(0),
          white: color(255)
        };

        circleX = width / 2;
        circleY = height / 2;
      }

      function draw() {
        background(colors.white);

        
        drawGrid();

       
        drawWhirlpool(circleX, circleY, 10);

       
      

      
      function drawGrid() {
        let blockWidth = width / gridSize;
        let blockHeight = height / gridSize;

        
        for (let i = 0; i < gridSize; i++) {
          for (let t = 0; t < gridSize; t++) {
            let x = i * blockWidth;
            let y = t * blockHeight;

            
            if (i === 0 && t === 0) {
              fill(colors.yellow);
            } else if (i === 1 && t === 0) {
              fill(colors.red);
            } else if (i === 0 && t === 1) {
              fill(colors.blue);
            } else {
              fill(colors.pink);
            }

            noStroke();
            rect(x, y, blockWidth, blockHeight);
          }
        }
      }

      
      function drawWhirlpool(x, y, rings) {
        noFill();
        stroke(colors.black);
        strokeWeight(20);

        for (let i = rings; i > 0; i--) {
          ellipse(x, y, i * 60, i * 60);
        }
      }
    }

