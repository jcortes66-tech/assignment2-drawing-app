//get canvas element and context
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
//set size full screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
//variables for drawing
let isDrawing = false;
let prevX = 0;
let prevY = 0;
//set default line properties
ctx.lineWidth = 5;
ctx.lineCap = "round";
ctx.strokeStyle = "black";
//get controls
const slider = document.getElementById("ageInputId");
const output = document.getElementById("ageOutputId");
const colorPicker = document.getElementById("colorPicker");
//change brush size 
slider.addEventListener("input", () => {
  ctx.lineWidth = slider.value;
  output.textContent = slider.value;
});
//change brush color
colorPicker.addEventListener("input", () => {
  ctx.strokeStyle = colorPicker.value;
});
//chnage color with buttons
document.querySelectorAll(".clr").forEach((clr) => {
  clr.addEventListener("click", () => {
    ctx.strokeStyle = clr.dataset.clr;
  });
});
//clear canvas
document.querySelector(".clear").addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
//save canvas as image
document.querySelector(".save").addEventListener("click", () => {
  const data = canvas.toDataURL("image/png");
  const a = document.createElement("a");
  a.href = data;
  a.download = "drawing.png";
  a.click();
});
//start drawing when mouse is pressed
canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  prevX = e.offsetX;
  prevY = e.offsetY;
});
//draw when mouse is moved
canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  const currentX = e.offsetX;
  const currentY = e.offsetY;

  ctx.beginPath();
  ctx.moveTo(prevX, prevY);
  ctx.lineTo(currentX, currentY);
  ctx.stroke();

  prevX = currentX;
  prevY = currentY;
});
//stop drawing when mouse is released or leaves canvas
canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

canvas.addEventListener("mouseleave", () => {
  isDrawing = false;
});