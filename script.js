document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-zine');
    const coverFlap = document.getElementById('cover-flap');

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('open') === 'true' && coverFlap) {
        coverFlap.style.display = 'none'; 
    }

    if (openBtn) {
        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            coverFlap.classList.add('cover-open');
            setTimeout(() => { coverFlap.style.display = 'none'; }, 1200);
        });
    }

    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.id === 'open-zine') return;

            if (this.hostname === window.location.hostname) {
                e.preventDefault();
                let target = this.getAttribute('href');
                
               
                if (target === 'index.html') {
                    target = 'index.html?open=true';
                }

                const rightPage = document.querySelector('.page.right');
                const leftPage = document.querySelector('.page.left');

                if (this.classList.contains('back-link')) {
                    leftPage.classList.add('page-flip-backward');
                } else {
                    rightPage.classList.add('page-flip-forward');
                }

                setTimeout(() => {
                    window.location.href = target;
                }, 850);
            }
        });
    });
});