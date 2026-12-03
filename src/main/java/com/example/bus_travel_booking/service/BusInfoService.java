
package com.example.bus_travel_booking.service;

import java.time.LocalDate;
import java.util.List;

import com.example.bus_travel_booking.entity.Bus;

public interface BusInfoService {

    List<Bus> searchBuses(
            String source,
            String destination,
            LocalDate travelDate
    );

    Bus addBus(Bus bus);

    List<Bus> getAllBuses();

    Bus updateBus(Integer busId, Bus bus);

    void deleteBus(Integer busId);
}
