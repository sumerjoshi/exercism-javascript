// @ts-check

/**
 * Calculates the sum of the two input arrays.
 *
 * @param {number[]} array1
 * @param {number[]} array2
 * @returns {number} sum of the two arrays
 */
export function twoSum(array1, array2) {
  let array1Str = convertArrayNumbersToString(array1);
  let array2Str = convertArrayNumbersToString(array2);
  return parseInt(array1Str) + parseInt(array2Str);
}

/**
 * Converts array of numbers to string
 * @param {number[]} myArray
 * @return {string} of myArray content
 */
export function convertArrayNumbersToString(myArray){
  let myStr = "";
  for(let i = 0; i < myArray.length; i++){
    myStr += myArray[i];
  }
  return myStr;
}

/**
 * Checks whether a number is a palindrome.
 *
 * @param {number} value
 * @returns {boolean} whether the number is a palindrome or not
 */
export function luckyNumber(value) {
  let myStr = value.toString();
  let left = 0;
  let right = myStr.length -1;
  while (left < right){
    while(left < right && !isAlphanumeric(myStr.charAt(left))){
      left++;
    }
    while(right > left && !isAlphanumeric(myStr.charAt(right))){
      right--;
    }
    if(myStr.charAt(left) != myStr.charAt(right)){
      return false;
    }
    left++;
    right--;
  }
  return true;
}

export function isAlphanumeric(str) {
  return str.match(/^[a-zA-Z0-9]+$/) !== null;
}

/**
 * Determines the error message that should be shown to the user
 * for the given input value.
 *
 * @param {string|null|undefined} input
 * @returns {string} error message
 */
export function errorMessage(input) {
  if(input == '' || input == null || input == undefined){
    return 'Required field';
  } else if ()
}
