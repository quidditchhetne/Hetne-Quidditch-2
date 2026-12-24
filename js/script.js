
/* =====================================
   NAVEGACIÓN
===================================== */

const pages = [...document.querySelectorAll(".page")];

const navLinks = [
  ...document.querySelectorAll("[data-page]")
];

const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");

function showPage(name) {

  const target = document.getElementById(`page-${name}`);

  if (!target) return;

  pages.forEach(page => {
    page.classList.toggle("active", page === target);
  });

  document.querySelectorAll(".main-nav a").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === name
    );
  });

  mainNav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  history.replaceState(null, "", `#${name}`);
}

navLinks.forEach(link => {

  link.addEventListener("click", event => {

    event.preventDefault();

    showPage(link.dataset.page);

  });

});

/* TARJETAS DE ACCESO RÁPIDO */

document.querySelectorAll(".quick-card").forEach(card => {

  card.addEventListener("click", () => {

    showPage(card.dataset.page);

  });

});

/* MENÚ MÓVIL */

menuToggle.addEventListener("click", () => {

  const open = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(open)
  );

});


/* =====================================
   EQUIPOS
===================================== */


const houseData = {
    gryffindor: [
        "Gryffindor",
        "Rojo profundo y oro. Valor y determinación.",
        "assets/equipo-gryffindor.jpg",
        "#7A1721",
        "#C9A34E",
        "VALOR · DETERMINACIÓN · LEALTAD"
    ],

    slytherin: [
        "Slytherin",
        "Verde oscuro y plata. Ambición y astucia.",
        "assets/equipo-slytherin.jpg",
        "#174C3A",
        "#BFC5C4",
        "AMBICIÓN · ASTUCIA · GRANDEZA"
    ],

    ravenclaw: [
        "Ravenclaw",
        "Azul noche y plata. Sabiduría e ingenio.",
        "assets/equipo-ravenclaw.jpg",
        "#263D60",
        "#B9C5D5",
        "SABIDURÍA · INGENIO · CREATIVIDAD"
    ],

    hufflepuff: [
        "Hufflepuff",
        "Amarillo antiguo y negro. Lealtad y constancia.",
        "assets/equipo-hufflepuff.jpg",
        "#D1AA35",
        "#171717",
        "LEALTAD · CONSTANCIA · JUSTICIA"
    ]
};


document.querySelectorAll("[data-house]").forEach(button => {

  button.addEventListener("click", () => {

    const house = houseData[button.dataset.house];
     const houseKey = button.dataset.house;

    if (!house) return;

    document.getElementById("houseTitle").textContent =
      house[0];

    document.getElementById("houseDescription").textContent =
      house[1];
     
document.getElementById("houseImage").src = house[2];
document.getElementById("houseMotto").textContent = house[5];
     // Actualizar las fichas de jugadores según la casa
document.querySelectorAll(".player-card").forEach(card => {

    card.classList.remove(
        "gryffindor-player",
        "slytherin-player",
        "ravenclaw-player",
        "hufflepuff-player"
    );

    card.classList.add(`${houseKey}-player`);

    const houseLabel = card.querySelector(
        ".player-card-header span:last-child"
    );

    if (houseLabel) {
        houseLabel.textContent = house[0].toUpperCase();
    }

    const footer = card.querySelector(".player-card-footer");

    if (footer) {
        const mottos = {
            gryffindor: "VALOR · DETERMINACIÓN",
            slytherin: "AMBICIÓN · ASTUCIA",
            ravenclaw: "WIT · LEARNING · WISDOM",
            hufflepuff: "LEALTAD · CONSTANCIA"
        };

        footer.textContent = mottos[houseKey];
    }
});

document.getElementById("houseDetail").style.setProperty(
    "--house-primary",
    house[3]
);

document.getElementById("houseDetail").style.setProperty(
    "--house-secondary",
    house[4]
);


    document.getElementById("houseDetail").hidden = false;
   document.querySelector(".house-grid").style.display = "none";
   document.querySelector("#page-equipos .page-intro").hidden = true;

    document.getElementById("houseDetail").scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

});

/* VOLVER A EQUIPOS */

document.getElementById("closeHouse").addEventListener(
  "click",
  () => {

    
document.getElementById("houseDetail").hidden = true;
document.querySelector(".house-grid").style.display = "grid";
document.querySelector("#page-equipos .page-intro").hidden = false;


  }
);


/* =====================================
   REGLAMENTO GENERAL
===================================== */

const rules = [

  "Respeto entre casas.",

  "Quedan prohibidas las discusiones, provocaciones y faltas de respeto.",

  "No se permitirá hacer trampas ni sabotear a otros equipos.",

  "Los jugadores deberán aceptar las decisiones de los árbitros.",

  "Asistencia a todos los entrenamientos.",

  "No se puede contar nada del partido o entrenamiento a personas externas de HETNE.",

  "Es obligatorio cumplir las responsabilidades de clases y tareas.",

  "Si acusan a alguien de trampas se necesitan pruebas o irá sancionado.",

  "Queda prohibido utilizar cuentas secundarias para beneficiar a un equipo o perjudicar a otro.",

  "Los jugadores deberán mantener una actitud deportiva tanto dentro como fuera del terreno de juego.",

  "No se permitirá interrumpir intencionadamente el desarrollo de los partidos o entrenamientos.",

  "Cualquier conflicto deberá comunicarse a la administración o al árbitro correspondiente, evitando enfrentamientos públicos.",

  "Los jugadores deberán respetar los horarios establecidos para entrenamientos y partidos.",

  "No se permitirá realizar tiradas en nombre de otro jugador.",

  "Cada jugador será responsable de sus propias tiradas y de comprobar que sus resultados han quedado registrados correctamente.",

  "Queda prohibido aprovechar errores técnicos o fallos de la página para obtener ventajas sobre otros equipos.",

  "Los jugadores deberán respetar los turnos y las indicaciones del árbitro durante los encuentros.",

  "No se podrán modificar los resultados de una tirada una vez registrados.",

  "Los buscadores deberán respetar las instrucciones y condiciones establecidas para el minijuego BuscaSnitch.",

  "Queda prohibido compartir pistas, ubicaciones o soluciones del tablero con otros participantes durante un partido.",

  "La captura de la Snitch estará condicionada tanto al descubrimiento de esta en el minijuego como a la resolución correcta de la pista narrativa.",

  "Cualquier intento de manipular el tablero o descubrir información oculta mediante métodos externos será considerado una infracción.",

  "La administración tendrá la última palabra ante cualquier incidencia relacionada con el funcionamiento de la competición.",

  "Los capitanes serán responsables de comunicar las incidencias de sus respectivos equipos.",

  "Cualquier modificación del reglamento deberá ser comunicada oficialmente a todos los equipos.",

  "Las sanciones se aplicarán en función de la gravedad de la infracción y de las pruebas disponibles."

];


/* =====================================
   SANCIONES
===================================== */

const sanctions = [

  [
    "Falta de respeto",
    "Si se falta el respeto, ese jugador quedará suspendido hasta el siguiente partido."
  ],

  [
    "Trampas demostradas",
    "Si se demuestra que algún jugador hizo trampa, será expulsado y no tendrá posibilidades de volver a entrar."
  ],

  [
    "Inasistencia injustificada",
    "Si un jugador falta a un partido o entrenamiento sin avisar ni justificar su ausencia, recibirá una advertencia. La reincidencia podrá suponer una suspensión."
  ],

  [
    "Manipulación de tiradas",
    "Si un jugador intenta alterar, repetir o modificar una tirada para conseguir un resultado favorable, será suspendido de la competición."
  ],

  [
    "Uso indebido de la página",
    "Si un jugador aprovecha errores técnicos, vulnerabilidades o métodos externos para obtener ventajas, podrá ser expulsado del torneo."
  ],

  [
    "Suplantación de identidad",
    "Si un jugador realiza tiradas utilizando la identidad de otro participante, será suspendido y se revisarán los resultados afectados."
  ],

  [
    "Filtración de información",
    "Si un jugador comparte información confidencial de partidos, entrenamientos o estrategias con personas externas a HETNE, podrá ser suspendido."
  ],

  [
    "Interrupción de partidos",
    "Si un jugador interrumpe intencionadamente un encuentro, desobedece reiteradamente al árbitro o impide su desarrollo, podrá recibir una suspensión."
  ],

  [
    "Abandono injustificado de partidos",
    "Si un jugador abandona un encuentro sin autorización ni justificación, podrá ser sancionado y su equipo podrá recibir una penalización."
  ],

  [
    "Acusaciones falsas",
    "Si un jugador acusa deliberadamente a otro de hacer trampas sin pruebas y con intención de perjudicarlo, podrá recibir una sanción."
  ],

  [
    "Incumplimiento de BuscaSnitch",
    "Si un buscador intenta manipular el tablero, compartir soluciones o acceder a información oculta mediante métodos no permitidos, podrá perder su participación en ese encuentro."
  ],

  [
    "Reincidencia",
    "Si un jugador acumula varias sanciones por incumplimientos del reglamento, la administración podrá aumentar la gravedad de la sanción, llegando incluso a su expulsión."
  ]

];


/* =====================================
   MOSTRAR REGLAMENTO Y SANCIONES
===================================== */

const rulesList = document.getElementById("rulesList");

function renderRules(type) {

  rulesList.innerHTML = "";

  let entries;

  if (type === "rules") {

    entries = rules.map(text => ({
      title: text.split(".")[0],
      body: text.substring(text.indexOf(".") + 1).trim()
    }));

  } else {

    entries = sanctions.map(([title, body]) => ({
      title,
      body
    }));

  }

  entries.forEach((entry, index) => {

    const item = document.createElement("article");

    item.className = "rule-item";

    const number = document.createElement("span");

    number.className = "rule-number";

    number.textContent = index + 1;

    const paragraph = document.createElement("p");

    const strong = document.createElement("strong");

    strong.textContent = entry.title + ". ";

    paragraph.appendChild(strong);

    paragraph.appendChild(
      document.createTextNode(entry.body)
    );

    item.appendChild(number);

    item.appendChild(paragraph);

    rulesList.appendChild(item);

  });

}


/* CAMBIAR ENTRE REGLAMENTO Y SANCIONES */

document.querySelectorAll(".rule-tab").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".rule-tab").forEach(tab => {

      tab.classList.toggle("active", tab === button);

    });

    renderRules(button.dataset.rule);

  });

});


/* CARGA INICIAL */

renderRules("rules");


/* =====================================
   RECUPERAR PÁGINA AL ACTUALIZAR
===================================== */

const initialPage = location.hash.replace("#", "");

if (
  initialPage &&
  document.getElementById(`page-${initialPage}`)
) {

  showPage(initialPage);

}
