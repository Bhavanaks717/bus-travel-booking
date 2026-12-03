
package com.example.bus_travel_booking.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.bus_travel_booking.entity.Bus;

public interface BusInfoRepository extends JpaRepository<Bus, Integer> {

    List<Bus> findBySourceIgnoreCaseAndDestinationIgnoreCaseAndTravelDate(
            String source,
            String destination,
            LocalDate travelDate
    );
}
