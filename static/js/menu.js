export function setSideBar() {
    const btn_menu = document.getElementById('btn_menu_sidebar');
    const btn_menu_close = document.getElementById('btn_close_menu');
    const sidebar = document.getElementById('sidebar_menu');

    btn_menu.addEventListener('click', () => {
        sidebar.style.left = '0';
        document.body.style.overflow = 'hidden';
    });

    btn_menu_close.addEventListener('click', () => {
        sidebar.style.left = '-100vw';
        document.body.style.overflow = 'auto';
    });
}