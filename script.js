document.addEventListener("DOMContentLoaded", function () {
    
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {
        
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {
            alert("Por favor, preencha todos os campos antes de enviar.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Por favor, insira um e-mail com formato válido (exemplo: usuario@dominio.com).");
            return;
        }

        alert("Mensagem enviada com sucesso!");
        contactForm.reset();
    });
});