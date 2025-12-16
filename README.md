***JavaScript Stopwatch with Timestamp Recording***

This project is a simple stopwatch application built using ***HTML, CSS, and vanilla JavaScript***.
It allows users to measure elapsed time and record timestamps while the stopwatch is running.

***Features***
- Start the stopwatch using JavaScript timing functions
- Displays elapsed time in ***hours, minutes, and seconds***
- Record timestamps (laps) while the timer is active
- Reset functionality clears the timer and all recorded timestamps
- Prevents recording when the stopwatch is not running

***Technologies Used***
- HTML
- CSS
- JavaScript

***Implementation Details***
The stopwatch uses `setInterval()` to update time every second and `clearInterval()` to stop the timer.
A timer state variable ensures that multiple intervals are not created.
Timestamp recording reads the current displayed time and appends it dynamically to the page.

***How to Run***
1. Download or clone the repository
2. Open the `index.html` file in a web browser
3. Click ***Start*** to begin timing
4. Click ***Record*** to save a timestamp
5. Click ***Reset*** to clear the timer and recorded timestamps

***Learning Outcomes***
- Understanding JavaScript timers (`setInterval` and `clearInterval`)
- Managing application state in frontend JavaScript
- DOM manipulation and event handling
- Building a functional UI without external libraries

***Future Improvements***
- Pause and resume functionality
- Millisecond precision
- Lap numbering and deletion
- Improved UI and styling

***License***
This project is intended for educational and learning purposes.
