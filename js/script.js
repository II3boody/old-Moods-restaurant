// dark-light map
document.addEventListener('DOMContentLoaded', () => {
    updateMapTheme(document.documentElement.getAttribute('data-theme'));
    document.querySelector('.theme-btn')?.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme');
        updateMapTheme(newTheme);
    });
});

function updateMapTheme(theme) {
    const mapLight = document.getElementById('map-light');
    const mapDark = document.getElementById('map-dark');

    if (!mapLight || !mapDark) return;

    if (theme === 'dark') {
        mapLight.style.display = 'none';
        mapDark.style.display = 'block';
    } else {
        mapLight.style.display = 'block';
        mapDark.style.display = 'none';
    }
}

const currentTheme = document.documentElement.getAttribute('data-theme');
updateMapTheme(currentTheme);

document.querySelector('.theme-btn')?.addEventListener('click', () => {
    const newTheme = document.documentElement.getAttribute('data-theme');
    updateMapTheme(newTheme);
});
