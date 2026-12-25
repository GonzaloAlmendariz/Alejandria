---
en: establishment survey, take-all stratum, cut-off sampling
simbolos: [Y_g, N_p]
alias: [encuesta a empresas, establecimientos, estrato censal, inclusión forzosa, muestra por corte, empresas grandes, directorio de empresas, take-all stratum, cut-off sampling, business survey]
preguntas: ["¿Cómo sorteo empresas?", "¿Por qué las grandes entran todas?", "¿Qué hago si pocas empresas venden casi todo?"]
respuesta: "Es una encuesta donde unas pocas unidades concentran casi todo el total. Las grandes se entrevistan todas y las pequeñas se sortean, para que la cifra no dependa del azar."
formula: |
  $$\hat Y=\n{1}{Y_g}+\n{2}{N_p}\,\n{3}{\bar y_p}$$
  1 abajo | la suma de las grandes, que entran todas
  2 arriba | cuántas pequeñas hay
  3 abajo | el promedio de las pequeñas sorteadas
  lee | lo de las grandes tal cual, más el promedio de las pequeñas por todas las que hay.
figura: encuesta-empresas
confunde:
  - [estratos, "**\"Si todas las empresas tienen la misma probabilidad, la muestra es más justa.\"** Es falso para un total. El sorteo parejo no se desvía en promedio, pero cada muestra sale muy distinta según cuántas grandes toquen. Es un estrato como cualquier otro, con probabilidad 1."]
---
## La idea
Las personas se parecen en tamaño: nadie tiene mil edades. Las empresas, los municipios, las minas y las chacras no. **Unas pocas pueden hacer la mitad del total.**

Por eso el diseño habitual tiene dos partes:

- **Estrato de inclusión forzosa.** Las grandes entran todas. Pesan 1 y no aportan error de muestreo.
- **Estratos con sorteo.** El resto se divide por tamaño y actividad, y se sortea.

El instituto de estadística de Francia dice que, en sus encuestas a empresas, cerca de la mitad de la muestra suele venir de las que entran a la fuerza.

**Dónde poner el corte.** Se ordena la lista de mayor a menor, con las ventas o los trabajadores del registro. El corte va donde agregar una empresa más ya casi no baja el error.

**La muestra por corte** hace otra cosa: entrevista a las grandes y no sortea a nadie más. Sirve si las pequeñas suman muy poco. Lo que ellas hacen no se mide, y se tiene que decir.

## Un ejemplo resuelto
Son datos inventados. En un rubro hay 500 empresas: 20 grandes, que venden 10 millones en promedio, y 480 pequeñas, con 0.5. El total real es $200+240=440$ millones. Alcanza para 50 entrevistas.

| Diseño | Error estándar del total |
|:--|--:|
| 50 sorteadas entre las 500 | 150 millones |
| 20 grandes y 30 pequeñas sorteadas | 34 millones |

:::anota
$$\underbrace{\n{1}{200}}_{\text{grandes}}+480\cdot\n{2}{0.5}=440$$
1 arriba | se midieron las veinte
2 arriba | promedio de las 30 sorteadas
:::
**Con las mismas 50 entrevistas, el error baja a menos de la cuarta parte.** En el sorteo parejo tocan 2 grandes en promedio. En 11 de cada 100 muestras no toca ninguna, y el total estimado queda cerca de 250.

**Y las empresas que no contestan.** Que falte una pequeña se arregla con las demás. Que falte la más grande, no: nadie se le parece. Se insiste con ella primero, con llamada, visita y una fecha a su medida.

## Problemas
### Total con grandes y pequeñas
En un distrito, las 10 empresas grandes suman 90 millones. Hay 200 pequeñas. Sorteas 25 y su promedio es 0.3 millones. ¿Cuál es el total estimado?
:::respuesta 150 millones
Correcto.
:::
:::si 97.5
Sumaste solo las 25 que visitaste. Representan a las 200.
:::
:::si 60
Esas son las pequeñas. Faltan las grandes.
:::
:::pista
Las grandes van tal cual. Las pequeñas, por el promedio.
:::
:::solución
$$90+200\cdot0.3=90+60=150$$
:::
### Una empresa que hace la mitad
En un padrón de 60 minas, una produce la mitad del total. Hay presupuesto para 15 visitas. ¿Qué haces?
:::opciones
- Esa mina entra seguro y las otras se sortean por tamaño :: Correcto. Si no entra, falta la mitad del total. Si entra por sorteo, su peso la multiplica por cuatro.
- Se sortean 15 de las 60 por igual :: Tres de cada cuatro muestras quedarían sin ella, y la cuarta la contaría de más.
- Se saca esa mina, porque distorsiona :: Es la mitad de lo que quieres medir. Se puede mostrar aparte, pero no quitar.
:::
:::pista
¿Qué pasa con el total si no sale, y si sale con peso 4?
:::
:::solución
La primera. Con probabilidad 1 su peso es 1.
:::

## Cuándo no vale
- **Si preguntas por la empresa típica,** por ejemplo qué porcentaje usa facturación electrónica, cada empresa cuenta igual. Entonces las pequeñas son casi todo, y el sorteo se reparte de otra manera.
- **El registro envejece.** Hay empresas cerradas, otras que crecieron y negocios informales que nunca estuvieron.
- **Una pequeña que resulta enorme** entra con peso grande y mueve el total. Se decide antes qué hacer, y se cuenta en el informe.
- **Empresa y local no son lo mismo.** Una cadena tiene un RUC y cien tiendas. Hay que definir a cuál se entrevista.
- **Las grandes se reconocen.** Un cuadro con dos empresas en una celda puede revelar los datos de cada una. Ve [[anonimizar|anonimización]].

## En R
```r
set.seed(41)
y <- c(rnorm(20, 10, 2), rgamma(480, 1.5, 3))          # 20 grandes y 480 pequeñas
g <- 1:20; p <- 21:500
parejo <- replicate(5000, 500 * mean(sample(y, 50)))
corte  <- replicate(5000, sum(y[g]) + 480 * mean(sample(y[p], 30)))
round(c(total = sum(y), ee_parejo = sd(parejo), ee_corte = sd(corte)))
dhyper(0, 20, 480, 50)                                 # 0.11: ninguna grande
```

## Para el informe
:::anota
"Se entrevistó a {1:las 20 empresas con más ventas y a una muestra aleatoria de 30 de las otras 480}. El total estimado es 440 millones, con un margen de ±67. {2:La muestra no incluye negocios sin registro}."
1 arriba | qué parte es censo y qué parte sorteo
2 abajo | lo que el directorio no tiene
:::

## Dónde leerlo
- <a href="https://insee.fr/en/statistiques/fichier/5398341/3-stratification-and-allocations.pdf" target="_blank" rel="noreferrer">INSEE, estratos y reparto</a>, abierto y en inglés. Cómo arma Francia sus encuestas a empresas.
- @lohr(3.4) trata el reparto entre estratos, y @lohr(6.2) el sorteo según el tamaño.
