
package com.example.bus_travel_booking.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import com.example.bus_travel_booking.entity.BusBooking;

public interface BusBookingService {

    BusBooking createBooking(BusBooking booking);

    List<BusBooking> getAllBookings();

    BusBooking getBookingById(Integer id);

    BusBooking updateBooking(Integer id, BusBooking booking);

    void cancelBooking(Integer id);

    List<BusBooking> getBookingsByRoute(
            String source,
            String destination
    );

    List<BusBooking> getBookingsByDate(LocalDate travelDate);

    List<BusBooking> getBookingsByPassenger(String passengerName);

    // Upgrade an existing booking to sleeper
    BusBooking upgradeToSleeper(
            Integer bookingId,
            String berthPosition,
            BigDecimal sleeperFare
    );

    boolean isSeatAvailable(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber,
            String seatType,
            String berthPosition
    );

    // Dashboard statistics
    long getTotalBookings();

    long getTodaysBookings();
}
