/*====================================================*
HOME SERVICES
====================================================*/

function initializeHomeServices() {


    /*================================================
    ELEMENTS
    =================================================*/

    const slider =
        document.querySelector(
            ".home-services-slider"
        );


    const track =
        document.querySelector(
            ".home-services-track"
        );


    const cards =
        Array.from(
            document.querySelectorAll(
                ".home-service-card"
            )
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

    const gap = 24;

    const totalCards =
        cards.length;

    let currentIndex = 0;

    let timer = null;

    let isMoving = false;


    /*================================================
    SET CARD WIDTH
    =================================================*/

    function setCardWidth() {


        /*
        DESKTOP
        EXACTLY 3 CARDS
        */

        if (
            window.innerWidth > 768
        ) {


            const sliderWidth =
                slider.clientWidth;


            /*
            TWO GAPS BETWEEN
            THREE CARDS
            */

            const cardWidth =
                (
                    sliderWidth -
                    (gap * 2)
                ) / 3;


            track.style.setProperty(
                "--home-service-card-width",
                cardWidth + "px"
            );

        }


        /*
        MOBILE
        ONE CARD
        */

        else {


            const cardWidth =
                slider.clientWidth;


            track.style.setProperty(
                "--home-service-card-width",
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
    MOVE ONE CARD
    =================================================*/

    function moveSlider() {


        if (isMoving) {

            return;

        }


        isMoving = true;


        currentIndex++;


        /*
        NORMAL MOVEMENT
        */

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


        /*
        LAST POSITION

        After showing:

        7 8 9

        move to cloned-looking
        position:

        8 9 1
        */

        currentIndex =
            totalCards;


        /*
        Create seamless loop by
        temporarily using the
        first card again.
        */

        const firstCard =
            cards[0].cloneNode(true);


        firstCard.classList.add(
            "home-service-loop-card"
        );


        track.appendChild(
            firstCard
        );


        moveTrack(
            currentIndex,
            true
        );


        /*
        After animation reset
        to the real first card.
        */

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
    START
    =================================================*/

    function startSlider() {


        stopSlider();


        timer =
            setInterval(
                function () {

                    moveSlider();

                },
                4000
            );

    }


    /*================================================
    STOP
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
    RESIZE
    =================================================*/

    window.addEventListener(
        "resize",
        function () {


            stopSlider();


            currentIndex = 0;

            isMoving = false;


            /*
            Remove temporary loop card
            */

            const loopCard =
                track.querySelector(
                    ".home-service-loop-card"
                );


            if (loopCard) {

                loopCard.remove();

            }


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