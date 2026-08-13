/*====================================================*
HOME IMAGE SHOWCASE
*====================================================*/

function initializeHomeShowcase() {


    /*================================================
    ELEMENTS
    =================================================*/

    const mainImage =
        document.getElementById(
            "showcaseMainImage"
        );


    const thumbnails =
        document.querySelectorAll(
            ".showcase-thumbnail"
        );


    const previousButton =
        document.getElementById(
            "showcasePrev"
        );


    const nextButton =
        document.getElementById(
            "showcaseNext"
        );


    const title =
        document.getElementById(
            "showcaseTitle"
        );


    const description =
        document.getElementById(
            "showcaseDescription"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !mainImage ||
        !thumbnails.length
    ) {

        console.error(
            "Home showcase elements not found."
        );

        return;

    }


    /*================================================
    IMAGE DATA
    =================================================*/

    const images = [

        {
            image:
                "assets/images/home/home-1.jpg",

            title:
                "Building Your Dreams<br>One Home at a Time",

            description:
                "At Silver Structure, we accept as true with in developing spaces in which dreams come actual. Every home we build is designed to carry comfort, fashion, and happiness for your life."
        },


        {
            image:
                "assets/images/home/home-2.jpg",

            title:
                "Building Dreams, <br> Creating Value",

            description:
                "Silver Structure transforms your desires into truth via offering first-rate houses and commercial spaces. We focus on offering homes that grow in cost through the years."
        },


        {
            image:
                "assets/images/home/home-3.jpg",

            title:
                "Building Dreams with<br> Precision and Passion",

            description:
                "Silver Structure specializes in making long-lasting architectural designs that mix traditional looks with contemporary creativity, resulting in buildings that are practical and attractive."
        },


        {
            image:
                "assets/images/home/home-4.jpg",

            title:
                "Innovative Designs,<br> Lasting Impressions",

            description:
                "At Silver Structure, they always look for new  to improve their projects. They concentrate on creating areas that do more than just work well; they also make a memorable impact on everyone who uses them."
        },


        {
            image:
                "assets/images/home/home-5.jpg",

            title:
                "Designed With Purpose<br>Built With Care",

            description:
                "From the first concept to the final finish, every part of our work is guided by quality and precision."
        },


        {
            image:
                "assets/images/home/home-6.jpg",

            title:
                "Your Vision, Our Blueprint",

            description:
                "Silver Structure works closely with clients to make their ideas come true, offering personalized architectural solutions that match each client's specific needs and dreams."
        }

    ];


    /*================================================
    VARIABLES
    =================================================*/

    let currentIndex = 0;

    let thumbnailStart = 0;

    let mobileAutoPlay = null;


    /*================================================
    NUMBER OF VISIBLE THUMBNAILS
    =================================================*/

    function getVisibleCount() {

        if (
            window.innerWidth <= 768
        ) {

            return 0;

        }


        return 3;

    }


    /*================================================
    UPDATE THUMBNAILS
    =================================================*/

    function updateThumbnails() {

        const visibleCount =
            getVisibleCount();


        /*--------------------------------------------
        MOBILE
        --------------------------------------------*/

        if (visibleCount === 0) {

            thumbnails.forEach(
                function (thumbnail) {

                    thumbnail.style.display =
                        "none";

                }
            );

            return;

        }


        /*--------------------------------------------
        MAKE SURE START INDEX IS VALID
        --------------------------------------------*/

        const maximumStart =
            images.length -
            visibleCount;


        if (
            thumbnailStart < 0
        ) {

            thumbnailStart = 0;

        }


        if (
            thumbnailStart > maximumStart
        ) {

            thumbnailStart =
                maximumStart;

        }


        /*--------------------------------------------
        SHOW ONLY 3 THUMBNAILS
        --------------------------------------------*/

        thumbnails.forEach(
            function (thumbnail, index) {

                const isVisible =
                    index >= thumbnailStart &&
                    index <
                    thumbnailStart +
                    visibleCount;


                if (isVisible) {

                    thumbnail.style.display =
                        "block";

                } else {

                    thumbnail.style.display =
                        "none";

                }

            }
        );

    }


    /*================================================
    MAKE SELECTED THUMBNAIL VISIBLE
    =================================================*/

    function makeThumbnailVisible(index) {

        const visibleCount =
            getVisibleCount();


        if (visibleCount === 0) {

            return;

        }


        /*--------------------------------------------
        SELECTED IMAGE IS BEFORE CURRENT WINDOW
        --------------------------------------------*/

        if (
            index < thumbnailStart
        ) {

            thumbnailStart =
                index;

        }


        /*--------------------------------------------
        SELECTED IMAGE IS AFTER CURRENT WINDOW
        --------------------------------------------*/

        if (
            index >=
            thumbnailStart +
            visibleCount
        ) {

            thumbnailStart =
                index -
                visibleCount +
                1;

        }


        updateThumbnails();

    }


    /*================================================
    CHANGE MAIN IMAGE
    =================================================*/

    function changeImage(index) {


        /*--------------------------------------------
        LOOP BACKWARD
        --------------------------------------------*/

        if (
            index < 0
        ) {

            index =
                images.length - 1;

        }


        /*--------------------------------------------
        LOOP FORWARD
        --------------------------------------------*/

        if (
            index >= images.length
        ) {

            index = 0;

        }


        currentIndex =
            index;


        /*--------------------------------------------
        MAKE SELECTED THUMBNAIL VISIBLE
        --------------------------------------------*/

        makeThumbnailVisible(
            index
        );


        /*--------------------------------------------
        FADE OUT MAIN IMAGE
        --------------------------------------------*/

        mainImage.style.opacity =
            "0";


        setTimeout(
            function () {

                mainImage.src =
                    images[index].image;


                mainImage.style.opacity =
                    "1";

            },
            180
        );


        /*--------------------------------------------
        ACTIVE THUMBNAIL
        --------------------------------------------*/

        thumbnails.forEach(
            function (
                thumbnail,
                thumbnailIndex
            ) {

                thumbnail.classList.toggle(
                    "active",
                    thumbnailIndex === index
                );

            }
        );


        /*--------------------------------------------
        TITLE
        --------------------------------------------*/

        if (title) {

            title.innerHTML =
                images[index].title;

        }


        /*--------------------------------------------
        DESCRIPTION
        --------------------------------------------*/

        if (description) {

            description.textContent =
                images[index].description;

        }

    }


    /*================================================
    THUMBNAIL CLICK
    =================================================*/

    thumbnails.forEach(
        function (thumbnail) {

            thumbnail.addEventListener(
                "click",
                function () {

                    const index =
                        Number(
                            thumbnail.dataset.index
                        );


                    changeImage(
                        index
                    );

                }
            );


            /*----------------------------------------
            DESKTOP HOVER
            ----------------------------------------*/

            thumbnail.addEventListener(
                "mouseenter",
                function () {

                    if (
                        window.innerWidth > 768
                    ) {

                        const index =
                            Number(
                                thumbnail.dataset.index
                            );


                        changeImage(
                            index
                        );

                    }

                }
            );

        }
    );


    /*================================================
    PREVIOUS THUMBNAIL GROUP
    =================================================*/

    if (previousButton) {

        previousButton.addEventListener(
            "click",
            function () {


                /*------------------------------------
                MOVE THUMBNAIL WINDOW LEFT
                ------------------------------------*/

                thumbnailStart--;


                if (
                    thumbnailStart < 0
                ) {

                    thumbnailStart =
                        images.length - 3;

                }


                updateThumbnails();


                /*------------------------------------
                CHANGE MAIN IMAGE
                ------------------------------------*/

                let newIndex =
                    currentIndex - 1;


                if (
                    newIndex < 0
                ) {

                    newIndex =
                        images.length - 1;

                }


                changeImage(
                    newIndex
                );

            }
        );

    }


    /*================================================
    NEXT THUMBNAIL GROUP
    =================================================*/

    if (nextButton) {

        nextButton.addEventListener(
            "click",
            function () {


                /*------------------------------------
                MOVE THUMBNAIL WINDOW RIGHT
                ------------------------------------*/

                thumbnailStart++;


                if (
                    thumbnailStart >
                    images.length - 3
                ) {

                    thumbnailStart =
                        0;

                }


                updateThumbnails();


                /*------------------------------------
                CHANGE MAIN IMAGE
                ------------------------------------*/

                let newIndex =
                    currentIndex + 1;


                if (
                    newIndex >= images.length
                ) {

                    newIndex = 0;

                }


                changeImage(
                    newIndex
                );

            }
        );

    }


    /*================================================
    MOBILE AUTO PLAY
    =================================================*/

    function startMobileAutoPlay() {


        stopMobileAutoPlay();


        if (
            window.innerWidth <= 768
        ) {

            mobileAutoPlay =
                setInterval(
                    function () {

                        changeImage(
                            currentIndex + 1
                        );

                    },
                    3500
                );

        }

    }


    /*================================================
    STOP MOBILE AUTO PLAY
    =================================================*/

    function stopMobileAutoPlay() {

        if (
            mobileAutoPlay
        ) {

            clearInterval(
                mobileAutoPlay
            );


            mobileAutoPlay =
                null;

        }

    }


    /*================================================
    WINDOW RESIZE
    =================================================*/

    window.addEventListener(
        "resize",
        function () {

            updateThumbnails();

            startMobileAutoPlay();

        }
    );


    /*================================================
    INITIALIZE
    =================================================*/

    updateThumbnails();


    changeImage(
        0
    );


    startMobileAutoPlay();

}