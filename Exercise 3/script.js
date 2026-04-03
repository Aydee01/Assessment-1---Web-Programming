/*variables for the first image*/
let brightness = 100                                                /*sets the brightness to it's default brightness*/                  
let contrast = 100                                                  /*sets the contrast to it's default contrast*/
let grayscale = 0                                                   /*sets the grayscale to it's default grayscale*/

/*variables for the second image*/
let brightness1 = 100                                           
let contrast1 = 100
let grayscale1 = 0

/*variables for the third image*/
let brightness2 = 100                                           
let contrast2 = 100
let grayscale2 = 0

/*applies the adjusted filters to the first image*/
function applyFilters() {                                           
    const img = document.getElementById("Iris");                    /*takes the image id and applies to a variable*/
    img.style.filter = "brightness(" + brightness + "%)" +          /*applies filter adjustments to the img variable*/
                       "contrast(" + contrast + "%)" +
                       "grayscale(" + grayscale +"%)"
}

/*applies the adjusted filters to the second image*/
function applyFilters1() {
    const img = document.getElementById("Orchid");
    img.style.filter = "brightness(" + brightness1 + "%)" + 
                       "contrast(" + contrast1 + "%)" +
                       "grayscale(" + grayscale1 +"%)"
}

/*applies the adjusted filters to the third image*/
function applyFilters2() {
    const img = document.getElementById("Lily");
    img.style.filter = "brightness(" + brightness2 + "%)" + 
                       "contrast(" + contrast2 + "%)" +
                       "grayscale(" + grayscale2 +"%)"
}

/* ~ ~ ~ ~ ~ ~ ~ Filter adjustment functions for the first image ~ ~ ~ ~ ~ ~ ~ */ 

/*increases the first image's brightness*/
function briIncrease() {                                            
    brightness += 25;                                               /*increases brightness by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}

/*decreases the first image's brightness*/
function briDecrease() {
    brightness -= 25;                                               /*decreases brightness by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}

/*increases the first image's contrast*/
function conIncrease() {
    contrast += 25;                                                 /*increases contrast by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}

/*decreases the first image's contrast*/
function conDecrease() {
    contrast -= 25;                                                 /*decreases contrast by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}

/*increases the first image's grayscale*/
function gryIncrease() {
    grayscale += 25;                                                /*increases grayscale by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}

/*decreases the first image's grayscale*/
function gryDecrease() {
    grayscale -= 25;                                                /*decreases grayscale by 25%*/
    applyFilters();                                                 /*calls the filter application function for the first image*/
}


function imgReset() {                                               /*resets all applied filters*/
    brightness = 100                                                /*sets values back to its default*/
    contrast = 100
    grayscale = 0
    applyFilters();                                                 /*calls the filter application function for the first image*/
}


/* ~ ~ ~ ~ ~ ~ ~ Filter adjustment functions for the second image ~ ~ ~ ~ ~ ~ ~ */ 
/*same functions as the previous functions*/
function briIncrease1() {
    brightness1 += 25;
    applyFilters1();
}

function briDecrease1() {
    brightness1 -= 25;
    applyFilters1();
}

function conIncrease1() {
    contrast1 += 25;
    applyFilters1();
}

function conDecrease1() {
    contrast1 -= 25;
    applyFilters1();
}

function gryIncrease1() {
    grayscale1 += 25;
    applyFilters1();
}

function gryDecrease1() {
    grayscale1 -= 25;
    applyFilters1();
}

function imgReset1() {
    brightness1 = 100
    contrast1 = 100
    grayscale1 = 0
    applyFilters1();
}


/* ~ ~ ~ ~ ~ ~ ~ Filter adjustment functions for the third image ~ ~ ~ ~ ~ ~ ~ */ 
/*same functions as the previous functions*/

function briIncrease2() {
    brightness2 += 25;
    applyFilters2();
}

function briDecrease2() {
    brightness2 -= 25;
    applyFilters2();
}

function conIncrease2() {
    contrast2 += 25;
    applyFilters2();
}

function conDecrease2() {
    contrast2 -= 25;
    applyFilters2();
}

function gryIncrease2() {
    grayscale2 += 25;
    applyFilters2();
}

function gryDecrease2() {
    grayscale2 -= 25;
    applyFilters2();
}

function imgReset2() {
    brightness2 = 100
    contrast2 = 100
    grayscale2 = 0
    applyFilters2();
}