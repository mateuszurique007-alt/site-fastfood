const pedir = document.getElementById("pedir");
const pedido = document.getElementById("pedido");
const finalizar = document.getElementById("finalizar");

pedir.addEventListener("click", () => {

    pedido.style.display = "block";

    pedido.scrollIntoView({
        behavior:"smooth"
    });

});

finalizar.addEventListener("click", () => {

    const ingredientes = [];

    const checks = document.querySelectorAll("input[type='checkbox']:checked");

    checks.forEach(item => {
        ingredientes.push(item.value);
    });

    alert(
        "Pedido feito com sucesso 🔥🍔\n\nItens:\n" +
        ingredientes.join(", ")
    );

    location.reload();

});