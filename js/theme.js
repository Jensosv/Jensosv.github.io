// 1. Anti-flicker logic (runs immediately as script is loaded in head)
if (localStorage.getItem('theme') === 'light') {
    document.documentElement.classList.add('light-mode');
}

// 2. DOM interactions (runs after HTML is parsed)
document.addEventListener('DOMContentLoaded', () => {
    // Move the class to body once it exists
    if (document.documentElement.classList.contains('light-mode')) {
        document.body.classList.add('light-mode');
        document.documentElement.classList.remove('light-mode');
    }

    // Dynamic Theme Support
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;

    function updateThemeIcon() {
        if (body.classList.contains('light-mode')) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            themeIcon.style.color = '#64748b'; // Color luna (gris azulado oscuro)
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            themeIcon.style.color = '#ffc107'; // Color sol (amarillo brillante)
        }
    }

    // Initial icon setup
    if (themeIcon) {
        updateThemeIcon();
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            
            if (body.classList.contains('light-mode')) {
                localStorage.setItem('theme', 'light');
            } else {
                localStorage.setItem('theme', 'dark');
            }
            
            updateThemeIcon();
        });
    }
});
