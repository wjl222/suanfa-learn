const arr = [1,2,2,3,3,4,4,4,444,5,5,63,3,4,5,56];

function quickSort(arr, newArr = []) {
    if (arr.length <= 1) {
        return arr[0];
    }

    const pivotIndex = Math.floor(arr.length / 2);
    const pivot = arr[pivotIndex];
    const left = [];
    const right = [];
    
    for (let i = 0; i < arr.length; i++) {
        if (i === pivotIndex) continue;
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else {
            right.push(arr[i]);
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)];
}