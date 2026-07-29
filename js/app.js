//Aqui van los Arrays de Objetos://
const listaCiudades = [
  {
    conteo: "No.1 🏆🏆🏆",
    nombre: "París",
    pais: "Francia",
    poblacion: "2.1M",
    idioma: "Francés",
    atractivos: [
      "Torre Eiffel",
      " Museo del Louvre",
      " Catedral de Notre-Dame",
      " Arco del Triunfo",
      " Campos Elíseos"
    ]
  },
  {
    conteo: "No.2 🏆🏆",
    nombre: "Madrid",
    pais: "España",
    poblacion: "3.3M",
    idioma: "Español",
    atractivos: [
      "Museo del Prado",
      " Parque del Retiro",
      " Puerta del Sol",
      " Palacio Real",
      " Plaza Mayor"
    ]
  },
  {
    conteo: "No.3 🏆",
    nombre: "Tokyo",
    pais: "Japón",
    poblacion: "14M",
    idioma: "Japonés",
    atractivos: [
      "Shibuya Crossing",
      " Tokyo Tower",
      " Templo Senso-ji",
      " Akihabara",
      " Monte Fuji"
    ]
  },
  {
    conteo: "No.4",
    nombre: "Roma",
    pais: "Italia",
    poblacion: "2.8M",
    idioma: "Italiano",
    atractivos: [
      "Coliseo Romano",
      " Fontana di Trevi",
      " Panteón",
      " Foro Romano",
      " Ciudad del Vaticano"
    ]
  },
  {
    conteo: "No.5",
    nombre: "Milan",
    pais: "Italia",
    poblacion: "1.4M",
    idioma: "Italiano",
    atractivos: [
      "Duomo di Milano",
      " Galleria Vittorio Emanuele II",
      " Teatro alla Scala",
      " Castello Sforzesco",
      " Barrio de Brera"
    ]
  },
  {
    conteo: "No.6",
    nombre: "New York City",
    pais: "Estados Unidos",
    poblacion: "8.8M",
    idioma: "Inglés",
    atractivos: [
      "Times Square",
      " Central Park",
      " Estatua de la Libertad",
      " Brooklyn Bridge",
      " Empire State Building"
    ]
  },
  {
    conteo: "No.7",
    nombre: "Amsterdam",
    pais: "Países Bajos",
    poblacion: "900K",
    idioma: "Neerlandés",
    atractivos: [
      "Canales de Ámsterdam",
      " Museo Van Gogh",
      " Casa de Ana Frank",
      " Rijksmuseum",
      " Plaza Dam"
    ]
  },
  {
    conteo: "No.8",
    nombre: "Barcelona",
    pais: "España",
    poblacion: "1.6M",
    idioma: "Español/Catalán",
    atractivos: [
      "Sagrada Familia",
      " Park Güell",
      " La Rambla",
      " Casa Batlló",
      " Playa de la Barceloneta"
    ]
  },
  {
    conteo: "No.9",
    nombre: "Singapore",
    pais: "Singapur",
    poblacion: "5.9M",
    idioma: "Inglés/Mandarín",
    atractivos: [
      "Marina Bay Sands",
      " Gardens by the Bay",
      " Sentosa Island",
      " Merlion Park",
      " Chinatown"
    ]
  },
  {
    conteo: "No.10",
    nombre: "Londres",
    pais: "Reino Unido",
    poblacion: "9M",
    idioma: "Inglés",
    atractivos: [
      "Big Ben",
      " London Eye",
      " Tower Bridge",
      " Buckingham Palace",
      " British Museum"
    ]
  }
];



const IMAGENCD = document.getElementById("imagencd");
const TITULOCONTEO = document.getElementById("titulo");
const NAME = document.getElementById("name");
const COUNTRY = document.getElementById("country");
const POPULATION = document.getElementById("population");
const LANGUAGE = document.getElementById("language");
const ATTRACTIONS = document.getElementById("attractions");


let posicion = -1;
let intervalo = null;

function disminuir(){  
  if(posicion <= 0){
   posicion = listaCiudades.length - 1;
  }else{posicion --;}
  IMAGENCD.src = "./img/" + (posicion + 1) + ".jpg";
  TITULOCONTEO.innerHTML = "<strong>Posición: </strong>" + listaCiudades[posicion].conteo ;  
  NAME.innerHTML = "<strong>Nombre: </strong>" + listaCiudades[posicion].nombre ;  
  COUNTRY.innerHTML = "<strong>País: </strong>" + listaCiudades[posicion].pais ; 
  POPULATION.innerHTML = "<strong>Población: </strong>" + listaCiudades[posicion].poblacion ; 
  LANGUAGE.innerHTML = "<strong>Idioma: </strong>" + listaCiudades[posicion].idioma ;
  ATTRACTIONS.innerHTML = "<strong>Atracciones: </strong>" + listaCiudades[posicion].atractivos ; 
} 

function aumentar(){
  if(posicion === listaCiudades.length - 1)
    {posicion = 0 ;
  }else{posicion ++;}
  IMAGENCD.src = "./img/" + (posicion + 1) + ".jpg";
  TITULOCONTEO.innerHTML = "<strong>Posición: </strong>" + listaCiudades[posicion].conteo ;  
  NAME.innerHTML = "<strong>Nombre: </strong>" + listaCiudades[posicion].nombre ;  
  COUNTRY.innerHTML = "<strong>País: </strong>" + listaCiudades[posicion].pais ; 
  POPULATION.innerHTML = "<strong>Población: </strong>" + listaCiudades[posicion].poblacion ; 
  LANGUAGE.innerHTML = "<strong>Idioma: </strong>" + listaCiudades[posicion].idioma ;
  ATTRACTIONS.innerHTML = "<strong>Atracciones: </strong>" + listaCiudades[posicion].atractivos ; 
}

function play() {
  if (intervalo === null) {
    intervalo = setInterval(aumentar, 1000);
  }
}

function stop() {
  clearInterval(intervalo);
  intervalo = null;
}

function inicio(){
posicion = 0;
IMAGENCD.src = "./img/" + (posicion + 1) + ".jpg";
  TITULOCONTEO.innerHTML = "<strong>Posición: </strong>" + listaCiudades[posicion].conteo ;  
  NAME.innerHTML = "<strong>Nombre: </strong>" + listaCiudades[posicion].nombre ;  
  COUNTRY.innerHTML = "<strong>País: </strong>" + listaCiudades[posicion].pais ; 
  POPULATION.innerHTML = "<strong>Población: </strong>" + listaCiudades[posicion].poblacion ; 
  LANGUAGE.innerHTML = "<strong>Idioma: </strong>" + listaCiudades[posicion].idioma ;
  ATTRACTIONS.innerHTML = "<strong>Atracciones: </strong>" + listaCiudades[posicion].atractivos ; 
}

function fin(){
  posicion = 9;
IMAGENCD.src = "./img/" + (posicion + 1) + ".jpg";
  TITULOCONTEO.innerHTML = "<strong>Posición: </strong>" + listaCiudades[posicion].conteo ;  
  NAME.innerHTML = "<strong>Nombre: </strong>" + listaCiudades[posicion].nombre ;  
  COUNTRY.innerHTML = "<strong>País: </strong>" + listaCiudades[posicion].pais ; 
  POPULATION.innerHTML = "<strong>Población: </strong>" + listaCiudades[posicion].poblacion ; 
  LANGUAGE.innerHTML = "<strong>Idioma: </strong>" + listaCiudades[posicion].idioma ;
  ATTRACTIONS.innerHTML = "<strong>Atracciones: </strong>" + listaCiudades[posicion].atractivos ;

}
