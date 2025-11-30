// This will contain JavaScript code for learning purposes
// Janeyli Palma
// Simple concatenation, only for combining a few strings or variables

    let firstName = "James";
    let lastName = "Edward";

    let fullName = firstName + " " + lastName;
    console.log(fullName);




// Another format is using the += which allows for building up a string step by step

    let greeting = "Hello";
        greeting += ", James!";

    console.log(greeting); // will print "Hello, James!"




// Third format is using the concat() method to concatenate multiple strings together.

    let string1 = "Hello";
    let string2 = "World";

    let response = string1.concat(" ", string2);
    console.log(response);

// ========================================================== //


// TYPE OF OPERATOR //

    let num = 40;
    console.log(typeof num);    // will return the string of the variable named num. output: number

    let isUserSignedIn = true;
    console.log(typeof isUserSignedIn);     // output:: boolean

// This section will dive into the null keyword in JS

    let thisVariable = null;
    console.log(typeof thisVariable);   // outputs:: object

// The reason as to why it outputs object when revealed the typeof of null,
// is simply a bug that was discovered in JS when it was first developed.

    let string = "words";
    console.log(typeof string);


// =========================================================== //


// index and bracket notation //

let word = "welcome";
console.log(word[1]);   // will output the letter 'e' because the index starts at 0.

// if you want to access the last character

    let longWord = "intriguing";
    console.log(longWord[longWord.length - 1]);     // output: 'g'

// if you want multiple characters use bracket notation

    let anotherWord = "aloha",
        secondWord = anotherWord[0] + anotherWord[1];

    console.log(secondWord);

// The bracket notation can be useful if you need access specific characters in a string for any validation purposes.

// =============================================================== //


// if the developer wants add quotation marks in a the sentence

    let sentence = "Where are you?! \"MICHEAL NOT AGAIN!!!!\"";
        console.log(sentence);

// that can also work with single quotes with the \'

// ============================================================== //



// TEMLATE LITERALS AND STIRNG INTERPOLATION //

/** template literals are defined with the ``` and allow for flexibility with strings.
 * string interpolation is when you include embedded variables directly inside the string.
 * template literals make it possible for strings to be in multiple lines or include expressions within the string.
 *  */

    const person = "Sarah";
    const statement = `Hi! there, ${person}!`;
    console.log(statement);

// this can essentially replace the previous methods we used to concate strings together

    const human = "Janet";
    const age = 19;
    const message = `My friend's name is ${human} and they are ${age} years old.`;
    console.log(message);

// you can also use the backticks for long multiline strings instead of having to rely on the \n.

    let paragraph = `C++ is very different from Javascript and coming from C++ makes you appreciate other languages and their simplicity.
                    Javascript is relaxing to learn and understand the concepts than C++. Do not get me wrong I still enjoy C++ and the principles and 
                    foundations needed to learn the language. It makes me appreciate other languages and how it can be easily picked up than other languages that
                    have a tendency close to low-level programming such as C, C#, and Rust.`
    
        console.log(paragraph);

// here is an example of how versatile template literals are useful because while inside the string you can input an expression

    const movie = "Twilight";
    const score = 7.4;
    const highestScore = 10;
    const answer = `One of my friend's favorite movie is "${movie}". She scaled the movie from 
    ${(score / highestScore) * 100}% out of 10.`;
    console.log(answer);


