document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signin-form');
    const msg = document.getElementById('signin-message');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    form.addEventListener('submit', e => {
        e.preventDefault();
        const email = form.email.value.trim().toLowerCase();
        const pwd = form.password.value;
        if (!emailPattern.test(email)) return showMessage('Please enter a valid email address.');
        if (!pwd) return showMessage('Please enter your password.');
        const users = JSON.parse(localStorage.getItem('restaurantUsers') || '[]');
        const user = users.find(u => u.email === email && u.password === pwd);
        if (user) {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            localStorage.setItem('loggedInUserName', user.name);
            showMessage('Signed in successfully!', 'green');
            setTimeout(() => { window.location.href = 'index.html'; }, 800);
        } else {
            showMessage('Invalid email or password.');
        }
    });
    function showMessage(txt, clr = 'red') { msg.textContent = txt; msg.style.color = clr; }
});
