
/* START ADVENTURE */

function startAdventure() {
    goToSection('garden');
}


/* NAVIGATION */

function goToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}


/* BIRTHDAY CAKE */

let candlesBlown = false;

function blowCandles() {

    if (candlesBlown) return;

    candlesBlown = true;

    document.getElementById('cake').textContent = '🍰';

    document.getElementById('cakeInstruction').textContent =
        'Your wish has been sent to the universe! ✨';

    document.getElementById('candleButton').style.display = 'none';

    document.getElementById('birthdayTitle').style.display = 'block';
}


/* FINAL PERSONAL LETTER */

/* EDIT THIS MESSAGE WITH YOUR OWN WORDS */

const finalLetter = `
Happy Birthday Sleepy chan!! 💜
i am so happy to have met such a beautiful soul like yours and id forever thank god for giving me a frnd like you.
youve helped me in so much stages of my life, especially when i feel down, just seeing ur text makes me happy.
we are connected virtually but you always felt like home to me. like my family. thank you so much for everything youve done to me sleepy.
i hope we meet one day, go shopping, spend money, buy lunch, watch movies and have a sleepover.
youre family and friends are so lucky to get a oppurtunity to see you everyday!!
and not to mention how much u show love to others regardless of wtv ur going throough. ive learnt many things from you this year.
and im proud to say that my angel is shining so much i can literally feel ur aura here!
always keep slaying as the alpha u are and nevr ever stop smiling and making ppl smile.
i love u sm ❤️❤️😭😭   

p.s im so so so soryyyy dear i cant even do a good gift for ur bday since i have a fuh exam. i promise to make it upto u 😊😊😊😘😘😘
yours loving, zeta.

 ♡
`;


function openFinalLetter() {

    document.getElementById('finalLetterText').textContent = finalLetter;

    document.getElementById('finalLetterPopup').style.display = 'flex';
}


function closeFinalLetter() {

    document.getElementById('finalLetterPopup').style.display = 'none';
}


/* CLOSE LETTER WHEN CLICKING OUTSIDE */

document.getElementById('finalLetterPopup').addEventListener('click', function(event) {

    if (event.target === this) {
        closeFinalLetter();
    }

});


/* FLOATING STARS */

function createStar() {

    const star = document.createElement('div');

    star.textContent = '✦';

    star.style.position = 'fixed';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = '100vh';
    star.style.color = '#b99bdc';
    star.style.fontSize = Math.random() * 12 + 8 + 'px';
    star.style.pointerEvents = 'none';
    star.style.zIndex = '1';

    document.body.appendChild(star);

    let position = 100;

    const movement = setInterval(function() {

        position -= 0.5;

        star.style.top = position + 'vh';

        if (position < -10) {
            clearInterval(movement);
            star.remove();
        }

    }, 30);

}

setInterval(createStar, 900);
