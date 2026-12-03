
package com.example.bus_travel_booking.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.bus_travel_booking.entity.BusBooking;

public interface BusRepository extends JpaRepository<BusBooking, Integer> {

    List<BusBooking> findBySourceIgnoreCaseAndDestinationIgnoreCase(
            String source,
            String destination
    );

    List<BusBooking> findByTravelDate(LocalDate travelDate);

    List<BusBooking> findByPassengerNameIgnoreCase(String passengerName);

    boolean existsByBusNumberAndTravelDateAndSeatNumberAndBookingStatus(
            String busNumber,
            LocalDate travelDate,
            Integer seatNumber,
            String bookingStatus
    );

    boolean existsByBusNumberAndTravelDateAndSeatTypeAndSeatNumberAndBerthPositionAndBookingStatus(
            String busNumber,
            LocalDate travelDate,
            String seatType,
            Integer seatNumber,
            String berthPosition,
            String bookingStatus
    );

    // Dashboard: Count bookings by travel date
    long countByTravelDate(LocalDate travelDate);
}
