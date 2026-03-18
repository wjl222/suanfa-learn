const arr = [1, 2, 3, 4, 5, 6];


function binary_search(arr, item) {
    let low = 0;
    let high = arr.length - 1; // 这里注意减去1

    while (high >= low) {
        let mid = Math.floor((high - low) / 2);
        let guess = arr[mid]
        
        if(guess === item) {
            return mid
        } else if(item < guess) {
            high = mid - 1;
        } else if(item > guess) { // 相等情况，返回 i
            low = mid + 1
        }
    }

    return 'none'
}


console.log(binary_search(arr, 3))