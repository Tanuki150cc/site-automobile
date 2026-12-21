
/* =================================
   LUXURY MOTORS - JAVASCRIPT
================================= */

// BASE DE DONNÉES DES VOITURES

const cars = [
    {
        id: 1,
        name: "911 Carrera",
        brand: "Porsche",
        price: 135000,
        year: 2024,
        power: "385 ch",
        speed: "293 km/h",
        category: "Sportive",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
        description: "Une sportive emblématique alliant élégance, puissance et sensations de conduite."
    },
    {
        id: 2,
        name: "M4 Competition",
        brand: "BMW",
        price: 105000,
        year: 2024,
        power: "510 ch",
        speed: "290 km/h",
        category: "Sportive",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
        description: "Une BMW sportive au caractère affirmé et aux performances impressionnantes."
    },
    {
        id: 3,
        name: "AMG GT",
        brand: "Mercedes",
        price: 165000,
        year: 2024,
        power: "585 ch",
        speed: "315 km/h",
        category: "Luxe",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900",
        description: "Un coupé de prestige combinant technologie, confort et performances."
    },
    {
        id: 4,
        name: "R8 V10",
        brand: "Audi",
        price: 180000,
        year: 2023,
        power: "620 ch",
        speed: "331 km/h",
        category: "Supercar",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=900",
        description: "Une supercar au design spectaculaire et au tempérament sportif."
    },
    {
        id: 5,
        name: "488 GTB",
        brand: "Ferrari",
        price: 250000,
        year: 2023,
        power: "670 ch",
        speed: "330 km/h",
        category: "Supercar",
        image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900",
        description: "Une Ferrari conçue pour offrir une expérience de conduite exceptionnelle."
    },
    {
        id: 6,
        name: "Huracán EVO",
        brand: "Lamborghini",
        price: 290000,
        year: 2023,
        power: "640 ch",
        speed: "325 km/h",
        category: "Supercar",
        image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=900",
        description: "Une supercar italienne au style audacieux et aux performances remarquables."
    },
    {
        id: 7,
        name: "DS 7",
        brand: "DS",
        price: 71000,
        year: 2017,
        power: "360ch",
        speed: "235 km/h",
        category: "SUV",
        image: "https://autocentrumgroup.pl/wp-content/uploads/2024/08/2018_DS_7_Crossback_Ultra_Prestige_PTC_1.6_Front-1536x818.jpg",
        description: "un suv grand et performant, recommandé aux grandes familles",
    },
    {
        id: 8,
        name: "Renault R5",
        brand: "Renault",
        price: 80000,
        year: 2024,
        power: "150 ch",
        speed: "270 km/h",
        category: "berline",
        image: "https://io-fsly-bfmtv.cdn.nextradiotv.com/5A0IRN3jJwlgRVc6ITYk1GUg2Ec=/0x0:2048x1350/800x0/images/Nouvelle-Renault-5-1950791.webp",
        description: "La Renault 5 est une citadine française lancée en 1972, ayant connu un immense succès avec plus de 5 millions d'exemplaires vendus jusqu'en 1984, caractérisée par son style innovant et ses pare-chocs en plastique. Elle a été remplacée par la Supercinq avant de revenir en 2024 sous la forme de la Renault 5 E-Tech Electric"
        
    },
    {
        id: 9,
        name: "Renault Twingo 1999",
        brand: "Renault",
        price: 12000,
        year: 1999,
        power: "60 ch",
        speed: "150 km/h",
        category: "berline",
        image: "https://cloudfront-eu-central-1.images.arcpublishing.com/lepoint/EZNB5TLNEJPQLIYLO72HSM7F4E.jpg",
        description: "La Renault Twingo de 1999 fait partie de la première génération (Twingo I, issue du restylage de 1998) : c'est une mini-citadine monocorps 3 portes pensée pour la ville, compacte (environ 3,43 m de long) mais étonnamment habitable grâce à ses grandes surfaces vitrées et sa position de conduite haute"
        
    },
    {
        id: 10,
        name: "Ferrari F80",
        brand: "Ferrari",
        price: 7400000,
        year: 2025,
        power: "1200 ch",
        speed: "350 km/h",
        category: "hypercar",
        image: "https://www.amalgamcollection.com/cdn/shop/files/DESKTOP_HERO_IMAGE_-_Ferrari_F80_Rosso_Supercar_-_M6347-SC1.jpg?v=1789415517&width=2000",
        description: "La Ferrari F80 est l’hypercar hybride porte-drapeau de Maranello qui succède à la LaFerrari, développant 1 200 ch cumulés et limitée à 799 exemplaires"

    },   
    {
        id: 11,
        name: "McLaren F1",
        brand: "McLaren",
        price: 23900000,
        year: 1995,
        power: "627 ch",
        speed: "391 km/h",
        category: "hypercar surboostée",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvnD5wb-X9jMVJ5uWaAexXLXGLS4pHnee3XsodwxlZGA&s=10",
        description: "La McLaren F1 est une supercar mythique conçue par Gordon Murray et produite à Woking entre 1993 et 1998 (106 exemplaires), célèbre pour son V12 atmosphérique BMW de 6,1 L (627 ch) et son poste de conduite central."

    },
    {
        id: 12,
        name: "McLaren Senna",
        brand: "McLaren",
        price: 1000000,
        year: 2017,
        power: "800 ch",
        speed: "340 km/h",
        category: "hypercar",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1Ewx01Ndsn_f96uRx8J83CwoqHHLT9pLjn_8zIE7ufw&s=10",
        description: "La McLaren Senna est une hypercar britannique à production limitée (500 exemplaires), conçue avant tout pour la performance sur circuit tout en restant homologuée pour la route . Troisième modèle de la gamme Ultimate Series (aux côtés des F1 et P1, sans en être l'héritière directe), elle rend hommage au triple champion du monde de Formule 1 Ayrton Senna.⁠"
        
    },
    {
      id: 13,
      name: "Tesla Model Y",
      brand: "Tesla",
      price: 60000,
      year: 2021,
      power: "300 ch",
      speed: "250 km/h",
      category: "SUV",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUajZ11jdNWk_dxbZTcq_0NOV_57sLnK4F7NgJ-vjuxg&s=10",
      description: "Le Tesla Model Y est un SUV familial 100 % électrique (5 ou 7 places) reconnu pour son grand volume de chargement (plus de 2 100 L sièges rabattus), son intérieur minimaliste centré sur un grand écran tactile et son accès direct au réseau de Superchargeurs Tesla."

    },
  
{
    id: 14,
    name: "Chevrolet Camaro VI",
    brand: "Chevrolet",
    price: 105000,
    year: 2016,
    power: "470 ch",
    speed: "318 km/h",
    category: "coupé sportif",
    image: "https://www.automoli.com/common/vehicles/_assets/img/gallery/f55/chevrolet-camaro-vi.webp",
    description: "La Chevrolet Camaro est une célèbre muscle car américaine produite de 1966 à 2023, connue pour son design agressif, sa propulsion et ses puissants moteurs V8 offrant un rapport prix/performances redoutable face à la Ford Mustang."
},
{
    id: 15,
    name: "911 GT3 RS",
    brand: "Porsche",
    price: 260000,
    year: "entre 2003 et 2026",
    power: "525 ch",
    speed: "312 km/h",
    category: "sportive",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV5N-eK3oKg8otQ9OBnfiwii0RjnDcwob2GR7pQPy56w&s=10",
    description: "La Porsche 911 GT3 RS (génération 992) est la version la plus radicale de la 911 homologuée pour la route, directement dérivée de la compétition et conçue pour maximiser les performances sur circuit."

},
{
    id: 16,
    name: "720S GT3",
    brand: "McLaren",
    price: 500000,
    year: 2018,
    power: "565 ch",
    speed: "300 km/h",
    category: "supercar",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnqZVZMZ2dMGImfVpclqtuxs45foXyPY7QfBQZa5JkGQ&s=10",
    description: "La McLaren 720S GT3 est une voiture de course de grand tourisme conçue par McLaren Customer Racing à partir de la supercar de route 720S, destinée aux écuries privées engagées dans les championnats internationaux GT3."
    
},
];


// ÉLÉMENTS HTML

const carGrid = document.getElementById("carGrid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const noResults = document.getElementById("noResults");

// ÉLÉMENTS FAVORIS

const favoritesGrid = document.getElementById("favoritesGrid");
const favoritesCount = document.getElementById("favoritesCount");
const noFavorites = document.getElementById("noFavorites");


// FAVORIS

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("luxuryFavorites")) || [];
} catch (error) {
    favorites = [];
}


// FORMATAGE DES PRIX

function formatPrice(price) {
    return new Intl.NumberFormat("fr-FR").format(price) + " €";
}


// AFFICHAGE DES VOITURES

function displayCars(list) {

    carGrid.innerHTML = "";

    resultsCount.textContent =
        list.length + (list.length > 1 ? " véhicules" : " véhicule");

    noResults.style.display = list.length === 0 ? "block" : "none";

    list.forEach(car => {

        const isFavorite = favorites.includes(car.id);

        const card = document.createElement("article");
        card.className = "car-card";

        card.innerHTML = `
            <div class="car-image">

                <img src="${car.image}"
                     alt="${car.brand} ${car.name}"
                     loading="lazy">

                <span class="car-badge">${car.category}</span>

                <button
                    class="favorite ${isFavorite ? "active" : ""}"
                    data-favorite="${car.id}"
                    aria-label="Ajouter aux favoris"
                    aria-pressed="${isFavorite}">
                    ♥
                </button>

            </div>

            <div class="car-info">

                <p class="car-brand">${car.brand}</p>

                <h3>${car.name}</h3>

                <div class="car-specs">
                    <span>${car.year}</span>
                    <span>${car.power}</span>
                    <span>${car.speed}</span>
                </div>

                <div class="car-footer">

                    <p class="car-price">
                        ${formatPrice(car.price)}
                    </p>

                    <button class="details-button"
                            data-details="${car.id}">
                        DÉTAILS →
                    </button>

                </div>

            </div>
        `;

        carGrid.appendChild(card);

    });

}

// AFFICHAGE DE LA SECTION FAVORIS
function displayFavorites() {

    const favoriteCars = cars.filter(car =>
        favorites.includes(car.id)
    );

    favoritesGrid.innerHTML = "";

    favoritesCount.textContent =
        favoriteCars.length +
        (favoriteCars.length > 1
            ? " véhicules favoris"
            : " véhicule favori");

    noFavorites.style.display =
        favoriteCars.length === 0 ? "block" : "none";

    favoriteCars.forEach(car => {

        const card = document.createElement("article");
        card.className = "car-card";

        card.innerHTML = `
            <div class="car-image">

                <img src="${car.image}"
                     alt="${car.brand} ${car.name}"
                     loading="lazy">

                <span class="car-badge">${car.category}</span>

                <button
                    class="favorite active"
                    data-favorite="${car.id}"
                    aria-label="Retirer des favoris"
                    aria-pressed="true">
                    ♥
                </button>

            </div>

            <div class="car-info">

                <p class="car-brand">${car.brand}</p>

                <h3>${car.name}</h3>

                <div class="car-specs">
                    <span>${car.year}</span>
                    <span>${car.power}</span>
                    <span>${car.speed}</span>
                </div>

                <div class="car-footer">

                    <p class="car-price">
                        ${formatPrice(car.price)}
                    </p>

                    <button class="details-button"
                            data-details="${car.id}">
                        DÉTAILS →
                    </button>

                </div>

            </div>
        `;

        favoritesGrid.appendChild(card);

    });

}

// RECHERCHE ET FILTRES

function filterCars() {

    const search = searchInput.value.toLowerCase().trim();
    const brand = brandFilter.value;
    const sorting = sortFilter.value;

    let filteredCars = cars.filter(car => {

        const matchesSearch =
            car.name.toLowerCase().includes(search) ||
            car.brand.toLowerCase().includes(search) ||
            car.category.toLowerCase().includes(search);

        const matchesBrand =
            brand === "all" || car.brand === brand;

        return matchesSearch && matchesBrand;

    });

    if (sorting === "ascending") {
        filteredCars.sort((a, b) => a.price - b.price);
    }

    if (sorting === "descending") {
        filteredCars.sort((a, b) => b.price - a.price);
    }

    displayCars(filteredCars);

}

searchInput.addEventListener("input", filterCars);
brandFilter.addEventListener("change", filterCars);
sortFilter.addEventListener("change", filterCars);


// GESTION DES FAVORIS

carGrid.addEventListener("click", function(event) {

    const button = event.target.closest("[data-favorite]");

    if (!button) return;

    const id = Number(button.dataset.favorite);

    if (favorites.includes(id)) {

        favorites = favorites.filter(item => item !== id);

    } else {

        favorites.push(id);

    }

    localStorage.setItem(
    "luxuryFavorites",
    JSON.stringify(favorites)
);

filterCars();
displayFavorites();

});



// FENÊTRE DÉTAILS

const modal = document.getElementById("carModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

// Fonction commune pour le catalogue et les favoris
function handleCarDetails(event) {

    const button = event.target.closest("[data-details]");

    if (!button) return;

    const id = Number(button.dataset.details);
    const car = cars.find(item => item.id === id);

    if (!car) return;

    modalBody.innerHTML = `
        <p class="subtitle">${car.brand.toUpperCase()}</p>

        <h2>${car.name}</h2>

        <img src="${car.image}" alt="${car.brand} ${car.name}">

        <p>${car.description}</p>

        <p><strong>Année :</strong> ${car.year}</p>
        <p><strong>Puissance :</strong> ${car.power}</p>
        <p><strong>Vitesse maximale :</strong> ${car.speed}</p>
        <p><strong>Catégorie :</strong> ${car.category}</p>

        <div class="modal-price">
            ${formatPrice(car.price)}
        </div>

        <br>

        <a href="#contact" class="primary-button"
           id="contactCar">
            Demander des informations →
        </a>
    `;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    document.getElementById("contactCar")
        .addEventListener("click", closeModal);
}

// Activation des détails dans le catalogue et les favoris
document.addEventListener("click", function(event) {

    const button = event.target.closest("[data-details]");

    if (!button) return;

    handleCarDetails(event);

});



// FERMETURE DE LA MODALE

function closeModal() {

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});


// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// FORMULAIRE DE CONTACT

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !subject || !message) {

        formMessage.textContent = "Veuillez remplir tous les champs.";
        return;

    }

    formMessage.textContent =
        "Merci " + name + " ! Votre message est prêt. ";

    contactForm.reset();

});


// INITIALISATION DU SITE

displayCars(cars);
displayFavorites();

console.log("LUXURY MOTORS est lancé !");
