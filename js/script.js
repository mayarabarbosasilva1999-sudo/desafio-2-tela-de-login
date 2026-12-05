document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('inscricao-form');
  const inputDataNascimento = document.getElementById('data-nascimento');
  const inputCpf = document.getElementById('cpf');
  const inputEmail = document.getElementById('email');
  const inputTelefone = document.getElementById('telefone');
  const feedbackBox = document.getElementById('form-feedback');

  /**
   * Exibe ou limpa o estado de erro abaixo do campo correspondente.
   */
  function definirEstadoCampo(input, resultado) {
    const grupo = input.closest('.field-group');
    const mensagemElemento = grupo.querySelector('.error-message');

    if (!resultado.valido) {
      grupo.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      if (mensagemElemento) {
        mensagemElemento.textContent = resultado.mensagem;
      }
    } else {
      grupo.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      if (mensagemElemento) {
        mensagemElemento.textContent = '';
      }
    }
  }

  /**
   * 1. Validação de Data de Nascimento:
   * - Deve existir no calendário (ex: 31/02 ou 29/02 em ano não bissexto não existem)
   * - Não pode ser uma data no futuro
   */
  function validarDataNascimento(valorBruto) {
    const valor = valorBruto.trim();

    if (!valor) {
      return {
        valido: false,
        mensagem: 'Insira uma data de nascimento válida (DD/MM/AAAA).'
      };
    }

    if (/[a-zA-ZÀ-ÿ]/.test(valor)) {
      return {
        valido: false,
        mensagem: 'Insira uma data de nascimento válida (apenas números no formato DD/MM/AAAA).'
      };
    }

    // Aceita DD/MM/AAAA ou DDMMAAAA
    let match = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!match) {
      match = valor.match(/^(\d{2})(\d{2})(\d{4})$/);
    }

    if (!match) {
      return {
        valido: false,
        mensagem: 'Insira uma data de nascimento válida no formato DD/MM/AAAA.'
      };
    }

    const dia = Number(match[1]);
    const mes = Number(match[2]);
    const ano = Number(match[3]);

    if (ano < 1900) {
      return {
        valido: false,
        mensagem: 'Insira um ano de nascimento válido.'
      };
    }

    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
      return {
        valido: false,
        mensagem: 'Insira uma data de nascimento válida (esta data não existe).'
      };
    }

    const data = new Date(ano, mes - 1, dia);
    data.setFullYear(ano);

    // Verifica se o JavaScript não avançou o mês (ex.: 31/02 vira março)
    const dataExiste =
      data.getFullYear() === ano &&
      data.getMonth() === mes - 1 &&
      data.getDate() === dia;

    if (!dataExiste) {
      return {
        valido: false,
        mensagem: 'Insira uma data de nascimento válida (esta data não existe).'
      };
    }

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    data.setHours(0, 0, 0, 0);

    if (data > hoje) {
      return {
        valido: false,
        mensagem: 'A data de nascimento não pode ser uma data no futuro.'
      };
    }

    return { valido: true, mensagem: '' };
  }

  /**
   * 2. Validação de CPF:
   * - Precisa ter 11 números
   * - Não pode ser sequência repetida (ex: 111.111.111-11)
   * - Cálculo dos dois dígitos verificadores deve ser válido
   */
  function validarCPF(valorBruto) {
    const valor = valorBruto.trim();

    if (!valor) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido.'
      };
    }

    if (/[^0-9.\-\s]/.test(valor)) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido (não utilize letras).'
      };
    }

    const numeros = valor.replace(/\D/g, '');

    if (numeros.length !== 11) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido com 11 números.'
      };
    }

    // Rejeita CPFs com todos os dígitos iguais
    if (/^(\d)\1{10}$/.test(numeros)) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido.'
      };
    }

    // Cálculo do 1º dígito verificador
    let somaPrimeiro = 0;
    for (let i = 0; i < 9; i++) {
      somaPrimeiro += Number(numeros[i]) * (10 - i);
    }
    let restoPrimeiro = (somaPrimeiro * 10) % 11;
    if (restoPrimeiro === 10 || restoPrimeiro === 11) {
      restoPrimeiro = 0;
    }

    if (restoPrimeiro !== Number(numeros[9])) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido.'
      };
    }

    // Cálculo do 2º dígito verificador
    let somaSegundo = 0;
    for (let i = 0; i < 10; i++) {
      somaSegundo += Number(numeros[i]) * (11 - i);
    }
    let restoSegundo = (somaSegundo * 10) % 11;
    if (restoSegundo === 10 || restoSegundo === 11) {
      restoSegundo = 0;
    }

    if (restoSegundo !== Number(numeros[10])) {
      return {
        valido: false,
        mensagem: 'Insira um CPF válido.'
      };
    }

    return { valido: true, mensagem: '' };
  }

  /**
   * 3. Validação de E-mail:
   * - Precisa ter formato de e-mail com @ e domínio (ex: nome@email.com)
   */
  function validarEmail(valorBruto) {
    const valor = valorBruto.trim();

    if (!valor) {
      return {
        valido: false,
        mensagem: 'Insira um e-mail válido'
      };
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    const possuiPontosConsecutivos = /\.\./.test(valor);

    if (!regexEmail.test(valor) || possuiPontosConsecutivos) {
      return {
        valido: false,
        mensagem: 'Insira um e-mail válido'
      };
    }

    return { valido: true, mensagem: '' };
  }

  /**
   * 4. Validação de Telefone:
   * - Precisa ter DDD + número (10 ou 11 números no total)
   * - Não pode conter letras
   */
  function validarTelefone(valorBruto) {
    const valor = valorBruto.trim();

    if (!valor) {
      return {
        valido: false,
        mensagem: 'Insira um número de telefone válido'
      };
    }

    if (/[a-zA-ZÀ-ÿ]/.test(valor)) {
      return {
        valido: false,
        mensagem: 'Insira um número de telefone válido (não pode conter letras)'
      };
    }

    if (/[^0-9()\-\s]/.test(valor)) {
      return {
        valido: false,
        mensagem: 'Insira um número de telefone válido'
      };
    }

    const numeros = valor.replace(/\D/g, '');

    if (numeros.length !== 10 && numeros.length !== 11) {
      return {
        valido: false,
        mensagem: 'Insira um número de telefone válido'
      };
    }

    const ddd = Number(numeros.slice(0, 2));
    if (ddd < 11) {
      return {
        valido: false,
        mensagem: 'Insira um número de telefone válido com DDD'
      };
    }

    return { valido: true, mensagem: '' };
  }

  // Formatação amigável para Data de Nascimento (sem apagar letras para não mascarar erros)
  inputDataNascimento.addEventListener('input', (event) => {
    const valor = inputDataNascimento.value;
    if (event.inputType && event.inputType.startsWith('delete')) {
      return;
    }
    if (/^[0-9/]+$/.test(valor)) {
      const digitos = valor.replace(/\D/g, '').slice(0, 8);
      if (digitos.length >= 5) {
        inputDataNascimento.value = `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
      } else if (digitos.length >= 3) {
        inputDataNascimento.value = `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
      }
    }
  });

  // Formatação amigável para CPF (sem apagar letras caso o usuário digite)
  inputCpf.addEventListener('input', (event) => {
    const valor = inputCpf.value;
    if (event.inputType && event.inputType.startsWith('delete')) {
      return;
    }
    if (/^[0-9.\-]+$/.test(valor)) {
      const digitos = valor.replace(/\D/g, '').slice(0, 11);
      if (digitos.length >= 10) {
        inputCpf.value = `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
      } else if (digitos.length >= 7) {
        inputCpf.value = `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
      } else if (digitos.length >= 4) {
        inputCpf.value = `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
      }
    }
  });

  // Formata telefone ao sair do campo quando válido (ex: (98) 98888-7777)
  inputTelefone.addEventListener('blur', () => {
    const valor = inputTelefone.value.trim();
    if (/^[0-9()\-\s]+$/.test(valor)) {
      const digitos = valor.replace(/\D/g, '');
      if (digitos.length === 11) {
        inputTelefone.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
      } else if (digitos.length === 10) {
        inputTelefone.value = `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
      }
    }
  });

  // Mapeamento dos 4 campos com validação obrigatória
  const camposValidados = [
    { elemento: inputDataNascimento, validador: validarDataNascimento },
    { elemento: inputCpf, validador: validarCPF },
    { elemento: inputEmail, validador: validarEmail },
    { elemento: inputTelefone, validador: validarTelefone }
  ];

  camposValidados.forEach(({ elemento, validador }) => {
    elemento.addEventListener('blur', () => {
      if (elemento.value.trim() !== '' || elemento.dataset.touched === 'true') {
        elemento.dataset.touched = 'true';
        definirEstadoCampo(elemento, validador(elemento.value));
      }
    });

    elemento.addEventListener('input', () => {
      feedbackBox.hidden = true;
      if (elemento.dataset.touched === 'true') {
        definirEstadoCampo(elemento, validador(elemento.value));
      }
    });
  });

  // Submissão do formulário
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedbackBox.hidden = true;

    let primeiroInvalido = null;

    camposValidados.forEach(({ elemento, validador }) => {
      elemento.dataset.touched = 'true';
      const resultado = validador(elemento.value);
      definirEstadoCampo(elemento, resultado);

      if (!resultado.valido && !primeiroInvalido) {
        primeiroInvalido = elemento;
      }
    });

    if (primeiroInvalido) {
      primeiroInvalido.focus();
      return;
    }

    feedbackBox.textContent = 'Dados conferidos com sucesso! Sua inscrição está pronta.';
    feedbackBox.className = 'form-feedback is-success';
    feedbackBox.hidden = false;
  });

  // Limpeza de estados de erro ao clicar em "Cancelar"
  form.addEventListener('reset', () => {
    feedbackBox.hidden = true;
    camposValidados.forEach(({ elemento }) => {
      delete elemento.dataset.touched;
      definirEstadoCampo(elemento, { valido: true, mensagem: '' });
    });
  });
});
