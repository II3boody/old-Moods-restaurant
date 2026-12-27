// Navbar + sidebar behaviour
document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.mn-bar');
    const drawer = document.querySelector('.mn-drawer');
    const overlay = document.querySelector('.mn-overlay');
    const openBtn = document.querySelector('.mn-open');
    const closeBtn = document.querySelector('.mn-close');
    const cartLink = document.querySelector('.mn-cart');

    const isLoggedIn = () => Boolean(
        localStorage.getItem('loggedInUser') ||
        localStorage.getItem('loggedInUserName')
    );

    if (cartLink) cartLink.hidden = !isLoggedIn();

    function setOpen(open) {
        drawer.classList.toggle('open', open);
        overlay.hidden = !open;
        document.body.classList.toggle('menu-open', open);
        openBtn.setAttribute('aria-expanded', String(open));
    }
    function close() {
        setOpen(false);
        openBtn.focus();
    }
    openBtn.addEventListener('click', () => { setOpen(true); closeBtn.focus(); });
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) close();
    });

    const page = location.pathname.split('/').pop() || 'index.html';
    drawer.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
    });

    const onScroll = () => bar.classList.toggle('scrolled', window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // User name + sign in / out
    const box = document.getElementById('userNameDiv');
    const name = localStorage.getItem('loggedInUserName');
    const userBtn = document.createElement('button');
    const menu = document.createElement('div');
    const action = document.createElement('button');
    userBtn.type = action.type = 'button';
    userBtn.className = 'mn-user';
    menu.className = 'mn-user-menu';
    menu.hidden = true;
    menu.append(action);
    box.append(userBtn, menu);

    function label() {
        const ar = document.documentElement.lang === 'ar';
        userBtn.textContent = name || (ar ? 'زائر' : 'Guest');
        action.textContent = name ? (ar ? 'تسجيل الخروج' : 'Sign Out') : (ar ? 'تسجيل الدخول' : 'Log In');
    }
    userBtn.addEventListener('click', () => { menu.hidden = !menu.hidden; });
    document.addEventListener('click', e => { if (!box.contains(e.target)) menu.hidden = true; });
    action.addEventListener('click', () => {
        if (!name) return void (location.href = './sign-in.html');
        localStorage.removeItem('loggedInUserName');
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('itemsInCart');
        location.reload();
    });
    document.querySelector('.lang-btn').addEventListener('click', () => setTimeout(label));
    setTimeout(label);
});
