document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            const name = form.elements["nome"].value.trim();
            const email = form.elements["email"].value.trim();
            const telefone = form.elements["telefone"].value.trim();
            const descricao = form.elements["descricao"].value.trim();

            const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|hotmail\.com|outlook\.com|yahoo\.com|icloud\.com)$/;
            const telefoneRegex = /^\d{15}$/;

            if (!name || !email || !telefone || !descricao) {
                alert("Por favor, preencha todos os campos antes de enviar.");
                event.preventDefault(); // Mantido apenas se houver erro
                return;
            }

            if (!emailRegex.test(email)) {
                alert("Por favor, insira um e-mail válido (@gmail.com, @hotmail.com, @outlook.com, etc.).");
                event.preventDefault();
                return;
            }

            if (!telefoneRegex.test(telefone)) {
                alert("O telefone deve conter exatamente 15 números.");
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
    var telefone = document.getElementById('telefone').value.trim();
    var area = document.getElementById('area').value.trim();
    var descricao = document.getElementById('descricao').value.trim();

    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail\.com|hotmail\.com|outlook\.com|yahoo\.com|icloud\.com)$/;
    const telefoneRegex = /^\d{1,15}$/;

    if (!nome || !email || !telefone || !area || !descricao) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido (@gmail.com, @hotmail.com, @outlook.com, etc.).");
        return;
    }

    if (!telefoneRegex.test(telefone)) {
        alert("O telefone deve conter exatamente 15 números.");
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
