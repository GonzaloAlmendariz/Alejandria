---
en: height-for-age, stunting, z-score
simbolos: [z]
alias: [desnutrición crónica, talla para la edad, retraso en el crecimiento, puntaje z, z-score, antropometría, patrón oms, stunting, desnutrición infantil, peso para la talla]
preguntas: ["¿Cómo se mide la desnutrición crónica?", "¿Qué significa un puntaje z de menos 2?"]
respuesta: "Compara la talla de cada niña o niño con la de una población sana de su edad y sexo. Es desnutrición crónica si queda más de 2 desviaciones por debajo."
formula: |
  $$\n{1}{z}=\frac{\n{2}{\text{talla}}-\n{3}{M}}{\n{4}{S}}$$
  1 abajo | a cuántas desviaciones está de lo esperado
  2 arriba | la que mediste
  3 arriba | la de referencia, a su edad y sexo
  4 abajo | la desviación de esa referencia
  lee | lo que le falta o le sobra a su talla, medido en desviaciones de la referencia.
figura: talla-edad
confunde:
  - [normal, "**\"Un niño con z de menos 2.1 está desnutrido.\"** Es una exageración. Entre niños sanos, 2 de cada 100 están por debajo de menos 2. El corte describe a un grupo. Para un niño hacen falta su historia y una consulta."]
---
## La idea
Una talla de 80 cm no dice nada sin la edad. La Organización Mundial de la Salud publica tablas con la talla de niños sanos y bien alimentados, por sexo y mes. Con ellas se calcula $z$.

- **$z$ menor que −2:** desnutrición crónica. **Menor que −3:** severa.
- Con peso y talla se calcula otro $z$, el de **desnutrición aguda**, que cambia en semanas. La crónica se acumula durante años.

**El resultado del grupo es un porcentaje:** cuántos quedan debajo de −2. En una población sana sería 2.3 %, porque eso deja la [[normal|curva normal]] debajo de −2.

**La talla se mide con error, y el error suma casos.** Un metro mal apoyado se equivoca hacia arriba y hacia abajo. Podría parecer que se compensa. Pero cerca del corte hay más niños arriba que abajo, así que pasan más hacia abajo. La desviación de los $z$ crece y el porcentaje sube:
:::anota
$$\n{1}{\text{sd}_{\text{medida}}}=\sqrt{\n{2}{\text{sd}^2}+\n{3}{\text{error}^2}}$$
1 abajo | la que ves en la base
2 arriba | la de los niños
3 abajo | la que pone el instrumento y la edad mal anotada
:::

## Un ejemplo resuelto
Una niña mide 80 cm. En una referencia inventada, a su edad se esperan 87, con desviación de 3.2: $z=(80-87)/3.2=-2.2$. Queda debajo del corte.

En su distrito los $z$ tienen promedio −1 y desviación 1. Debajo de −2 está el 15.9 %. Si se mide con un error de 0.5 desviaciones:
:::anota
$$\sqrt{1^2+0.5^2}=1.12\;\Rightarrow\;\frac{-2-(-1)}{1.12}=-0.89\;\Rightarrow\;\n{1}{18.6\,\%}$$
1 abajo | casi 3 puntos más, y nadie creció menos
:::
**Dos encuestas del mismo lugar, una bien medida y otra mal medida, dan porcentajes distintos.**

## Problemas
### Puntaje z de una talla
Un niño mide 86 cm. A su edad se esperan 96, con una desviación de 4. ¿Cuál es su $z$?
:::respuesta -2.5
Correcto.
:::
:::si 2.5
Falta el signo: está por debajo de lo esperado.
:::
:::si -10
Esos son centímetros. Falta dividir entre la desviación.
:::
:::pista
Le faltan 10 cm.
:::
:::solución
$$\frac{86-96}{4}=-2.5$$
:::
### Medición con más error
Los $z$ reales tienen promedio −1 y desviación 1. Se mide con un error de 0.75 desviaciones. ¿Qué porcentaje sale por debajo de −2?
:::respuesta 21.2 % 0.2
Correcto. Sin error sería 15.9 %.
:::
:::si 15.9
Ese es el real. El error ensancha la curva y manda más casos debajo del corte.
:::
:::si 28.4
Sumaste las desviaciones. Se suman sus cuadrados: $\sqrt{1+0.5625}=1.25$.
:::
:::pista
Primero la desviación de lo medido.
:::
:::solución
La desviación de lo medido es $\sqrt{1+0.75^2}=1.25$.
$$P\Bigl(Z<\frac{-2+1}{1.25}\Bigr)=P(Z<-0.8)=21.2\,\%$$
:::
### Valores imposibles
En tu base, el 3 % de las niñas y niños tiene un $z$ de talla menor que −6 o mayor que 6. ¿Qué haces?
:::opciones
- Los excluyes del cálculo, informas cuántos fueron y revisas cómo se midió :: Correcto. Son tallas o edades mal anotadas. Más de 1 % es señal de mala calidad en toda la base, también en los datos que parecen normales.
- Los dejas, para no manipular :: Entrarían al porcentaje como desnutrición extrema, y son errores.
- Los borras y sigues :: Falta decirlo. Quien lee tiene que saber que la medición tuvo problemas.
:::
:::pista
¿Qué dicen esos casos sobre las otras mediciones?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con la edad mal anotada, $z$ sale mal** aunque la talla sea exacta. Se usa la fecha de nacimiento de un documento.
- **Una desviación de los $z$ muy por encima de 1** puede venir de error o de mucha desigualdad. Por sí sola no lo distingue.
- **Señales en la base:** tallas que terminan casi siempre en 0 o en 5, y edades amontonadas en 12, 24 o 36 meses.
- **No se comparan resultados con referencias distintas.** El patrón de 2006 de la OMS da más casos de desnutrición crónica que el que se usaba antes.
- **Antes del campo se prueba a quienes miden,** para saber cuánto error viene de cada uno: [[repetir-reproducir]].

## En R
```r
round(100 * c(sin_error = pnorm(-2, -1, 1), con_error = pnorm(-2, -1, sqrt(1 + .5^2))), 1)   # 15.9 18.6
```

## Para el informe
:::anota
"Desnutrición crónica: {1:talla para la edad menor que −2 (patrón OMS)}. Se excluyó el 0.6 % de los casos {2:por valores imposibles}."
1 arriba | el corte y la referencia
2 abajo | menos de 1 %, dentro de lo aceptable
:::

## Dónde leerlo
- <a href="https://data.unicef.org/wp-content/uploads/2026/04/Brief-8-TEAM-ADQ_dataqualityassess-v3.pdf" target="_blank" rel="noreferrer">UNICEF y OMS, revisión de la calidad de datos antropométricos</a>, abierto y en inglés. Reúne las señales y sus límites.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6449488" target="_blank" rel="noreferrer">Larsen, Headey y Masters (2019)</a>, abierto y en inglés, estudian qué pasa cuando el mes de nacimiento está mal anotado.
