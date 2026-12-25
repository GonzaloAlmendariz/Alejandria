---
en: squares and square roots
simbolos: ["√"]
alias: [raíz cuadrada, elevar al cuadrado, ley de la raíz, square root law, unidades al cuadrado, suma de errores]
preguntas: ["¿Por qué la varianza está en soles al cuadrado?", "¿Por qué los errores no se suman directamente?"]
respuesta: "Para juntar errores se suman sus cuadrados y al final se saca la raíz. Por eso bajar un error a la mitad pide cuatro veces más gente."
formula: |
  $$\sqrt{\n{1}{3^2}+\n{2}{4^2}}=\n{3}{5}$$
  1 abajo | un error de 3, al cuadrado
  2 abajo | otro de 4
  3 abajo | menos que 3 más 4
  lee | la raíz de nueve más dieciséis es cinco.
figura: cuadrados-raices
confunde:
  - [varianzas, "La varianza es un promedio de cuadrados. Esta ficha explica qué le hacen el cuadrado y la raíz a un número."]
  - [var-combinacion, "Allí se demuestra cuándo se suman las varianzas. Aquí se practica la cuenta."]
---
## La idea
El cuadrado de un número es el área de un cuadrado con ese lado. La raíz hace el camino de vuelta: del área al lado.

:::anota
$$\n{1}{4}\;\longrightarrow\;\n{2}{16}\;\longrightarrow\;\n{3}{4}$$
1 abajo | lado, en soles
2 abajo | área, en soles al cuadrado
3 abajo | de vuelta en soles
:::

Tres consecuencias que aparecen en toda la app:

- **Duplicar el lado cuadruplica el área.** Para la mitad del error hace falta cuatro veces la muestra.
- **El cuadrado borra el signo.** $(-3)^2=9$. Una distancia hacia abajo pesa igual que hacia arriba, y pesa más si es grande.
- **La raíz de una suma no es la suma de las raíces.** $\sqrt{9+16}=5$, y $3+4=7$.

**Por qué los errores se combinan así.** Dos errores que no dependen uno del otro a veces van hacia el mismo lado y a veces se compensan. El total crece, y menos que la suma.

## Un ejemplo resuelto
La diferencia entre dos encuestas, con errores estándar de 1.5 y 2 puntos:
:::anota
$$\sqrt{\n{1}{1.5^2}+\n{2}{2^2}}=\sqrt{6.25}=\n{3}{2.5}$$
1 abajo | 2.25
2 abajo | 4
3 abajo | error de la diferencia
:::

**Manda el más grande.** Si el primero baja de 1.5 a 0.5, el total baja apenas de 2.5 a 2.06. Si el segundo baja de 2 a 1, baja a 1.80. Conviene arreglar primero lo que más falla.

| Error que se quiere | Muestra |
|--:|--:|
| 4 puntos | 1 vez |
| 2 puntos | 4 veces |
| 1 punto | 16 veces |

## Problemas
### Dos errores juntos
Dos estimaciones independientes tienen errores estándar de 6 y 8 soles. ¿Cuál es el error estándar de su diferencia?
:::respuesta 10 0 soles
Correcto.
:::
:::si 14
Sumaste los errores. Se suman los cuadrados y se saca la raíz.
:::
:::si 2
Al restar dos estimaciones, la duda crece. No se resta.
:::
:::pista
$36+64$.
:::
:::solución
$\sqrt{100}=10$.
:::
### De 5 puntos a 2
Una encuesta tiene un margen de 5 puntos. ¿Por cuánto se multiplica la muestra para bajar a 2?
:::respuesta 6.25 0.01
Correcto.
:::
:::si 2.5
El margen baja con la raíz de la muestra.
:::
:::pista
$(5/2)^2$.
:::
:::solución
$2.5^2=6.25$. De 400 casos hay que pasar a 2500.
:::
### Una varianza de 900
La varianza del gasto en transporte es 900 soles al cuadrado. ¿Cómo se la explicas a un cliente?
:::opciones
- "El gasto se aleja del promedio unos 30 soles" :: Correcto. Es la raíz, y está en soles.
- "El gasto varía 900 soles" :: Son soles al cuadrado. Nadie gasta en esa unidad.
- "El gasto varía 450 soles" :: Se saca la raíz, no la mitad.
:::
:::pista
¿En qué unidad está la raíz?
:::
:::solución
$\sqrt{900}=30$ soles. Es la desviación estándar.
:::

## Cuándo no vale
- **Si los errores dependen uno del otro,** falta sumar su covarianza. Con las mismas personas en las dos encuestas, el error puede ser menor.
- **El sesgo no se combina así ni baja con la muestra.** Se queda.
- **No hay raíz de un número negativo** en estas cuentas. Si aparece, hay un error antes.

## En R
```r
sqrt(1.5^2 + 2^2)       # 2.5
sqrt(0.5^2 + 2^2)       # 2.061553
sqrt(1.5^2 + 1^2)       # 1.802776
(5 / 2)^2               # 6.25
```

## Para el informe
"Reducir el margen de 5 a 2 puntos requiere pasar de 400 a 2500 encuestas."

## Dónde leerlo
Howard Wainer cuenta en <a href="https://sites.stat.washington.edu/people/peter/498.Sp16/Equation.pdf" target="_blank" rel="noreferrer">un artículo muy conocido</a> cinco errores caros por olvidar la raíz: monedas mal controladas, colegios chicos y rankings de ciudades. En inglés.
