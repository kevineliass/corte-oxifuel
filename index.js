function sum_ingress() {
	const depositos = Number(document.getElementById('depositos').value);
	const billetes = Number(document.getElementById('billetes').value);
	const monedas = Number(document.getElementById('monedas').value);
	const terminales = Number(document.getElementById('terminales').value);
	const gastos = Number(document.getElementById('gastos').value);

	return (depositos + billetes + monedas + terminales + gastos).toFixed(2);
}

function sale_calculate(price){
	const b1_start = Number(document.getElementById('b1_start').value);
	const b1_finish = Number(document.getElementById('b1_finish').value);
	const b2_start = Number(document.getElementById('b2_start').value);
	const b2_finish = Number(document.getElementById('b2_finish').value);

	const b1_dif = document.getElementById('b1_dif');
	const b2_dif = document.getElementById('b2_dif');
	const b1_imp = document.getElementById('b1_imp');
	const b2_imp = document.getElementById('b2_imp');

	const total_dif = document.getElementById('total_dif');
	const total_sale = document.getElementById('total_sale');

	let b1_dif_value = b1_finish - b1_start;
	let b2_dif_value = b2_finish - b2_start;
	let total_dif_value = b1_dif_value + b2_dif_value;

	b1_dif.innerText = b1_dif_value;
	b2_dif.innerText = b2_dif_value;
	total_dif.innerText = total_dif_value;

	let b1_imp_value = parseFloat((b1_dif_value * price).toFixed(2));
	let b2_imp_value = parseFloat((b2_dif_value * price).toFixed(2));
	b1_imp.innerText = b1_imp_value;
	b2_imp.innerText = b2_imp_value;

	let total_sale_value = parseFloat((b1_imp_value + b2_imp_value).toFixed(2));
	total_sale.innerText = total_sale_value;	
	return total_sale_value;
}

document.addEventListener('DOMContentLoaded', () => {
	const total_income = document.getElementById('total_income');
	const total_difference = document.getElementById('total_difference');
	const btn_generate = document.getElementById('btn_calculate_total');
	let price = 23.99;

	// precio
	const price_containers = Array.from(document.getElementsByClassName('price__content'));
	price_containers.forEach(element => {
		element.addEventListener('click', (e) => {
			let price_input_value = parseFloat(prompt('Precio por Litro:'));

			if (!isNaN(price_input_value) && isFinite(price_input_value)) {
				price_containers[0].innerText = price_input_value;
				price_containers[1].innerText = price_input_value;
				price = price_input_value;
			} else {
				alert('No ingresaste un valor numerico!');
			}

		});
	});

	btn_generate.addEventListener('click', () => {
		let difference = 0.0;
		let total_sale_value = sale_calculate(price);
		let total_income_value = sum_ingress();

		total_income.innerText = `Total de ingresos: $${total_income_value}`

		if (total_income_value > total_sale_value) {
			difference = parseFloat((total_income_value - total_sale_value).toFixed(2));
			total_difference.innerText = `Hay dinero de sobra!: $${difference} pesos`;
		}
		else if (total_income_value < total_sale_value) {
			difference = parseFloat((total_sale_value - total_income_value).toFixed(2));
			total_difference.innerText = `Falta dinero en tu corte!: $${difference} pesos`;
		}
		else {
			total_difference.innerText = `El corte cuadro perfecto!`;
		}
	});
})
