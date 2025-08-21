
// Função CEP
async function buscarCEP() {
  const cep = document.getElementById("cep").value;

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await resposta.json();

    if (data.erro) {
      document.getElementById("resultado").innerHTML = "CEP não encontrado!";
    } else {
      document.getElementById("resultado").innerHTML = `
        <p><b>Logradouro:</b> ${data.logradouro}</p>
        <p><b>Bairro:</b> ${data.bairro}</p>
        <p><b>Cidade:</b> ${data.localidade}</p>
        <p><b>Estado:</b> ${data.uf}</p>
      `;
    }
  } catch (erro) {
    document.getElementById("resultado").innerHTML = "Erro ao buscar CEP!";
  }
}

// Função Dólar

async function buscarDolar() {
  try {
    const resposta = await fetch("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    const data = await resposta.json();
    const cotacao = data.USDBRL;

    document.getElementById("resultado").innerHTML = `
      <p><b>Valor Atual:</b> R$ ${parseFloat(cotacao.bid).toFixed(2)}</p>
      <p><b>Máximo do Dia:</b> R$ ${parseFloat(cotacao.high).toFixed(2)}</p>
      <p><b>Mínimo do Dia:</b> R$ ${parseFloat(cotacao.low).toFixed(2)}</p>
    `;
  } catch (erro) {
    document.getElementById("resultado").innerHTML = "Erro ao buscar cotação!";
  }
}

// Função Clima 

async function buscarClima() {
  const cidade = document.getElementById("cidade").value;

  try {
    const resposta = await fetch(`https://wttr.in/${cidade}?format=j1`);
    const data = await resposta.json();

    const clima = data.current_condition[0];

    document.getElementById("resultado").innerHTML = `
      <p><b>Cidade:</b> ${cidade}</p>
      <p><b>Clima:</b> ${clima.weatherDesc[0].value}</p>
      <p><b>Temperatura:</b> ${clima.temp_C} °C</p>
      <p><b>Sensação Térmica:</b> ${clima.FeelsLikeC} °C</p>
      <p><b>Umidade:</b> ${clima.humidity}%</p>
    `;
  } catch (erro) {
    document.getElementById("resultado").innerHTML = "Erro ao buscar clima!";
  }
}



// Função Dólar

async function buscarDolar() {
  try {
    const resposta = await axios.get("https://economia.awesomeapi.com.br/json/last/USD-BRL");
    const cotacao = resposta.data.USDBRL;

    document.getElementById("resultado").innerHTML = `
      <p><b>Valor Atual:</b> R$ ${parseFloat(cotacao.bid).toFixed(2)}</p>
      <p><b>Máximo do Dia:</b> R$ ${parseFloat(cotacao.high).toFixed(2)}</p>
      <p><b>Mínimo do Dia:</b> R$ ${parseFloat(cotacao.low).toFixed(2)}</p>
    `;
  } catch (erro) {
    document.getElementById("resultado").innerHTML = "Erro ao buscar cotação!";
  }
}




