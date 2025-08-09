// Valor de pi solicitado
const PI = 3.1416;

// --- Opción 1: Cuadrado ---
function opcionCuadrado() {
  let lado = parseFloat(prompt("Ingrese el lado del cuadrado:"));
  if (isNaN(lado) || lado <= 0) {
    mostrar("Dato inválido");
    limpiarFigura();
    return;
  }
  let area = areaCuadrado(lado);
  let per  = perimetroCuadrado(lado);

  dibujarCuadrado();
  mostrar(`Lado: ${lado}<br>Área = ${area}<br>Perímetro = ${per}`);
}
function areaCuadrado(l) { return l * l; }
function perimetroCuadrado(l) { return 4 * l; }

// --- Opción 2: Rectángulo ---
function opcionRectangulo() {
  let a = parseFloat(prompt("Base del rectángulo:"));
  let b = parseFloat(prompt("Altura del rectángulo:"));
  if ([a,b].some(x => isNaN(x) || x <= 0)) {
    mostrar("Dato inválido");
    limpiarFigura();
    return;
  }
  let area = areaRectangulo(a,b);
  let per  = perimetroRectangulo(a,b);

  dibujarRectangulo();
  mostrar(`Base: ${a}, Altura: ${b}<br>Área = ${area}<br>Perímetro = ${per}`);
}
function areaRectangulo(a,b){ return a * b; }
function perimetroRectangulo(a,b){ return 2*(a+b); }

// --- Opción 3: Triángulo (solo área) ---
function opcionTriangulo() {
  let base = parseFloat(prompt("Base del triángulo:"));
  let altura = parseFloat(prompt("Altura del triángulo:"));
  if ([base,altura].some(x => isNaN(x) || x <= 0)) {
    mostrar("Dato inválido");
    limpiarFigura();
    return;
  }
  let area = areaTriangulo(base, altura);

  dibujarTriangulo();
  mostrar(`Base: ${base}, Altura: ${altura}<br>Área = ${area}`);
}
function areaTriangulo(b,h){ return (b * h) / 2; }

// --- Opción 4: Esfera (área total) ---
function opcionEsfera() {
  let r = parseFloat(prompt("Radio de la esfera:"));
  if (isNaN(r) || r <= 0) {
    mostrar("Dato inválido");
    limpiarFigura();
    return;
  }
  let area = areaEsfera(r);

  dibujarEsfera();
  mostrar(`Radio: ${r}<br>Área total = 4·π·r² = ${area}`);
}
function areaEsfera(r){ return 4 * PI * r * r; }

// --- Opción 5: Vector (10 números e imprimir al revés) ---
function opcionVector() {
  let vec = [];
  for (let i = 0; i < 10; i++) {
    let n = parseFloat(prompt("Número " + (i+1) + " de 10:"));
    if (isNaN(n)) { i--; alert("Ingresa un número válido."); continue; }
    vec.push(n);
  }
  // Invertir "a mano"
  let invertido = [];
  for (let j = vec.length - 1; j >= 0; j--) {
    invertido.push(vec[j]);
  }
  limpiarFigura();
  mostrar("Vector ingresado: " + vec.join(", ") + "<br>" +
          "Vector invertido: " + invertido.join(", "));
}

// --- Helpers de salida ---
function mostrar(html) {
  document.getElementById("salida").innerHTML = html;
}

// “Imágenes” simples con CSS (sin archivos)
function limpiarFigura(){ document.getElementById("figura").innerHTML = ""; }

function dibujarCuadrado(){
  document.getElementById("figura").innerHTML =
    '<div style="width:80px;height:80px;border:2px solid #333;margin:5px auto;"></div>';
}
function dibujarRectangulo(){
  document.getElementById("figura").innerHTML =
    '<div style="width:120px;height:70px;border:2px solid #333;margin:5px auto;"></div>';
}
function dibujarTriangulo(){
  document.getElementById("figura").innerHTML =
    '<div style="width:0;height:0;border-left:60px solid transparent;border-right:60px solid transparent;border-bottom:90px solid #333;margin:5px auto;"></div>';
}
function dibujarEsfera(){
  document.getElementById("figura").innerHTML =
    '<div style="width:90px;height:90px;border:2px solid #333;border-radius:50%;margin:5px auto;"></div>';
}
