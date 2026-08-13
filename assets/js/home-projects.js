/*====================================================*
HOME PROJECTS
====================================================*/

function initializeHomeProjects() {


    /*================================================
    ELEMENTS
    =================================================*/

    const slider =
        document.querySelector(
            ".home-projects-slider"
        );


    const track =
        document.querySelector(
            ".home-projects-track"
        );


    const cards =
        Array.from(
            document.querySelectorAll(
                ".home-project-card"
            )
        );


    const previousButton =
        document.querySelector(
            ".home-projects-arrow-left"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !slider ||
        !track ||
        !cards.length
    ) {

        return;

    }


    /*================================================
    VARIABLES
    =================================================*/

    const gap = 20;

    const totalCards =
        cards.length;

    let currentIndex = 0;

    let timer = null;

    let isMoving = false;


    /*================================================
    SET CARD WIDTH
    =================================================*/

    function setCardWidth() {


        /*============================================
        DESKTOP
        EXACTLY 3 CARDS
        ============================================*/

        if (
            window.innerWidth > 768
        ) {


            const sliderWidth =
                slider.clientWidth;


            const cardWidth =
                (
                    sliderWidth -
                    (gap * 2)
                ) / 3;


            track.style.setProperty(
                "--home-project-card-width",
                cardWidth + "px"
            );

        }


        /*============================================
        MOBILE
        ONE CARD
        ============================================*/

        else {


            const cardWidth =
                slider.clientWidth;


            track.style.setProperty(
                "--home-project-card-width",
                cardWidth + "px"
            );

        }

    }


    /*================================================
    MOVE TRACK
    =================================================*/

    function moveTrack(
        index,
        animate
    ) {


        const cardWidth =
            cards[0].offsetWidth;


        const distance =
            (
                cardWidth + gap
            ) * index;


        if (animate) {

            track.style.transition =
                "transform 0.8s ease";

        }

        else {

            track.style.transition =
                "none";

        }


        track.style.transform =
            "translate3d(-" +
            distance +
            "px, 0, 0)";

    }


    /*================================================
    MOVE TO NEXT
    =================================================*/

    function moveNext() {


        if (isMoving) {

            return;

        }


        isMoving = true;


        currentIndex++;


        /*============================================
        NORMAL MOVEMENT
        ============================================*/

        if (
            currentIndex <
            totalCards
        ) {


            moveTrack(
                currentIndex,
                true
            );


            setTimeout(
                function () {

                    isMoving = false;

                },
                850
            );


            return;

        }


        /*============================================
        LAST CARD

        Real:

        7 8 9

        Temporary:

        8 9 1
        ============================================*/

        const firstCard =
            cards[0].cloneNode(true);


        firstCard.classList.add(
            "home-project-loop-card"
        );


        track.appendChild(
            firstCard
        );


        moveTrack(
            totalCards,
            true
        );


        setTimeout(
            function () {


                firstCard.remove();


                currentIndex = 0;


                moveTrack(
                    0,
                    false
                );


                isMoving = false;


            },
            850
        );

    }


    /*================================================
    MOVE PREVIOUS
    =================================================*/

    function movePrevious() {


        if (isMoving) {

            return;

        }


        /*
        If we are at first card,
        go to the last group.
        */

        if (
            currentIndex === 0
        ) {

            currentIndex =
                totalCards - 1;

        }

        else {

            currentIndex--;

        }


        moveTrack(
            currentIndex,
            true
        );

    }


    /*================================================
    START AUTO SLIDER
    =================================================*/

    function startSlider() {


        stopSlider();


        timer =
            setInterval(
                function () {

                    moveNext();

                },
                3000
            );

    }


    /*================================================
    STOP AUTO SLIDER
    =================================================*/

    function stopSlider() {


        if (
            timer !== null
        ) {

            clearInterval(
                timer
            );

            timer = null;

        }

    }


    /*================================================
    PREVIOUS BUTTON
    =================================================*/

    if (
        previousButton
    ) {

        previousButton.addEventListener(
            "click",
            function () {


                stopSlider();


                movePrevious();


                startSlider();

            }
        );

    }


    /*================================================
    HOVER
    =================================================*/

    slider.addEventListener(
        "mouseenter",
        function () {

            stopSlider();

        }
    );


    slider.addEventListener(
        "mouseleave",
        function () {

            startSlider();

        }
    );


    /*================================================
    RESIZE
    =================================================*/

    window.addEventListener(
        "resize",
        function () {


            stopSlider();


            /*
            Remove temporary card
            */

            const loopCard =
                track.querySelector(
                    ".home-project-loop-card"
                );


            if (loopCard) {

                loopCard.remove();

            }


            currentIndex = 0;

            isMoving = false;


            setCardWidth();


            moveTrack(
                0,
                false
            );


            startSlider();

        }
    );


    /*================================================
    INITIALIZE
    =================================================*/

    setCardWidth();


    moveTrack(
        0,
        false
    );


    startSlider();

}