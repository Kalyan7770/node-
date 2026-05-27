function add(num1, num2){
    console.log(num1 + num2);
}

function sub(num1, num2){
    console.log(num1 - num2);
}

// palindrome function
function palindrome(num) {
    let original = num;
    let reversed = 0;

    while (num > 0) {
        let digit = num % 10;
        reversed = reversed * 10 + digit;
        num = Math.floor(num / 10);
    }

    if (original === reversed) {
        console.log(original + " is a Palindrome number");
    } else {
        console.log(original + " is NOT a Palindrome number");
    }
}

// export functions
exports.add = add;
exports.sub = sub;
exports.palindrome = palindrome;