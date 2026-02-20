/*
Exercise 8: convertTemperature()

Write a function named convertTemperature. 
It takes two arguments: a temperature and a string representing the 
scale ('C' for Celsius, 'F' for Fahrenheit). 
Convert the temperature to the other scale.

Example: convertTemperature(32, 'C') should return 89.6 (Fahrenheit).
Example: convertTemperature(32, 'F') should return 0 (Celsius).

Complete the exercise in the space below:
*/

function convertTemperature(temp, scale) {
  if (scale === "C") {
    return (temp * 9/5) + 32;
  } else if (scale === "F") {
    return (temp - 32) * 5/9;
  } else {
    return "Invalid scale. Use 'C' or 'F'.";
  }
}

console.log('Exercise 8 Result:', convertTemperature(32, "C"));
