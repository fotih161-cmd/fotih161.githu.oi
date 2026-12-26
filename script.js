const houses = [
    {
        id: 1,
        name: "Zamonaviy hashamatli uy",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWrZsRl8R5tSOiAtqaCvAVYnVKKcJDHO-vTFLgIgNTHA&s=10",
        startingPrice: "$250,000",
        finalPrice: "$230,000",
        location: "Toshkent, Yunusobod, Hasanboy",
        rooms: 6,
        area: 320,
        bedrooms: 4,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Zamonaviy dizaynga ega, katta va shinam hovlili uy. Oilaviy yashash uchun barcha qulayliklar mavjud."
    },
    {
        id: 2,
        name: "Zamonaviy villa",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNz-9L9fYi4FV7LmMnYbhcR1aMPXc1-GkYAO1xYzxFkg&s=10",
        startingPrice: "$300,000",
        finalPrice: "$280,000",
        location: "Toshkent, Yunusobod",
        rooms: 7,
        area: 400,
        bedrooms: 5,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 1,
        description: "Keng hovli, zamonaviy oshxona va oilaviy dam olish uchun qulay xonalar."
    },
    {
        id: 3,
        name: "Oilaviy zamonaviy uy",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKBPScmuyIo1Gp374FHyWUp8Dv44dbwKJNO_avHN_c5w&s",
        startingPrice: "$180,000",
        finalPrice: "$165,000",
        location: "Toshkent, Chilonzor",
        rooms: 5,
        area: 250,
        bedrooms: 3,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Shinam va yorug' uy. Oilaviy hayot uchun barcha kerakli xonalar mavjud."
    },
    {
        id: 4,
        name: "Katta hashamatli hovli",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmQgBq1_9Lamz4G4wn44lRNoY7cV8Z3raUuplPJyxIGw&s=10",
        startingPrice: "$500,000",
        finalPrice: "$475,000",
        location: "Toshkent, Mirzo Ulug'bek",
        rooms: 8,
        area: 500,
        bedrooms: 5,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Katta oila uchun mo'ljallangan hashamatli uy. Keng xonalar va chiroyli hovli."
    },
    {
        id: 5,
        name: "Minimalistik zamonaviy uy",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjqzZMDxGbjo9UMTx0vluZ9eU5nOHLBc9cpSNaW2CR_Q&s",
        startingPrice: "$220,000",
        finalPrice: "$205,000",
        location: "Toshkent, Sergeli",
        rooms: 5,
        area: 280,
        bedrooms: 3,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Minimalistik uslubdagi chiroyli uy. Yorug' xonalar va zamonaviy interyer."
    },
    {
        id: 6,
        name: "Premium oilaviy villa",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3xliFqjGFsCBuVNUG2FU2hV1D6Z0aRe80jzoIwzMGdw&s=10",
        startingPrice: "$500,000",
        finalPrice: "$470,000",
        location: "Toshkent, Yashnobod",
        rooms: 9,
        area: 600,
        bedrooms: 6,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Premium darajadagi villa. Katta oila uchun keng va qulay yashash joyi."
    },
    {
        id: 7,
        name: "Chiroyli zamonaviy hovli",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCgRBENV3nOARKLDNO88AKuzRqViCPECtFOgQ1bO_gbA&s=10",
        startingPrice: "$375,000",
        finalPrice: "$360,000",
        location: "Toshkent, Shayxontohur",
        rooms: 6,
        area: 350,
        bedrooms: 4,
        bathrooms: 2,
        kitchen: 1,
        livingRoom: 1,
        description: "Shinam hovli va qulay xonalarga ega zamonaviy oilaviy uy."
    },
    {
        id: 8,
        name: "Keng zamonaviy uy",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMeOQCdPLi0y-N3C4-jy2Fu8waFgWbgfbW68oYM5x56g&s=10",
        startingPrice: "$450,000",
        finalPrice: "$425,000",
        location: "Toshkent, Uchtepa",
        rooms: 7,
        area: 450,
        bedrooms: 4,
        bathrooms: 3,
        kitchen: 1,
        livingRoom: 2,
        description: "Keng va yorug' xonalar, zamonaviy oshxona va qulay yashash sharoitlari."
    }
];


/* =====================================
   RENTAL COTTAGES
   ALL LOCATIONS: TASHKENT
===================================== */

const rentals = [
    {
        id: 101,
        name: "Luxury Garden Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnog5MAj0uUu4f0WBCl5FKIt0BL7veILrZ0GfQgP7o-g&s=10",
        price: "800 000 so'm / kun",
        location: "Toshkent, Yunusobod",
        rooms: 3,
        bedrooms: 2,
        bathrooms: 1,
        area: 120,
        description: "Bog'li, shinam va zamonaviy dam olish uyi."
    },
    {
        id: 102,
        name: "Modern Family Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb3GW78k9B4pDPs18B5U_x-wAYDTcIcvaaKxI23IsRnA&s=10",
        price: "650 000 so'm / kun",
        location: "Toshkent, Chilonzor",
        rooms: 4,
        bedrooms: 3,
        bathrooms: 2,
        area: 150,
        description: "Oilaviy dam olish uchun qulay va yorug' kottej."
    },
    {
        id: 103,
        name: "Wooden Dream Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzWnax_kHefawS8FpB2GSX4jOWxQyM3LVdcsvEnHGRjA&s=10",
        price: "550 000 so'm / kun",
        location: "Toshkent, Mirzo Ulug'bek",
        rooms: 3,
        bedrooms: 2,
        bathrooms: 1,
        area: 100,
        description: "Yog'och uslubida bezatilgan shinam dam olish uyi."
    },
    {
        id: 104,
        name: "Premium Pool Cottage",
        image: "https://bronla.uz/media/__sized__/CountryHouse/1187/Images/22b11fef-39d8-4750-bcdc-a94fc5e57405-thumbnail-1280x1280-70.webp",
        price: "1 500 000 so'm / kun",
        location: "Toshkent, Yashnobod",
        rooms: 5,
        bedrooms: 3,
        bathrooms: 2,
        area: 200,
        description: "Hovuzli va keng dam olish kotteji."
    },
    {
        id: 105,
        name: "Small Cozy Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKzFTz2Uhe23uc2kZNtwLckCDqFouKbdltBI_9FKS3sw&s=10",
        price: "400 000 so'm / kun",
        location: "Toshkent, Sergeli",
        rooms: 2,
        bedrooms: 1,
        bathrooms: 1,
        area: 75,
        description: "Kichik oila uchun shinam va qulay uy."
    },
    {
        id: 106,
        name: "Green Garden Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcknVoxUZRCTR7mjiKX0YCx3REYlDRCTiSuwlWayi7Vg&s=10",
        price: "700 000 so'm / kun",
        location: "Toshkent, Uchtepa",
        rooms: 4,
        bedrooms: 3,
        bathrooms: 2,
        area: 140,
        description: "Yashil bog' va dam olish uchun qulay joy."
    },
    {
        id: 107,
        name: "Royal Holiday Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW738He417lSjVWOAQtKPqHkg2w8viUu2s1R2ltUpqQw&s",
        price: "1 200 000 so'm / kun",
        location: "Toshkent, Shayxontohur",
        rooms: 5,
        bedrooms: 3,
        bathrooms: 2,
        area: 190,
        description: "Hashamatli interyer va keng xonalarga ega kottej."
    },
    {
        id: 108,
        name: "Comfort Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpbRaKSoNlNM4RP5duVIk-tAlJCXtE0A1mUcPkqcp9kg&s",
        price: "600 000 so'm / kun",
        location: "Toshkent, Olmazor",
        rooms: 3,
        bedrooms: 2,
        bathrooms: 1,
        area: 110,
        description: "Qulay va zamonaviy dam olish uyi."
    },
    {
        id: 109,
        name: "Family Pool House",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnog5MAj0uUu4f0WBCl5FKIt0BL7veILrZ0GfQgP7o-g&s=10",
        price: "1 400 000 so'm / kun",
        location: "Toshkent, Bektemir",
        rooms: 5,
        bedrooms: 4,
        bathrooms: 2,
        area: 210,
        description: "Oilaviy hordiq uchun mo'ljallangan keng uy."
    },
    {
        id: 110,
        name: "Modern City Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6F70Cz3ktGLgYfj257E6QJBkdqYrouCxKKS5EJpaHSg&s=10",
        price: "900 000 so'm / kun",
        location: "Toshkent, Mirobod",
        rooms: 4,
        bedrooms: 3,
        bathrooms: 2,
        area: 160,
        description: "Shahar ichidagi zamonaviy va qulay kottej."
    },
    {
        id: 111,
        name: "Elegant Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCkUkR23PtB3aee6BlbFqUrD6HXFnnMv_P_Ja4ol0APA&s=10",
        price: "750 000 so'm / kun",
        location: "Toshkent, Yakkasaroy",
        rooms: 4,
        bedrooms: 2,
        bathrooms: 2,
        area: 145,
        description: "Chiroyli interyer va shinam xonalarga ega uy."
    },
    {
        id: 112,
        name: "Grand Luxury Cottage",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtSuI1c5OmOLFS3F4r2n1qY6SMIhB6BusmHRg6c3zMOg&s=10",
        price: "1 800 000 so'm / kun",
        location: "Toshkent, Yunusobod",
        rooms: 6,
        bedrooms: 4,
        bathrooms: 3,
        area: 250,
        description: "Keng va hashamatli dam olish uchun mo'ljallangan kottej."
    }
];


/* =====================================
   DISPLAY HOUSE CARDS
===================================== */

const container = document.getElementById("housesContainer");

houses.forEach(house => {

    container.innerHTML += `
        <div class="house-card">

            <img
                src="${house.image}"
                class="house-image"
                alt="${house.name}"
            >

            <div class="house-info">

                <h3>${house.name}</h3>

                <p class="house-location">
                    📍 ${house.location}
                </p>

                <p class="house-price">
                    ${house.startingPrice}
                </p>

                <button
                    class="details-btn"
                    onclick="showDetails(${house.id})"
                >
                    Tafsilotlar
                </button>

            </div>
        </div>
    `;
});


/* =====================================
   DISPLAY RENTAL CARDS
===================================== */

const rentalsContainer =
    document.getElementById("rentalsContainer");

rentals.forEach(cottage => {

    rentalsContainer.innerHTML += `
        <div class="house-card">

            <img
                src="${cottage.image}"
                class="house-image"
                alt="${cottage.name}"
                loading="lazy"
            >

            <div class="house-info">

                <span class="rent-label">
                    IJARAGA
                </span>

                <h3>${cottage.name}</h3>

                <p class="house-location">
                    📍 ${cottage.location}
                </p>

                <p class="rent-price">
                    ${cottage.price}
                </p>

                <button
                    class="rent-btn"
                    onclick="rentCottage(${cottage.id})"
                >
                    Ijaraga olish
                </button>

            </div>
        </div>
    `;
});


/* =====================================
   LOGIN SYSTEM - DEMONSTRATION
===================================== */

let registerMode = false;

let pendingAction = null;
let pendingCottage = null;

function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
}

function isLoggedIn() {
    return sessionStorage.getItem("customerLoggedIn") === "true";
}

function switchMode() {

    registerMode = !registerMode;

    document.getElementById("authTitle").innerText =
        registerMode ? "Ro'yxatdan o'tish" : "Tizimga kirish";

    document.getElementById("authDescription").innerText =
        registerMode ? "Yangi hisob yarating" : "Hisobingizga kiring";

    document.getElementById("authSubmit").innerText =
        registerMode ? "Ro'yxatdan o'tish" : "Kirish";

    document.querySelector(".name-field").style.display =
        registerMode ? "block" : "none";

    document.querySelector(".name-field").required =
        registerMode;

    document.getElementById("switchAuth").innerHTML =
        registerMode
        ? 'Hisobingiz bormi? <span onclick="switchMode()">Kirish</span>'
        : 'Hisobingiz yo\'qmi? <span onclick="switchMode()">Ro\'yxatdan o\'tish</span>';

    document.getElementById("authMessage").innerText = "";
}


/* =====================================
   LOGIN / REGISTER FORM
===================================== */

document.getElementById("authForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const name = document.getElementById("customerName").value.trim();

    if (!email || password.length < 6) {

        document.getElementById("authMessage").innerText =
            "Ma'lumotlarni to'g'ri kiriting.";

        return;
    }

    if (registerMode && !name) {

        document.getElementById("authMessage").innerText =
            "Iltimos, ismingizni kiriting.";

        return;
    }

    // Demo login only. Not a real secure authentication system.
    sessionStorage.setItem("customerLoggedIn", "true");
    sessionStorage.setItem("customerEmail", email);
    sessionStorage.setItem("customerName", name || email);

    closeModal();

    alert(
        registerMode
        ? "Ro'yxatdan o'tish namoyish rejimida bajarildi!"
        : "Tizimga muvaffaqiyatli kirdingiz!"
    );

    registerMode = false;

    document.getElementById("authForm").reset();

    document.querySelector(".name-field").style.display = "none";

    document.getElementById("authTitle").innerText = "Tizimga kirish";

    if (pendingAction === "house" && pendingCottage !== null) {

        const id = pendingCottage;

        pendingAction = null;
        pendingCottage = null;

        showDetails(id);

    } else if (pendingAction === "rental" && pendingCottage !== null) {

        const id = pendingCottage;

        pendingAction = null;
        pendingCottage = null;

        showRentalDetails(id);

    }

});


/* =====================================
   SHOW HOUSE DETAILS
===================================== */

function showDetails(id) {

    if (!isLoggedIn()) {

        pendingAction = "house";
        pendingCottage = id;

        openLogin();

        alert("Uy tafsilotlarini ko'rish uchun avval tizimga kiring!");

        return;
    }

    const house = houses.find(item => item.id === id);

    if (!house) return;

    document.getElementById("detailsInformation").innerHTML = `

        <h2>${house.name}</h2>

        <img
            src="${house.image}"
            class="details-photo"
            alt="${house.name}"
        >

        <div class="detail-row">
            <strong>Boshlang'ich narx:</strong>
            ${house.startingPrice}
        </div>

        <div class="detail-row">
            <strong>Yakuniy narx:</strong>
            ${house.finalPrice}
        </div>

        <div class="detail-row">
            <strong>Manzil:</strong>
            ${house.location}
        </div>

        <div class="detail-row">
            <strong>Umumiy xonalar:</strong>
            ${house.rooms} ta
        </div>

        <div class="detail-row">
            <strong>Yotoqxonalar:</strong>
            ${house.bedrooms} ta
        </div>

        <div class="detail-row">
            <strong>Mehmonxonalar:</strong>
            ${house.livingRoom} ta
        </div>

        <div class="detail-row">
            <strong>Oshxona:</strong>
            ${house.kitchen} ta
        </div>

        <div class="detail-row">
            <strong>Hammom:</strong>
            ${house.bathrooms} ta
        </div>

        <div class="detail-row">
            <strong>Umumiy maydon:</strong>
            ${house.area} m²
        </div>

        <div class="details-description">
            <strong>Uy haqida:</strong><br><br>
            ${house.description}
        </div>

    `;

    document.getElementById("detailsModal").style.display = "flex";
}


/* =====================================
   RENTAL BUTTON
===================================== */

function rentCottage(id) {

    if (!isLoggedIn()) {

        pendingAction = "rental";
        pendingCottage = id;

        openLogin();

        alert("Kottejni ijaraga olish uchun avval tizimga kiring!");

        return;
    }

    showRentalDetails(id);
}


/* =====================================
   SHOW RENTAL DETAILS AND REQUEST FORM
===================================== */

function showRentalDetails(id) {

    const cottage = rentals.find(item => item.id === id);

    if (!cottage) return;

    document.getElementById("detailsInformation").innerHTML = `

        <h2>${cottage.name}</h2>

        <img
            src="${cottage.image}"
            class="details-photo"
            alt="${cottage.name}"
        >

        <div class="detail-row">
            <strong>Ijara narxi:</strong>
            ${cottage.price}
        </div>

        <div class="detail-row">
            <strong>Manzil:</strong>
            ${cottage.location}
        </div>

        <div class="detail-row">
            <strong>Umumiy xonalar:</strong>
            ${cottage.rooms} ta
        </div>

        <div class="detail-row">
            <strong>Yotoqxonalar:</strong>
            ${cottage.bedrooms} ta
        </div>

        <div class="detail-row">
            <strong>Hammom:</strong>
            ${cottage.bathrooms} ta
        </div>

        <div class="detail-row">
            <strong>Maydon:</strong>
            ${cottage.area} m²
        </div>

        <div class="details-description">
            <strong>Kottej haqida:</strong><br><br>
            ${cottage.description}
        </div>

        <form class="rent-form" onsubmit="submitRentalRequest(event, ${cottage.id})">

            <h3>Ijaraga olish uchun so'rov</h3>

            <input
                type="text"
                id="rentCustomerName"
                placeholder="Ismingiz"
                value="${sessionStorage.getItem("customerName") || ""}"
                required
            >

            <input
                type="tel"
                id="rentPhone"
                placeholder="Telefon raqamingiz"
                required
            >

            <label for="rentDate">Boshlanish sanasi:</label>

            <input
                type="date"
                id="rentDate"
                min="${new Date().toISOString().split("T")[0]}"
                required
            >

            <button type="submit">
                Ijara so'rovini yuborish
            </button>

        </form>

    `;

    document.getElementById("detailsModal").style.display = "flex";
}





function submitRentalRequest(event, cottageId) {

    event.preventDefault();

    if (!isLoggedIn()) {
        alert("Avval tizimga kiring.");
        closeDetails();
        openLogin();
        return;
    }

    const cottage = rentals.find(item => item.id === cottageId);

    const name = document.getElementById("rentCustomerName").value.trim();
    const phone = document.getElementById("rentPhone").value.trim();
    const date = document.getElementById("rentDate").value;

    if (!name || !phone || !date) {
        alert("Barcha ma'lumotlarni kiriting.");
        return;
    }

    const requests = JSON.parse(
        localStorage.getItem("rentalRequests") || "[]"
    );

    requests.push({
        cottage: cottage.name,
        location: cottage.location,
        customerName: name,
        phone: phone,
        date: date,
        email: sessionStorage.getItem("customerEmail"),
        createdAt: new Date().toISOString()
    });

    localStorage.setItem(
        "rentalRequests",
        JSON.stringify(requests)
    );

    closeDetails();

    alert(
        "Ijara so'rovingiz saqlandi! Kompaniya siz bilan bog'lanishi kerak."
    );
}


/* =====================================
   CLOSE DETAILS
===================================== */

function closeDetails() {
    document.getElementById("detailsModal").style.display = "none";
}


/* =====================================
   CLOSE MODALS OUTSIDE
===================================== */

window.addEventListener("click", function(e) {

    if (e.target.id === "loginModal") {
        closeModal();
    }

    if (e.target.id === "detailsModal") {
        closeDetails();
    }

});



