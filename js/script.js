/* =====================================
   CONEXIÓN CON SUPABASE
===================================== */

const HETNE_SUPABASE_URL =
    "https://xcifpmilaxuzyprpiuxw.supabase.co";

const HETNE_SUPABASE_KEY =
    "sb_publishable_0sGO39GBlEWsTISw8r7EJg_NwvnEzJ1";

const hetneSupabase = window.supabase.createClient(
    HETNE_SUPABASE_URL,
    HETNE_SUPABASE_KEY
);

/* =====================================
   NAVEGACIÓN
===================================== */

const pages = [...document.querySelectorAll(".page")];

const navLinks = [
  ...document.querySelectorAll("[data-page]")
];

const mainNav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");


async function showPage(name) {

    // Proteger el apartado de Administración
    if (name === "administracion") {

        const { data: { session } } =
            await hetneSupabase.auth.getSession();

        if (!session) {
            pages.forEach(page => {
                page.classList.toggle(
                    "active",
                    page.id === "page-acceso"
                );
            });

            history.replaceState(null, "", "#acceso");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        const { data: profile, error } = await hetneSupabase
            .from("profiles")
            .select("role")
            .eq("user_id", session.user.id)
            .single();

        if (error || profile?.role !== "admin") {
            pages.forEach(page => {
                page.classList.toggle(
                    "active",
                    page.id === "page-inicio"
                );
            });

            history.replaceState(null, "", "#inicio");
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
    }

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
/* =====================================
   JUGADORES DE LOS EQUIPOS
===================================== */

const playersData = {

    gryffindor: [],
    slytherin: [],
    ravenclaw: [],
    hufflepuff: []

};


/*
Para añadir jugadores, copia este formato:

{
    name: "Nombre Apellido",
    number: "09",
    position: "Cazador",
    photo: "assets/foto-jugador.jpg",
    matches: 0,
    goals: 0,
    assists: 0,
    interceptions: 0,
    sanctions: 0
}

*/


const houseMottos = {
    gryffindor: "VALOR · DETERMINACIÓN",
    slytherin: "AMBICIÓN · ASTUCIA",
    ravenclaw: "WIT · LEARNING · WISDOM",
    hufflepuff: "LEALTAD · CONSTANCIA"
};


function renderPlayers(houseKey) {

    const roster = document.getElementById("playersRoster");

    roster.innerHTML = "";

    const players = playersData[houseKey] || {};

    const positions = [
        { name: "Cazadores", key: "Cazador", total: 6 },
        { name: "Golpeadores", key: "Golpeador", total: 4 },
        { name: "Guardianes", key: "Guardián", total: 2 },
        { name: "Buscadores", key: "Buscador", total: 2 }
    ];

    positions.forEach(position => {

        const group = document.createElement("div");
        group.className = "roster-group";

        const heading = document.createElement("h4");
        heading.innerHTML = `${position.name} <span>${position.total} PLAZAS</span>`;

        const grid = document.createElement("div");
        grid.className = "players-grid";

        const filteredPlayers = players.filter(player =>
            player.position.toLowerCase() === position.key.toLowerCase()
        );

        filteredPlayers.forEach(player => {

            const card = document.createElement("article");
            card.className = `player-card ${houseKey}-player`;

            card.innerHTML = `
                <div class="player-card-header">
                    <span>HETNE QUIDDITCH</span>
                    <span>${houseData[houseKey][0].toUpperCase()}</span>
                </div>

                <div class="player-card-main">

                    <div class="player-photo">
                        ${
                            player.photo
                            ? `<img src="${player.photo}" alt="${player.name}">`
                            : "FOTOGRAFÍA"
                        }
                    </div>

                    <div class="player-info">

                        <h5>${player.name}</h5>

                        <div class="player-number">
                            <small>DORSAL</small>
                            <strong>${player.number}</strong>
                        </div>

                        <p class="player-position">
                            ${player.position.toUpperCase()}
                        </p>

                    </div>

                </div>

                <div class="player-statistics">
                    <div><strong>${player.matches ?? 0}</strong><span>Partidos</span></div>
                    <div><strong>${player.goals ?? 0}</strong><span>Goles</span></div>
                    <div><strong>${player.assists ?? 0}</strong><span>Asistencias</span></div>
                    <div><strong>${player.interceptions ?? 0}</strong><span>Intercepciones</span></div>
                    <div><strong>${player.sanctions ?? 0}</strong><span>Sanciones</span></div>
                </div>

                <div class="player-card-footer">
                    ${houseMottos[houseKey]}
                </div>
            `;

            grid.appendChild(card);

        });

        if (filteredPlayers.length === 0) {

            const empty = document.createElement("p");
            empty.className = "empty-roster";
            empty.textContent = "Todavía no hay jugadores registrados en esta posición.";

            grid.appendChild(empty);

        }

        group.appendChild(heading);
        group.appendChild(grid);
        roster.appendChild(group);

    });

}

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
     renderPlayers(houseKey);
 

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


/* =====================================
   RULETA DE ENTRENAMIENTO
===================================== */

const trainingButton = document.querySelector(
    "#page-ruleta-entrenamiento .roulette-spin-btn"
);

const trainingWheel = document.querySelector(
    "#page-ruleta-entrenamiento .roulette-number-wheel"
);

const trainingNumber = document.querySelector(
    "#training-result .result-number"
);

let trainingRotation = 0;
let trainingSpinning = false;

if (trainingButton && trainingWheel && trainingNumber) {

    trainingButton.addEventListener("click", () => {

        if (trainingSpinning) return;

        trainingSpinning = true;
        trainingButton.disabled = true;

        const result = Math.floor(Math.random() * 20) + 1;

        const numberAngle = (result - 1) * 18;

        const currentAngle = (
            (trainingRotation % 360) + 360
        ) % 360;

        const correction = (
            360 - numberAngle - currentAngle + 360
        ) % 360;

        trainingRotation += 360 * 5 + correction;

        trainingWheel.style.transition =
            "transform 5s cubic-bezier(0.12, 0.75, 0.15, 1)";

        trainingWheel.style.transform =
            `rotate(${trainingRotation}deg)`;

        setTimeout(() => {

            trainingNumber.textContent = result;

            trainingSpinning = false;
            trainingButton.disabled = false;

        }, 5100);

    });

}


/* =====================================
   VISTA PREVIA DEL ID DE JUGADOR
===================================== */

const playerHouse = document.getElementById("player-house");
const playerIdPreview = document.querySelector(
    ".admin-form-preview strong"
);

if (playerHouse && playerIdPreview) {

    playerHouse.addEventListener("change", () => {

        const prefix = playerHouse.value;

        if (!prefix) {
            playerIdPreview.textContent =
                "Se generará automáticamente";
            return;
        }

        playerIdPreview.textContent =
            `${prefix}-### · Siguiente número disponible`;

    });

}


/* =====================================
   VALIDACIÓN DEL DORSAL
===================================== */

const playerNumber = document.getElementById("player-number");

if (playerNumber) {

    playerNumber.addEventListener("input", () => {

        // Solo permitir números
        playerNumber.value = playerNumber.value
            .replace(/\D/g, "")
            .slice(0, 2);

        // Mantener dos dígitos
        if (playerNumber.value.length === 1) {
            playerNumber.setCustomValidity(
                "El dorsal debe tener dos cifras."
            );
        } else {
            playerNumber.setCustomValidity("");
        }

    });

}


/* ==========================================
   HETNE · INICIO DE SESIÓN
========================================== */


const loginForm = document.getElementById("hetne-login-form");
const loginError = document.getElementById("login-error");
const loginButton = document.getElementById("login-submit");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const username = document
            .getElementById("login-username")
            .value.trim();

        const password = document
            .getElementById("login-password")
            .value;

        loginError.textContent = "";
        loginError.classList.remove("visible");
        loginButton.disabled = true;
        loginButton.textContent = "COMPROBANDO ACCESO...";

        try {
            let session = null;

            const { data, error } = await hetneSupabase.auth.signInWithPassword({
    email: username,
    password: password
});

if (error || !data.session) {
    throw new Error("Usuario o contraseña incorrectos.");
}

session = data.session;

            // Guardar sesión mediante Supabase
            // Acceso correcto
if (session) {
    loginError.textContent = "";
    loginError.classList.remove("visible");

    const { data: profile, error: profileError } =
        await hetneSupabase
            .from("profiles")
            .select("role, house")
            .eq("user_id", session.user.id)
            .single();

    if (profileError || !profile) {
        throw new Error("No se pudo verificar tu perfil.");
    }

    if (profile.role === "admin") {
    showPage("administracion");
} else {
    throw new Error("No tienes permisos de acceso.");
}

}
        } catch (error) {
            loginError.textContent =
                error.message || "No se pudo iniciar sesión.";
            loginError.classList.add("visible");

        } finally {
            loginButton.disabled = false;
            loginButton.textContent = "✦ INICIAR SESIÓN ✦";
        }
    });
}

// =====================================
// CERRAR SESIÓN DE ADMINISTRACIÓN
// =====================================

const adminLogoutButton = document.getElementById("admin-logout-btn");

if (adminLogoutButton) {
    adminLogoutButton.addEventListener("click", async () => {
        adminLogoutButton.disabled = true;
        adminLogoutButton.textContent = "CERRANDO SESIÓN...";

        const { error } = await hetneSupabase.auth.signOut();

        if (error) {
            alert("No se pudo cerrar la sesión. Inténtalo de nuevo.");
            adminLogoutButton.disabled = false;
            adminLogoutButton.textContent = "✦ CERRAR SESIÓN";
            return;
        }

        showPage("acceso");
        adminLogoutButton.disabled = false;
        adminLogoutButton.textContent = "✦ CERRAR SESIÓN";
    });
}

/* =====================================
   RULETA OFICIAL DE PARTIDOS · SUPABASE
===================================== */

const matchButton = document.querySelector(
    "#page-ruleta-partidos .roulette-spin-btn"
);

const matchWheel = document.querySelector(
    "#page-ruleta-partidos .roulette-number-wheel"
);

const matchNumber = document.querySelector(
    "#match-result .result-number"
);

const matchMessage = document.querySelector(
    "#match-result .result-message"
);

const matchPlayerDetails = document.getElementById(
    "match-player-details"
);

const matchPlayerId = document.getElementById("match-player-id");
const matchPlayerPin = document.getElementById("match-player-pin");

let matchRotation = 0;
let matchSpinning = false;
let matchCountdown = null;

function startMatchCountdown(seconds) {

    if (matchCountdown) {
        clearInterval(matchCountdown);
    }

    let remaining = seconds;

    const updateMessage = () => {
        const minutes = Math.floor(remaining / 60);
        const secs = remaining % 60;

        matchMessage.textContent =
            `Siguiente tirada disponible en ${minutes}:${String(secs).padStart(2, "0")}`;

        if (remaining <= 0) {
            clearInterval(matchCountdown);
            matchCountdown = null;
            matchMessage.textContent = "Ya puedes volver a tirar.";
            matchButton.disabled = false;
            matchButton.textContent = "✦ GIRAR RULETA ✦";
        }

        remaining--;
    };

    updateMessage();
    matchCountdown = setInterval(updateMessage, 1000);
}

if (matchButton && matchWheel && matchNumber) {

    matchButton.addEventListener("click", async () => {

        if (matchSpinning) return;

        const playerCode = matchPlayerId.value.trim().toUpperCase();
        const pin = matchPlayerPin.value.trim();

        if (!playerCode || !/^\d{6}$/.test(pin)) {
            matchMessage.textContent =
                "Introduce tu identificador y tu PIN de 6 cifras.";
            return;
        }

        matchSpinning = true;
        matchButton.disabled = true;
        matchButton.textContent = "COMPROBANDO...";
        matchMessage.textContent = "Verificando identidad...";

        try {

            const { data, error } = await hetneSupabase.rpc(
                "roll_match_d20",
                {
                    p_player_code: playerCode,
                    p_pin: pin
                }
            );

            if (error) throw error;

            if (!data.success) {

                matchMessage.textContent = data.message;

                if (data.seconds_remaining) {
                    startMatchCountdown(data.seconds_remaining);
                }

                return;
            }

            const result = data.result_number;
            const numberAngle = (result - 1) * 18;

            const currentAngle = (
                (matchRotation % 360) + 360
            ) % 360;

            const correction = (
                360 - numberAngle - currentAngle + 360
            ) % 360;

            matchRotation += 360 * 5 + correction;

            matchWheel.style.transition =
                "transform 5s cubic-bezier(0.12, 0.75, 0.15, 1)";

            matchWheel.style.transform =
                `rotate(${matchRotation}deg)`;

            matchButton.textContent = "TIRADA REALIZADA";

            setTimeout(() => {

                matchNumber.textContent = result;

                matchPlayerDetails.textContent =
    `${data.character_name} · ${data.house} · Dorsal ${data.dorsal} · ${data.position}`;

                matchPlayerPin.value = "";

                startMatchCountdown(180);

                matchSpinning = false;

            }, 5100);

        } catch (error) {

            console.error("Error en la ruleta:", error);

            matchMessage.textContent =
                "No se pudo realizar la tirada. Inténtalo de nuevo.";

            matchButton.disabled = false;
            matchButton.textContent = "✦ GIRAR RULETA ✦";

        } finally {

            matchSpinning = false;

        }

    });

}

/* =====================================
   REGISTRO DE JUGADORES · HETNE
===================================== */

const playerRegistrationForm = document.getElementById(
    "player-registration-form"
);

if (playerRegistrationForm) {

    const registrationButton = playerRegistrationForm.querySelector(
        'button[type="submit"]'
    );

    const registrationMessage = document.createElement("div");

    registrationMessage.className = "admin-form-preview";
    registrationMessage.style.display = "none";

    playerRegistrationForm.appendChild(registrationMessage);

    playerRegistrationForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const characterName = document.getElementById("player-name").value.trim();
        const house = document.getElementById("player-house").value;
        const dorsal = document.getElementById("player-number").value.trim();
        const position = document.getElementById("player-position").value;

        if (!/^\d{2}$/.test(dorsal)) {
            alert("El dorsal debe tener exactamente dos cifras.");
            return;
        }

        registrationButton.disabled = true;
        registrationButton.textContent = "REGISTRANDO...";
        registrationMessage.style.display = "block";
        registrationMessage.textContent = "Creando ficha del jugador...";

        try {

            const { data, error } = await hetneSupabase.rpc(
                "register_player_with_pin",
                {
                    p_character_name: characterName,
                    p_house: house,
                    p_dorsal: dorsal,
                    p_position: position
                }
            );

            if (error) throw error;

            if (!data || !data.success) {
                throw new Error("No se pudo completar el registro.");
            }

            registrationMessage.innerHTML = "";

            const title = document.createElement("strong");
            title.textContent = "✦ JUGADOR REGISTRADO ✦";

            const code = document.createElement("p");
            code.textContent = `Identificador: ${data.player_code}`;

            const pin = document.createElement("p");
            pin.textContent = `PIN PERSONAL: ${data.pin}`;

            const warning = document.createElement("p");
            warning.textContent =
                "Guarda estos datos y entrégaselos al jugador de forma privada. El PIN no volverá a mostrarse.";

            registrationMessage.append(title, code, pin, warning);

            playerRegistrationForm.reset();

            document.querySelector(
                ".admin-form-preview strong"
            ).textContent = "Se generará automáticamente";

        } catch (error) {

            console.error("Error al registrar jugador:", error);

            registrationMessage.textContent =
                error.message || "No se pudo registrar al jugador.";

        } finally {

            registrationButton.disabled = false;
            registrationButton.textContent = "✦ REGISTRAR JUGADOR ✦";

        }

    });

}

/* =====================================
   HISTORIAL OFICIAL DE TIRADAS
===================================== */

const matchHistoryButton = document.getElementById(
    "refresh-match-history"
);

const matchHistoryContent = document.getElementById(
    "match-history-content"
);

const historyPlayerFilter = document.getElementById(
    "history-player-filter"
);

const historyHouseFilter = document.getElementById(
    "history-house-filter"
);

const historyDateFilter = document.getElementById(
    "history-date-filter"
);

const clearHistoryFilters = document.getElementById(
    "clear-history-filters"
);

let matchHistoryData = [];

const historyHouseNames = {
    GRY: "Gryffindor",
    SLY: "Slytherin",
    RAV: "Ravenclaw",
    HUF: "Hufflepuff"
};

function renderMatchHistory() {

    if (!matchHistoryContent) return;

    const playerSearch = historyPlayerFilter.value
        .trim()
        .toLowerCase();

    const selectedHouse = historyHouseFilter.value;
    const selectedDate = historyDateFilter.value;

    const filtered = matchHistoryData.filter(roll => {

        const playerText =
            `${roll.character_name} ${roll.player_code}`.toLowerCase();

        const playerMatches = playerText.includes(playerSearch);

        const houseMatches =
            !selectedHouse || roll.house === selectedHouse;

        const date = new Date(roll.created_at);

        const localDate = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");

        const dateMatches =
            !selectedDate || localDate === selectedDate;

        return playerMatches && houseMatches && dateMatches;
    });

    matchHistoryContent.innerHTML = "";

    if (filtered.length === 0) {
        matchHistoryContent.textContent =
            "No se encontraron tiradas con esos filtros.";
        return;
    }

    const table = document.createElement("table");
    table.className = "match-history-table";

    table.innerHTML = `
        <thead>
            <tr>
                <th>Jugador</th>
                <th>Casa</th>
                <th>Dorsal</th>
                <th>Posición</th>
                <th>Resultado</th>
                <th>Fecha</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    filtered.forEach(roll => {

        const row = document.createElement("tr");

        const values = [
            `${roll.character_name} (${roll.player_code})`,
            historyHouseNames[roll.house] || roll.house,
            roll.dorsal,
            roll.position,
            roll.result_number,
            new Date(roll.created_at).toLocaleString("es-ES")
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });

    matchHistoryContent.appendChild(table);

}

async function loadMatchHistory() {

    if (!matchHistoryButton || !matchHistoryContent) return;

    matchHistoryButton.disabled = true;
    matchHistoryButton.textContent = "CARGANDO HISTORIAL...";

    try {

        const { data, error } = await hetneSupabase.rpc(
            "get_match_roll_history"
        );

        if (error) throw error;

        matchHistoryData = Array.isArray(data) ? data : [];

        renderMatchHistory();

    } catch (error) {

        console.error("Error cargando el historial:", error);

        matchHistoryContent.textContent =
            "No se pudo cargar el historial. Comprueba tu sesión de administrador.";

    } finally {

        matchHistoryButton.disabled = false;
        matchHistoryButton.textContent = "✦ ACTUALIZAR HISTORIAL ✦";

    }
}

if (matchHistoryButton) {
    matchHistoryButton.addEventListener("click", loadMatchHistory);
}

if (historyPlayerFilter) {
    historyPlayerFilter.addEventListener("input", renderMatchHistory);
}

if (historyHouseFilter) {
    historyHouseFilter.addEventListener("change", renderMatchHistory);
}

if (historyDateFilter) {
    historyDateFilter.addEventListener("change", renderMatchHistory);
}

if (clearHistoryFilters) {
    clearHistoryFilters.addEventListener("click", () => {

        historyPlayerFilter.value = "";
        historyHouseFilter.value = "";
        historyDateFilter.value = "";

        renderMatchHistory();

    });
}

/* =====================================
   BUSCASNITCH · TABLERO COMPARTIDO
===================================== */

const snitchBoard = document.getElementById("snitch-board");
const snitchStartButton = document.getElementById("snitch-start-btn");
const snitchGameMessage = document.getElementById("snitch-game-message");
const snitchAttemptCount = document.getElementById("snitch-attempt-count");

let snitchBoardBusy = false;

const snitchHouseNames = {
    GRY: "Gryffindor",
    SLY: "Slytherin",
    RAV: "Ravenclaw",
    HUF: "Hufflepuff"
};

async function loadSharedSnitchBoard(boardData = null) {

    const session = window.hetneSnitchSession;

    if (!session || !snitchBoard) return;

    try {

        if (!boardData) {

            const { data, error } = await hetneSupabase.rpc(
                "get_snitch_board",
                {
                    p_match_id: session.matchId,
                    p_player_code: session.playerCode,
                    p_pin: session.pin
                }
            );

            if (error) throw error;

            boardData = data;
        }

        const discovered = boardData.discovered_cells || [];
        const foundCell = boardData.found_cell;

        snitchBoard.innerHTML = "";

        for (let index = 0; index < 25; index++) {

            const cell = document.createElement("button");

            cell.type = "button";
            cell.className = "snitch-cell";

            const isDiscovered = discovered.includes(index);
            const isSnitch = foundCell === index;

            if (isDiscovered) {

                cell.disabled = true;

                if (isSnitch) {
                    cell.textContent = "✧";
                    cell.classList.add("snitch-found");
                } else {
                    cell.textContent = "·";
                    cell.classList.add("snitch-empty");
                }

            } else {

                cell.textContent = "✦";
                cell.setAttribute(
                    "aria-label",
                    `Casilla ${index + 1}, oculta`
                );

                cell.addEventListener("click", () => {
                    searchSharedSnitchCell(index);
                });
            }

            snitchBoard.appendChild(cell);
        }

        snitchAttemptCount.textContent = discovered.length;

        if (boardData.status === "finished") {

            snitchGameMessage.textContent =
                "¡La Snitch Dorada ya ha sido encontrada! El partido ha terminado.";

            snitchStartButton.disabled = true;
            snitchStartButton.textContent = "PARTIDO FINALIZADO";

        } else {

            snitchGameMessage.textContent =
                `${snitchHouseNames[boardData.home_house]} contra ${snitchHouseNames[boardData.away_house]}. Elige una casilla.`;

            snitchStartButton.disabled = false;
            snitchStartButton.textContent = "✦ ACTUALIZAR TABLERO ✦";
        }

    } catch (error) {

        console.error("Error cargando el tablero:", error);

        snitchGameMessage.textContent =
            "No se pudo actualizar el tablero.";

    }
}

async function searchSharedSnitchCell(index) {

    const session = window.hetneSnitchSession;

    if (!session || snitchBoardBusy) return;

    snitchBoardBusy = true;
    snitchGameMessage.textContent = "Buscando en la casilla...";

    try {

        const { data, error } = await hetneSupabase.rpc(
            "search_snitch_cell",
            {
                p_match_id: session.matchId,
                p_player_code: session.playerCode,
                p_pin: session.pin,
                p_cell_index: index
            }
        );

        if (error) throw error;

        if (data.already_discovered) {

            snitchGameMessage.textContent =
                "Otro buscador ya había descubierto esa casilla.";

        } else if (data.found_snitch) {

            snitchGameMessage.textContent =
                `¡${data.player_name} ha encontrado la Snitch Dorada!`;

        } else {

            snitchGameMessage.textContent =
                "La Snitch no está en esta casilla.";
        }

        await loadSharedSnitchBoard();

    } catch (error) {

        console.error("Error buscando la Snitch:", error);

        snitchGameMessage.textContent =
            error.message || "No se pudo realizar la búsqueda.";

    } finally {

        snitchBoardBusy = false;

    }
}

if (snitchStartButton) {

    snitchStartButton.addEventListener("click", () => {
        loadSharedSnitchBoard();
    });

}

/* =====================================
   BUSCASNITCH · CREACIÓN DE PARTIDOS
===================================== */

const snitchAdminForm = document.getElementById("snitch-admin-form");

if (snitchAdminForm) {

    const homeHouse = document.getElementById("snitch-home-house");
    const awayHouse = document.getElementById("snitch-away-house");
    const adminMessage = document.getElementById("snitch-admin-message");
    const createButton = document.getElementById("snitch-create-match");

    const houseNames = {
        GRY: "Gryffindor",
        SLY: "Slytherin",
        RAV: "Ravenclaw",
        HUF: "Hufflepuff"
    };

    snitchAdminForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const home = homeHouse.value;
        const away = awayHouse.value;

        if (!home || !away) {
            adminMessage.textContent = "Selecciona las dos casas.";
            return;
        }

        if (home === away) {
            adminMessage.textContent =
                "No puedes enfrentar a una casa contra sí misma.";
            return;
        }

        createButton.disabled = true;
        createButton.textContent = "CREANDO PARTIDO...";
        adminMessage.textContent = "Preparando el campo de búsqueda...";

        try {

            const { data, error } = await hetneSupabase.rpc(
                "create_snitch_match",
                {
                    p_home_house: home,
                    p_away_house: away
                }
            );

            if (error) throw error;

            adminMessage.textContent =
                `¡Partido creado! ${houseNames[home]} contra ${houseNames[away]}. El tablero compartido ya está preparado.`;

            snitchAdminForm.reset();

        } catch (error) {

            console.error("Error creando partido BuscaSnitch:", error);

            adminMessage.textContent =
                error.message || "No se pudo crear el partido.";

        } finally {

            createButton.disabled = false;
            createButton.textContent = "✦ CREAR PARTIDO ✦";

        }

    });

}

/* =====================================
   BUSCASNITCH · ACCESO DE BUSCADORES
===================================== */

const snitchPlayerAccess = document.getElementById("snitch-player-access");

if (snitchPlayerAccess) {

    const snitchPlayerCode = document.getElementById("snitch-player-code");
    const snitchPlayerPin = document.getElementById("snitch-player-pin");
    const snitchPlayerMessage = document.getElementById("snitch-player-message");

    snitchPlayerAccess.addEventListener("click", async () => {

        const code = snitchPlayerCode.value.trim().toUpperCase();
        const pin = snitchPlayerPin.value.trim();

        if (!code || !/^\d{6}$/.test(pin)) {
            snitchPlayerMessage.textContent =
                "Introduce tu código y tu PIN de seis cifras.";
            return;
        }

        snitchPlayerAccess.disabled = true;
        snitchPlayerMessage.textContent = "Verificando identidad...";

        try {

            const { data: match, error: matchError } =
                await hetneSupabase.rpc("get_active_snitch_match");

            if (matchError) throw matchError;

            if (!match.active) {
                throw new Error("No hay ningún partido BuscaSnitch activo.");
            }

            const { data: board, error: boardError } =
                await hetneSupabase.rpc("get_snitch_board", {
                    p_match_id: match.match_id,
                    p_player_code: code,
                    p_pin: pin
                });

            if (boardError) throw boardError;

            window.hetneSnitchSession = {
                matchId: match.match_id,
                playerCode: code,
                pin: pin
            };

            snitchPlayerMessage.textContent =
                `Acceso correcto. ${board.home_house} contra ${board.away_house}.`;

            if (typeof loadSharedSnitchBoard === "function") {
                await loadSharedSnitchBoard(board);
            }

        } catch (error) {

            console.error("Error accediendo a BuscaSnitch:", error);

            snitchPlayerMessage.textContent =
                error.message || "No se pudo acceder al partido.";

        } finally {

            snitchPlayerAccess.disabled = false;

        }

    });

}

/* =====================================
   ADMINISTRACIÓN · JUGADORES REGISTRADOS
===================================== */

let registeredPlayers = [];

const registeredPlayerList = document.getElementById(
    "registered-player-list"
);

const registeredPlayerSearch = document.getElementById(
    "registered-player-search"
);

const registeredPlayerHouse = document.getElementById(
    "registered-player-house"
);

const registeredPlayerPosition = document.getElementById(
    "registered-player-position"
);

const registeredHouseNames = {
    GRY: "Gryffindor",
    SLY: "Slytherin",
    RAV: "Ravenclaw",
    HUF: "Hufflepuff"
};

async function loadRegisteredPlayers() {

    if (!registeredPlayerList) return;

    registeredPlayerList.textContent = "Cargando jugadores...";

    try {

        const { data, error } = await hetneSupabase.rpc(
            "get_registered_players"
        );

        if (error) throw error;

        registeredPlayers = data || [];

        renderRegisteredPlayers();

    } catch (error) {

        console.error("Error cargando jugadores:", error);

        registeredPlayerList.textContent =
            "No se pudieron cargar los jugadores. Comprueba tu sesión de administrador.";

    }
}

function renderRegisteredPlayers() {

    if (!registeredPlayerList) return;

    const search = registeredPlayerSearch.value
        .trim()
        .toLowerCase();

    const house = registeredPlayerHouse.value;
    const position = registeredPlayerPosition.value;

    const filtered = registeredPlayers.filter(player => {

        const matchesSearch =
            `${player.character_name} ${player.player_code}`
                .toLowerCase()
                .includes(search);

        const matchesHouse =
            !house || player.house === house;

        const matchesPosition =
            !position || player.player_position === position;

        return matchesSearch && matchesHouse && matchesPosition;
    });

    registeredPlayerList.innerHTML = "";

    const summary = document.createElement("p");
    summary.textContent =
        `Jugadores encontrados: ${filtered.length} de ${registeredPlayers.length}`;

    registeredPlayerList.appendChild(summary);

    if (filtered.length === 0) {

        const empty = document.createElement("p");
        empty.textContent = "No se encontraron jugadores.";
        registeredPlayerList.appendChild(empty);
        return;
    }

    const table = document.createElement("table");
    table.className = "match-history-table";

    table.innerHTML = `
        <thead>
            <tr>
                <th>Jugador</th>
                <th>Identificador</th>
                <th>Casa</th>
                <th>Dorsal</th>
                <th>Posición</th>
                <th>Estado</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    filtered.forEach(player => {

        const row = document.createElement("tr");

       
       
        const values = [
            player.character_name,
            player.player_code,
            registeredHouseNames[player.house] || player.house,
            player.dorsal,
            player.player_position,
            player.status === "authorized"
                ? "Autorizado"
                : player.status === "pending"
                    ? "Pendiente"
                    : "Inactivo"
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });
const actionCell = document.createElement("td");

const viewButton = document.createElement("button");
viewButton.type = "button";
viewButton.className = "admin-submit-btn";
viewButton.textContent = "VER FICHA";

viewButton.addEventListener("click", () => {
    openRegisteredPlayerProfile(player.id);
});

actionCell.appendChild(viewButton);
row.appendChild(actionCell);
       
        tbody.appendChild(row);

    });

    registeredPlayerList.appendChild(table);
}

if (registeredPlayerList) {

    registeredPlayerSearch.addEventListener(
        "input",
        renderRegisteredPlayers
    );

    registeredPlayerHouse.addEventListener(
        "change",
        renderRegisteredPlayers
    );

    registeredPlayerPosition.addEventListener(
        "change",
        renderRegisteredPlayers
    );

    const originalShowPage = showPage;

    showPage = async function(name) {

        await originalShowPage(name);

        if (name === "admin-jugadores") {
            await loadRegisteredPlayers();
        }

    };

}

/* =====================================
   FICHA INDIVIDUAL DEL JUGADOR
===================================== */

async function openRegisteredPlayerProfile(playerId) {

    const player = registeredPlayers.find(
        item => item.id === playerId
    );

    if (!player) {
        alert("No se ha encontrado la ficha del jugador.");
        return;
    }

currentProfilePlayerId = player.id;
   
    document.getElementById("profile-player-name").textContent =
        player.character_name;

    document.getElementById("profile-player-code").textContent =
        `Identificador: ${player.player_code}`;

    document.getElementById("profile-player-house").textContent =
        registeredHouseNames[player.house] || player.house;

    document.getElementById("profile-player-number").textContent =
        player.dorsal || "—";

    document.getElementById("profile-player-position").textContent =
        player.player_position || "—";

    document.getElementById("profile-player-status").textContent =
        player.status === "authorized"
            ? "Autorizado"
            : player.status === "pending"
                ? "Pendiente"
                : "Inactivo";

    document.getElementById("profile-player-matches").textContent =
        player.matches_played ?? "0";

    document.getElementById("profile-player-goals").textContent =
        player.goals ?? "0";

    document.getElementById("profile-player-assists").textContent =
        player.assists ?? "0";

    document.getElementById("profile-player-interceptions").textContent =
        player.interceptions ?? "0";

    document.getElementById("profile-player-sanctions").textContent =
        player.sanctions ?? "0";

    await showPage("admin-ficha");
}

/* =====================================
   GESTIÓN DE JUGADORES · ADMIN
===================================== */

let currentProfilePlayerId = null;

document.getElementById("profile-edit-player")
    ?.addEventListener("click", async () => {

        const player = registeredPlayers.find(
            item => item.id === currentProfilePlayerId
        );

        if (!player) return;

        const name = prompt("Nombre del jugador:", player.character_name);
        if (name === null) return;

        const dorsal = prompt("Dorsal:", player.dorsal);
        if (dorsal === null) return;

        const house = prompt(
            "Casa (GRY, SLY, RAV o HUF):",
            player.house
        );
        if (house === null) return;

        const position = prompt(
            "Posición (Cazador, Golpeador, Guardián o Buscador):",
            player.player_position
        );
        if (position === null) return;

        const { error } = await hetneSupabase.rpc(
            "admin_update_player",
            {
                p_player_id: player.id,
                p_character_name: name,
                p_house: house.toUpperCase(),
                p_dorsal: dorsal,
                p_position: position,
                p_status: player.status
            }
        );

        if (error) {
            alert("No se pudo editar el jugador: " + error.message);
            return;
        }

        alert("Jugador actualizado correctamente.");

        await loadRegisteredPlayers();
        await openRegisteredPlayerProfile(player.id);
    });


document.getElementById("profile-toggle-status")
    ?.addEventListener("click", async () => {

        const player = registeredPlayers.find(
            item => item.id === currentProfilePlayerId
        );

        if (!player) return;

        const newStatus =
            player.status === "authorized"
                ? "inactive"
                : "authorized";

        const confirmation = confirm(
            newStatus === "inactive"
                ? "¿Quieres desactivar a este jugador?"
                : "¿Quieres autorizar a este jugador?"
        );

        if (!confirmation) return;

        const { error } = await hetneSupabase.rpc(
            "admin_update_player",
            {
                p_player_id: player.id,
                p_character_name: player.character_name,
                p_house: player.house,
                p_dorsal: player.dorsal,
                p_position: player.player_position,
                p_status: newStatus
            }
        );

        if (error) {
            alert("No se pudo cambiar el estado: " + error.message);
            return;
        }

        alert("Estado actualizado correctamente.");

        await loadRegisteredPlayers();
        await openRegisteredPlayerProfile(player.id);
    });
