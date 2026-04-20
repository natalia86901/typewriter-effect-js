const text = "I am a web developrer...";
let i = 0;
let speed = 100;

function play() {
    if(i < text.length ) {
        document.querySelector("#par"). textContent += text.charAt(i);
        i++;
        setTimeout(play, speed);
    }
}
play(); 
