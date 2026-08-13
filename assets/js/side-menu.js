/*====================================================*
MOBILE SIDE MENU
*====================================================*/


/*====================================================*
OPEN MOBILE SIDE MENU
*====================================================*/

function openMobileMenu() {

    const sideMenu =
        document.getElementById(
            "mobileSideMenu"
        );


    const overlay =
        document.getElementById(
            "mobileMenuOverlay"
        );


    const menuButton =
        document.getElementById(
            "mobileMenuButton"
        );


    if (!sideMenu || !overlay) {

        return;

    }


    sideMenu.classList.add(
        "open"
    );


    overlay.classList.add(
        "open"
    );


    document.body.classList.add(
        "menu-open"
    );


    if (menuButton) {

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

    }


    sideMenu.setAttribute(
        "aria-hidden",
        "false"
    );

}



/*====================================================*
CLOSE MOBILE SIDE MENU
*====================================================*/

function closeMobileMenu() {

    const sideMenu =
        document.getElementById(
            "mobileSideMenu"
        );


    const overlay =
        document.getElementById(
            "mobileMenuOverlay"
        );


    const menuButton =
        document.getElementById(
            "mobileMenuButton"
        );


    if (!sideMenu || !overlay) {

        return;

    }


    sideMenu.classList.remove(
        "open"
    );


    overlay.classList.remove(
        "open"
    );


    document.body.classList.remove(
        "menu-open"
    );


    if (menuButton) {

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }


    sideMenu.setAttribute(
        "aria-hidden",
        "true"
    );

}



/*====================================================*
MOBILE MENU CLICK EVENTS
====================================================*/

document.addEventListener(
    "click",
    function (event) {


        /*----------------------------------------------
        HAMBURGER BUTTON
        ----------------------------------------------*/

        const menuButton =
            event.target.closest(
                "#mobileMenuButton"
            );


        if (menuButton) {

            openMobileMenu();

            return;

        }



        /*----------------------------------------------
        CLOSE BUTTON
        ----------------------------------------------*/

        const closeButton =
            event.target.closest(
                "#sideMenuClose"
            );


        if (closeButton) {

            closeMobileMenu();

            return;

        }



        /*----------------------------------------------
        DARK OVERLAY
        ----------------------------------------------*/

        const overlay =
            event.target.closest(
                "#mobileMenuOverlay"
            );


        if (overlay) {

            closeMobileMenu();

            return;

        }



        /*----------------------------------------------
        SIDE MENU LINKS
        ----------------------------------------------*/

        const menuLink =
            event.target.closest(
                ".side-menu-link"
            );


        if (menuLink) {

            closeMobileMenu();

        }

    }
);



/*====================================================*
ESCAPE KEY
====================================================*/

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            closeMobileMenu();

        }

    }
);