let grafico;

async function buscarClima(){

  let cidade = document.getElementById("cidade").value;

  let chave = "a31efae3057022aedeb41f5273e64282";

  let url =
  `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`;

  let resposta = await fetch(url);

  let dados = await resposta.json();

  if(dados.cod == "404"){

    alert("Cidade não encontrada");

    return;
  }

   document.getElementById("nomeCidade")
  .innerHTML = `${dados.name}`;

  document.getElementById("temperatura")
  .innerHTML =
  `🌡️ Temperatura atual: ${dados.main.temp.toFixed(1)}°C`;

  document.getElementById("sensacao")
  .innerHTML =
  `🥵 Sensação térmica: ${dados.main.feels_like.toFixed(1)}°C`;

  document.getElementById("minima")
  .innerHTML =
  `🔵 Temperatura mínima: ${dados.main.temp_min.toFixed(1)}°C`;

  document.getElementById("maxima")
  .innerHTML =
  `🔴 Temperatura máxima: ${dados.main.temp_max.toFixed(1)}°C`;

  document.getElementById("descricao")
  .innerHTML =
  `☁️ Clima: ${dados.weather[0].description}`;

  let imagem = document.getElementById("imagemClima");

  if(dados.main.temp < 15){

    imagem.src =
    "https://cdn-icons-png.flaticon.com/512/642/642102.png";

  }

   else if(dados.main.temp < 28){

    imagem.src =
    "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

  }

  else{

    imagem.src =
    "https://cdn-icons-png.flaticon.com/512/869/869869.png";

  }

  criarGrafico(
    dados.main.temp,
    dados.main.feels_like,
    dados.main.temp_min,
    dados.main.temp_max
  );

}

function criarGrafico(temp, sensacao, minima, maxima){

  let ctx = document.getElementById("graficoTemperatura");

  if(grafico){
    grafico.destroy();
  }

   grafico = new Chart(ctx, {

    type: 'bar',

    data: {

      labels: [
        'Atual',
        'Sensação',
        'Mínima',
        'Máxima'
      ],

      datasets: [{

        label: 'Temperaturas em °C',

        data: [
          temp,
          sensacao,
          minima,
          maxima
        ],

        borderWidth: 1

      }]

    },

     options: {

      responsive: true,

      scales: {

        y: {
          beginAtZero: true
        }

      }

    }

  });

}