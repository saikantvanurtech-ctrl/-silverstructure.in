/*====================================================*
HOME ABOUT
*====================================================*/

function initializeHomeAbout() {


    /*================================================
    ELEMENTS
    =================================================*/

    const arrow =
        document.querySelector(
            ".home-about-image-arrow"
        );


    const mainImage =
        document.querySelector(
            ".home-about-main-image img"
        );


    const middleImage =
        document.querySelector(
            ".home-about-middle-image img"
        );


    const backImage =
        document.querySelector(
            ".home-about-back-image img"
        );


    /*================================================
    CHECK ELEMENTS
    =================================================*/

    if (
        !arrow ||
        !mainImage ||
        !middleImage ||
        !backImage
    ) {

        return;

    }


    /*================================================
    IMAGES
    =================================================*/

    const images = [

        "assets/images/home/about-1.jpg",

        "assets/images/home/about-2.jpg",

        "assets/images/home/about-3.jpg",
        
        "assets/images/home/about-4.jpg",

        "assets/images/home/about-5.jpg",

        "assets/images/home/about-6.jpg"

    ];


    /*================================================
    CURRENT IMAGE
    =================================================*/

    let currentIndex = 0;


    /*================================================
    CHANGE IMAGES
    =================================================*/

    function changeImages() {


        currentIndex =
            (currentIndex + 1) %
            images.length;


        const nextIndex =
            (currentIndex + 1) %
            images.length;


        const nextNextIndex =
            (currentIndex + 2) %
            images.length;


        mainImage.src =
            images[currentIndex];


        middleImage.src =
            images[nextIndex];


        backImage.src =
            images[nextNextIndex];

    }


    /*================================================
    ARROW CLICK
    =================================================*/

    arrow.addEventListener(
        "click",
        function () {

            changeImages();

        }
    );


    /*================================================
    AUTOMATIC SLIDER
    =================================================*/

    setInterval(
        function () {

            changeImages();

        },
        4000
    );


}