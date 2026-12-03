
// ==========================================
// BUSGO - BUS SEARCH AND SEAT BOOKING
// DATABASE-BASED SEAT AVAILABILITY
// ==========================================

let currentBus = null;
let currentSeatType = "NORMAL";
let currentBerth = "LOWER";
let selectedSeats = [];


// ==========================================
// 1. INITIALIZE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const searchForm = document.getElementById("searchForm");

    if (searchForm) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();
            searchBuses();
        });
    }

    const dateInput = document.getElementById("travelDate");

    if (dateInput) {
        const today = new Date();

        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localDate;
    }
});


// ==========================================
// 2. SEARCH BUSES
// ==========================================

async function searchBuses() {

    const source = document.getElementById("source").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const travelDate = document.getElementById("travelDate").value;

    const resultsMessage = document.getElementById("resultsMessage");
    const busResults = document.getElementById("busResults");
    const searchButton = document.getElementById("searchButton");

    if (!source || !destination || !travelDate) {
        alert("Please enter all journey details.");
        return;
    }

    if (source.toLowerCase() === destination.toLowerCase()) {
        alert("Source and destination cannot be the same.");
        return;
    }

    resultsMessage.textContent = "Searching for available buses...";
    busResults.innerHTML = "";

    const oldSeatSection = document.getElementById("seatSelectionSection");

    if (oldSeatSection) {
        oldSeatSection.remove();
    }

    searchButton.disabled = true;
    searchButton.textContent = "Searching...";

    try {

        const url =
            `/api/v1/buses/search?source=${encodeURIComponent(source)}` +
            `&destination=${encodeURIComponent(destination)}` +
            `&travelDate=${encodeURIComponent(travelDate)}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Unable to search buses.");
        }

        const buses = await response.json();

        if (!Array.isArray(buses) || buses.length === 0) {

            resultsMessage.textContent =
                "No buses found for this journey. Try another date or route.";

            return;
        }

        resultsMessage.textContent =
            `${buses.length} bus(es) found for your journey.`;

        buses.forEach(function (bus) {
            displayBus(bus);
        });

    } catch (error) {

        console.error("Search Error:", error);

        resultsMessage.textContent =
            "Unable to connect to the server. Please try again.";

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "Search Buses →";
    }
}


// ==========================================
// 3. DISPLAY BUS CARDS
// ==========================================

function displayBus(bus) {

    const busResults = document.getElementById("busResults");

    const card = document.createElement("div");
    card.className = "bus-card";

    const heading = document.createElement("h3");
    heading.textContent = bus.busNumber || "Bus";

    card.appendChild(heading);

    const details = [
        `Route: ${bus.source} → ${bus.destination}`,
        `Travel Date: ${bus.travelDate}`,
        `Departure: ${bus.departureTime}`,
        `Arrival: ${bus.arrivalTime}`,
        `Bus Type: ${bus.busType}`,
        `Normal Fare: ₹${bus.normalFare}`,
        `Premium Fare: ₹${bus.premiumFare}`,
        `Sleeper Fare: ₹${bus.sleeperFare}`,
        `Total Seats: ${bus.totalSeats}`
    ];

    details.forEach(function (detail) {

        const paragraph = document.createElement("p");
        paragraph.textContent = detail;

        card.appendChild(paragraph);
    });

    const button = document.createElement("button");

    button.className = "view-seats-button";
    button.textContent = "View Seats →";

    button.addEventListener("click", function () {
        openSeatSelection(bus);
    });

    card.appendChild(button);
    busResults.appendChild(card);
}


// ==========================================
// 4. OPEN SEAT SELECTION
// ==========================================

function openSeatSelection(bus) {

    currentBus = bus;

    currentSeatType = "NORMAL";
    currentBerth = "LOWER";

    selectedSeats = [];

    const passengerSection =
        document.getElementById("passengerSection");

    if (passengerSection) {
        passengerSection.innerHTML = "";
    }

    renderSeatSelection();
}


// ==========================================
// 5. CHECK SEAT AVAILABILITY FROM DATABASE
// ==========================================

async function checkSeatAvailability(seatNumber) {

    const params = new URLSearchParams({

        busNumber: currentBus.busNumber,

        travelDate: currentBus.travelDate,

        seatNumber: seatNumber,

        seatType: currentSeatType
    });

    if (currentSeatType === "SLEEPER") {
        params.append("berthPosition", currentBerth);
    }

    const response = await fetch(
        `/api/v1/bus-bookings/availability?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error(
            `Unable to check availability for seat ${seatNumber}.`
        );
    }

    const result = await response.text();

    return result.trim() === "Seat is AVAILABLE.";
}


// ==========================================
// 6. RENDER SEAT SELECTION
// ==========================================

async function renderSeatSelection() {

    let section = document.getElementById("seatSelectionSection");

    if (!section) {

        section = document.createElement("section");

        section.id = "seatSelectionSection";
        section.className = "seat-selection-section";

        const resultsSection =
            document.getElementById("resultsSection");

        resultsSection.appendChild(section);
    }

    section.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Choose Your Seats";

    section.appendChild(heading);

    const busInfo = document.createElement("p");

    busInfo.textContent =
        `${currentBus.busNumber} | ${currentBus.source} → ${currentBus.destination}`;

    section.appendChild(busInfo);


    // Seat type buttons

    const tabs = document.createElement("div");
    tabs.className = "seat-type-tabs";

    ["NORMAL", "PREMIUM", "SLEEPER"].forEach(function (type) {

        const button = document.createElement("button");

        button.textContent = type;

        button.className =
            currentSeatType === type ? "active-seat-tab" : "";

        button.addEventListener("click", function () {

            currentSeatType = type;

            selectedSeats = [];

            renderSeatSelection();
        });

        tabs.appendChild(button);
    });

    section.appendChild(tabs);


    // Sleeper berth options

    if (currentSeatType === "SLEEPER") {

        const berthOptions = document.createElement("div");

        berthOptions.className = "berth-options";

        ["LOWER", "UPPER"].forEach(function (berth) {

            const button = document.createElement("button");

            button.textContent = berth;

            button.className =
                currentBerth === berth ? "active-seat-tab" : "";

            button.addEventListener("click", function () {

                currentBerth = berth;

                selectedSeats = [];

                renderSeatSelection();
            });

            berthOptions.appendChild(button);
        });

        section.appendChild(berthOptions);
    }


    // Loading message

    const loadingMessage = document.createElement("p");

    loadingMessage.textContent =
        "Checking seat availability from database...";

    loadingMessage.id = "seatLoadingMessage";

    section.appendChild(loadingMessage);


    // Get total seats

    const totalSeats = Math.max(
        1,
        Number(currentBus.totalSeats) || 50
    );

    const seatLimit = Math.min(totalSeats, 50);


    // Fetch availability for all seats

    let availability;

    try {

        const requests = [];

        for (let i = 1; i <= seatLimit; i++) {
            requests.push(checkSeatAvailability(i));
        }

        availability = await Promise.all(requests);

    } catch (error) {

        console.error("Availability Error:", error);

        loadingMessage.textContent =
            "Unable to check seats. Please try again.";

        return;
    }

    loadingMessage.remove();


    // Driver area

    const busLayout = document.createElement("div");

    busLayout.className = "bus-layout";

    const driver = document.createElement("div");

    driver.className = "driver-area";
    driver.textContent = "🚍 DRIVER";

    busLayout.appendChild(driver);


    // Seat grid

    const grid = document.createElement("div");

    grid.className = "seat-grid";

    for (let i = 1; i <= seatLimit; i++) {

        const seat = document.createElement("button");

        seat.className = "seat";
        seat.textContent = i;
        seat.type = "button";

        const seatKey =
            currentSeatType + "-" + currentBerth + "-" + i;

        const isAvailable = availability[i - 1];

        if (!isAvailable) {

            seat.className = "seat booked-seat";

            seat.disabled = true;

            seat.title = "Already booked";

        } else {

            seat.className = "seat available-seat";

            seat.title = "Available";

            if (selectedSeats.includes(seatKey)) {

                seat.className = "seat selected-seat";
            }

            seat.addEventListener("click", function () {

                if (selectedSeats.includes(seatKey)) {

                    selectedSeats = selectedSeats.filter(
                        function (item) {
                            return item !== seatKey;
                        }
                    );

                } else {

                    selectedSeats.push(seatKey);
                }

                renderSeatSelection();
            });
        }

        grid.appendChild(seat);


        // Insert aisle after every two seats

        if (i % 4 === 2 && i < seatLimit) {

            const aisle = document.createElement("div");

            aisle.className = "seat-aisle";

            grid.appendChild(aisle);
        }
    }

    busLayout.appendChild(grid);

    section.appendChild(busLayout);


    // Seat legend

    const legend = document.createElement("div");

    legend.className = "seat-legend";

    legend.innerHTML = `
        <span>🟢 Available</span>
        <span>🔴 Booked</span>
        <span>🔵 Selected</span>
    `;

    section.appendChild(legend);


    // Fare calculation

    const fare = getSeatFare();

    const totalFare = selectedSeats.length * fare;

    const summary = document.createElement("div");

    summary.className = "seat-summary";

    const selectedText = document.createElement("p");

    selectedText.textContent =
        "Selected Seats: " +
        (selectedSeats.length > 0
            ? selectedSeats.map(function (item) {
                return item.split("-")[2];
            }).join(", ")
            : "None");

    const fareText = document.createElement("p");

    fareText.textContent =
        `Fare per seat: ₹${fare}`;

    const totalText = document.createElement("h3");

    totalText.textContent =
        `Total Fare: ₹${totalFare}`;

    summary.appendChild(selectedText);
    summary.appendChild(fareText);
    summary.appendChild(totalText);

    section.appendChild(summary);


    // Continue button

    const continueButton = document.createElement("button");

    continueButton.className = "view-seats-button";

    continueButton.textContent = "Continue to Booking →";

    continueButton.disabled = selectedSeats.length === 0;

    continueButton.addEventListener("click", function () {

        if (selectedSeats.length === 0) {

            alert("Please select at least one seat.");

            return;
        }

        showPassengerForm();
    });

    section.appendChild(continueButton);

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// ==========================================
// 7. GET SEAT FARE
// ==========================================

function getSeatFare() {

    if (currentSeatType === "NORMAL") {
        return Number(currentBus.normalFare) || 0;
    }

    if (currentSeatType === "PREMIUM") {
        return Number(currentBus.premiumFare) || 0;
    }

    if (currentSeatType === "SLEEPER") {
        return Number(currentBus.sleeperFare) || 0;
    }

    return 0;
}


// ==========================================
// 8. PASSENGER DETAILS FORM
// ==========================================

function showPassengerForm() {

    let formSection = document.getElementById("passengerSection");

    if (!formSection) {

        formSection = document.createElement("section");

        formSection.id = "passengerSection";

        formSection.className = "seat-selection-section";

        document.body.appendChild(formSection);
    }

    formSection.innerHTML = "";

    const heading = document.createElement("h2");

    heading.textContent = "Passenger Details";

    formSection.appendChild(heading);


    const totalFare = selectedSeats.length * getSeatFare();

    const seatNumbers = selectedSeats.map(function (item) {
        return item.split("-")[2];
    });

    const summary = document.createElement("p");

    summary.textContent =
        `Bus: ${currentBus.busNumber} | Seats: ${seatNumbers.join(", ")} | Total: ₹${totalFare}`;

    formSection.appendChild(summary);


    // Passenger form

    const form = document.createElement("form");

    form.id = "passengerForm";

    const fields = [

        {
            id: "passengerName",
            label: "Passenger Name",
            type: "text",
            placeholder: "Enter full name"
        },

        {
            id: "passengerAge",
            label: "Age",
            type: "number",
            placeholder: "Enter age"
        },

        {
            id: "passengerMobile",
            label: "Mobile Number",
            type: "tel",
            placeholder: "Enter mobile number"
        },

        {
            id: "passengerEmail",
            label: "Email Address",
            type: "email",
            placeholder: "Enter email address"
        }
    ];

    fields.forEach(function (field) {

        const group = document.createElement("div");

        group.className = "form-group";

        const label = document.createElement("label");

        label.textContent = field.label;

        label.htmlFor = field.id;

        const input = document.createElement("input");

        input.type = field.type;

        input.id = field.id;

        input.placeholder = field.placeholder;

        input.required = true;

        if (field.id === "passengerAge") {

            input.min = "1";
            input.max = "120";
        }

        if (field.id === "passengerMobile") {

            input.maxLength = 10;
            input.pattern = "[0-9]{10}";
        }

        group.appendChild(label);

        group.appendChild(input);

        form.appendChild(group);
    });


    // Gender

    const genderGroup = document.createElement("div");

    genderGroup.className = "form-group";

    const genderLabel = document.createElement("label");

    genderLabel.textContent = "Gender";

    genderLabel.htmlFor = "passengerGender";

    const gender = document.createElement("select");

    gender.id = "passengerGender";

    gender.required = true;

    gender.innerHTML = `
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
    `;

    genderGroup.appendChild(genderLabel);

    genderGroup.appendChild(gender);

    form.appendChild(genderGroup);


    // Confirm button

    const confirmButton = document.createElement("button");

    confirmButton.type = "submit";

    confirmButton.className = "view-seats-button";

    confirmButton.textContent = "Confirm Passenger Details";

    form.appendChild(confirmButton);


    // ======================================
    // 9. CONNECT TO BOOKING API
    // ======================================

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        const passengerName =
            document.getElementById("passengerName").value.trim();

        const passengerAge =
            document.getElementById("passengerAge").value;

        const passengerMobile =
            document.getElementById("passengerMobile").value.trim();

        const passengerEmail =
            document.getElementById("passengerEmail").value.trim();

        const passengerGender =
            document.getElementById("passengerGender").value;


        if (
            !passengerName ||
            !passengerAge ||
            !passengerMobile ||
            !passengerEmail ||
            !passengerGender
        ) {

            alert("Please fill in all passenger details.");

            return;
        }

        if (!/^[0-9]{10}$/.test(passengerMobile)) {

            alert("Please enter a valid 10-digit mobile number.");

            return;
        }

        if (selectedSeats.length === 0) {

            alert("Please select at least one seat.");

            return;
        }


        confirmButton.disabled = true;

        confirmButton.textContent = "Saving Booking...";

        const savedBookings = [];

        try {

            // Check availability again before booking

            for (const selectedSeat of selectedSeats) {

                const seatNumber = Number(
                    selectedSeat.split("-")[2]
                );

                const available =
                    await checkSeatAvailability(seatNumber);

                if (!available) {

                    throw new Error(
                        `Seat ${seatNumber} has just been booked. Please select another seat.`
                    );
                }
            }


            // Create one booking for each selected seat

            for (const selectedSeat of selectedSeats) {

                const seatNumber = Number(
                    selectedSeat.split("-")[2]
                );

                const bookingData = {

                    passengerName: passengerName,

                    busNumber: currentBus.busNumber,

                    source: currentBus.source,

                    destination: currentBus.destination,

                    travelDate: currentBus.travelDate,

                    seatNumber: seatNumber,

                    ticketFare: getSeatFare(),

                    seatType: currentSeatType,

                    berthPosition:
                        currentSeatType === "SLEEPER"
                            ? currentBerth
                            : null,

                    bookingStatus: "CONFIRMED"
                };


                const response = await fetch(
                    "/api/v1/bus-bookings",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type": "application/json"
                        },

                        body: JSON.stringify(bookingData)
                    }
                );

                if (!response.ok) {

                    const errorMessage = await response.text();

                    throw new Error(
                        "Booking failed for seat " +
                        seatNumber + ". " + errorMessage
                    );
                }

                const savedBooking = await response.json();

                savedBookings.push(savedBooking);
            }


            // Booking successful

            confirmButton.textContent = "Booking Saved!";

            alert(

                "Booking Successful! 🎉\n\n" +

                "Passenger: " + passengerName +

                "\nBus: " + currentBus.busNumber +

                "\nSeats: " +

                savedBookings.map(function (booking) {
                    return booking.seatNumber;
                }).join(", ") +

                "\nBooking IDs: " +

                savedBookings.map(function (booking) {
                    return booking.bookingId;
                }).join(", ") +

                "\nTotal Fare: ₹" +

                (savedBookings.length * getSeatFare()) +

                "\n\nYour journey begins with us. Have a safe and happy journey!"
            );


            // Refresh seat layout after booking

            selectedSeats = [];

            await renderSeatSelection();

        } catch (error) {

            console.error("Booking Error:", error);

            alert(
                error.message +
                "\n\nPlease check your booking records before retrying."
            );

            confirmButton.disabled = false;

            confirmButton.textContent =
                "Confirm Passenger Details";
        }
    });

    formSection.appendChild(form);

    formSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
