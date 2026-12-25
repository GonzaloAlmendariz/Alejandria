---
en: multiple correspondence analysis
simbolos: []
alias: [análisis de correspondencias múltiples, multiple correspondence analysis, MCA, ACM, mapa de categorías, corrección de Benzécri, inercia corregida]
preguntas: ["Tengo diez preguntas de categorías. ¿Puedo resumirlas en un mapa?", "El primer eje explica solo 20 %. ¿Es tan malo?"]
respuesta: "Dibuja en un mapa las opciones de muchas preguntas. Quedan cerca las que suelen marcar las mismas personas. El porcentaje de cada eje sale muy bajo y se corrige."
formula: |
  $$\n{1}{20\,\%}\;\to\;\n{2}{79\,\%}$$
  1 arriba | lo que dice el programa del primer eje
  2 abajo | con la corrección de Benzécri
  lee | de veinte por ciento a setenta y nueve.
figura: correspondencias-multiples
confunde:
  - [correspondencias, "Esa parte de una tabla con dos variables. Esta, de una base con una fila por persona y muchas preguntas."]
  - [componentes, "Los componentes necesitan números. Aquí las respuestas son opciones, como tipo de techo o medio de transporte."]
---
## La idea
Una encuesta tiene cinco preguntas sobre la vivienda: pared, techo, piso, agua y cocina. Cada una tiene tres opciones. Son quince opciones en total.

Se arma una tabla de unos y ceros: una fila por persona y una columna por opción. Después se hace un análisis de correspondencias de esa tabla.

**Cómo leer el mapa:**
- **Dos opciones de distintas preguntas quedan cerca** si las suelen tener las mismas personas. "Piso de tierra" junto a "cocina con leña".
- **Dos opciones de una misma pregunta** nunca las marca la misma persona. Si quedan cerca, es porque quienes las marcan se parecen en lo demás.
- **Una opción rara queda lejos del centro.** Que esté en un extremo no la hace importante.

**El porcentaje engaña.** Al abrir cada pregunta en columnas de unos y ceros se crean dimensiones artificiales, y la inercia se reparte entre todas. Benzécri propuso contar solo los ejes que pasan de $1/K$, con $K$ preguntas, y recalcular. Greenacre propuso una corrección más prudente.

**Para qué sirve:** es el camino usual para resumir bienes y materiales de la vivienda en un [[indice-riqueza|índice]], y para explorar estilos de vida o gustos.

## Un ejemplo resuelto
Cinco preguntas con tres opciones. La inercia total es $15/5-1=2$, y los primeros valores propios son 0.40, 0.30 y 0.22. Los demás no pasan de $1/5=0.20$. Son datos inventados.

**Sin corregir,** el primer eje explica $0.40/2=20\,\%$.

**Corregido,** cada valor se transforma:
:::anota
$$\Bigl[\n{1}{\frac{5}{4}}(0.40-\n{2}{0.20})\Bigr]^2=0.0625$$
1 arriba | preguntas entre preguntas menos 1
2 abajo | lo que saldría sin ninguna relación
:::
Los otros dos dan 0.0156 y 0.0006. La suma es 0.0787, y el primer eje es $0.0625/0.0787=79\,\%$.

**Es casi toda la historia en un solo eje.** Quien leyó 20 % habría descartado un resumen muy bueno.

## Problemas
### Inercia total
Una encuesta tiene 6 preguntas con 24 opciones en total. ¿Cuánto vale la inercia total?
:::respuesta 3 0.02
Correcto. No depende de lo que respondió la gente.
:::
:::si 4
Falta restar 1.
:::
:::si 18
Esa es la resta. Falta dividir entre las 6 preguntas.
:::
:::pista
$24/6-1$.
:::
:::solución
$4-1=3$. Por eso los porcentajes sin corregir salen siempre bajos: dependen de cuántas opciones hay.
:::
### Ejes que cuentan
Con 8 preguntas, los valores propios son 0.31, 0.19, 0.13, 0.12 y 0.10. ¿Cuántos ejes se conservan con la regla de Benzécri?
:::respuesta 3 0
Correcto. El corte es 0.125.
:::
:::si 5
El corte es $1/8$, y dos no lo pasan.
:::
:::si 1
El segundo y el tercero también pasan de 0.125.
:::
:::pista
$1/8=0.125$.
:::
:::solución
Pasan 0.31, 0.19 y 0.13. El tercero apenas pasa y aportará casi nada.
:::
### Una opción lejana
"Pared de estera" queda sola en un extremo del mapa. La tiene el 1 % de los hogares. ¿Qué se hace?
:::opciones
- Juntarla con una parecida y repetir el mapa :: Correcto. Una opción con muy poca gente puede formar un eje ella sola.
- Destacarla como el hallazgo principal :: Está lejos porque es rara, no porque explique mucho.
- Borrar a esos hogares :: Son los más pobres. Quitarlos cambia la población.
:::
:::pista
¿Cuántos hogares hay detrás de ese punto?
:::
:::solución
Una guía común es juntar las opciones con menos de 5 % de la gente.
:::

## Cuándo no vale
- **No prueba nada.** Es para explorar. Una relación que interesa se comprueba con un cruce o un modelo.
- **Los "no responde" forman un eje propio** si se dejan como una opción más. A veces ese es el hallazgo, y casi siempre estorba.
- **Preguntas con orden y muchas opciones** pueden tratarse como números, con [[componentes]].
- **Con pesos** hay que ponerlos en el análisis, con `row.w` en FactoMineR.

## En R
```r
valores <- c(0.40, 0.30, 0.22); K <- 5
corregido <- (K / (K - 1) * (valores - 1 / K))^2
round(corregido, 4)                              # 0.0625 0.0156 0.0006
round(100 * valores / (15 / K - 1))              # 20 15 11
round(100 * corregido / sum(corregido))          # 79 20 1
# FactoMineR::MCA(base, row.w = base$peso) hace el mapa
```

## Para el informe
"El primer eje resume el 79 % de la relación entre los materiales de la vivienda (inercia corregida) y va de piso de tierra y leña a piso acabado y gas."

## Dónde leerlo
Abdi y Valentin explican <a href="https://personal.utdallas.edu/~herve/Abdi-MCA2007-pretty.pdf" target="_blank" rel="noreferrer">el método, las dos correcciones y cómo leer la cercanía</a> con una cata de vinos. En inglés.
