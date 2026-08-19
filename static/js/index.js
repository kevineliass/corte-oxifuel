import { setSideBar } from "./menu.js";
import { set_btn_calculate } from "./tools_calculate_sale.js";
import { render } from "./view.js";

document.addEventListener('DOMContentLoaded', () => {

    setSideBar();
    set_btn_calculate();

    if(localStorage.length != 0) {
        const numbers_magna = JSON.parse(localStorage.getItem('numbers_magna'));
        const numbers_premium = JSON.parse(localStorage.getItem('numbers_premium'));
        const data = JSON.parse(localStorage.getItem('data'));

        render(numbers_magna, numbers_premium, data);
    }

});