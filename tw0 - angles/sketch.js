const canvasSketch = require('canvas-sketch');

const settings = {
  dimensions: [775, 800]
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = 'black';
    context.fillRect(0, 0, width, height);

    // Basic filled Rect --1
    // context.fillStyle = 'black'
    // context.fillRect(100, 100, 100, 100);
    // context.stroke;

    // Simple Variable declarations
    const w = 100;
    const h = 100;
    const gap = 20;
    const pi = Math.PI
    const r = 50;
    let x, y;

    // Conditionals
    for (i = 0; i < 5; i++) {
      // Nested
      for (j = 0; j < 5; j++) {
        x = 100 + (w + gap) * i;
        y = 100 + (h + gap) * j;
        context.strokeStyle = 'red';
        context.lineWidth = 3;
        context.strokeRect(x, y, w, h);
        if(Math.random()<0.4){
        context.strokeStyle = 'green';
        context.lineWidth = 3;
        context.strokeRect((x + gap), (y + gap), w - 40, h - 40);
        }
      }
    }
  };
};

canvasSketch(sketch, settings);
