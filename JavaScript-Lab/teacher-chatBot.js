// Testing the lesson 2 of javascript with a small program of a teacher chat bot.
// Janeyli Palma

console.log("Hi there!");


// Declaring variables for the program

    let botName = "teacherBot",
        subject = "JavaScript",
        topic = "strings";


// Creating the greeting with the established variable

    let greeting = `My name is ${botName}.`
    console.log(greeting);

// Continue the following to form a sentence with variables involved using template literals

    let sentence = `Today, you will learn about ${topic} in ${subject}.`;
    console.log(sentence);

// introducing the string length

    let strLengthIntro = `Here is an example of using the length property on the word ${subject}.`;
    console.log(strLengthIntro);

// Will get the length of the subject string

    console.log(subject.length);

// Output a message to the console adding the designated template literals

    console.log(`Here is an example of using the length property on the word ${topic}.`);
    console.log(topic.length);

    console.log(`Here is an example of accessing the first letter in the word ${subject}.`);

// Now turning the focus on the position of characters 

    console.log(subject[0]);

// Output the second element in the string literal

    console.log(`Here is an example of accessing the second letter in the word ${subject}.`);
    console.log(subject[1]);

// Accessing the last element in the string literal

    console.log(`Here is an example of accessing the last letter in the word ${subject}.`);

    let lastCharacter = "t";
        console.log(lastCharacter);

    let thisIsASentence = "This is a sentence.";

    console.log("Here are examples of finding the positions of substrings in the sentence.");

    console.log(thisIsASentence.indexOf("This"));

    console.log(thisIsASentence.indexOf("fun"));
    console.log(thisIsASentence.indexOf("learning"));

    console.log("That is for today!");