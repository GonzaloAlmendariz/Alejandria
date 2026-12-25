---
en: rounding and significant digits
simbolos: []
alias: [redondeo, cifras significativas, decimales en un informe, cuántos decimales, rounding, significant digits]
preguntas: ["¿Con cuántos decimales pongo un resultado?", "¿Puedo redondear mientras calculo?"]
respuesta: "Se calcula con todos los decimales y se redondea una sola vez, al final. Cuántos se muestran depende del error: no tiene sentido una cifra más fina que la duda."
formula: |
  $$\n{1}{35.4}-\n{2}{31.6}=\n{3}{3.8}$$
  1 abajo | se escribe 35
  2 abajo | se escribe 32
  3 abajo | se escribe 4, y no 3
  lee | treinta y cinco punto cuatro menos treinta y uno punto seis es tres punto ocho.
figura: cifras-redondeo
confunde:
  - [redondeo-total, "Esa ficha trata los porcentajes que suman 99 o 101. Aquí se decide cuántas cifras mostrar."]
---
## La idea
Dos reglas distintas, para dos momentos:

**1. Al calcular, no se redondea.** Cada redondeo agrega un error, y los errores se juntan. Si se redondean 35.4 y 31.6 a 35 y 32, la diferencia sale 3 cuando es 3.8.

**2. Al informar, se redondea bastante.** Un decimal promete una precisión. "El 43.27 %" con un margen de 3 puntos promete algo que no hay.

Una guía razonable:

| Qué se informa | Cuántas cifras |
|:--|:--|
| Porcentajes de una encuesta | enteros |
| Porcentajes menores de 10 | un decimal, si la muestra alcanza |
| Promedios | hasta donde llega la primera o segunda cifra del error |
| Valor p | una cifra: 0.03. Si es menor, "menor de 0.001" |
| Razones, como 1.27 veces | tres cifras si empieza en 1, 2 o 3. Dos si empieza en 4 o más |

:::anota
$$\n{1}{1847.36}\;\text{con error de}\;\n{2}{38}\;\Rightarrow\;\n{3}{1850}$$
1 abajo | lo que da el programa
2 abajo | la duda está en las decenas
3 abajo | lo que se escribe
:::

## Un ejemplo resuelto
Una tabla tal como sale del programa y como va al informe:

| | Programa | Informe |
|:--|--:|--:|
| Con agua | 73.4615 % | 73 % |
| Ingreso | 1847.3628 | 1850 soles |
| Diferencia entre zonas | 3.8174 | 4 puntos |
| Valor p | 0.0312 | 0.03 |

:::anota
$$73-69=4\qquad\n{1}{73.46-68.87}=\n{2}{4.59}$$
1 abajo | lo que hay detrás
2 abajo | se escribe 5
:::
Aquí la tabla dice 73, 69 y "diferencia de 5". **No es un error:** se restó antes de redondear. Una nota al pie lo aclara: "las diferencias se calcularon sin redondear".

## Problemas
### Diferencia bien calculada
El 46.6 % de las mujeres y el 41.4 % de los hombres están de acuerdo. ¿Qué diferencia se informa, en puntos enteros?
:::respuesta 5 0 puntos
Correcto.
:::
:::si 6
Redondeaste antes de restar: 47 menos 41.
:::
:::pista
Resta primero.
:::
:::solución
$46.6-41.4=5.2$, que se escribe 5.
:::
### Ingreso con su error
El ingreso promedio es 2364.81 soles, con un error estándar de 41. ¿Qué número se pone en el informe, redondeado a decenas?
:::respuesta 2360 0 soles
Correcto.
:::
:::si 2370
Está más cerca de 2360: 4.81 no llega a la mitad de la decena.
:::
:::si 2365
Esa cifra promete soles exactos, con una duda de 41.
:::
:::pista
¿A qué decena queda más cerca?
:::
:::solución
Se escribe 2360. Con un error de 41, ni las decenas son del todo seguras.
:::
### Un valor p en cero
El programa muestra "p = 0.000". ¿Qué se escribe?
:::opciones
- "p menor de 0.001" :: Correcto. El programa se quedó sin decimales. El valor no es cero.
- "p = 0" :: Diría que es imposible sin efecto, y nunca lo es.
- "p = 0.000" :: Son tres ceros que no informan nada.
:::
:::pista
¿Puede ser exactamente cero?
:::
:::solución
Es menor de 0.0005, porque se redondeó a cero. La costumbre es escribir "menor de 0.001".
:::

## Cuándo no vale
- **En un anexo técnico o en una base** se dejan más decimales: otro puede necesitarlos para combinar estudios.
- **En dinero de contabilidad** no se redondea a decenas. La cifra es un conteo exacto, no una estimación.
- **Una razón menor que 1** necesita más cifras: 0.03 puede ser 0.025 o 0.034, y es mucha diferencia.

## En R
```r
round(46.6 - 41.4)                  # 5
round(2364.81, -1)                  # 2360
format.pval(0.0000213, eps = 0.001)      # "< 0.001"
signif(c(1.2734, 5.6789), c(3, 2))  # 1.27 5.70
```
R redondea los medios al par: `round(2.5)` da 2 y `round(3.5)`, 4.

## Para el informe
"Las diferencias y los totales se calcularon con las cifras sin redondear, por lo que pueden no coincidir con las de la tabla."

## Dónde leerlo
Tim Cole reúne en <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4483789" target="_blank" rel="noreferrer">un artículo breve</a> las reglas para cada tipo de cifra, con sus motivos. En inglés.
