
/**
 * 
 * Promises are the foundation of asynchronous 
 * programming in modern JS.
 * 
 * A promise is an object returned by an asynch function.
 * which represents the current state of the operation.
 * 
 *  Simple HTTP request response with fetch() API
 */

const fetchPromise = fetch(
    "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json"
);

console.log(fetchPromise);

fetchPromise.then((response) => console.log(`Received ${response}`));

console.log("Started request...");

/**
 * what exactly is going on here
 * calling the fetch() API and assigning the return 
 * value to the fetchPromise variable
 * 
 * immediately log the promise variable
 * pass a handler function into 
 * the Promise then() function whose
 * state has a value of pending.
 */

/**
 * Chaining promises
 * 
 * 
 * 
 * 
 * 
 * 
 */

const fetchPromise1 = fetch(
    "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json",
  );

fetchPromise1.then((response) => {
    if (!response.ok) {
        throw new Error("HTTP ERROR")
    }
    return response.json()
})
.then((data) => {
    console.log(data[0].name)}).catch(
        (error) => 
            {console.error(error)});

/**
 * 
 * Promise.any vs Promise.all
 * 
 * 
 * 
 */

const fetchPromiseOne = fetch(
    "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json",
  );
  const fetchPromise2 = fetch(
    "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/not-found",
  );
  const fetchPromise3 = fetch(
    "https://mdn.github.io/learning-area/javascript/oojs/json/superheroes.json",
  );

  Promise.any([fetchPromise1, fetchPromise2, fetchPromise3])
  .then((response) => {
    console.log(`${response.url}: ${response.status}`);
  })
  .catch((error) => {
    console.error(`Failed to fetch: ${error}`);
  });

/**
 * async function is a simpler way with working
 * with the code. 
 * 
 * 
 */

async function fetchProducts() {
  try {
    const response = await fetch(
      "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json",
    );
    if (!response.ok) {
        throw new Error(`HTTP ERROR ${response.status}`);
    }
    
    const data = await response.json();
    console.log(data[0].name);
  } catch (error) {
    console.error(`Could not get error ${error}`);
  }
}

const output = await fetchProducts();
output.then((data) => {
    console.log(data[0].name);
    });




