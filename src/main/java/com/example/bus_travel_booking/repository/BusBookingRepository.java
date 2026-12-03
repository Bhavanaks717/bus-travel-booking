
package com.example.bus_travel_booking.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.bus_travel_booking.entity.BusBooking;

@Repository
public interface BusBookingRepository extends JpaRepository<BusBooking, Integer> {

    // Check whether a particular seat or berth is already booked
    boolean existsByBusNumberAndTravelDateAndSeatNumberAndSeatTypeAndBerthPositionAndBookingStatus(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber,
            String seatType,
            String berthPosition,
            String bookingStatus
    );

    // Find bookings by route
    List<BusBooking> findBySourceAndDestination(
            String source,
            String destination
    );

    // Find bookings by travel date
    List<BusBooking> findByTravelDate(LocalDate travelDate);

    // Find bookings by passenger name
    List<BusBooking> findByPassengerNameContainingIgnoreCase(
            String passengerName
    );

    // Count bookings for a particular date
    long countByTravelDate(LocalDate travelDate);
}
