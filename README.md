Landing Page – Rock Band (HTML & CSS Assessment)

---ATENCION---

La idea era esta Estructura del proyecto

├── assets
│   ├── css
│   │   └── style.css
│   ├── icons
│   │   └── logo.ico
│   ├── img
│   │   ├── img-1.jpg ... img-10.jpg
│   │   └── guide.png
│   └── js
│       └── main.js
├── index.html
└── README.md

Pero al momento de organizar las carpetas y demas no aparecia la pagina como tal...

Este proyecto esta dividido por 4 paginas la idea fue que fuera una pagina multiventana profesional.

Conformado por: 

HTML5, CSS3 y JS

El objetivo es transformar esta base en un sitio web visualmente atractivo, adaptable y bien estructurado que promocione a la banda, su identidad y sus próximos eventos.

El index esta diseñado como Pagina principal de una empresa llamada onix que se encarga apoyar a artistas locales y artistas mundiales.
Index esta conformado por los siguientes lenguajes CSS3 y JS, que sus apodos son styles.css y script.js .
Utilize varias ayudas como lo que es google fonts que me ayudo a ponerle un mejor texto a la pagina y entre otras mas.
A lo largo de estos codigos se encuentran los comentarios que nos permite observar y analizar cada parte del codigo.

En la parte del index al presionar Get started nos lleva a la pagina de rock que lleva como apodo rock.html conformado por el styles2.css y script2.js .
Todos los botones y tectos nos lleva a apartados sobre la informacion proporcionada esta diseñada a indicar de que se trata el rock, que es la banda y etc..

La banda lleva como nombre Venom, esta Conformada por contenido y cards con el consentimiento de hacer una pagina web mas estetica.
Si presionamos el apartado de Album en la parte superior nos llevara a la pagina principal como tal de la banda, lleva como apodo venom.html confomado por style3.css y script3.js .

venom.html esta dedicada para ser una pagina como si fuera un album que cuenta con un carrusel de multimedia, con cartas y botones interactivos.
Que si le damos en el apartado de About nos llevara a otra pagina que hablara sobre la banda venom que habra distinta tipografia y mucha observacion con el codigo.

---ANIMATION---

Las paginas cuentan con animacion de texto, botones y entradas a las siguientes paginas web.
Para la animacion de algunas de esta se utilizo js y tanto css. 
Que para las imagenes que flotaran se le dio tambien una clase que permitira que la imagen tenga un fondo neon en la parte de la pagina de about.html .

---PARALLAX--- 

window.addEventListener("scroll", function(){

    const scrolled = window.scrollY;
    const heroImg = document.querySelector(".hero-image img");
    const heroText = document.querySelector(".hero-text");

    heroImg.style.transform = `translateY(${scrolled * 0.2}px)`;
    heroText.style.transform = `translateY(${scrolled * 0.08}px)`;

});

Este codigo se encuentra en script2.js que hace parte de la pagina venom.html hice un pequeño efecto de parrallax, que al momento de bajar con el scroll se quede perfeto en el nav bar..

---ANIMATION LIGTH GREEN---

Esta animacion me permite hacer scroll, la luz verde me siga y no se quede estatica en la pagina misma esta se encuentra en index.html y rock.html que contiene el mismo diseño en estilos que es styles.css

---ANIMATION PAGE TRANSITION---

document.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function(e){

        const href = this.getAttribute("href");

        if(
            href &&
            href.includes(".html")
        ){

            e.preventDefault();

            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = href;
            }, 600);

        }

    });

});

(script.js) Esta animacion va con la pagina style.css, index.html y rock.html .

Bueno la verdad es que quise hacer la pagina a base de mi imaginacion y queria que fuera estectica por eso no introduci una base que contenga columnas y filas, los remplace por card mas estetico con efecto que al momento pasar el cursor se note mas.

El proyecto esta listo para subirse como uno real y funcional con algunas modificaciones mas. 

---IMAGES---

Utilice todo tipo de imagenes no utilice iconos, la mayoria esta compuesta por el formato .jpg hagarre las del recurso en github y algunas de google para que fuera mas estetico de lo que se espera.


