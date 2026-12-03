
package com.example.bus_travel_booking.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.bus_travel_booking.entity.Bus;
import com.example.bus_travel_booking.service.BusInfoService;

@RestController
@RequestMapping("/api/v1/buses")
public class BusInfoController {

    private final BusInfoService busInfoService;

    public BusInfoController(BusInfoService busInfoService) {
        this.busInfoService = busInfoService;
    }

    // Search buses
    @GetMapping("/search")
    public ResponseEntity<List<Bus>> searchBuses(
            @RequestParam String source,
            @RequestParam String destination,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate travelDate) {

        return ResponseEntity.ok(
                busInfoService.searchBuses(
                        source, destination, travelDate));
    }

    // Add a new bus
    @PostMapping
    public ResponseEntity<Bus> addBus(@RequestBody Bus bus) {

        return new ResponseEntity<>(
                busInfoService.addBus(bus),
                HttpStatus.CREATED);
    }

    // Get all buses
    @GetMapping
    public ResponseEntity<List<Bus>> getAllBuses() {

        return ResponseEntity.ok(
                busInfoService.getAllBuses());
    }

    // Update bus
    @PutMapping("/{busId}")
    public ResponseEntity<Bus> updateBus(
            @PathVariable Integer busId,
            @RequestBody Bus bus) {

        return ResponseEntity.ok(
                busInfoService.updateBus(busId, bus));
    }

    // Delete bus
    @DeleteMapping("/{busId}")
    public ResponseEntity<Void> deleteBus(
            @PathVariable Integer busId) {

        busInfoService.deleteBus(busId);

        return ResponseEntity.noContent().build();
    }
}
