
package com.example.bus_travel_booking.controller;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.bus_travel_booking.entity.BusBooking;
import com.example.bus_travel_booking.service.BusBookingService;

@RestController
@RequestMapping("/api/v1/bus-bookings")
public class BusBookingController {

    private final BusBookingService busBookingService;

    public BusBookingController(BusBookingService busBookingService) {
        this.busBookingService = busBookingService;
    }

    // 1. Create booking
    @PostMapping
    public ResponseEntity<BusBooking> createBooking(
            @RequestBody BusBooking booking) {

        BusBooking savedBooking =
                busBookingService.createBooking(booking);

        return new ResponseEntity<>(
                savedBooking, HttpStatus.CREATED);
    }

    // 2. Get all bookings
    @GetMapping
    public ResponseEntity<List<BusBooking>> getAllBookings() {
        return ResponseEntity.ok(
                busBookingService.getAllBookings());
    }

    // 3. Get booking by ID
    @GetMapping("/{id}")
    public ResponseEntity<BusBooking> getBookingById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(
                busBookingService.getBookingById(id));
    }

    // 4. Update booking
    @PutMapping("/{id}")
    public ResponseEntity<BusBooking> updateBooking(
            @PathVariable Integer id,
            @RequestBody BusBooking booking) {

        return ResponseEntity.ok(
                busBookingService.updateBooking(id, booking));
    }

    // 5. Cancel booking
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelBooking(
            @PathVariable Integer id) {

        busBookingService.cancelBooking(id);
        return ResponseEntity.noContent().build();
    }

    // 6. Search bookings by route
    @GetMapping("/reports/route")
    public ResponseEntity<List<BusBooking>> getBookingsByRoute(
            @RequestParam String source,
            @RequestParam String dest) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByRoute(source, dest));
    }

    // 7. Search bookings by date
    @GetMapping("/reports/date")
    public ResponseEntity<List<BusBooking>> getBookingsByDate(
            @RequestParam LocalDate travelDate) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByDate(travelDate));
    }

    // 8. Search bookings by passenger
    @GetMapping("/reports/passenger")
    public ResponseEntity<List<BusBooking>> getBookingsByPassenger(
            @RequestParam String passengerName) {

        return ResponseEntity.ok(
                busBookingService.getBookingsByPassenger(passengerName));
    }

    // 9. Upgrade NORMAL/PREMIUM booking to SLEEPER
    @PutMapping("/{id}/upgrade-sleeper")
    public ResponseEntity<BusBooking> upgradeToSleeper(
            @PathVariable Integer id,
            @RequestBody UpgradeSleeperRequest request) {

        BusBooking upgradedBooking =
                busBookingService.upgradeToSleeper(
                        id,
                        request.getBerthPosition(),
                        request.getSleeperFare()
                );

        return ResponseEntity.ok(upgradedBooking);
    }

    // Request data for sleeper upgrade
    public static class UpgradeSleeperRequest {

        private String berthPosition;
        private BigDecimal sleeperFare;

        public String getBerthPosition() {
            return berthPosition;
        }

        public void setBerthPosition(String berthPosition) {
            this.berthPosition = berthPosition;
        }

        public BigDecimal getSleeperFare() {
            return sleeperFare;
        }

        public void setSleeperFare(BigDecimal sleeperFare) {
            this.sleeperFare = sleeperFare;
        }
    }

    // 10. Check seat availability
    @GetMapping("/availability")
    public ResponseEntity<String> checkSeatAvailability(
            @RequestParam String busNumber,
            @RequestParam LocalDate travelDate,
            @RequestParam Integer seatNumber,
            @RequestParam String seatType,
            @RequestParam(required = false) String berthPosition) {

        boolean available =
                busBookingService.isSeatAvailable(
                        busNumber,
                        travelDate,
                        seatNumber,
                        seatType,
                        berthPosition
                );

        if (available) {
            return ResponseEntity.ok("Seat is AVAILABLE.");
        }

        return ResponseEntity.ok("Seat is ALREADY BOOKED.");
    }

    // 11. Dashboard statistics
    @GetMapping("/dashboard-stats")
    public ResponseEntity<Map<String, Long>> getDashboardStats() {

        Map<String, Long> stats = Map.of(
                "totalBookings",
                busBookingService.getTotalBookings(),

                "todaysBookings",
                busBookingService.getTodaysBookings()
        );

        return ResponseEntity.ok(stats);
    }
}
