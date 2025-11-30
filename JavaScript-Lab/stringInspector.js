// practicing using the includes() methdod and slice() method with strings
// Janeyli Palma

let sentence = "Javascript is vastly easier and different than C++.";
console.log("Here are some examples of the includes() method:");

let hasASpecificWord = sentence.includes("vastly");

console.log(`sentence.includes("vastly") returns ${hasASpecificWord} because the word "vastly" is in the sentence.`);

// Testing if a word that does not exist in the sentence

    let hasAnotherWord = sentence.includes("Python");
        console.log(`sentence.includes("Python") returns ${hasAnotherWord} because the word "Python" is not in the sentence.`);

// Testing if it will work with case-sensitive

    let hasLowercase = sentence.includes("javascript");
        console.log(`sentence.includes("javascript") returns ${hasLowercase} because includes is case-sensitive.`);

// Using the slice() method to extract a portion of the string

    let message = "Welcome to the world of Web Development!";
    console.log("Here are some examples of the slice() method: ");

    let platform = message.slice(11, 23);
    console.log(`The word "${platform}" was sliced from the message.`);

    