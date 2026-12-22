const canvasSketch = require("canvas-sketch");

const settings = {
  dimensions: [600, 600],
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    let x = 100 + gap;
    let y = 100 + gap;
    let w = 100;
    let h = 100;
    context.beginPath();
    context.fillRect(100, 100, 100, 100);
    context.stroke();

    for (let i = 0; i < 5; i++) {
      for (letj = 0; j < 5; j++) {}
    }
  };
};

canvasSketch(sketch, settings);
