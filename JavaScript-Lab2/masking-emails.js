// This small program will mask emails using the concepts that I have learned so far
// Janeyli Palma



// Global variable that the email will be masked

const email = "this.emailaddress@example.com";




// Implementing a function to do the logic for email masking

function maskEmail(email)
{
    const atIndex = email.indexOf('@');

        if (atIndex < 0 || atIndex < 3)
        {
            return email;
        }

    const firstLetter = email.slice(0, 1);

    const lastLetter = email.slice(atIndex - 1, atIndex);

    const toMask = atIndex - 2;

        if (toMask <= 0)
        {
            return email;
        }

    const asterisks = '*'.repeat(toMask);

    const domainPart = email.slice(atIndex);

    return firstLetter + asterisks + lastLetter + domainPart;
}




// Implemented a list of the emails to be masked using the
// grouping symbol.

const emails =
[
    "apple.pie@example.com",
    "freecodecamp@example.com",
    "info@test.dev",
    "user@domain.org"
];



// Utilizing the arrow function to call for the output of the masked emails.

emails.forEach
(address =>
{
    email = address;
    console.log(maskEmail(email));
});