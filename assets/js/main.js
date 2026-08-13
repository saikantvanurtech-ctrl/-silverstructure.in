/*====================================================*
COMPONENT LOADER
*====================================================*/

function loadComponent(id, file) {

    const element =
        document.getElementById(id);


    if (!element) {

        console.error(
            "Element #" + id + " not found."
        );

        return Promise.resolve();

    }


    return fetch(file)

        .then(function (response) {

            if (!response.ok) {

                throw new Error(
                    file + " not found"
                );

            }

            return response.text();

        })

        .then(function (data) {

            element.innerHTML = data;

        })

        .catch(function (error) {

            console.error(
                "Component loading error:",
                error
            );

        });

}



/*====================================================*
STICKY HEADER
*====================================================*/

function initializeStickyHeader() {

    const header =
        document.getElementById(
            "mainHeader"
        );


    if (!header) {

        console.error(
            "mainHeader not found."
        );

        return;

    }


    function handleHeaderScroll() {

        if (window.scrollY > 50) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    }


    window.addEventListener(
        "scroll",
        handleHeaderScroll
    );


    handleHeaderScroll();

}


/*====================================================*
INITIALIZE WEBSITE
*====================================================*/

document.addEventListener(
    "DOMContentLoaded",
    function () {


        /*----------------------------------------------
        LOAD HEADER
        ----------------------------------------------*/

        loadComponent(
            "header",
            "components/header.html"
        )
        .then(function () {

            initializeStickyHeader();

        });



        /*----------------------------------------------
        LOAD SIDE MENU
        ----------------------------------------------*/

        loadComponent(
            "side-menu",
            "components/side-menu.html"
        );



        /*----------------------------------------------
        LOAD HOME SHOWCASE
        ----------------------------------------------*/

        loadComponent(
            "homeShowcase",
            "components/home-showcase.html"
        )
        .then(function () {


            /*------------------------------------------
            INITIALIZE HOME SHOWCASE
            ------------------------------------------*/

            initializeHomeShowcase();


            /*------------------------------------------
            INITIALIZE HOME STATISTICS
            ------------------------------------------*/

            initializeHomeStatistics();

        });

        loadComponent(
            "homeAbout",
            "components/home-about.html"
        )
        .then(function () {

            initializeHomeAbout();

        });

        loadComponent(
            "home-services",
            "components/home-services.html"
        ).then(function () {

            initializeHomeServices();

        });

        loadComponent(
            "home-projects",
            "components/home-projects.html"
        ).then(function () {

            initializeHomeProjects();

        });

        loadComponent(
            "home-testimonial",
            "components/home-testimonial.html"
        ).then(function () {

            initializeHomeTestimonial();

        });

        loadComponent(
            "home-footer",
            "components/footer.html"
        );

        loadComponent(
            "about-us-content",
            "components/about-us-content.html"
        );

        loadComponent(
            "about-testimonal",
            "components/about-testimonal.html"
        );

        loadComponent(
            "service-content",
            "components/service-content.html"
        );

        loadComponent(
            "contact-content",
            "components/contact-content.html"
        );

        loadComponent(
            "contact-info",
            "components/contact-info.html"
        );
    }
);