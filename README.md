# BusGo – Bus Travel Booking System

## 1. Project Overview

BusGo is a web-based bus travel booking system developed using Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, and JavaScript.

The application helps passengers search for buses, view bus details, select seats, and manage their bookings. It also provides administrative features for managing buses, passenger bookings, and booking information.

## 2. Technologies Used

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- REST APIs
- Maven

## 3. Main Features

### Passenger Features

- Search buses using source, destination, and travel date.
- View available bus details.
- Select available seats.
- Choose different seat types.
- Select upper or lower sleeper berths.
- Enter passenger information.
- Book bus tickets.
- View booking details.

### Admin Features

- View the admin dashboard.
- View total buses.
- View total bookings.
- View today's bookings.
- Add new buses.
- View bus information.
- Update bus details.
- Delete buses.
- View passenger bookings.
- Edit booking information.
- Cancel bookings.

### Booking Management

- Passenger information management.
- Seat selection and management.
- Seat type selection.
- Fare calculation.
- Booking status management.
- Sleeper upper and lower berth selection.
- Seat availability checking.
- Duplicate seat booking prevention.

### Reports and Filters

- Filter bookings by source.
- Filter bookings by destination.
- Filter bookings by travel date.
- Filter bookings by passenger name.
- View booking statistics.

## 4. REST API Endpoints

### Bus APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/buses` | Get all buses |
| POST | `/api/v1/buses` | Add a new bus |
| PUT | `/api/v1/buses/{busId}` | Update bus details |
| DELETE | `/api/v1/buses/{busId}` | Delete a bus |
| GET | `/api/v1/buses/search` | Search for buses |

### Booking APIs

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/bus-bookings` | Create a booking |
| GET | `/api/v1/bus-bookings` | Get all bookings |
| GET | `/api/v1/bus-bookings/{id}` | Get booking by ID |
| PUT | `/api/v1/bus-bookings/{id}` | Update booking details |
| DELETE | `/api/v1/bus-bookings/{id}` | Cancel or delete a booking |

*Note: Confirm the endpoint paths and HTTP methods against the implemented controllers before treating this table as final API documentation.*

## 5. Database

The project documentation currently describes MySQL as the database.

**Database name:** `bus_travel_db`

**Main tables:**
- `buses`
- `bus_bookings`

Spring Data JPA is used to perform database operations through repository interfaces.

### Create the Database

```sql
CREATE DATABASE bus_travel_db;
```

Configure the database connection in `src/main/resources/application.properties` using your database username and password.

## 6. Project Structure

```text
bus-travel-booking/
|
+-- src/
|   +-- main/
|       +-- java/
|       |   +-- com/example/bus_travel_booking/
|       |       +-- controller/
|       |       +-- entity/
|       |       +-- repository/
|       |       +-- service/
|       |
|       +-- resources/
|           +-- static/
|           |   +-- index.html
|           |   +-- style.css
|           |   +-- script.js
|           |   +-- js/
|           |       +-- app.js
|           |
|           +-- application.properties
|
+-- pom.xml
+-- Dockerfile
+-- README.md
```

## 7. Installation and Setup

### Prerequisites

- Java 21
- MySQL Server (if configured as the application database)
- Maven
- Eclipse IDE or another Java IDE
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Bhavanaks717/bus-travel-booking.git
```

### Step 2: Open the Project

Open the cloned project in Eclipse IDE or your preferred Java IDE.

### Step 3: Create the Database

If the application is configured to use MySQL, execute:

```sql
CREATE DATABASE bus_travel_db;
```

### Step 4: Configure the Database

Update `src/main/resources/application.properties` with the correct database URL, username, and password.

### Step 5: Run the Application

Run the main Spring Boot application class, or use:

```bash
mvn spring-boot:run
```

### Step 6: Open the Application

Open your browser and visit:

```text
http://localhost:8080/
```

## 8. Validation

The application includes booking-related validations such as:

- Required passenger information.
- Source and destination must be different.
- Valid seat number.
- Valid fare.
- Travel date validation.
- Seat availability checking.
- Prevention of duplicate seat bookings.

## 9. Future Enhancements

- Admin authentication and authorization.
- Online payment integration.
- Email ticket confirmation.
- Passenger booking history.
- Improved responsive design.
- PDF ticket generation.

## 10. Developed As

Academic Project – Bus Travel Booking System.

## 11. Project Screenshots

### BusGo Application

![BusGo Screenshot 1](https://github.com/user-attachments/assets/abb260ce-0c1a-4228-9748-6dc2560a876e)

![BusGo Screenshot 2](https://github.com/user-attachments/assets/9e6d15f9-22af-4f3d-989e-fab3c7b05612)

![BusGo Screenshot 3](https://github.com/user-attachments/assets/8cd8597c-a613-4eac-b924-9a703e5eb754)

![BusGo Screenshot 4](https://github.com/user-attachments/assets/30a28005-e5ed-45f6-ae98-c6b69c1eb9a4)

## 12. GitHub Repository

[BusGo – Bus Travel Booking System](https://github.com/Bhavanaks717/bus-travel-booking)
