export function save_all_data(numbers_magna, numbers_premium, data) {
    localStorage.setItem('numbers_magna', JSON.stringify(numbers_magna));
    localStorage.setItem('numbers_premium', JSON.stringify(numbers_premium));
    localStorage.setItem('data', JSON.stringify(data));
}

export function get_numbers() {
    const b1_magna_start = document.getElementById('b1_magna_start').value;
    const b1_magna_finish = document.getElementById('b1_magna_finish').value;
    const b2_magna_start = document.getElementById('b2_magna_start').value;
    const b2_magna_finish = document.getElementById('b2_magna_finish').value;

    const b1_premium_start = document.getElementById('b1_premium_start').value;
    const b1_premium_finish = document.getElementById('b1_premium_finish').value;
    const b2_premium_start = document.getElementById('b2_premium_start').value;
    const b2_premium_finish = document.getElementById('b2_premium_finish').value;

    return [
        {
            b1_start: b1_magna_start,
            b1_finish: b1_magna_finish,
            b2_start: b2_magna_start,
            b2_finish: b2_magna_finish,
        },
        {
            b1_start: b1_premium_start,
            b1_finish: b1_premium_finish,
            b2_start: b2_premium_start,
            b2_finish: b2_premium_finish,
        }

    ]
}

export function calculate_sale(mn, pn) {
    const price_magna = document.getElementById('price_magna').innerText;
    const price_premium = document.getElementById('price_premium').innerText;

    const b1_green_liters = mn.b1_finish - mn.b1_start;
    const b2_green_liters = mn.b2_finish - mn.b2_start;

    const b1_red_liters = pn.b1_finish - pn.b1_start;
    const b2_red_liters = pn.b2_finish - pn.b2_start;

    const b1_magna_sale = b1_green_liters * price_magna;
    const b2_magna_sale = b2_green_liters * price_magna;
    const b1_premium_sale = b1_red_liters * price_premium;
    const b2_premium_sale = b2_red_liters * price_premium;

    const total_magna = b1_magna_sale + b2_magna_sale;
    const total_premium = b1_premium_sale + b2_premium_sale;

    return {
        magna: {
            b1_liters: b1_green_liters,
            b2_liters: b2_green_liters,
            b1_sale: b1_magna_sale,
            b2_sale: b2_magna_sale,
            total: total_magna,
        },
        premium: {
            b1_liters: b1_red_liters,
            b2_liters: b2_red_liters,
            b1_sale: b1_premium_sale,
            b2_sale: b2_premium_sale,
            total: total_premium,
        }
    }
}

export function set_btn_calculate() {

    const btn_calculate_total = document.getElementById('btn_calculate_total');
    btn_calculate_total.addEventListener('click', () => {
        const [numbers_magna, numbers_premium] = get_numbers();
        const data = calculate_sale(numbers_magna, numbers_premium);
        save_all_data(numbers_magna, numbers_premium, data);
        console.log(data);
    });

}