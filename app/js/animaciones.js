const frases = [
      "Hoy es un buen día para empezar algo nuevo 🚀",
      "La creatividad no tiene límites 🎨",
      "Error 404: Motivación no encontrada 😅",
      "Estás viendo una web random 👀",
      "Sigue haciendo cosas guays 😎",
      "JavaScript manda aquí ⚡"
    ];

    function cambiarTexto() {
      const random = Math.floor(Math.random() * frases.length);
      document.getElementById("texto").textContent = frases[random];
      crearCirculo();
    }

    function crearCirculo() {
      const circle = document.createElement("div");
      circle.classList.add("circle");
      const size = Math.random() * 100 + 50;
      circle.style.width = size + "px";
      circle.style.height = size + "px";
      circle.style.background = "white";
      circle.style.left = Math.random() * window.innerWidth + "px";
      circle.style.top = Math.random() * window.innerHeight + "px";
      document.body.appendChild(circle);

      setTimeout(() => {
        circle.remove();
      }, 10000);
    }