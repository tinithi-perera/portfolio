const textElement = document.getElementById("typing-text");

const texts = [
    "IT Undergraduate",
    "Web Developer",
    "Java Programmer",
    "Database Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;


function typeEffect(){

    let currentText = texts[textIndex];

    if(isDeleting){

        textElement.textContent =
        currentText.substring(0, charIndex--);

    }else{

        textElement.textContent =
        currentText.substring(0, charIndex++);

    }


    // When word is completed
    if(!isDeleting && charIndex === currentText.length){

        isDeleting = true;

        setTimeout(typeEffect,1000);

    }

    // When word is deleted
    else if(isDeleting && charIndex === 0){

        isDeleting = false;

        textIndex++;

        if(textIndex === texts.length){
            textIndex = 0;
        }

        setTimeout(typeEffect,500);

    }

    else{

        setTimeout(typeEffect,100);

    }

}


typeEffect();