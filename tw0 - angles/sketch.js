const canvasSketch = require('canvas-sketch');

const settings = {
  dimensions: [ 2048, 2048 ]
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);


    for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
            let gap = 50;
            x = 150 + (w + gap) * i;
            y = 150 + (h + gap) * j;

            context.fillStyle = "black";
            context.lineWidth = 3;
            context.beginPath();
            context.rect(x, y, w, h);
            context.stroke();

            if (i > 0 && i < 4) {
                context.fillStyle = "black";
                context.lineWidth = 3;
                context.beginPath();
                context.rect(x +w*0.5, y+h*0.5, w-30, h-30);
                context.stroke();
            }
        }
    }
  };
};


canvasSketch(sketch, settings);
