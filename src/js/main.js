import 'the-new-css-reset/css/reset.css';
import '../styles/style.css';

// seleccionar los elementos del DOM
const score = document.querySelector('.score');
const number = document.querySelector('.number');
const message = document.querySelector('.message');
const guessInput = document.querySelector('.guess');
const again = document.querySelector('.again');
// console.log(number);

// selecciona el checkbutton clase check del DOM
const btnCheck = document.querySelector('.check');
// console.log(btnCheck);

// empieza el programa
// quiero un numero aleatorio entre 1 y 20
const randomNumber = Math.trunc(Math.random() * 20) + 1;

// al hacer click en el checkbuttom saca una ventana de alerta
// btnCheck.addEventListener('click', function () {
//   alert('Has hecho click en el botón Check!');
// });

//obtener texto introducido a traves del input check y cambiamos el tipo de dato a number
btnCheck.addEventListener('click', function () {
  const guess = Number(guessInput.value);
  console.log(guess, typeof guess);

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
  }

  // si el numero introducido es menor que el numero aleatorio
  else if (guess < randomNumber) {
    if (score.textContent > 1) {
      message.textContent = 'El numero es mayor';
      score.textContent--;
    } else {
      message.textContent = 'Has perdido';
      score.textContent = 0;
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
    }
  }
});

// quiero que compares el número que introduce el usuario con el numero aleatorio

// si el numero que introduce el usuario es igual al numero aleatorio

// si el numero que introduce el usuario es menor al numero aleatorio
// si el numero que introduce el usuario es mayor al numero aleatorio
