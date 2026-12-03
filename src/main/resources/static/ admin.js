
// admin.js

let allBookings = [];

document.addEventListener("DOMContentLoaded", function () {

    loadBuses();
    loadDashboardStats();
    loadBookings();

    const form = document.getElementById("addBusForm");

    if (form) {
        form.addEventListener("submit", async function (e) {
            e.preventDefault();

            const busData = getBusFormData();

            if (!validateBusData(busData)) {
                return;
            }

            try {
                const response = await fetch("/api/v1/buses", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(busData)
                });

                if (!response.ok) {
                    const error = await response.text();
                    alert("Failed to add bus: " + error);
                    return;
                }

                alert("Bus added successfully!");
                form.reset();

                loadBuses();
                loadDashboardStats();

            } catch (error) {
                console.error(error);
                alert("Error adding bus.");
            }
        });
    }
});


// ===============================
// BUS FORM DATA
// ===============================

function getBusFormData() {
    return {
        busNumber: document.getElementById("busNumber").value.trim(),
        busType: document.getElementById("busType").value,
        source: document.getElementById("source").value.trim(),
        destination: document.getElementById("destination").value.trim(),
        travelDate: document.getElementById("travelDate").value,
        totalSeats: Number(document.getElementById("totalSeats").value),
        departureTime: document.getElementById("departureTime").value,
        arrivalTime: document.getElementById("arrivalTime").value,
        normalFare: Number(document.getElementById("normalFare").value),
        premiumFare: Number(document.getElementById("premiumFare").value),
        sleeperFare: Number(document.getElementById("sleeperFare").value)
    };
}


// ===============================
// BUS VALIDATION
// ===============================

function validateBusData(bus) {

    if (!bus.busNumber || !bus.source || !bus.destination) {
        alert("Please fill all required fields.");
        return false;
    }

    if (bus.source.toLowerCase() === bus.destination.toLowerCase()) {
        alert("Source and destination cannot be the same.");
        return false;
    }

    if (bus.totalSeats <= 0) {
        alert("Total seats must be greater than zero.");
        return false;
    }

    if (bus.normalFare < 0 || bus.premiumFare < 0 || bus.sleeperFare < 0) {
        alert("Fare cannot be negative.");
        return false;
    }

    return true;
}


// ===============================
// LOAD BUSES
// ===============================

async function loadBuses() {

    const tbody = document.getElementById("busTableBody");

    if (!tbody) return;

    try {

        const response = await fetch("/api/v1/buses");

        if (!response.ok) {
            throw new Error("Failed to load buses");
        }

        const buses = await response.json();

        tbody.innerHTML = "";

        buses.forEach(bus => {

            tbody.innerHTML += `
                <tr>
                    <td>${bus.busId ?? bus.id ?? ""}</td>
                    <td>${bus.busNumber ?? ""}</td>
                    <td>${bus.busType ?? ""}</td>
                    <td>${bus.source ?? ""}</td>
                    <td>${bus.destination ?? ""}</td>
                    <td>${bus.travelDate ?? ""}</td>
                    <td>${bus.departureTime ?? ""}</td>
                    <td>${bus.arrivalTime ?? ""}</td>
                    <td>${bus.totalSeats ?? ""}</td>
                    <td>${bus.normalFare ?? ""}</td>
                    <td>${bus.premiumFare ?? ""}</td>
                    <td>${bus.sleeperFare ?? ""}</td>
                    <td>
                        <button onclick="editBus(${bus.busId ?? bus.id})">Edit</button>
                        <button onclick="deleteBus(${bus.busId ?? bus.id})">Delete</button>
                    </td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Bus loading error:", error);
        tbody.innerHTML = `
            <tr>
                <td colspan="13">Unable to load buses.</td>
            </tr>
        `;
    }
}


// ===============================
// EDIT BUS
// ===============================

async function editBus(busId) {

    try {

        const response = await fetch(`/api/v1/buses/${busId}`);

        if (!response.ok) {
            alert("Unable to fetch bus details.");
            return;
        }

        const bus = await response.json();

        const busNumber = prompt("Enter Bus Number:", bus.busNumber);
        if (busNumber === null) return;

        const source = prompt("Enter Source:", bus.source);
        if (source === null) return;

        const destination = prompt("Enter Destination:", bus.destination);
        if (destination === null) return;

        const totalSeats = prompt("Enter Total Seats:", bus.totalSeats);
        if (totalSeats === null) return;

        const normalFare = prompt("Enter Normal Fare:", bus.normalFare);
        if (normalFare === null) return;

        const premiumFare = prompt("Enter Premium Fare:", bus.premiumFare);
        if (premiumFare === null) return;

        const sleeperFare = prompt("Enter Sleeper Fare:", bus.sleeperFare);
        if (sleeperFare === null) return;

        const updatedBus = {
            ...bus,
            busNumber,
            source,
            destination,
            totalSeats: Number(totalSeats),
            normalFare: Number(normalFare),
            premiumFare: Number(premiumFare),
            sleeperFare: Number(sleeperFare)
        };

        const updateResponse = await fetch(`/api/v1/buses/${busId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedBus)
        });

        if (updateResponse.ok) {
            alert("Bus updated successfully!");
            loadBuses();
        } else {
            alert("Failed to update bus.");
        }

    } catch (error) {
        console.error(error);
        alert("Error updating bus.");
    }
}


// ===============================
// DELETE BUS
// ===============================

async function deleteBus(busId) {

    if (!confirm("Are you sure you want to delete this bus?")) {
        return;
    }

    try {

        const response = await fetch(`/api/v1/buses/${busId}`, {
            method: "DELETE"
        });

        if (response.ok || response.status === 204) {
            alert("Bus deleted successfully!");
            loadBuses();
            loadDashboardStats();
        } else {
            alert("Failed to delete bus.");
        }

    } catch (error) {
        console.error(error);
        alert("Error deleting bus.");
    }
}


// ===============================
// DASHBOARD STATISTICS
// ===============================

async function loadDashboardStats() {

    try {

        const response = await fetch("/api/v1/bus-bookings/dashboard-stats");

        if (!response.ok) return;

        const stats = await response.json();

        const totalBuses = document.getElementById("totalBuses");
        const totalBookings = document.getElementById("totalBookings");
        const todaysBookings = document.getElementById("todaysBookings");

        if (totalBuses) {
            totalBuses.textContent = stats.totalBuses ?? 0;
        }

        if (totalBookings) {
            totalBookings.textContent = stats.totalBookings ?? 0;
        }

        if (todaysBookings) {
            todaysBookings.textContent = stats.todaysBookings ?? 0;
        }

    } catch (error) {
        console.error("Dashboard statistics error:", error);
    }
}


// ===============================
// LOAD BOOKINGS
// ===============================

async function loadBookings() {

    const tbody = document.getElementById("bookingsTableBody");

    if (!tbody) return;

    try {

        const response = await fetch("/api/v1/bus-bookings");

        if (!response.ok) {
            throw new Error("Failed to load bookings");
        }

        const bookings = await response.json();

        allBookings = bookings;

        renderBookingRows(allBookings);

    } catch (error) {

        console.error("Booking loading error:", error);

        tbody.innerHTML = `
            <tr>
                <td colspan="11">Unable to load bookings.</td>
            </tr>
        `;
    }
}


// ===============================
// RENDER BOOKINGS
// ===============================

function renderBookingRows(bookings) {

    const tbody = document.getElementById("bookingsTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (!bookings || bookings.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="11">No bookings found.</td>
            </tr>
        `;

        return;
    }

    bookings.forEach(booking => {

        const bookingId = booking.bookingId ?? booking.id;

        tbody.innerHTML += `
            <tr>
                <td>${bookingId ?? ""}</td>
                <td>${booking.passengerName ?? ""}</td>
                <td>${booking.busNumber ?? ""}</td>
                <td>${booking.source ?? ""} - ${booking.destination ?? ""}</td>
                <td>${booking.travelDate ?? ""}</td>
                <td>${booking.seatNumber ?? ""}</td>
                <td>${booking.seatType ?? ""}</td>
                <td>${booking.berthPosition ?? "-"}</td>
                <td>${booking.ticketFare ?? booking.fare ?? ""}</td>
                <td>${booking.bookingStatus ?? booking.status ?? ""}</td>
                <td>
                    <button onclick="editBooking(${bookingId})">Edit</button>
                    ${
                        (booking.bookingStatus ?? booking.status) === "CONFIRMED"
                        ? `<button onclick="cancelBooking(${bookingId})">Cancel</button>`
                        : ""
                    }
                </td>
            </tr>
        `;
    });
}


// ===============================
// EDIT BOOKING
// ===============================

async function editBooking(bookingId) {

    try {

        const response = await fetch(`/api/v1/bus-bookings/${bookingId}`);

        if (!response.ok) {
            alert("Unable to fetch booking details.");
            return;
        }

        const booking = await response.json();

        const passengerName = prompt("Enter Passenger Name:", booking.passengerName);
        if (passengerName === null) return;

        const seatNumber = prompt("Enter Seat Number:", booking.seatNumber);
        if (seatNumber === null) return;

        const ticketFare = prompt("Enter Ticket Fare:", booking.ticketFare ?? booking.fare);
        if (ticketFare === null) return;

        const updatedBooking = {
            ...booking,
            passengerName: passengerName.trim(),
            seatNumber: Number(seatNumber),
            ticketFare: Number(ticketFare)
        };

        const updateResponse = await fetch(`/api/v1/bus-bookings/${bookingId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedBooking)
        });

        if (updateResponse.ok) {

            alert("Booking updated successfully!");

            await loadBookings();
            await loadDashboardStats();

        } else {

            const error = await updateResponse.text();
            alert("Failed to update booking: " + error);
        }

    } catch (error) {

        console.error(error);
        alert("Error updating booking.");
    }
}


// ===============================
// CANCEL BOOKING
// ===============================

async function cancelBooking(bookingId) {

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    try {

        const response = await fetch(`/api/v1/bus-bookings/${bookingId}`, {
            method: "DELETE"
        });

        if (response.ok || response.status === 204) {

            alert("Booking cancelled successfully!");

            await loadBookings();
            await loadDashboardStats();

        } else {

            const error = await response.text();
            alert("Failed to cancel booking: " + error);
        }

    } catch (error) {

        console.error(error);
        alert("Error cancelling booking.");
    }
}


// ===============================
// BOOKING FILTERS
// ===============================

function filterBookings() {

    const source = (document.getElementById("filterSource")?.value || "")
        .trim()
        .toLowerCase();

    const destination = (document.getElementById("filterDestination")?.value || "")
        .trim()
        .toLowerCase();

    const travelDate = document.getElementById("filterTravelDate")?.value || "";

    const passenger = (document.getElementById("filterPassenger")?.value || "")
        .trim()
        .toLowerCase();

    const filteredBookings = allBookings.filter(booking => {

        const bookingSource = (booking.source || "").toLowerCase();
        const bookingDestination = (booking.destination || "").toLowerCase();
        const bookingPassenger = (booking.passengerName || "").toLowerCase();
        const bookingDate = booking.travelDate || "";

        return (
            (!source || bookingSource.includes(source)) &&
            (!destination || bookingDestination.includes(destination)) &&
            (!travelDate || bookingDate === travelDate) &&
            (!passenger || bookingPassenger.includes(passenger))
        );
    });

    renderBookingRows(filteredBookings);
}


// ===============================
// RESET BOOKING FILTERS
// ===============================

function resetBookingFilters() {

    const source = document.getElementById("filterSource");
    const destination = document.getElementById("filterDestination");
    const travelDate = document.getElementById("filterTravelDate");
    const passenger = document.getElementById("filterPassenger");

    if (source) source.value = "";
    if (destination) destination.value = "";
    if (travelDate) travelDate.value = "";
    if (passenger) passenger.value = "";

    renderBookingRows(allBookings);
}
