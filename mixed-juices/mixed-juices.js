// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

import { time } from "console";

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  if (name == "Pure Strawberry Joy"){
    return 0.5;
  } else if (name == "Energizer" || name == "Green Garden"){
    return 1.5;
  } else if (name == "Tropical Island"){
    return 3;
  } else if (name == "All or Nothing"){
    return 5;
  } else {
    return 2.5;
  }
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
  let sum = 0;
  let i = 0
  if (limes.length == 0){
    return 0;
  }

  while(wedgesNeeded > 0){
    if(i == limes.length){
      break;
    }
    if(limes[i] == "small"){
      wedgesNeeded -= 6;
    } else if (limes[i] == "medium"){
      wedgesNeeded -= 8;
    } else {
      wedgesNeeded -= 10;
    }
    i++;
    sum += 1;
  }
  return sum;
}


/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let i = 0;
  if(timeLeft == 0 || orders.length == 0){
    return [];
  }

  while(timeLeft > 0){
    if (i == orders.length){
      return [];
    }
    let order = orders[i];
    let timeForJuice = timeToMixJuice(order);
    timeLeft -= timeForJuice;
    i += 1;
  }
  return orders.splice(i, orders.length);
}
