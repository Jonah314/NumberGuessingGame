let generatedNumber = Math.floor(Math.random() * 10) + 1;

console.log("I am thinking of " + generatedNumber);
let guess;
const form = document.getElementById('myForm');

form.addEventListener('submit', function (event){
    event.preventDefault();
    const formData = new FormData(form);

    guess = formData.get('guess');
    console.log("You guessed " + guess);

    const paragraph = document.getElementById('paragraph');
    if(analyze(guess)==true){
        paragraph.innerHTML =`Wow, I was thinking ${generatedNumber} and you guessed it Correctly`;
    }else{
        paragraph.innerHTML=`Sorry I was thinking of ${generatedNumber} not ${guess}`;
    }
    const tryAgain = document.getElementById('tryAgainText');
    tryAgain.innerHTML="Refresh the page to try again.";

});

function analyze(guess){
    let guessNumber = parseInt(guess,10);
    
    if(guessNumber === generatedNumber)
        return true;
}

