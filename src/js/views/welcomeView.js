import { renderGame } from './gameView.js';
export let username;
export function renderWelcome() {
  document.querySelector('#app').innerHTML = `
       <h1>Welcome to the game; Guess My Number!</h1>
       <input type="text" id="username" placeholder="Enter your name" />
       <button class="btn" id="startGame">Start Game</button>
       `;
  // añadir un listener para el boton startGame
  document.querySelector('#startGame').addEventListener('click', function () {
    // obtener el nombre del usuario
    username = document.querySelector('#username').value;
    // si no está vacío, iniciar el juego
    if (username.trim() !== '') {
      // llamar a la función initGame con el nombre del usuario
      renderGame();
    }
  });
}
