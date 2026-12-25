---
en: purchasing power parity
simbolos: []
alias: [paridad de poder de compra, paridad de poder adquisitivo, PPA, PPP, purchasing power parity, dólares internacionales, comparar sueldos entre países, índice Big Mac]
preguntas: ["¿Con 3000 soles se vive como con 800 dólares en otro país?", "¿Qué son los dólares PPA?"]
respuesta: "Es el tipo de cambio con el que la misma canasta cuesta lo mismo en los dos países. Sirve para comparar cuánto se puede comprar, no para cambiar dinero."
confunde:
  - [tipo-cambio-real, "Compara los dos tipos de cambio, el del mercado y el de la canasta, a lo largo del tiempo."]
  - [deflactar, "Allí se comparan precios de dos años. Aquí, de dos lugares."]
---
## La idea
Un almuerzo cuesta menos en Lima que en Nueva York, aun después de cambiar soles a dólares. Si se comparan sueldos con el tipo de cambio del mercado, los países baratos parecen más pobres de lo que son.

**La paridad de poder de compra** se calcula con una canasta igual en los dos lugares:
:::anota
$$\text{paridad}=\frac{\n{1}{\text{precio en soles}}}{\n{2}{\text{precio en dólares}}}$$
1 arriba | la canasta aquí
2 abajo | la misma canasta allá
:::

| Para | Se usa |
|:--|:--|
| Comparar nivel de vida, pobreza o sueldos | Paridad de compra |
| Saber cuánto cuesta importar o pagar una deuda | Tipo de cambio del mercado |

La línea de pobreza internacional está en dólares de paridad. **No se cambia a soles con el tipo de cambio del banco.**

## Un ejemplo resuelto
Una canasta cuesta 300 soles aquí y 150 dólares allá. El dólar está a 3.75. Son cifras inventadas.
:::anota
$$\text{paridad}=\frac{300}{150}=2\qquad\frac{\n{1}{2}}{\n{2}{3.75}}=0.53$$
1 arriba | por la canasta
2 abajo | en el banco
:::

**Los precios de aquí son el 53 % de los de allá.** Un sueldo de 3000 soles:

- En el banco son $3000/3.75=800$ dólares.
- En lo que compra equivale a $3000/2=1500$ dólares allá.

Los dos números son correctos y contestan preguntas distintas. Para vivir aquí cuenta el segundo. Para comprar un pasaje, el primero.

## Problemas
### Cálculo de la paridad
La misma canasta cuesta 90 soles en un país y 50 dólares en otro. ¿Cuántos soles por dólar da la paridad de compra?
:::respuesta 1.8 0.005 soles
Correcto.
:::
:::si 0.56
Eso son dólares por sol.
:::
:::pista
Soles entre dólares.
:::
:::solución
$90/50=1.8$.
:::
### Ingreso comparable
Una familia gana 5400 soles. La paridad es de 1.8 soles por dólar y el tipo de cambio, 3.75. ¿A cuántos dólares de allá equivale lo que puede comprar?
:::respuesta 3000 1 dólares
Correcto.
:::
:::si 1440
Eso es lo que le darían en el banco. No dice lo que puede comprar aquí.
:::
:::pista
Se usa la paridad.
:::
:::solución
$5400/1.8=3000$. En el banco recibiría 1440 dólares, y allá con eso viviría mucho peor que aquí.
:::
### Elección del tipo de cambio
Una fundación quiere saber cuántos dólares debe girar para pagar un estudio que cuesta 200 mil soles. ¿Qué usa?
:::opciones
- El tipo de cambio del mercado :: Correcto. Va a comprar soles, no a comparar niveles de vida.
- La paridad de compra, porque es más justa :: Nadie vende soles a ese precio. Le faltaría dinero.
- El promedio de los dos :: No corresponde a nada.
:::
:::pista
¿Habrá un cambio de dinero de verdad?
:::
:::solución
La paridad sirve después, para decir si ese costo es alto o bajo comparado con estudios en otros países.
:::

## Cuándo no vale
- **La canasta nunca es la misma.** En un país se come arroz y en otro, pan. La cifra es una aproximación.
- **Las encuestas de precios se hacen cada varios años.** Entre una y otra se estima con la inflación.
- **Dentro de un país también hay diferencias.** La paridad nacional no describe una zona rural.

## En R
```r
ppa <- 300 / 150; tc <- 3.75
c(paridad = ppa, precios = ppa / tc)          # 2 y 0.53
c(banco = 3000 / tc, compra = 3000 / ppa)     # 800 y 1500
```

## Para el informe
"El costo por alumno fue de 180 soles, equivalente a 90 dólares en paridad de poder de compra. Con ese ajuste se compara con programas de otros países."

## Dónde leerlo
El FMI lo explica en <a href="https://www.imf.org/en/Publications/fandd/issues/Series/Back-to-Basics/Purchasing-Power-Parity-PPP" target="_blank" rel="noreferrer">una página corta</a>, con cuándo usar uno u otro. En inglés.
