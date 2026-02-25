var box = document.querySelector(".box");

document.body.addEventListener("mousemove", function (dets) {
    // dets.clientX = horizontal position
    // dets.clientY = vertical position
    
    box.style.left = dets.clientX + "px";
    box.style.top = dets.clientY + "px";
});
