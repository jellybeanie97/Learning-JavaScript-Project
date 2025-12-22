// this program will test my knowledge of functions to create a calculator.






// Addition


function calculateSum(num1, num2)
{
    return num1 + num2;
}

console.log(calculateSum(9, 2));
console.log(calculateSum(8, 1));



// Subtraction

function calculateDifference(num1, num2)
{
    return num1 - num2;
}

console.log(calculateDifference(8, 2));
console.log(calculateDifference(9, 0));




// Product

function calculateProduct(num1, num2)
{
    return num1 * num2;
}

console.log(calculateProduct(9, 2));
console.log(calculateProduct(2, 4));





// Quotient
// In a case where the division cannot take a number divided by zero.


function calculateQuotient(num1, num2)
{
    if (num2 === 0)
    {
        return "Error: Division by zero.";
    }
    else
    {
        return num1 / num2;
    }
}

console.log(calculateQuotient(25, 5));
console.log(calculateProduct(81, 9));






// Square of a Number


function calculateSquare(num)
{
    return num * num;
}

console.log(calculateSquare(9));




// Square root of number


function calculateSquareRoot(num)
{
    return Math.sqrt(num);
}

console.log(calculateSquareRoot(100));
console.log(calculateSquareRoot(25));

