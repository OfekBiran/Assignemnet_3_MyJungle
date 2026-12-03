
// background music
const backgroundMusic = new Audio('sounds/calmmusicpage.mp3'); 
backgroundMusic.loop = true;     // repeat when it ends
backgroundMusic.volume = 0.3;    // 0 = silent, 1 = full volume
startMusic();                    // start playing the music


// key press anywhere on the page -> play the matching sound
document.addEventListener('keydown', function (event) {
    makeSound(event.key.toUpperCase());
    buttonAnimation(event.key.toUpperCase());
});

// click on a button -> play its sound
const buttons = document.querySelectorAll('.animal');
for (const button of buttons) {
  button.addEventListener('click', function () {
    makeSound(this.innerHTML);
    buttonAnimation(this.innerHTML);
  });
}

// ★ NOT LEARNED IN CLASS: localStorage
// the browser's small storage that keeps data even after the page is refreshed or closed.
// I use it to count how many sounds were played, and the count is kept between visits.
let soundCount = Number(localStorage.getItem('soundCount')) || 0;   // read saved count (or 0)
document.getElementById('counter').innerHTML = 'The jungle made ' + soundCount + ' sounds';



function startMusic() {
    backgroundMusic.play();
}

// gets a letter and plays the matching animal sound
function makeSound(key) {
  switch (key) {
    case 'D':
      const dogSound = new Audio('sounds/dog.wav');
      dogSound.play();
      updateCounter();
      break;
    case 'B':
      const birdSound = new Audio('sounds/bird.wav');
      birdSound.play();
      updateCounter();  
      break;
    case 'C':
      const catSound = new Audio('sounds/cat.wav');
      catSound.play();
        updateCounter();
      break;
    case 'S':
      const snakeSound = new Audio('sounds/snake.wav');
      snakeSound.play();
      updateCounter();
      break;
    case 'M':
      const monkeySound = new Audio('sounds/monkey.wav');
      monkeySound.play();
      updateCounter();
      break;
    case 'T':
      const tigerSound = new Audio('sounds/tiger.wav');
      tigerSound.play();
        updateCounter();
      break;
    case 'R':
      const rabbitSound = new Audio('sounds/rabbit.mp3');
      rabbitSound.play();
      updateCounter();
      break;
    default:
      console.log('no animal for key: ' + key);
  }
}

// gets a letter and makes the matching button flash
function buttonAnimation(key) {
    const activeButton = document.querySelector('.' + key);
    if (!activeButton) {
        console.log('no button for key: ' + key);
        return;
    }
    activeButton.classList.add('pressed');                    // flash on
    setTimeout(function () {
        activeButton.classList.remove('pressed');             // flash off
    },
     100);                                                  // after 100ms
}

// adds 1 to the counter, saves it and shows it on the page
function updateCounter() {
    soundCount++;
    localStorage.setItem('soundCount', soundCount);
    document.getElementById('counter').innerHTML = 'The jungle made ' + soundCount + ' sounds';
}