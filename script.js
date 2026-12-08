document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            const name = form.elements["nome"].value.trim();
            const email = form.elements["email"].value.trim();
            const telefone = form.elements["telefone"].value.replace(/\D/g, "");
            const descricao = form.elements["descricao"].value.trim();

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const telefoneRegex = /^\d{10,13}$/;

            if (!name || !email || !telefone || !descricao) {
                alert("Por favor, preencha todos os campos antes de enviar.");
                event.preventDefault(); // Mantido apenas se houver erro
                return;
            }

            if (!emailRegex.test(email)) {
                alert("Por favor, insira um e-mail válido.");
                event.preventDefault();
                return;
            }

            if (!telefoneRegex.test(telefone)) {
                alert("Informe um telefone válido com DDD (10 a 13 dígitos).");
                event.preventDefault();
                return;
            }

            alert("Mensagem enviada com sucesso!");
        });
    }
});

function enviarEmail() {
    var nome = document.getElementById('nome').value.trim();
    var email = document.getElementById('email').value.trim();
    var telefone = document.getElementById('telefone').value.replace(/\D/g, '');
    var area = document.getElementById('area').value.trim();
    var descricao = document.getElementById('descricao').value.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telefoneRegex = /^\d{1,15}$/;

    if (!nome || !email || !telefone || !area || !descricao) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
    }

    if (!telefoneRegex.test(telefone)) {
        alert("Informe um telefone válido com DDD (10 a 13 dígitos).");
        return;
    }

    var assunto = "Mensagem de Contato - Formulário";
    var corpo = `
        Nome: ${nome}
        E-mail: ${email}
        Telefone: ${telefone}
        Área de Atuação: ${area}
        Descrição do Caso: ${descricao}
    `;

    var mailtoLink = `mailto:criminalistajosh@gmail.com?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    window.location.href = mailtoLink;
}
