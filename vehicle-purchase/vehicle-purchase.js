// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines whether or not you need a license to operate a certain kind of vehicle.
 *
 * @param {string} kind
 * @returns {boolean} whether a license is required
 */
export function needsLicense(kind) {
  if (kind == "car" || kind == "truck"){
    return true;
  } else {
    return false;
  }
}

/**
 * Helps choosing between two options by recommending the one that
 * comes first in dictionary order.
 *
 * @param {string} option1
 * @param {string} option2
 * @returns {string} a sentence of advice which option to choose
 */
export function chooseVehicle(option1, option2) {
  let option1Length = option1.length;
  let option2Length = option2.length;
  let i = 0;
  let j = 0;
  let myString = "";
  while(i < option1Length && j < option2Length){
    if(option1.charAt(i) == option2.charAt(j)){
      i++;
      j++
    } else if (option1.charAt(i) < option2.charAt(j)) {
      myString = `${option1}` + " is clearly the better choice.";
      break;
    } else {
      myString = `${option2}` + " is clearly the better choice.";
      break;
    }
  }
  return myString;
}

/**
 * Calculates an estimate for the price of a used vehicle in the dealership
 * based on the original price and the age of the vehicle.
 *
 * @param {number} originalPrice
 * @param {number} age
 * @returns {number} expected resell price in the dealership
 */
export function calculateResellPrice(originalPrice, age) {
  if (age < 3){
    return originalPrice * .80;
  } else if (age >= 3 && age <= 10){
    return originalPrice * .70;
  } else {
    return originalPrice * .50;
  }
}
