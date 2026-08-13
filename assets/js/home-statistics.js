/*====================================================*
HOME STATISTICS
====================================================*/

function initializeHomeStatistics() {


    /*================================================
    ELEMENTS
    =================================================*/

    const counters =
        document.querySelectorAll(
            ".home-stat-number"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (!counters.length) {

        return;

    }


    /*================================================
    ANIMATION SETTINGS
    =================================================*/

    const duration = 1800;


    /*================================================
    ANIMATE COUNTER
    =================================================*/

    function animateCounter(counter) {


        /*--------------------------------------------
        GET FINAL VALUE
        --------------------------------------------*/

        const finalText =
            counter.textContent.trim();


        const finalNumber =
            parseInt(
                finalText.replace(
                    /[^0-9]/g,
                    ""
                ),
                10
            );


        if (
            isNaN(finalNumber)
        ) {

            return;

        }


        /*--------------------------------------------
        SAVE SUFFIX
        --------------------------------------------*/

        const suffix =
            finalText.includes("+")
                ? "+"
                : "";


        /*--------------------------------------------
        START VALUE
        --------------------------------------------*/

        const startTime =
            performance.now();


        /*--------------------------------------------
        ANIMATION
        --------------------------------------------*/

        function updateCounter(currentTime) {


            const elapsed =
                currentTime -
                startTime;


            const progress =
                Math.min(
                    elapsed / duration,
                    1
                );


            /*----------------------------------------
            SMOOTH EASING
            ----------------------------------------*/

            const easedProgress =
                1 -
                Math.pow(
                    1 - progress,
                    3
                );


            const currentValue =
                Math.floor(
                    easedProgress *
                    finalNumber
                );


            counter.textContent =
                currentValue +
                suffix;


            /*----------------------------------------
            CONTINUE
            ----------------------------------------*/

            if (
                progress < 1
            ) {

                requestAnimationFrame(
                    updateCounter
                );

            } else {

                counter.textContent =
                    finalNumber +
                    suffix;

            }

        }


        requestAnimationFrame(
            updateCounter
        );

    }


    /*================================================
    INTERSECTION OBSERVER
    =================================================*/

    const observer =
        new IntersectionObserver(
            function (
                entries,
                observerInstance
            ) {


                entries.forEach(
                    function (entry) {


                        if (
                            entry.isIntersecting
                        ) {


                            /*--------------------
                            START COUNTERS
                            --------------------*/

                            counters.forEach(
                                function (counter) {

                                    animateCounter(
                                        counter
                                    );

                                }
                            );


                            /*--------------------
                            RUN ONLY ONCE
                            --------------------*/

                            observerInstance.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.35
            }
        );


    /*================================================
    OBSERVE STATISTICS SECTION
    =================================================*/

    const statisticsSection =
        document.querySelector(
            ".home-statistics"
        );


    if (
        statisticsSection
    ) {

        observer.observe(
            statisticsSection
        );

    }

}