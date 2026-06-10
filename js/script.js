document.addEventListener("DOMContentLoaded" , function (){
    const themeToggleBtn = document.getElementById("theme-toggle");
    themeToggleBtn.addEventListener("click" , function (){
        document.body.classList.toggle("dark-mode");
    });

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    contactForm.addEventListener("submit" , function (event){

         event.preventDefault();

         const nome = document.getElementById("nome").value.trim();
         const email = document.getElementById("email").value.trim();
         const mensagem = document.getElementById("mensagem").value.trim();

         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

         formMessage.className = "hidden-message";

         if(nome === "" || email === "" || mensagem === ""){
            formMessage.textContent = "Erro: Por favor, preencha todos os campos obrigatórios";
            formMessage.classList.add("error-message");
            return;
         }

         if(!emailRegex.test(email)){
            formMessage.textContent  = "Erro: Por favor, informe um formato de e-mail válido (ex:usuario123@gmail.com)."
            formMessage.classList.add("error-message");
            return;
         }

         formMessage.textContent = "Mensagem enviada com sucesso!"
         formMessage.classList.add("success-message");

         alert("Mensagem enviada com sucesso!");

         contactForm.reset();


    })



})