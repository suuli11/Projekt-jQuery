$(document).ready(function () {

    let counter = 1;

    // DATATABLE
    let table = $("#musicTable").DataTable({

        language: {
            url: "https://cdn.datatables.net/plug-ins/1.13.8/i18n/pl.json"
        }

    });

    // VALIDATION
    $("#musicForm").validate({

        rules: {

            title: {
                required: true,
                minlength: 2
            },

            artist: {
                required: true
            },

            genre: {
                required: true
            },

            rating: {
                required: true,
                min: 1,
                max: 10
            }

        },

        messages: {

            title: {
                required: "Podaj tytuł utworu",
                minlength: "Minimum 2 znaki"
            },

            artist: {
                required: "Podaj wykonawcę"
            },

            genre: {
                required: "Wybierz gatunek"
            },

            rating: {
                required: "Podaj ocenę",
                min: "Minimalna ocena to 1",
                max: "Maksymalna ocena to 10"
            }

        },

        submitHandler: function () {

            let title = $("#title").val();
            let artist = $("#artist").val();
            let genre = $("#genre").val();
            let rating = $("#rating").val();

            table.row.add([

                counter,

                title,

                artist,

                genre,

                rating,

                '<span class="status">Normalny</span>',

                `
                <button class="favBtn btn btn-success btn-sm">
                    Ulubione
                </button>

                <button class="deleteBtn btn btn-danger btn-sm">
                    Usuń
                </button>
                `

            ]).draw(false);

            // LICZNIK
            $("#songCounter").text(counter);

            counter++;

            // RESET
            $("#musicForm")[0].reset();

            // ANIMACJA
            $("#musicTable").hide().fadeIn(600);

        }

    });

    // USUWANIE
    $("#musicTable tbody").on(
        "click",
        ".deleteBtn",
        function () {

            let row = $(this).closest("tr");

            row.fadeOut(400, function () {

                table.row(row).remove().draw();

            });

        }
    );

    // ULUBIONE
    $("#musicTable tbody").on(
        "click",
        ".favBtn",
        function () {

            let row = $(this).closest("tr");

            row.toggleClass("favorite-row");

            let status = row.find(".status");

            if (row.hasClass("favorite-row")) {

                status.text("Ulubiony");

            } else {

                status.text("Normalny");

            }

            row.animate({
                opacity: 0.5
            }, 150).animate({
                opacity: 1
            }, 150);

        }
    );

    // KEYUP
    $("#title").keyup(function () {

        let value = $(this).val();

        if (value.length > 0) {

            $("#mainTitle").text(value);

        } else {

            $("#mainTitle").text("Moja lista utworów");

        }

    });

    // HOVER
    $(".menu-btn").hover(

        function () {
            $(this).css("letter-spacing", "1px");
        },

        function () {
            $(this).css("letter-spacing", "0px");
        }

    );

    // TOGGLE TABLE
    $("#toggleTable").click(function () {

        $(".table-box").slideToggle();

    });

    // MOTYW
    $("#themeBtn").click(function () {

        $("body").toggleClass("light-mode");

    });

});