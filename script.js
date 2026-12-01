const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const cpf = document.getElementById("cpf").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();

  const erroNome = document.getElementById("erroNome");
  const erroCPF = document.getElementById("erroCPF");
  const erroEmail = document.getElementById("erroEmail");
  const erroTelefone = document.getElementById("erroTelefone");

  erroNome.textContent = "";
  erroCPF.textContent = "";
  erroEmail.textContent = "";
  erroTelefone.textContent = "";

  let valido = true;

  // Validar nome
  if (nome.length < 3) {
    erroNome.textContent = "Digite seu nome completo.";
    valido = false;
  }

  // Validar CPF
  const cpfNumeros = cpf.replace(/\D/g, "");

  if (!validarCPF(cpfNumeros)) {
    erroCPF.textContent = "Digite um CPF válido.";
    valido = false;
  }

  // Validar e-mail
  const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!formatoEmail.test(email)) {
    erroEmail.textContent = "Insira um e-mail válido.";
    valido = false;
  }

  // Validar telefone
  const telefoneNumeros = telefone.replace(/\D/g, "");

  if (telefoneNumeros.length !== 10 &&
      telefoneNumeros.length !== 11) {
    erroTelefone.textContent = "Insira um telefone válido.";
    valido = false;
  }

  if (valido) {
    alert("Formulário preenchido corretamente!");
  }
});

// Função para validar CPF
function validarCPF(cpf) {
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let digito1 = (soma * 10) % 11;

  if (digito1 === 10) digito1 = 0;

  if (digito1 !== Number(cpf[9])) {
    return false;
  }

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  let digito2 = (soma * 10) % 11;

  if (digito2 === 10) digito2 = 0;

  return digito2 === Number(cpf[10]);
}
