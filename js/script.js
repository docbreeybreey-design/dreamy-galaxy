// ==========================================
// DREAMY GALAXY PORTAL ✨
// CLEAN AND CORRECTED JAVASCRIPT
// ==========================================

const enterPortal = document.getElementById("enterPortal");
const universe = document.querySelector(".universe");
const portalCore = document.querySelector(".portal-core");
const portalContainer = document.querySelector(".portal-container");


// ==========================================
// 1. FLOATING STARS ✨
// ==========================================

const starSymbols = ["✦", "✧", "⋆", "✨", "·"];

function createStar() {

    if (!universe) return;

    const star = document.createElement("div");

    star.className = "floating-star";

    star.textContent =
        starSymbols[Math.floor(Math.random() * starSymbols.length)];

    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";

    star.style.fontSize = Math.random() * 15 + 8 + "px";

    star.style.animationDuration =
        Math.random() * 4 + 3 + "s";

    universe.appendChild(star);

    setTimeout(() => star.remove(), 7000);
}

setInterval(createStar, 250);

for (let i = 0; i < 20; i++) {
    createStar();
}


// ==========================================
// 2. MAGICAL PARTICLES 🌟
// ==========================================

function createParticle(x, y) {

    const particle = document.createElement("div");

    particle.className = "magic-particle";

    const symbols = ["✧", "✦", "✨", "⋆", "♡"];

    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = x + "px";
    particle.style.top = y + "px";

    particle.style.setProperty(
        "--move-x",
        (Math.random() - 0.5) * 200 + "px"
    );

    particle.style.setProperty(
        "--move-y",
        (Math.random() - 0.5) * 200 + "px"
    );

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 1500);
}


// ==========================================
// 3. CLICK MAGIC ✨
// ==========================================

document.addEventListener("click", function(event) {

    if (event.target.closest("button")) return;

    for (let i = 0; i < 8; i++) {

        createParticle(
            event.clientX,
            event.clientY
        );

    }

});


// ==========================================
// 4. MAGICAL PORTAL SOUND 🎵
// ==========================================

function playMagicSound() {

    const AudioContext =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) return;

    const audio = new AudioContext();

    const frequencies = [392, 523.25, 659.25, 783.99];

    frequencies.forEach((frequency, index) => {

        const oscillator = audio.createOscillator();

        const gain = audio.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value = frequency;

        oscillator.connect(gain);

        gain.connect(audio.destination);

        const startTime = audio.currentTime + index * 0.12;

        gain.gain.setValueAtTime(0.0001, startTime);

        gain.gain.exponentialRampToValueAtTime(
            0.12,
            startTime + 0.05
        );

        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            startTime + 0.6
        );

        oscillator.start(startTime);

        oscillator.stop(startTime + 0.65);

    });

    setTimeout(() => audio.close(), 1800);
}


// ==========================================
// 5. SHOOTING STARS 🌠
// ==========================================

function createShootingStar() {

    if (!universe) return;

    const shootingStar = document.createElement("div");

    shootingStar.className = "shooting-star";

    shootingStar.style.top =
        Math.random() * 60 + "vh";

    shootingStar.style.left =
        Math.random() * 100 + "vw";

    universe.appendChild(shootingStar);

    setTimeout(() => shootingStar.remove(), 2000);
}

setInterval(createShootingStar, 3500);


// ==========================================
// 6. PORTAL HOVER INTERACTION 💫
// ==========================================

if (portalCore) {

    portalCore.addEventListener("mouseenter", function() {

        portalCore.style.filter = "brightness(1.5)";

    });

    portalCore.addEventListener("mouseleave", function() {

        portalCore.style.filter = "brightness(1)";

    });

}


// ==========================================
// 7. RANDOM GALAXY MESSAGES 💜
// ==========================================

const galaxyMessages = [

    "Somewhere, magic is waiting ✨",
    "Explore beyond the stars 🌌",
    "Every universe has a story 💜",
    "Let your imagination travel ✦",
    "You are made of stardust ✨",
    "The universe is full of possibilities 🌠"

];

function showGalaxyMessage() {

    if (!universe) return;

    const message = document.createElement("div");

    message.className = "galaxy-message";

    message.textContent =
        galaxyMessages[
            Math.floor(Math.random() * galaxyMessages.length)
        ];

    message.style.left =
        50 + (Math.random() * 30 - 15) + "%";

    message.style.top =
        20 + Math.random() * 60 + "%";

    universe.appendChild(message);

    setTimeout(() => message.remove(), 4000);
}

setInterval(showGalaxyMessage, 12000);


// ==========================================
// 8. ORBITING PLANETS 🪐
// ==========================================

function createPlanetOrbit(orbitClass, planetClass) {

    if (!portalContainer) return;

    const orbit = document.createElement("div");

    orbit.className = `planet-orbit ${orbitClass}`;

    const planet = document.createElement("div");

    planet.className = `planet ${planetClass}`;

    orbit.appendChild(planet);

    portalContainer.appendChild(orbit);
}

createPlanetOrbit("orbit-one", "planet-one");
createPlanetOrbit("orbit-two", "planet-two");
createPlanetOrbit("orbit-three", "planet-three");


// ==========================================
// 9. MAGICAL NEBULA CLOUDS 🌌
// ==========================================

function createNebula(className) {

    if (!universe) return;

    const cloud = document.createElement("div");

    cloud.className = `nebula-cloud ${className}`;

    universe.appendChild(cloud);
}

createNebula("nebula-purple");
createNebula("nebula-pink");
createNebula("nebula-blue");


// ==========================================
// 10. MAGICAL STARDUST CURSOR ✨
// ==========================================

const cursorSymbols = ["✦", "✧", "⋆", "✨", "✺"];

let lastCursorStar = 0;

document.addEventListener("mousemove", function(event) {

    const now = Date.now();

    if (now - lastCursorStar < 45) return;

    lastCursorStar = now;

    const star = document.createElement("div");

    star.className = "cursor-star";

    star.textContent =
        cursorSymbols[
            Math.floor(Math.random() * cursorSymbols.length)
        ];

    star.style.left = event.clientX + "px";
    star.style.top = event.clientY + "px";

    star.style.setProperty(
        "--drift-x",
        (Math.random() - 0.5) * 80 + "px"
    );

    star.style.setProperty(
        "--drift-y",
        (Math.random() - 0.5) * 80 + "px"
    );

    document.body.appendChild(star);

    setTimeout(() => star.remove(), 1000);

});


// ==========================================
// 11. CREATE ANDROMEDA GALAXY 🌌
// ==========================================

const destination = document.createElement("section");

destination.className = "galaxy-destination";

destination.innerHTML = `

    <div class="destination-icon">🌌</div>

    <h1 class="destination-title">
        Welcome to Andromeda
    </h1>

    <p class="destination-description">
        You've travelled beyond the stars
        and discovered a new universe.

        <br><br>

        Every star holds a new possibility.
        Your adventure has just begun. ✨
    </p>

    <button class="return-button" id="returnPortal">
        Return to Original Universe ✦
    </button>

`;

document.body.appendChild(destination);


// ==========================================
// 12. DESTINATION STARS ⭐
// ==========================================

function createDestinationStars() {

    for (let i = 0; i < 40; i++) {

        const star = document.createElement("div");

        star.className = "floating-star";

        star.textContent =
            ["✦", "✧", "⋆", "✨"][
                Math.floor(Math.random() * 4)
            ];

        star.style.position = "absolute";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.fontSize =
            Math.random() * 18 + 8 + "px";

        destination.appendChild(star);

    }

}

createDestinationStars();


// ==========================================
// 13. INTERACTIVE GALAXY WORLDS 🪐
// ==========================================

const worldGrid = document.createElement("div");

worldGrid.className = "world-grid";

worldGrid.innerHTML = `

    <div class="world-card"
         data-world="pink"
         role="button"
         tabindex="0">

        <div class="world-orb world-pink"></div>

        <h3 class="world-name">Rose Nebula</h3>

        <p class="world-label">A world of pink magic</p>

    </div>


    <div class="world-card"
         data-world="blue"
         role="button"
         tabindex="0">

        <div class="world-orb world-blue"></div>

        <h3 class="world-name">Ocean Galaxy</h3>

        <p class="world-label">A world of blue dreams</p>

    </div>


    <div class="world-card"
         data-world="gold"
         role="button"
         tabindex="0">

        <div class="world-orb world-gold"></div>

        <h3 class="world-name">Golden Realm</h3>

        <p class="world-label">A world of golden light</p>

    </div>

`;

const returnPortal = destination.querySelector("#returnPortal");

returnPortal.insertAdjacentElement("beforebegin", worldGrid);


// ==========================================
// 14. PLANET INFORMATION 🪐
// ==========================================

const worlds = {

    pink: {

        icon: "🌸",

        title: "Rose Nebula",

        description:
            "A dreamy pink universe where cosmic flowers bloom and stardust dances through glowing skies.",

        background:
            "radial-gradient(circle at 50% 40%, #831843, transparent 40%), linear-gradient(135deg, #16051f, #4a044e)",

        atmosphere: "Pink cosmic mist",

        temperature: "Dreamy and warm",

        inhabitants: "Stardust fairies",

        special: "Eternal flower gardens"

    },


    blue: {

        icon: "🌊",

        title: "Ocean Galaxy",

        description:
            "A peaceful blue universe filled with glowing oceans, floating islands and mysterious stars.",

        background:
            "radial-gradient(circle at 50% 40%, #075985, transparent 40%), linear-gradient(135deg, #020617, #172554)",

        atmosphere: "Crystal blue clouds",

        temperature: "Cool and peaceful",

        inhabitants: "Cosmic sea creatures",

        special: "Glowing celestial oceans"

    },


    gold: {

        icon: "✨",

        title: "Golden Realm",

        description:
            "A radiant golden universe where everything shines with celestial light and endless possibilities.",

        background:
            "radial-gradient(circle at 50% 40%, #92400e, transparent 40%), linear-gradient(135deg, #1c1002, #422006)",

        atmosphere: "Golden cosmic dust",

        temperature: "Bright and radiant",

        inhabitants: "Golden star guardians",

        special: "The eternal sun crystal"

    }

};


// ==========================================
// 15. ORBITING PLANETARY MOONS 🌙
// ==========================================

const moonSettings = [

    {
        planet: ".world-pink",
        color: "#fce7f3",
        size: "13px",
        speed: 5000
    },

    {
        planet: ".world-blue",
        color: "#bae6fd",
        size: "15px",
        speed: 6500
    },

    {
        planet: ".world-gold",
        color: "#fef08a",
        size: "11px",
        speed: 4000
    }

];


moonSettings.forEach(settings => {

    const planet = worldGrid.querySelector(settings.planet);

    if (!planet) return;

    const orbit = document.createElement("div");

    orbit.className = "moon-orbit";

    Object.assign(orbit.style, {

        position: "absolute",

        width: "160%",

        height: "160%",

        top: "-30%",

        left: "-30%",

        borderRadius: "50%",

        pointerEvents: "none",

        zIndex: "5"

    });


    const moon = document.createElement("div");

    moon.className = "planet-moon";

    Object.assign(moon.style, {

        position: "absolute",

        width: settings.size,

        height: settings.size,

        top: "50%",

        left: "0",

        transform: "translate(-50%, -50%)",

        borderRadius: "50%",

        background: settings.color,

        boxShadow:
            `0 0 10px ${settings.color}, 0 0 22px ${settings.color}`

    });


    orbit.appendChild(moon);

    planet.appendChild(orbit);


    orbit.animate(

        [
            { transform: "rotate(0deg)" },
            { transform: "rotate(360deg)" }
        ],

        {
            duration: settings.speed,
            iterations: Infinity
        }

    );

});


// ==========================================
// 16. OPEN PLANET PROFILES 🔭
// ==========================================

function openWorld(worldName) {

    const selectedWorld = worlds[worldName];

    if (!selectedWorld) return;


    // Update destination information

    destination.querySelector(".destination-icon").textContent =
        selectedWorld.icon;

    destination.querySelector(".destination-title").textContent =
        selectedWorld.title;

    destination.querySelector(".destination-description").textContent =
        selectedWorld.description;

    destination.style.background = selectedWorld.background;


    // Hide world selection

    worldGrid.style.display = "none";


    // Remove previous profile

    const oldProfile =
        destination.querySelector(".planet-info");

    if (oldProfile) {
        oldProfile.remove();
    }


    // Create planet profile

    const profile = document.createElement("div");

    profile.className = "planet-info";

    profile.innerHTML = `

        <h2>✦ Planet Discovery ✦</h2>

        <div class="planet-stat">
            <span>Atmosphere</span>
            <strong>${selectedWorld.atmosphere}</strong>
        </div>

        <div class="planet-stat">
            <span>Climate</span>
            <strong>${selectedWorld.temperature}</strong>
        </div>

        <div class="planet-stat">
            <span>Inhabitants</span>
            <strong>${selectedWorld.inhabitants}</strong>
        </div>

        <div class="planet-stat">
            <span>Special Feature</span>
            <strong>${selectedWorld.special}</strong>
        </div>

    `;

    returnPortal.insertAdjacentElement("beforebegin", profile);

}


// ==========================================
// 17. PLANET CLICK EVENTS 🪐
// ==========================================

worldGrid.querySelectorAll(".world-card").forEach(card => {

    function selectWorld() {

        openWorld(card.dataset.world);

    }


    card.addEventListener("click", selectWorld);


    card.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            selectWorld();

        }

    });

});


// ==========================================
// 18. RETURN TO ORIGINAL UNIVERSE 🌌
// ==========================================

function returnToUniverse() {

    destination.classList.remove("active");

    worldGrid.style.display = "flex";


    // Remove planet profile

    const profile =
        destination.querySelector(".planet-info");

    if (profile) {
        profile.remove();
    }


    // Restore original destination content

    destination.querySelector(".destination-icon").textContent = "🌌";

    destination.querySelector(".destination-title").textContent =
        "Welcome to Andromeda";

    destination.querySelector(".destination-description").textContent =
        "You've travelled beyond the stars and discovered a new universe. Every star holds a new possibility. Your adventure has just begun.";


    destination.style.background = "";


    // Restore portal button

    enterPortal.textContent = "Enter the Portal ✦";

    enterPortal.disabled = false;

    portalIsActive = false;

}

returnPortal.addEventListener("click", returnToUniverse);


// ==========================================
// 19. PORTAL ACTIVATION 🚀
// ==========================================

let portalIsActive = false;

if (enterPortal && universe) {

    enterPortal.addEventListener("click", function() {

        if (portalIsActive) return;

        portalIsActive = true;

        universe.classList.add("portal-active");

        enterPortal.textContent = "Welcome to the Galaxy ✨";

        enterPortal.disabled = true;


        // Play magical sound

        playMagicSound();


        // Create magical explosion

        for (let i = 0; i < 35; i++) {

            createParticle(
                window.innerWidth / 2,
                window.innerHeight / 2
            );

        }


        // Open Andromeda

        setTimeout(() => {

            destination.classList.add("active");

        }, 900);


        // Finish portal animation

        setTimeout(() => {

            universe.classList.remove("portal-active");

        }, 3000);

    });

}


// ==========================================
// DREAMY GALAXY INITIALIZED ✨
// ==========================================

console.log("✨ Dreamy Galaxy Portal is ready!");

console.log("🌌 Andromeda destination created!");

console.log("🪐 Three interactive worlds activated!");

console.log("🌙 Planetary moons are orbiting!");

console.log("🔭 Planet discovery profiles activated!");

console.log("💜 Welcome to another universe!");