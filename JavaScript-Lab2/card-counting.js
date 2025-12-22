// Small program that will count cards similar to Blackjack

let count = 0;

function cardCounter(card)
{
    const halfCards = [2, 3, 4, 5, 6];
    const theOtherHalfCards = [10, "J", "K", "Q", "A"];

    let change = 0;

    if (halfCards.includes(card))
    {
        change = 1;
    }
    else if (theOtherHalfCards.includes(card))
    {
        change = -1;
    }

    count += change;

    return count + (count > 0 ? " Bet" : " Hold");
}