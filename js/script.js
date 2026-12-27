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

            if (username.includes("@")) {
                // Acceso de administradora mediante su correo
                const { data, error } =
                    await hetneSupabase.auth.signInWithPassword({
                        email: username,
                        password
                    });

                if (error || !data.session) {
                    throw new Error("Usuario o contraseña incorrectos.");
                }

                session = data.session;

            } else {
                // Acceso de capitanes mediante nombre de usuario
                const { data, error } =
                    await hetneSupabase.functions.invoke("captain-login", {
                        body: { username, password }
                    });

                if (error || !data?.success || !data.session) {
                    throw new Error(
                        data?.error || "Usuario o contraseña incorrectos."
                    );
                }

                const { data: sessionData, error: sessionError } =
                    await hetneSupabase.auth.setSession({
                        access_token: data.session.access_token,
                        refresh_token: data.session.refresh_token
                    });

                if (sessionError || !sessionData.session) {
                    throw new Error("No se pudo iniciar la sesión.");
                }

                session = sessionData.session;
            }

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
    } else if (profile.role === "captain") {
        showPage("capitan");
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
// GESTIÓN DE CUENTAS DE CAPITANES
// =====================================

const captainAccounts = [
    {
        house: "gryffindor",
        username: "capitan_gryffindor",
        code: "GRY"
    },
    {
        house: "slytherin",
        username: "capitan_slytherin",
        code: "SLY"
    },
    {
        house: "ravenclaw",
        username: "capitan_ravenclaw",
        code: "RAV"
    },
    {
        house: "hufflepuff",
        username: "capitan_hufflepuff",
        code: "HUF"
    }
];

captainAccounts.forEach(captain => {
    const form = document.getElementById(
        `form-captain-${captain.house}`
    );

    const passwordInput = document.getElementById(
        `password-${captain.house}`
    );

    const status = document.getElementById(
        `status-${captain.house}`
    );

    if (!form || !passwordInput || !status) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const password = passwordInput.value;

        if (password.length < 10) {
            status.textContent =
                "La contraseña debe tener al menos 10 caracteres.";
            return;
        }

        const button = form.querySelector('button[type="submit"]');

        button.disabled = true;
        button.textContent = "Creando cuenta...";
        status.textContent = "Conectando con Supabase...";

        try {
            const { data: sessionData } =
                await hetneSupabase.auth.getSession();

            if (!sessionData.session) {
                throw new Error("Tu sesión ha caducado. Inicia sesión de nuevo.");
            }

            const { data, error } =
                await hetneSupabase.functions.invoke(
                    "manage-captains",
                    {
                        body: {
                            action: "create",
                            username: captain.username,
                            password: password,
                            house: captain.code
                        }
                    }
                );

            if (error) throw error;

            if (data?.error) {
                throw new Error(data.error);
            }

            status.textContent =
                `✓ Cuenta creada: ${captain.username}`;

            passwordInput.value = "";
            button.textContent = "Cuenta creada";

        } catch (error) {
            status.textContent =
                "Error: " + (error.message || "No se pudo crear la cuenta.");

            button.textContent = "Crear cuenta";

        } finally {
            button.disabled = false;
        }
    });
});
