
# BusGo - Setup and Running Guide

## 1. Requirements

Install the following software before running the project:

- Java JDK 21
- Eclipse IDE
- MySQL Server
- Maven
- Web browser

## 2. Project Setup

### Step 1: Download the Project

Download or clone the BusGo Bus Travel Booking System project to your computer.

### Step 2: Import into Eclipse

1. Open Eclipse IDE.
2. Select File → Import.
3. Choose Existing Maven Projects.
4. Browse to the project folder.
5. Select the project and click Finish.

### Step 3: Configure MySQL

Start MySQL Server and create the database:

```sql
CREATE DATABASE bus_travel_db;
```

### Step 4: Configure Database Connection

Open:

src/main/resources/application.properties

Configure the MySQL connection using your database username and password.

Ensure the database URL points to:

jdbc:mysql://localhost:3306/bus_travel_db

### Step 5: Run the Application

1. Open the main Spring Boot application class.
2. Right-click the file.
3. Select Run As → Spring Boot App.
4. Wait until the application starts successfully.

## 3. Access the Application

### Passenger Interface

http://localhost:8080/index.html

Features:

- Search buses
- View bus information
- Select seats
- Book tickets

### Admin Interface

http://localhost:8080/admin.html

Features:

- View dashboard statistics
- Add buses
- Update buses
- Delete buses
- Manage passenger bookings
- Edit and cancel bookings
- Filter bookings

## 4. Database

Database Name:

bus_travel_db

Tables:

- buses
- bus_bookings

The application uses MySQL and Spring Data JPA for database persistence.

## 5. Troubleshooting

### Application does not start

- Check whether Java 21 is installed.
- Ensure MySQL Server is running.
- Check database username and password.
- Check whether port 8080 is available.

### Database connection error

- Verify the database exists.
- Check the JDBC URL.
- Verify MySQL credentials.

### Page not loading

- Ensure the Spring Boot application is running.
- Check the URL.
- Check browser connection.

## 6. Stop the Application

Click the red Stop button in the Eclipse Console to stop the Spring Boot application.
