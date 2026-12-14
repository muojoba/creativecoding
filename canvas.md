# Canvas HTML and JavaScript - Complete Guide

## Table of Contents

1. [Introduction](#introduction)
2. [Basic Setup](#basic-setup)
3. [Getting the Context](#getting-the-context)
4. [Drawing Shapes](#drawing-shapes)
5. [Paths](#paths)
6. [Text](#text)
7. [Colors and Styles](#colors-and-styles)
8. [Gradients and Patterns](#gradients-and-patterns)
9. [Transformations](#transformations)
10. [Images](#images)
11. [Animation](#animation)
12. [Events and Interaction](#events-and-interaction)
13. [Advanced Techniques](#advanced-techniques)
14. [Complete Examples](#complete-examples)
15. [Quick Reference](#quick-reference)
16. [Browser Support](#browser-support)
17. [Best Practices](#best-practices)

---

## Introduction

The HTML `<canvas>` element provides a drawable region defined in HTML code with height and width attributes. JavaScript code can access the area through a complete set of drawing functions, allowing for dynamic, scriptable rendering of 2D shapes and bitmap images.

**Key Features:**

- Pixel-based immediate mode rendering
- 2D and 3D (WebGL) contexts
- High-performance graphics rendering
- Full programmatic control

---

## Basic Setup

### HTML Structure

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Canvas Example</title>
  </head>
  <body>
    <canvas id="myCanvas" width="800" height="600">
      Your browser does not support the HTML5 canvas tag.
    </canvas>

    <script src="script.js"></script>
  </body>
</html>
```

---

# Basic Canvas Properties

```
const canvas = document.getElementById('myCanvas');

// Canvas dimensions
console.log(canvas.width);   // 800
console.log(canvas.height);  // 600

// Set dimensions programmatically
canvas.width = 1024;
canvas.height = 768;

// CSS styling (doesn't affect drawing surface)
canvas.style.border = '2px solid black';
canvas.style.backgroundColor = '#f0f0f0';
```

---

# Drawing Shapes

## Rectangles

```
// Filled rectangle
ctx.fillStyle = 'blue';
ctx.fillRect(x, y, width, height);
ctx.fillRect(50, 50, 150, 100);

// Stroked rectangle (outline)
ctx.strokeStyle = 'red';
ctx.lineWidth = 3;
ctx.strokeRect(250, 50, 150, 100);

// Clear a rectangular area
ctx.clearRect(100, 100, 50, 50);
```

## Arcs and Angles

```
// arc(x, y, radius, startAngle, endAngle, counterclockwise)
ctx.beginPath();
ctx.arc(200, 200, 80, 0, Math.PI * 2); // Full circle
ctx.fillStyle = 'green';
ctx.fill();
ctx.stroke();

// Half circle
ctx.beginPath();
ctx.arc(400, 200, 80, 0, Math.PI);
ctx.stroke();

// Custom arc
ctx.beginPath();
ctx.arc(600, 200, 80, Math.PI / 4, (3 * Math.PI) / 2);
ctx.strokeStyle = 'purple';
ctx.stroke();
```

## Ellipse

```
// ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise)
ctx.beginPath();
ctx.ellipse(400, 400, 100, 50, 0, 0, Math.PI * 2);
ctx.fillStyle = 'orange';
ctx.fill();
ctx.stroke();
```

---

# Paths

Paths allow drawing complex shapes by connecting points.

```
// Basic path
ctx.beginPath();
ctx.moveTo(50, 50);      // Starting point
ctx.lineTo(200, 50);     // Line to
ctx.lineTo(200, 200);
ctx.lineTo(50, 200);
ctx.closePath();         // Close the path
ctx.fillStyle = 'lightblue';
ctx.fill();
ctx.stroke();
```

| Method                                        | Description                          |
| --------------------------------------------- | ------------------------------------ |
| `beginPath()`                                 | Starts a new path                    |
| `closePath()`                                 | Closes current path back to start    |
| `moveTo(x, y)`                                | Moves pen to point without drawing   |
| `lineTo(x, y)`                                | Draws line from current to new point |
| `arc()`                                       | Adds an arc                          |
| `arcTo()`                                     | Adds an arc using control points     |
| `bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)` | Cubic Bezier curve                   |
| `quadraticCurveTo(cpx, cpy, x, y)`            | Quadratic Bezier curve               |
| `rect(x, y, w, h)`                            | Adds rectangular subpath             |
| `fill()`                                      | Fills current path                   |
| `stroke()`                                    | Strokes current path                 |
| `clip()`                                      | Creates clipping region              |

---

# Bezier Curves

```
// Quadratic Bezier curve
ctx.beginPath();
ctx.moveTo(50, 400);
ctx.quadraticCurveTo(200, 200, 350, 400);
ctx.strokeStyle = 'red';
ctx.lineWidth = 3;
ctx.stroke();

// Cubic Bezier curve
ctx.beginPath();
ctx.moveTo(450, 400);
ctx.bezierCurveTo(500, 200, 600, 600, 700, 400);
ctx.strokeStyle = 'blue';
ctx.stroke();
```

---

# Line Styles

```
ctx.lineWidth = 10;               // Line thickness
ctx.lineCap = 'round';            // butt | round | square
ctx.lineJoin = 'round';           // miter | round | bevel
ctx.miterLimit = 10;              // Miter limit ratio

ctx.setLineDash([10, 5]);         // Dashed line
ctx.lineDashOffset = 5;           // Offset in dash pattern
ctx.getLineDash();                // Returns current dash array

// Reset to solid line
ctx.setLineDash([]);
```

---

# Text

## Drawing Text

```
// Font properties
ctx.font = '48px serif';
ctx.font = 'bold italic 36px Arial, sans-serif';

// Fill text
ctx.fillStyle = 'black';
ctx.fillText('Hello Canvas', 100, 100);

// Stroke text
ctx.strokeStyle = 'red';
ctx.lineWidth = 2;
ctx.strokeText('Outlined Text', 100, 200);

// With maximum width
ctx.fillText('Constrained Text', 100, 300, 200);
```

## Text Alignment

```
// Horizontal: left | right | center | start | end
ctx.textAlign = 'center';

// Vertical: top | hanging | middle | alphabetic | ideographic | bottom
ctx.textBaseline = 'middle';

ctx.fillText('Centered Text', 400, 300);
```

## Text Measurement

```
const metrics = ctx.measureText('Sample Text');
console.log(metrics.width);              // Text width
console.log(metrics.actualBoundingBoxAscent);
console.log(metrics.actualBoundingBoxDescent);
console.log(metrics.actualBoundingBoxLeft);
console.log(metrics.actualBoundingBoxRight);
```

---

# Colours and Styles

## Colour Formats

```
ctx.fillStyle = 'red';                    // Named color
ctx.fillStyle = '#FF0000';                // Hex
ctx.fillStyle = '#F00';                   // Short hex
ctx.fillStyle = 'rgb(255, 0, 0)';         // RGB
ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';   // RGBA
ctx.fillStyle = 'hsl(0, 100%, 50%)';      // HSL
ctx.fillStyle = 'hsla(0, 100%, 50%, 0.5)';// HSLA
```

## Transparency and Blending

```
// Global alpha (affects all drawing)
ctx.globalAlpha = 0.5;

// Blend modes
ctx.globalCompositeOperation = 'source-over';   // Default
// Other modes: 'source-in', 'source-out', 'source-atop',
// 'destination-over', 'destination-in', 'destination-out',
// 'destination-atop', 'lighter', 'copy', 'xor',
// 'multiply', 'screen', 'overlay', 'darken', 'lighten',
// 'color-dodge', 'color-burn', 'hard-light', 'soft-light',
// 'difference', 'exclusion', 'hue', 'saturation',
// 'color', 'luminosity'
```

---
