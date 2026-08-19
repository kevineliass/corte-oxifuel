export function render(numbers_magna, numbers_premium, data) {

    document.getElementById('b1_magna_start').value = numbers_magna.b1_start;
    document.getElementById('b1_magna_finish').value = numbers_magna.b1_finish;
    document.getElementById('b2_magna_start').value = numbers_magna.b2_start;
    document.getElementById('b2_magna_finish').value = numbers_magna.b2_finish;

    document.getElementById('b1_premium_start').value = numbers_premium.b1_start;
    document.getElementById('b1_premium_start').value = numbers_premium.b1_finish;
    document.getElementById('b1_premium_start').value = numbers_premium.b2_start;
    document.getElementById('b1_premium_start').value = numbers_premium.b2_finish;

    document.getElementById('b1_magna_dif').innerText = data.magna.b1_liters;
    document.getElementById('b2_magna_dif').innerText = data.magna.b2_liters;
    document.getElementById('total_magna_dif').innerText = data.magna.b1_liters + data.magna.b2_liters;
    document.getElementById('b1_premium_dif').innerText = data.premium.b1_liters;
    document.getElementById('b2_premium_dif').innerText = data.premium.b2_liters;
    document.getElementById('total_premium_dif').innerText = data.premium.b1_liters + data.premium.b2_liters;

    const total_magna = data.magna.b1_sale + data.magna.b2_sale;
    const total_premium = data.premium.b1_sale + data.premium.b2_sale;

    document.getElementById('b1_magna_imp').innerText = data.magna.b1_sale;
    document.getElementById('b2_magna_imp').innerText = data.magna.b2_sale;
    document.getElementById('total_magna_sale').innerText = total_magna;
    document.getElementById('b1_premium_imp').innerText = data.premium.b1_sale;
    document.getElementById('b2_premium_imp').innerText = data.premium.b2_sale;
    document.getElementById('total_premium_sale').innerText = total_premium;

    document.getElementById('total_income').innerText = `Total de ingreso: ${total_magna + total_premium}`;


}