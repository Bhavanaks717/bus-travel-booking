
# BusGo - Bus Travel Booking System

## Project Overview

BusGo is a web-based bus travel booking system developed using Spring Boot, Java, MySQL, HTML, CSS and JavaScript.

The system allows passengers to search for available buses, view bus details, select seats and book tickets. It also provides an admin dashboard to manage buses and bookings.

## Technologies Used

- Java 21
- Spring Boot
- Spring Data JPA
- MySQL
- HTML5
- CSS3
- JavaScript
- REST API
- Maven

## Features

### Passenger Module
- Search buses based on source, destination and travel date.
- View available buses.
- Select seats.
- Choose seat types.
- Select sleeper berth positions.
- Book bus tickets.
- View booking details.

### Admin Module
- Admin dashboard.
- View total buses.
- View total bookings.
- View today's bookings.
- Add new buses.
- View bus details.
- Update bus information.
- Delete buses.
- View passenger bookings.
- Edit booking details.
- Cancel bookings.

### Booking Management
- Passenger information management.
- Seat selection.
- Seat type selection.
- Fare calculation.
- Booking status management.
- Sleeper upper and lower berth selection.
- Seat availability checking.

### Reports and Filters
- Filter bookings by source.
- Filter bookings by destination.
- Filter bookings by travel date.
- Filter bookings by passenger name.

## REST API Endpoints

### Bus APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/buses` | Get all buses |
| POST | `/api/v1/buses` | Add a bus |
| PUT | `/api/v1/buses/{busId}` | Update a bus |
| DELETE | `/api/v1/buses/{busId}` | Delete a bus |
| GET | `/api/v1/buses/search` | Search buses |

### Booking APIs

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/bus-bookings` | Create a booking |
| GET | `/api/v1/bus-bookings` | Get all bookings |
| GET | `/api/v1/bus-bookings/{id}` | Get booking by ID |
| PUT | `/api/v1/bus-bookings/{id}` | Update booking |
| DELETE | `/api/v1/bus-bookings/{id}` | Cancel or delete booking |

### Additional APIs

- Dashboard statistics
- Route-based booking reports
- Date-based booking reports
- Passenger-based booking reports
- Seat availability
- Sleeper upgrade

## Database

The project uses MySQL as its database.

Database name:

`bus_travel_db`

Main tables:

- `buses`
- `bus_bookings`

The application uses Spring Data JPA for database operations and automatic ID generation.

## Project Structure

```text
bus-travel-booking
|
+-- src
|   +-- main
|       +-- java
|       |   +-- controller
|       |   +-- entity
|       |   +-- repository
|       |   +-- service
|       |
|       +-- resources
|           +-- static
|           |   +-- index.html
|           |   +-- admin.html
|           |   +-- admin.js
|           |
|           +-- application.properties
|
+-- pom.xml
+-- README.md
```

## Installation and Setup

### Prerequisites

- Java 21
- MySQL Server
- Eclipse IDE
- Maven

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/bus-travel-booking.git
```

### Step 2: Create the Database

Open MySQL and execute:

```sql
CREATE DATABASE bus_travel_db;
```

### Step 3: Configure Database

Update `application.properties` with your MySQL username and password.

### Step 4: Run the Application

Run the main Spring Boot application.

### Step 5: Open the Application

Passenger page:

http://localhost:8080/index.html

Admin page:

http://localhost:8080/admin.html

## Validation

The application includes validations for:

- Required passenger information.
- Source and destination must be different.
- Valid seat number.
- Valid fare.
- Travel date validation.
- Seat availability.
- Preventing duplicate seat bookings.

## Future Enhancements

- Admin authentication.
- Online payment integration.
- Email ticket confirmation.
- Booking history for passengers.
- Improved responsive design.
- PDF ticket generation.

## Developed As

Academic project - Bus Travel Booking System.

<img width="1777" height="832" alt="Screenshot 2026-12-01 110307" src="https://github.com/user-attachments/assets/abb260ce-0c1a-4228-9748-6dc2560a876e" />

<img width="1912" height="916" alt="Screenshot 2026-12-01 094233" src="https://github.com/user-attachments/assets/9e6d15f9-22af-4f3d-989e-fab3c7b05612" />

<img width="1662" height="662" alt="Screenshot 2026-12-01 110641" src="https://github.com/user-attachments/assets/8cd8597c-a613-4eac-b924-9a703e5eb754" />

<img width="1745" height="877" alt="Screenshot 2026-12-01 110913" src="https://github.com/user-attachments/assets/30a28005-e5ed-45f6-ae98-c6b69c1eb9a4" />





