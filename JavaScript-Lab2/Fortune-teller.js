// This small program will complete stories and use all the functions
// that we learned.

let fortune1 = "Your favorite color is blue.", 
    fortune2 = "You love cats.", 
    fortune3 = "Your comfort food is tacos de lengua.", 
    fortune4 = "You enjoy running and going to the gym.", 
    fortune5 = "You enjoy playing League of Legends.";



// This will allow the random generator to pick from 1 - 5

let min = 1;
let max = 5;

let randomNumber = Math.random() * (max - min) + min;

let selectedFortune;

// This variable will be in charge of what will happen if 
// the number lands on the given fortune teller.

if (randomNumber = 1)
{
    selectedFortune = fortune1;
}

if (randomNumber = 2)
{
    selectedFortune = fortune2;
}

if (randomNumber = 3)
{
    selectedFortune = fortune3;
}

if (randomNumber = 4)
{
    selectedFortune = fortune4;
}

if (randomNumber = 5)
{
    selectedFortune = fortune5;
}

console.log(selectedFortune);