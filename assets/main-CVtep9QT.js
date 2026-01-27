/* empty css                          */(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const u of t.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();function p(){document.querySelector("#app").innerHTML=` 
    <header>
      <h1>${d}, welcome to... Guess My Number!</h1>
      <p class="between">(Between 1 and 20)</p>
      <button class="btn again">Again!</button>
      <div class="number">?</div>
    </header>
    <main>
      <section class="left">
        <input type="number" class="guess" />
        <button class="btn check">Check!</button>
      </section>
      <section class="right">
        <p class="message">Start guessing...</p>
        <p class="label-score">💯 Score: <span class="score">20</span></p>
        <p class="label-highscore">
          🥇 Highscore: <span class="highscore">0</span>
        </p>
      </section>
    </main>
    `;const m=30,c=100;let o,n,e;const t=document.querySelector(".check"),u=document.querySelector(".guess"),s=document.querySelector(".message"),r=document.querySelector(".number"),i=document.querySelector(".score"),l=document.querySelector(".highscore"),f=document.querySelector(".again"),h=document.querySelector(".between");t.addEventListener("click",function(){const a=Number(u.value);a?a===e?(s.textContent=":tada: Correct Number!",r.style.fontSize="9rem",r.style.backgroundColor="#ffff00",r.style.width="22rem",document.body.style.backgroundColor="#60b347",o>=n&&(n=o,l.textContent=n,s.textContent=":tada: Correct Number! Record!",localStorage.setItem("highscore",n))):a>=e?(o===1?(s.textContent=":chart_with_upwards_trend: Too high! Game over!",t.disabled=!0,document.body.style.backgroundColor="#bb4949",r.textContent="X"):s.textContent=":chart_with_upwards_trend: Too high!",o--,i.textContent=o):a<e&&(o===1?(s.textContent=":chart_with_upwards_trend: Too low! Game over!",t.disabled=!0,document.body.style.backgroundColor="#bb4949",r.textContent="X"):s.textContent=":chart_with_upwards_trend: Too low!",o--,i.textContent=o):s.textContent=":no_entry:️ No number!"}),f.addEventListener("click",b);function b(){t.disabled=!1,o=m,i.textContent=o,s.textContent="Start guessing...",r.textContent="?",r.style.fontSize="6rem",r.style.backgroundColor="#fff",r.style.width="15rem",document.body.style.backgroundColor="#222",u.value="",h.textContent=`(Between 1 and ${c})`,e=Math.floor(Math.random()*c+1),r.textContent=e,n=Number(l.textContent),n=Number(localStorage.getItem("highscore"))||0,l.textContent=n}b()}let d;function g(){document.querySelector("#app").innerHTML=`
       <h1>Welcome to the game; Guess My Number!</h1>
       <input type="text" id="username" placeholder="Enter your name" />
       <button class="btn" id="startGame">Start Game</button>
       `,document.querySelector("#startGame").addEventListener("click",function(){d=document.querySelector("#username").value,d.trim()!==""&&p()})}g();
