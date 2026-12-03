
package com.example.bus_travel_booking.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.bus_travel_booking.entity.Bus;
import com.example.bus_travel_booking.repository.BusInfoRepository;

@Service
public class BusInfoServiceImpl implements BusInfoService {

    private final BusInfoRepository busInfoRepository;

    public BusInfoServiceImpl(BusInfoRepository busInfoRepository) {
        this.busInfoRepository = busInfoRepository;
    }

    @Override
    public List<Bus> searchBuses(
            String source,
            String destination,
            LocalDate travelDate) {

        if (source == null || source.isBlank()) {
            throw new IllegalArgumentException("Source is required.");
        }

        if (destination == null || destination.isBlank()) {
            throw new IllegalArgumentException("Destination is required.");
        }

        if (source.equalsIgnoreCase(destination)) {
            throw new IllegalArgumentException(
                    "Source and destination cannot be the same.");
        }

        if (travelDate == null || travelDate.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Please select a valid future travel date.");
        }

        return busInfoRepository
                .findBySourceIgnoreCaseAndDestinationIgnoreCaseAndTravelDate(
                        source, destination, travelDate);
    }

    @Override
    public Bus addBus(Bus bus) {

        validateBus(bus);

        return busInfoRepository.save(bus);
    }

    @Override
    public List<Bus> getAllBuses() {
        return busInfoRepository.findAll();
    }

    @Override
    public Bus updateBus(Integer busId, Bus updatedBus) {

        Bus existingBus = busInfoRepository.findById(busId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Bus not found."));

        validateBus(updatedBus);

        existingBus.setBusNumber(updatedBus.getBusNumber());
        existingBus.setBusType(updatedBus.getBusType());
        existingBus.setSource(updatedBus.getSource());
        existingBus.setDestination(updatedBus.getDestination());
        existingBus.setTravelDate(updatedBus.getTravelDate());
        existingBus.setTotalSeats(updatedBus.getTotalSeats());
        existingBus.setDepartureTime(updatedBus.getDepartureTime());
        existingBus.setArrivalTime(updatedBus.getArrivalTime());
        existingBus.setNormalFare(updatedBus.getNormalFare());
        existingBus.setPremiumFare(updatedBus.getPremiumFare());
        existingBus.setSleeperFare(updatedBus.getSleeperFare());

        return busInfoRepository.save(existingBus);
    }

    @Override
    public void deleteBus(Integer busId) {

        Bus bus = busInfoRepository.findById(busId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Bus not found."));

        busInfoRepository.delete(bus);
    }

    private void validateBus(Bus bus) {

        if (bus == null) {
            throw new IllegalArgumentException("Bus details are required.");
        }

        if (bus.getBusNumber() == null || bus.getBusNumber().isBlank()) {
            throw new IllegalArgumentException("Bus number is required.");
        }

        if (bus.getSource() == null || bus.getSource().isBlank()) {
            throw new IllegalArgumentException("Source is required.");
        }

        if (bus.getDestination() == null ||
                bus.getDestination().isBlank()) {
            throw new IllegalArgumentException("Destination is required.");
        }

        if (bus.getSource().equalsIgnoreCase(bus.getDestination())) {
            throw new IllegalArgumentException(
                    "Source and destination cannot be the same.");
        }

        if (bus.getTravelDate() == null ||
                bus.getTravelDate().isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Please select a valid future travel date.");
        }

        if (bus.getTotalSeats() == null || bus.getTotalSeats() <= 0) {
            throw new IllegalArgumentException(
                    "Total seats must be greater than zero.");
        }

        if (bus.getDepartureTime() == null ||
                bus.getArrivalTime() == null) {
            throw new IllegalArgumentException(
                    "Departure and arrival times are required.");
        }

        if (bus.getNormalFare() == null ||
                bus.getPremiumFare() == null ||
                bus.getSleeperFare() == null ||
                bus.getNormalFare().signum() < 0 ||
                bus.getPremiumFare().signum() < 0 ||
                bus.getSleeperFare().signum() < 0) {
            throw new IllegalArgumentException(
                    "Please enter valid fares.");
        }
    }
}
