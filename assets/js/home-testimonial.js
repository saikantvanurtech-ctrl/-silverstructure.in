/*====================================================*
HOME TESTIMONIAL
====================================================*/

function initializeHomeTestimonial() {


    /*================================================
    ELEMENTS
    =================================================*/

    const slider =
        document.querySelector(
            ".home-testimonial-slider"
        );


    const track =
        document.querySelector(
            ".home-testimonial-track"
        );


    const slides =
        document.querySelectorAll(
            ".home-testimonial-slide"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !slider ||
        !track ||
        !slides.length
    ) {

        return;

    }


    /*================================================
    VARIABLES
    =================================================*/

    let currentIndex = 0;

    let timer = null;

    const gap = 35;



    /*================================================
    CLONE FIRST SLIDE
    =================================================*/

    const firstSlide =
        slides[0].cloneNode(true);


    firstSlide.classList.add(
        "home-testimonial-clone"
    );


    track.appendChild(
        firstSlide
    );



    /*================================================
    GET SLIDE WIDTH
    =================================================*/

    function getSlideWidth() {

        return (
            slides[0]
                .getBoundingClientRect()
                .width
        );

    }



    /*================================================
    MOVE TESTIMONIAL
    =================================================*/

    function moveTestimonial() {


        currentIndex++;


        const slideWidth =
            getSlideWidth();


        const moveAmount =
            (
                slideWidth +
                gap
            ) *
            currentIndex;


        /*
            Move normally.

            1 → 2 → 3 → 1st CLONE
        */

        track.style.transform =
            "translateX(-" +
            moveAmount +
            "px)";


        /*
            When the cloned first review
            has finished showing...
        */

        if (
            currentIndex === slides.length
        ) {


            /*
                Wait for the normal
                slide animation to finish.
            */

            setTimeout(
                function () {


                    /*
                        Remove transition
                        temporarily.
                    */

                    track.style.transition =
                        "none";


                    /*
                        Go back to the
                        REAL first slide.
                    */

                    currentIndex = 0;


                    track.style.transform =
                        "translateX(0)";


                    /*
                        Force browser
                        to apply the reset.
                    */

                    void track.offsetWidth;


                    /*
                        Restore normal
                        animation.
                    */

                    track.style.transition =
                        "transform 0.9s ease";


                },
                900
            );

        }

    }



    /*================================================
    START AUTOMATIC SLIDER
    =================================================*/

    function startTestimonial() {


        stopTestimonial();


        timer =
            setInterval(
                function () {

                    moveTestimonial();

                },
                4000
            );

    }



    /*================================================
    STOP SLIDER
    =================================================*/

    function stopTestimonial() {


        if (
            timer !== null
        ) {

            clearInterval(timer);

            timer = null;

        }

    }



    /*================================================
    PAUSE ON HOVER
    =================================================*/

    slider.addEventListener(
        "mouseenter",
        function () {

            stopTestimonial();

        }
    );


    slider.addEventListener(
        "mouseleave",
        function () {

            startTestimonial();

        }
    );



    /*================================================
    RESIZE
    =================================================*/

    window.addEventListener(
        "resize",
        function () {


            currentIndex = 0;


            track.style.transition =
                "none";


            track.style.transform =
                "translateX(0)";


            void track.offsetWidth;


            track.style.transition =
                "transform 0.9s ease";

        }
    );



    /*================================================
    INITIAL POSITION
    =================================================*/

    track.style.transform =
        "translateX(0)";



    /*================================================
    START
    =================================================*/

    startTestimonial();

}