
(function () {
    'use strict';

    if (!window.Lampa) return;

    function start() {
        Lampa.Component.add('uakino', function () {
            var html = $('<div class="about"></div>');

            html.append(
                '<div class="about__text">' +
                '<h2>UAKino Player 1.1</h2>' +
                '<p>Розширення успішно запущене!</p>' +
                '<p>Український відеокаталог</p>' +
                '</div>'
            );

            this.create = function () {
                return html;
            };

            this.start = function () {
                this.render();
            };

            this.render = function () {
                return html;
            };
        });

        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') {
                Lampa.Menu.add({
                    title: 'UAKino',
                    component: 'uakino'
                });
            }
        });
    }

    start();
})();
