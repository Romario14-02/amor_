/* =================================================
   CONFIGURACIÓN DE YOUTUBE
================================================= */

const YOUTUBE_VIDEO_ID =
    "p_1Osm5xE5Y";


let youtubePlayer = null;

let musicPlaying = false;



/* =================================================
   CUANDO LA API DE YOUTUBE TERMINA DE CARGAR
================================================= */

function onYouTubeIframeAPIReady() {

    youtubePlayer =
        new YT.Player(
            "youtubePlayer",
            {

                videoId:
                    YOUTUBE_VIDEO_ID,

                width:
                    "200",

                height:
                    "200",

                playerVars: {

                    autoplay: 0,

                    controls: 0,

                    rel: 0,

                    playsinline: 1,

                    loop: 1,

                    playlist:
                        YOUTUBE_VIDEO_ID

                },

                events: {

                    onReady:
                        function(event) {

                            console.log(
                                "🎵 Música lista"
                            );

                            event.target
                                .setVolume(100);

                        },


                    onStateChange:
                        function(event) {

                            if (
                                event.data ===
                                YT.PlayerState.ENDED
                            ) {

                                youtubePlayer
                                    .playVideo();

                            }

                        },


                    onError:
                        function(event) {

                            console.error(
                                "Error de YouTube:",
                                event.data
                            );

                        },


                    onAutoplayBlocked:
                        function() {

                            console.log(
                                "El navegador bloqueó la reproducción automática."
                            );

                        }

                }

            }
        );

}



/* =================================================
   BOTÓN DE MÚSICA
================================================= */

const musicButton =
    document.getElementById(
        "musicButton"
    );


musicButton.addEventListener(
    "click",
    function() {


        /* -----------------------------------------
           YOUTUBE TODAVÍA NO ESTÁ LISTO
        ----------------------------------------- */

        if (!youtubePlayer) {

            alert(
                "Espera unos segundos a que cargue la música ❤️"
            );

            return;

        }



        /* -----------------------------------------
           REPRODUCIR
        ----------------------------------------- */

        if (!musicPlaying) {


            youtubePlayer.unMute();

            youtubePlayer.setVolume(100);

            youtubePlayer.playVideo();


            musicPlaying = true;


            musicButton.innerHTML =
                "🎶 Música encendida ❤️";


            musicButton.classList.add(
                "playing"
            );


        }



        /* -----------------------------------------
           PAUSAR
        ----------------------------------------- */

        else {


            youtubePlayer.pauseVideo();


            musicPlaying = false;


            musicButton.innerHTML =
                "🎵 Música";


            musicButton.classList.remove(
                "playing"
            );

        }

    }
);





/* =================================================
   VELA
================================================= */

const candleButton =
    document.getElementById(
        "candleButton"
    );


const candleText =
    document.getElementById(
        "candleText"
    );


const flame =
    document.getElementById(
        "flame"
    );


const candleGlow =
    document.getElementById(
        "candleGlow"
    );


const smoke =
    document.getElementById(
        "smoke"
    );


const wish =
    document.getElementById(
        "wish"
    );


let candleOn = true;



/* =================================================
   ENCENDER / APAGAR VELA
================================================= */

candleButton.addEventListener(
    "click",
    function() {


        candleOn =
            !candleOn;



        /* -----------------------------------------
           ENCENDER
        ----------------------------------------- */

        if (candleOn) {


            flame.style.display =
                "block";


            candleGlow.style.display =
                "block";


            smoke.classList.remove(
                "active"
            );


            candleText.textContent =
                "Apagar la vela";


            candleButton.firstChild
                .textContent =
                "🕯️ ";


            wish.textContent =
                "✨ Pide un deseo, mi amor... ✨";

        }



        /* -----------------------------------------
           APAGAR
        ----------------------------------------- */

        else {


            flame.style.display =
                "none";


            candleGlow.style.display =
                "none";


            smoke.classList.remove(
                "active"
            );


            void smoke.offsetWidth;


            smoke.classList.add(
                "active"
            );


            candleText.textContent =
                "Encender la vela";


            candleButton.firstChild
                .textContent =
                "🔥 ";


            wish.textContent =
                "💨 La vela se apagó... " +
                "¡Deseo concedido! ❤️";


            createLoveHearts();

        }

    }
);





/* =================================================
   CORAZONES ESPECIALES
================================================= */

function createLoveHearts() {


    const hearts = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "💓"

    ];


    for (
        let i = 0;
        i < 20;
        i++
    ) {


        const heart =
            document.createElement(
                "div"
            );


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.position =
            "fixed";


        heart.style.left =
            (
                35 +
                Math.random() * 30
            ) + "%";


        heart.style.top =
            "60%";


        heart.style.fontSize =
            (
                18 +
                Math.random() * 25
            ) + "px";


        heart.style.zIndex =
            "999";


        heart.style.pointerEvents =
            "none";


        document.body.appendChild(
            heart
        );


        const randomX =
            (
                Math.random() - .5
            ) * 350;


        const randomY =
            180 +
            Math.random() * 300;


        heart.animate(

            [

                {

                    transform:
                        "translate(0,0) scale(.5)",

                    opacity: 0

                },

                {

                    transform:
                        "translate(" +
                        randomX +
                        "px,-" +
                        (randomY / 2) +
                        "px) scale(1.2)",

                    opacity: 1

                },

                {

                    transform:
                        "translate(" +
                        (randomX * 1.5) +
                        "px,-" +
                        randomY +
                        "px) scale(.7)",

                    opacity: 0

                }

            ],

            {

                duration:
                    1800 +
                    Math.random() * 1200,

                easing:
                    "ease-out"

            }

        );


        setTimeout(
            function() {

                heart.remove();

            },
            3200
        );

    }

}



/* =================================================
   ANIMACIÓN DEL DESEO
================================================= */

wish.addEventListener(
    "click",
    function() {


        wish.animate(

            [

                {
                    transform:
                        "scale(1)"
                },

                {
                    transform:
                        "scale(1.15)"
                },

                {
                    transform:
                        "scale(1)"
                }

            ],

            {

                duration: 500,

                easing:
                    "ease-in-out"

            }

        );

    }
);





/* =================================================
   MENSAJE DE CONSOLA
================================================= */

console.log(
    "❤️ Feliz cumpleaños Yessineth Jeanet Ali Monroy ❤️"
);

console.log(
    "🎂 22 años 🎂"
);

console.log(
    "🎵 Video de YouTube: p_1Osm5xE5Y"
);