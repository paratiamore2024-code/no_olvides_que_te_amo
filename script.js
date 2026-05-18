const texto = `Lo siento, no soy bueno para pedir disculpas.
Lo siento si te hago renegar, no es mi intención.
Trato de mejorar como novio porque...

Jamás nadie me ha tratado como tú.
Sé que te preocupas por mí, y a veces siento que no valoro eso,
pero entiéndeme, nunca fui tratado así y para mí es algo extraño.

Pero no quiero perderte,
así que te pido perdón a mi manera,
con un programa hecho solo para ti.

❤️TE AMO MUCHO, JAMÁS CAMBIES❤️

Eres la mejor novia del mundo,
y si me das una oportunidad más,
créeme que esta vez sí me dejaré consentir y mimar,
tal como yo lo hago contigo.

Sé que quieres hacer lo mismo,
y yo nunca me dejaba,
pero si me das esta oportunidad,

TE PROMETO DEJARME CONSENTIR Y DEJARME CUIDAR CONTIGO.

❤️TE AMO MUCHO❤️`;

function escribirTexto() {
  const destino = document.getElementById('typed-text');
  destino.innerHTML = '';
  let index = 0;

  const interval = setInterval(() => {
    destino.innerHTML += texto[index];
    index++;
    if (index >= texto.length) clearInterval(interval);
  }, 35);
}

function toggleCard(card) {
  card.classList.toggle('open');

  if (card.classList.contains('open')) {
    escribirTexto();

    // lluvia de corazones
    for (let i = 0; i < 20; i++) {
      const heart = document.createElement('div');
      heart.className = 'floating-heart';
      heart.innerHTML = '❤️';
      heart.style.left = Math.random() * 100 + 'vw';
      document.querySelector('.hearts-container').appendChild(heart);

      setTimeout(() => heart.remove(), 4000);
    }
  }
}

function perdonar() {
  document.getElementById('forgiveForm').submit();
}
