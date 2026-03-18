const abc = [1,2,3,4,55,64,3,2,3,4];

/**
 * 
 * @param {*} arr 
 * @returns 
 * 思路就是在数组中找到最小的，
 */

function findSmallest(arr) {
    let smallestIndex = 0;
    let smallItem = arr[0];
    for (let index = 1; index < arr.length; index++) {
        const element = arr[index];
        if( element < smallItem  ) {
            smallestIndex = index
        }
    }
    return smallestIndex
}

function selectionSort(arr) {
    let newArr = [];
    debugger
    while (arr.length > 0) {
        const smallestIndex = findSmallest(arr);
        newArr.push(...arr.splice(smallestIndex, 1))
    }
    return newArr
}

console.log(selectionSort(abc)) 
