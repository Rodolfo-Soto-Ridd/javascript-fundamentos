// =====================================================
// EJERCICIO: DIFERENCIAS ENTRE VAR, LET Y CONST
// =====================================================

// 1. SCOPE GLOBAL
console.log("=== 1. SCOPE GLOBAL ===\n");

// Todas las declaraciones funcionan en scope global
var globalVar = "Soy var global";
let globalLet = "Soy let global";
const globalConst = "Soy const global";

console.log(globalVar);    // ✅ Funciona
console.log(globalLet);    // ✅ Funciona
console.log(globalConst);  // ✅ Funciona


// 2. SCOPE DE FUNCIÓN
console.log("\n=== 2. SCOPE DE FUNCIÓN ===\n");

function ejemploScopeFunction() {
  var funcionVar = "var dentro de función";
  let funcionLet = "let dentro de función";
  const funcionConst = "const dentro de función";
  
  console.log(funcionVar);   // ✅ Funciona
  console.log(funcionLet);   // ✅ Funciona
  console.log(funcionConst); // ✅ Funciona
}

ejemploScopeFunction();

// Intentar acceder desde fuera:
// console.log(funcionVar);   // ❌ ReferenceError
// console.log(funcionLet);   // ❌ ReferenceError
// console.log(funcionConst); // ❌ ReferenceError
console.log("⚠️ Las variables de función NO son accesibles fuera de ella");


// 3. SCOPE DE BLOQUE
console.log("\n=== 3. SCOPE DE BLOQUE ===\n");

if (true) {
  var bloqueVar = "var en bloque";
  let bloqueLet = "let en bloque";
  const bloqueConst = "const en bloque";
  
  console.log("Dentro del bloque:");
  console.log("  var:", bloqueVar);   // ✅ Funciona
  console.log("  let:", bloqueLet);   // ✅ Funciona
  console.log("  const:", bloqueConst); // ✅ Funciona
}

console.log("\nFuera del bloque:");
console.log("  var:", bloqueVar);     // ✅ Funciona (se filtra!)
// console.log("  let:", bloqueLet);  // ❌ ReferenceError
// console.log("  const:", bloqueConst); // ❌ ReferenceError

console.log("⚠️ VAR se filtra fuera del bloque, LET y CONST no");


// 4. HOISTING
console.log("\n=== 4. HOISTING ===\n");

// VAR: Se eleva y se inicializa con undefined
console.log("var antes de declarar:", varHoisted); // undefined (no error)
var varHoisted = "valor de var";
console.log("var después de declarar:", varHoisted);

// LET: Se eleva pero NO se inicializa (TDZ)
// console.log(letHoisted); // ❌ ReferenceError: Cannot access before initialization
let letHoisted = "valor de let";
console.log("let después de declarar:", letHoisted);

// CONST: Igual que let, está en TDZ
// console.log(constHoisted); // ❌ ReferenceError
const constHoisted = "valor de const";
console.log("const después de declarar:", constHoisted);

console.log("\n⚠️ VAR se inicializa con undefined");
console.log("⚠️ LET y CONST entran en TDZ (Temporal Dead Zone)");


// 5. REASIGNACIÓN
console.log("\n=== 5. REASIGNACIÓN ===\n");

// VAR: Se puede reasignar
var reasignarVar = "valor inicial";
console.log("var inicial:", reasignarVar);
reasignarVar = "valor cambiado";
console.log("var reasignada:", reasignarVar);

// LET: Se puede reasignar
let reasignarLet = "valor inicial";
console.log("let inicial:", reasignarLet);
reasignarLet = "valor cambiado";
console.log("let reasignada:", reasignarLet);

// CONST: NO se puede reasignar
const reasignarConst = "valor inicial";
console.log("const inicial:", reasignarConst);
// reasignarConst = "valor cambiado"; // ❌ TypeError: Assignment to constant variable


// 6. REDECLARACIÓN
console.log("\n=== 6. REDECLARACIÓN ===\n");

// VAR: Se puede redeclarar (peligroso!)
var redeclarar = "primera declaración";
console.log("var primera vez:", redeclarar);
var redeclarar = "segunda declaración";
console.log("var redeclarada:", redeclarar);

// LET: NO se puede redeclarar
let noRedeclarar = "primera declaración";
console.log("let primera vez:", noRedeclarar);
// let noRedeclarar = "segunda declaración"; // ❌ SyntaxError

// CONST: NO se puede redeclarar
const tampocοRedeclarar = "primera declaración";
console.log("const primera vez:", tampocοRedeclarar);
// const tampocoRedeclarar = "segunda declaración"; // ❌ SyntaxError


// 7. OBJETOS Y ARRAYS CON CONST
console.log("\n=== 7. CONST CON OBJETOS Y ARRAYS ===\n");

// CONST no impide modificar el contenido
const persona = {
  nombre: "Ana",
  edad: 25
};

console.log("Objeto inicial:", persona);

// ✅ Puedes modificar propiedades
persona.edad = 26;
persona.ciudad = "Madrid";
console.log("Objeto modificado:", persona);

// ❌ No puedes reasignar el objeto completo
// persona = { nombre: "Luis" }; // TypeError

const numeros = [1, 2, 3];
console.log("\nArray inicial:", numeros);

// ✅ Puedes modificar el contenido
numeros.push(4);
numeros[0] = 10;
console.log("Array modificado:", numeros);

// ❌ No puedes reasignar el array completo
// numeros = [5, 6, 7]; // TypeError


// 8. TEMPORAL DEAD ZONE (TDZ) DETALLADO
console.log("\n=== 8. TEMPORAL DEAD ZONE (TDZ) ===\n");

function ejemploTDZ() {
  console.log("Inicio de la función");
  
  // ⚠️ Aquí comienza la TDZ para 'mensaje'
  // console.log(mensaje); // ❌ ReferenceError
  
  console.log("Línea antes de declarar let");
  
  let mensaje = "Hola desde let";
  // ✅ Aquí termina la TDZ
  
  console.log(mensaje); // ✅ Ahora sí funciona
}

ejemploTDZ();

console.log("\n⚠️ TDZ: Zona entre el inicio del scope y la declaración");
console.log("⚠️ Durante la TDZ, la variable existe pero no se puede acceder");


// 9. BUENAS PRÁCTICAS
console.log("\n=== 9. BUENAS PRÁCTICAS ===\n");

// ✅ Preferir const por defecto
const API_URL = "https://api.example.com";
const MAX_USUARIOS = 100;

// ✅ Usar let solo cuando necesites reasignar
let contador = 0;
contador++;
contador++;
console.log("Contador:", contador);

// ❌ Evitar var en código moderno
// var evitarEsto = "no usar";

console.log("\n✅ Orden de preferencia: const > let > var");
console.log("✅ const: Cuando el valor no cambia");
console.log("✅ let: Cuando el valor necesita cambiar");
console.log("❌ var: Evitar en código moderno");


// 10. RESUMEN COMPARATIVO
console.log("\n=== 10. RESUMEN COMPARATIVO ===\n");

console.log("┌─────────────────┬──────┬──────┬────────┐");
console.log("│ Característica  │ var  │ let  │ const  │");
console.log("├─────────────────┼──────┼──────┼────────┤");
console.log("│ Scope bloque    │  ❌  │  ✅  │   ✅   │");
console.log("│ Scope función   │  ✅  │  ✅  │   ✅   │");
console.log("│ Hoisting        │  ✅  │  ✅* │   ✅*  │");
console.log("│ TDZ             │  ❌  │  ✅  │   ✅   │");
console.log("│ Reasignación    │  ✅  │  ✅  │   ❌   │");
console.log("│ Redeclaración   │  ✅  │  ❌  │   ❌   │");
console.log("└─────────────────┴──────┴──────┴────────┘");
console.log("\n* let/const se elevan pero no se inicializan (TDZ)");