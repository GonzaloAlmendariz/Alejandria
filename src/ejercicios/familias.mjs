/** Errores que se repiten en muchas fichas. En el contenido, ":::si 1.48 sin-raiz" pone un error en su familia. */
export const FAMILIAS = {
  "sin-raiz": { nombre: "Varianza en lugar de error estándar", dice: "Falta la raíz, o un factor de la varianza se aplicó entero al error estándar." },
  "raiz-del-tamano": { nombre: "Margen proporcional a la muestra", dice: "El error baja con la raíz del tamaño: para la mitad del margen hace falta cuatro veces más muestra." },
  vecinos: { nombre: "Parecido dentro del grupo sin contar", dice: "Las personas de un mismo grupo se parecen y no cuentan como independientes." },
  "sin-pesos": { nombre: "Promedio sin pesos", dice: "Se promediaron por igual grupos que representan cantidades distintas." },
  "n-menos-1": { nombre: "División entre n en lugar de n − 1", dice: "El promedio sale de los mismos datos y hay que descontarlo." },
  resta: { nombre: "Varianza de una resta", dice: "Las varianzas se suman también en una resta, y la covarianza entra dos veces." },
  denominador: { nombre: "Denominador de otra pregunta", dice: "Se dividió entre un grupo distinto del que nombra la pregunta." },
  finita: { nombre: "Corrección por población finita olvidada", dice: "La muestra es una parte grande de la población y no se descontó." },
};
/** Los errores de los ejercicios con números que cambian, por su nombre. */
export const DEL_BANCO = { "dio-varianza": "sin-raiz", "sin-correccion": "finita", "sin-pesos": "sin-pesos" };
