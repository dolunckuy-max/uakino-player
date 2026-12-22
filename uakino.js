
(function () {
    'use strict';

    var UAKINO = {
        name: 'UAKino',
        version: '1.0.0',

        start: function () {
            Lampa.Component.add('uakino', function () {
                var component = this;

                component.create = function () {
                    component.activity.loader(true);

                    component.activity.render().find('.uakino-content')
                        .remove();

                    var html = $('<div class="uakino-content"></div>');

                    html.append(
                        '<div class="uakino-title">' +
                        '<h2>UAKino</h2>' +
                        '<p>Український відеокаталог</p>' +
                        '<p>Власний каталог відео</p>' +
                        '</div>'
                    );

                    component.activity.render().append(html);
                    component.activity.loader(false);
                };

                component.start = function () {
                    component.create();
                };

                component.render = function () {
                    return component.activity.render();
                };
            });

            Lampa.Listener.follow('app', function (event) {
                if (event.type === 'ready') {
                    Lampa.Menu.add({
                        title: 'UAKino',
                        component: 'uakino',
                        icon: '<svg></svg>'
                    });
                }
            });
        }
    };

    if (window.Lampa) UAKINO.start();
})();
