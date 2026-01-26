import 'the-new-css-reset/css/reset.css';
import '../styles/style.css';

// VARIABLES DEL CÓDIGO:
// seleccionar los elementos del DOM
const score = document.querySelector('.score');
const number = document.querySelector('.number');
const message = document.querySelector('.message');
const guessInput = document.querySelector('.guess');
const again = document.querySelector('.again');
const spanHighscore = document.querySelector('.highscore');
console.log(spanHighscore, spanHighscore.textContent);

// selecciona el checkbutton clase check del DOM
const btnCheck = document.querySelector('.check');
// console.log(btnCheck);

// empieza el programa
// quiero un numero aleatorio entre 1 y 20
const randomNumber = Math.trunc(Math.random() * 20) + 1;
Number.textContent = randomNumber;
//let score = 20;
let highscore = Number(spanHighscore.textContent);

// al hacer click en el checkbuttom saca una ventana de alerta
// btnCheck.addEventListener('click', function () {
//   alert('Has hecho click en el botón Check!');
// });
// EVENTOS DEL CÓDIGO
//obtener texto introducido a traves del input check y cambiamos el tipo de dato a number
btnCheck.addEventListener('click', function () {
  const guess = Number(guessInput.value);
  console.log(guess, typeof guess);
  again.addEventListener('click', initGame);

  //función reiniciar:
  function initGame() {
    score.textContent = 20;
    number.textContent = '?';
    message.textContent = 'Start guessing...';
    document.body.style.backgroundColor = '#222';
    number.style.width = '15rem';
    number.style.backgroundColor = '#ffffffff';
    number.style.fontSize = '6rem';
    guessInput.value = '';
    btnCheck.disabled = false;
  }
  document.querySelector('.again').addEventListener('click', initGame);

  // BUCLE:
  // si no se introduce un numero
  if (!guess) {
    message.textContent = 'No has introducido ningun numero';
  }

  // si se introduce un numero
  else if (guess === randomNumber) {
    message.textContent = 'Felicidades, has ganado!';
    number.textContent = randomNumber;
    document.body.style.backgroundColor = '#00b731ff';
    number.style.fontSize = '9rem';
    number.style.width = '20rem';
    number.style.backgroundColor = '#fff200ff';
    if (score.textContent > highscore) {
      highscore = score.textContent;
      spanHighscore.textContent = highscore;
      message.textContent = 'Nuevo record!';
    }
  }

  // si el numero introducido es menor que el numero aleatorio
  else if (guess < randomNumber) {
    if (score.textContent > 1) {
      message.textContent = 'El numero es mayor';
      score.textContent--;
    } else {
      message.textContent = 'Has perdido';
      document.body.style.backgroundColor = '#ff0000ff';
      number.textContent = 'X';
      score.textContent = 0;
      btnCheck.disabled = true;
    }
  }

  // si el numero introducido es mayor que el numero aleatorio
  else if (guess > randomNumber) {
    if (score.textContent > 1) {
      message.textContent = 'El numero es menor';
      score.textContent--;
    } else {
      message.textContent = 'Has perdido';
      document.body.style.backgroundColor = '#ff0000ff';
      number.textContent = 'X';
      score.textContent = 0;
      btnCheck.disabled = true;
    }
  }
});
