
package com.example.bus_travel_booking.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Objects;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.bus_travel_booking.entity.BusBooking;
import com.example.bus_travel_booking.repository.BusRepository;

@Service
@Transactional
public class BusBookingServiceImpl implements BusBookingService {

    private final BusRepository busRepository;

    public BusBookingServiceImpl(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    // 1. Create booking with duplicate-seat protection
    @Override
    public BusBooking createBooking(BusBooking booking) {

        validateBooking(booking);

        if (!isSeatAvailable(
                booking.getBusNumber(),
                booking.getTravelDate(),
                booking.getSeatNumber(),
                booking.getSeatType(),
                booking.getBerthPosition())) {

            throw new IllegalArgumentException(
                    "This seat or berth is already booked.");
        }

        booking.setBookingStatus("CONFIRMED");

        return busRepository.save(booking);
    }

    // 2. Get all bookings
    @Override
    public List<BusBooking> getAllBookings() {
        return busRepository.findAll();
    }

    // 3. Get booking by ID
    @Override
    public BusBooking getBookingById(Integer id) {
        return busRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Booking not found with ID: " + id));
    }

    // 4. Update booking
    @Override
    public BusBooking updateBooking(Integer id, BusBooking booking) {

        BusBooking existingBooking = getBookingById(id);

        if (!"CONFIRMED".equalsIgnoreCase(
                existingBooking.getBookingStatus())) {

            throw new IllegalArgumentException(
                    "Only confirmed bookings can be updated.");
        }

        validateBooking(booking);

        boolean seatChanged =
                !Objects.equals(existingBooking.getBusNumber(),
                        booking.getBusNumber())
                || !Objects.equals(existingBooking.getTravelDate(),
                        booking.getTravelDate())
                || !Objects.equals(existingBooking.getSeatNumber(),
                        booking.getSeatNumber())
                || !Objects.equals(existingBooking.getSeatType(),
                        booking.getSeatType())
                || !Objects.equals(existingBooking.getBerthPosition(),
                        booking.getBerthPosition());

        if (seatChanged && !isSeatAvailable(
                booking.getBusNumber(),
                booking.getTravelDate(),
                booking.getSeatNumber(),
                booking.getSeatType(),
                booking.getBerthPosition())) {

            throw new IllegalArgumentException(
                    "This seat or berth is already booked.");
        }

        existingBooking.setPassengerName(booking.getPassengerName());
        existingBooking.setBusNumber(booking.getBusNumber());
        existingBooking.setSource(booking.getSource());
        existingBooking.setDestination(booking.getDestination());
        existingBooking.setTravelDate(booking.getTravelDate());
        existingBooking.setSeatNumber(booking.getSeatNumber());
        existingBooking.setTicketFare(booking.getTicketFare());
        existingBooking.setSeatType(booking.getSeatType());
        existingBooking.setBerthPosition(booking.getBerthPosition());

        return busRepository.save(existingBooking);
    }

    // 5. Cancel booking
    @Override
    public void cancelBooking(Integer id) {

        BusBooking booking = getBookingById(id);

        if (!"CONFIRMED".equalsIgnoreCase(
                booking.getBookingStatus())) {

            throw new IllegalArgumentException(
                    "This booking cannot be cancelled.");
        }

        booking.setBookingStatus("CANCELLED");

        busRepository.save(booking);
    }

    // 6. Search by route
    @Override
    public List<BusBooking> getBookingsByRoute(
            String source, String destination) {

        return busRepository
                .findBySourceIgnoreCaseAndDestinationIgnoreCase(
                        source, destination);
    }

    // 7. Search by date
    @Override
    public List<BusBooking> getBookingsByDate(LocalDate travelDate) {
        return busRepository.findByTravelDate(travelDate);
    }

    // 8. Search by passenger
    @Override
    public List<BusBooking> getBookingsByPassenger(
            String passengerName) {

        return busRepository
                .findByPassengerNameIgnoreCase(passengerName);
    }

    // 9. Upgrade to sleeper
    @Override
    public BusBooking upgradeToSleeper(
            Integer bookingId,
            String berthPosition,
            BigDecimal sleeperFare) {

        BusBooking booking = getBookingById(bookingId);

        if (!"CONFIRMED".equalsIgnoreCase(
                booking.getBookingStatus())) {

            throw new IllegalArgumentException(
                    "Only confirmed bookings can be upgraded.");
        }

        if ("SLEEPER".equalsIgnoreCase(booking.getSeatType())) {
            throw new IllegalArgumentException(
                    "This booking is already a sleeper booking.");
        }

        if (!"NORMAL".equalsIgnoreCase(booking.getSeatType())
                && !"PREMIUM".equalsIgnoreCase(booking.getSeatType())) {

            throw new IllegalArgumentException(
                    "Only NORMAL or PREMIUM bookings can be upgraded.");
        }

        if (berthPosition == null) {
            throw new IllegalArgumentException(
                    "Please select UPPER or LOWER berth.");
        }

        berthPosition = berthPosition.trim().toUpperCase();

        if (!berthPosition.equals("UPPER")
                && !berthPosition.equals("LOWER")) {

            throw new IllegalArgumentException(
                    "Berth position must be UPPER or LOWER.");
        }

        if (sleeperFare == null || sleeperFare.signum() <= 0) {
            throw new IllegalArgumentException(
                    "Sleeper fare must be greater than zero.");
        }

        if (sleeperFare.compareTo(booking.getTicketFare()) <= 0) {
            throw new IllegalArgumentException(
                    "Sleeper fare must be greater than current fare.");
        }

        if (!isSeatAvailable(
                booking.getBusNumber(),
                booking.getTravelDate(),
                booking.getSeatNumber(),
                "SLEEPER",
                berthPosition)) {

            throw new IllegalArgumentException(
                    "This sleeper berth is already booked.");
        }

        BigDecimal additionalFare =
                sleeperFare.subtract(booking.getTicketFare());

        booking.setSeatType("SLEEPER");
        booking.setBerthPosition(berthPosition);
        booking.setTicketFare(sleeperFare);

        BusBooking updatedBooking = busRepository.save(booking);

        System.out.println(
                "Sleeper upgrade successful. Additional fare: "
                        + additionalFare);

        return updatedBooking;
    }

    // 10. Check seat availability
    @Override
    public boolean isSeatAvailable(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber,
            String seatType,
            String berthPosition) {

        if (busNumber == null || busNumber.isBlank()
                || travelDate == null
                || seatNumber == null
                || seatNumber < 1 || seatNumber > 50
                || seatType == null || seatType.isBlank()) {

            throw new IllegalArgumentException(
                    "Please provide valid seat details.");
        }

        seatType = seatType.trim().toUpperCase();

        if (!seatType.equals("NORMAL")
                && !seatType.equals("PREMIUM")
                && !seatType.equals("SLEEPER")) {

            throw new IllegalArgumentException(
                    "Invalid seat type.");
        }

        if (seatType.equals("SLEEPER")) {

            if (berthPosition == null
                    || (!berthPosition.equalsIgnoreCase("UPPER")
                    && !berthPosition.equalsIgnoreCase("LOWER"))) {

                throw new IllegalArgumentException(
                        "Select UPPER or LOWER berth.");
            }

            berthPosition = berthPosition.trim().toUpperCase();

        } else {
            berthPosition = null;
        }

        boolean alreadyBooked =
                busRepository
                .existsByBusNumberAndTravelDateAndSeatTypeAndSeatNumberAndBerthPositionAndBookingStatus(
                        busNumber,
                        travelDate,
                        seatType,
                        seatNumber,
                        berthPosition,
                        "CONFIRMED");

        return !alreadyBooked;
    }

    // 11. Dashboard: Total bookings
    @Override
    public long getTotalBookings() {
        return busRepository.count();
    }

    // 12. Dashboard: Today's bookings
    @Override
    public long getTodaysBookings() {
        return busRepository.countByTravelDate(LocalDate.now());
    }

    // Booking validation
    private void validateBooking(BusBooking booking) {

        if (booking == null) {
            throw new IllegalArgumentException(
                    "Booking details are required.");
        }

        if (booking.getPassengerName() == null
                || booking.getPassengerName().isBlank()) {

            throw new IllegalArgumentException(
                    "Passenger name is required.");
        }

        if (booking.getBusNumber() == null
                || booking.getBusNumber().isBlank()) {

            throw new IllegalArgumentException(
                    "Bus number is required.");
        }

        if (booking.getSource() == null
                || booking.getDestination() == null
                || booking.getSource().isBlank()
                || booking.getDestination().isBlank()) {

            throw new IllegalArgumentException(
                    "Source and destination are required.");
        }

        if (booking.getSource().equalsIgnoreCase(
                booking.getDestination())) {

            throw new IllegalArgumentException(
                    "Source and destination cannot be the same.");
        }

        if (booking.getTravelDate() == null
                || booking.getTravelDate().isBefore(LocalDate.now())) {

            throw new IllegalArgumentException(
                    "Travel date must be today or a future date.");
        }

        if (booking.getSeatNumber() == null
                || booking.getSeatNumber() < 1
                || booking.getSeatNumber() > 50) {

            throw new IllegalArgumentException(
                    "Seat number must be between 1 and 50.");
        }

        if (booking.getTicketFare() == null
                || booking.getTicketFare().signum() <= 0) {

            throw new IllegalArgumentException(
                    "Ticket fare must be greater than zero.");
        }

        if (booking.getSeatType() == null
                || booking.getSeatType().isBlank()) {

            booking.setSeatType("NORMAL");
        }

        String seatType = booking.getSeatType()
                .trim().toUpperCase();

        booking.setSeatType(seatType);

        if (!seatType.equals("NORMAL")
                && !seatType.equals("PREMIUM")
                && !seatType.equals("SLEEPER")) {

            throw new IllegalArgumentException(
                    "Seat type must be NORMAL, PREMIUM or SLEEPER.");
        }

        if (seatType.equals("SLEEPER")) {

            if (booking.getBerthPosition() == null) {
                throw new IllegalArgumentException(
                        "Sleeper booking requires UPPER or LOWER berth.");
            }

            String position = booking.getBerthPosition()
                    .trim().toUpperCase();

            if (!position.equals("UPPER")
                    && !position.equals("LOWER")) {

                throw new IllegalArgumentException(
                        "Berth position must be UPPER or LOWER.");
            }

            booking.setBerthPosition(position);

        } else {

            if (booking.getBerthPosition() != null
                    && !booking.getBerthPosition().isBlank()) {

                throw new IllegalArgumentException(
                        "NORMAL and PREMIUM seats cannot have berth positions.");
            }

            booking.setBerthPosition(null);
        }
    }
}
