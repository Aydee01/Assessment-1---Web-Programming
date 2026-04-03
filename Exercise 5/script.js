const vid = document.getElementById('vid');         //gets the id of the video and puts it in the variable vid

vid.addEventListener('click', () => {               //function that checks if the variable has been 'clicked'
    if (vid.paused) {                               //if the video is paused and the variable is clicked, the variable will play
        vid.play();
    } else {                                        //if the variable is clicked the video will be paused
        vid.pause();
    }
});
