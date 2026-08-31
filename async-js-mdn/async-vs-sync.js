//@ts-check

/**
 * 
 * Callbacks
 * A callback function is a function 
 * that basically calls another function
 *
 * 
 */

function doStep1(init, callback) {
    const result = init + 1;
    callback(result);
}

function doStep2(init, callback){
    const result = init + 2;
    callback(result);
}

function doStep3(init, callback){
    const result = init + 3;
    callback(result);
}

function doOperation() {
    doStep1(0, (result) => {
        doStep2(result, (result2) => {
            console.log(`result: ${result2}`);
        })
    })
}

