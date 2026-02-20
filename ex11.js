/*
Exercise 11: createUsername()

Define a function called createUsername. 
It should take a first name and a last name and return a username. 

The username should be a combination of the following:
- The first three letters of the first name.
- The first three letters of the last name.
- The total character count of the first and last name combined.

Example: createUsername('Samantha', 'Green') should return 'SamGre13'.

Complete the exercise in the space below:
*/

function createUsername(firstName, lastName) {
  const firstPart = firstName.slice(0, 3);
  const lastPart = lastName.slice(0, 3);
  const totalLength = firstName.length + lastName.length;

  return firstPart + lastPart + totalLength;
}


console.log('Exercise 11 Result:', createUsername("Samantha", "Green"));
