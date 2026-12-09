import "../scss/layout.scss";

document.addEventListener('DOMContentLoaded', function () {
    let tooltips = document.querySelectorAll('.plenta-tooltip');

    tooltips.forEach(function (tooltip) {
        tooltip.addEventListener('click', open);
        tooltip.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });

        function open() {
            let modal = document.querySelector('#plenta-modal-' + tooltip.dataset.id);
            if (!modal) {
                fetch('/_plenta/tooltip/' + tooltip.dataset.id).then(r => r.json()).then(r => {
                    modal = document.createElement('dialog');
                    modal.id = 'plenta-modal-' + tooltip.dataset.id;
                    modal.innerHTML = r.buffer;
                    modal.classList.add('plenta-modal');

                    r.classes.forEach(function (item) {
                        modal.classList.add(item);
                    });

                    let button = document.createElement('button');
                    button.innerText = r.buttonText;
                    button.addEventListener('click', function () {
                        modal.close();
                    });

                    button.classList.add('plenta-modal-close');
                    modal.append(button);

                    document.querySelector('body').append(modal);
                    modal.showModal();
                });
            } else {
                modal.showModal();
            }
        }
    });
});