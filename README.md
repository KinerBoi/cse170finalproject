
# TEC Café Computer Hub

CSE 170 Final Project — UC San Diego

An interactive prototype designed to help students
discover, reserve, and access gaming computers
at both TEC Café locations.

## Live Demo

https://kinerboi.github.io/cse170finalproject/

## Presentation Mode

https://kinerboi.github.io/cse170finalproject/?demo=1

Presentation mode simulates daytime activity
starting at 2:15 PM Pacific.

This allows occupied, reserved, and available
computers to be demonstrated regardless of
the actual time of day.

Normal mode uses the current device clock
converted to Pacific time.

## Features

### Dual Café Dashboard

- TEC 1 and TEC 2 split-screen dashboard
- Twelve interactive computer workstations
- Individual café occupancy percentages
- Simulated waitlist counts
- Current computer availability
- Search by computer ID, location, or game

### Workstation Details

- Individual game libraries
- Computer specifications
- Workstation location
- Current physical occupancy
- Daily availability schedules

### Reservations

- Pacific time scheduling
- Interactive reservation calendar
- Thirty-minute availability intervals
- Future computer reservations
- Overlapping reservation prevention
- Reservation modification and cancellation
- Reservation history

### Walk-In Access

- Simulated in-person check-in
- Walk-in priority for idle computers
- Automatic occupancy updates

### Demonstration Mode

- Simulated 2:15 PM starting time
- Occupied and reserved example computers
- Independent demonstration reservations
- Separate local storage
- Switch between normal and presentation modes

### Additional Features

- Demo student authentication
- Reminder preferences
- Browser local storage
- Responsive desktop and mobile layouts

## Technologies

- HTML
- CSS
- JavaScript
- Browser Local Storage
- GitHub Pages

## Prototype Disclaimer

This application is a high-fidelity interactive
prototype created for CSE 170.

All workstation inventories, café layouts,
waitlists, occupancy data, operating hours,
authentication, and notifications are simulated.

This is not an official UC San Diego service.

## Running Locally

Open index.html in a browser or use VS Code
Live Server.

No additional dependencies are required.

## Version 6

- Presentation mode is enabled by default.
- Simulated time starts at 2:15 PM Pacific.
- Standard operating hours are 1 PM to 10 PM.
- Published Fall 2026 holiday exceptions are supported.
- Reservations cannot extend beyond closing time.
- Normal mode is accessible using ?demo=0.
- Operating hours are not synchronized with UCSD live systems.

Official facility hours:
https://recreation.ucsd.edu/facilities/
