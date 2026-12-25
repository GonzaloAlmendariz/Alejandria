---
en: design effect components
simbolos: ["deff_p", "deff_c"]
alias: [componentes del efecto de diseño, efecto de diseño previsto, deff por pesos y conglomerados, predicted design effect, muestra neta y bruta]
preguntas: ["¿Cuántas entrevistas pido si hay pesos y manzanas?", "¿Cómo preveo el efecto de diseño antes del campo?"]
respuesta: "Antes del campo, el efecto de diseño se prevé multiplicando dos partes: la de los pesos desiguales y la de entrevistar a varios en cada punto."
formula: |
  $$\text{deff}=\n{1}{\text{deff}_p}\cdot\n{2}{\bigl[1+(b-1)\rho\bigr]}$$
  1 abajo | por pesos desiguales
  2 abajo | por entrevistar $b$ en cada punto
  lee | las dos pérdidas se multiplican, no se suman.
figura: partes-diseno
confunde:
  - [deff, "**\"Un efecto de 1.25 por pesos y 1.6 por manzanas suma 1.85.\"** Es falso: se multiplican, y da 2. La otra ficha explica la parte de las manzanas. Aquí se juntan las dos para calcular cuántas entrevistas pedir."]
---
## La idea
El cliente pide un margen que se logra con 800 entrevistas de una muestra simple. La tuya no lo será. Se entrevista a una persona por hogar, y eso crea [[desiguales|pesos desiguales]]. Se va a varias casas por manzana, y los vecinos se parecen. ¿Cuántas entrevistas hacen falta?

**Se prevén las dos partes y se multiplican.** $\text{deff}_p$ es $1+\text{cv}^2$ de los pesos. La otra es la de los [[deff|conglomerados]], con $b$ entrevistas por punto y $\rho$, la correlación entre vecinos.

**De dónde salen los números antes del campo:**
- **Los pesos:** del tamaño de los hogares en el censo.
- **$\rho$:** de una encuesta anterior con preguntas parecidas. En la Encuesta Social Europea suele estar entre 0.04 y 0.08.
- **$b$:** lo decides tú. Es lo único que se puede mover.

**Un caso real.** Esa encuesta exige que cada país equivalga al menos a 1500 entrevistas simples. En Irlanda previeron 1.206 por pesos y 1.445 por puntos, con 5.45 entrevistas en cada uno. El producto es 1.743, y pidieron 2614 entrevistas.

## Un ejemplo resuelto
Son datos inventados. $\text{deff}_p=1.25$, $\rho=0.05$ y 13 entrevistas por manzana.
:::anota
$$\text{deff}=\n{1}{1.25}\cdot(1+\n{2}{12}\cdot0.05)=1.25\cdot1.6=2$$
1 abajo | por los pesos
2 abajo | los otros doce de la manzana
:::
**Para 800 efectivas hacen falta $800\cdot2=1600$ entrevistas,** en 123 manzanas.

Con 5 por manzana, el efecto baja a $1.25\cdot1.2=1.5$. Alcanzan 1200 entrevistas, pero en 240 manzanas. Lo que conviene depende de cuánto cuesta llegar a una manzana: [[cuantos-manzana|entrevistas por manzana]].

## Problemas
### Efecto previsto
Los pesos dan 1.2. Se harán 10 entrevistas por punto, con correlación 0.05. ¿Cuál es el efecto de diseño?
:::respuesta 1.74 0.01
Correcto. Es $1.2\cdot1.45$.
:::
:::si 1.65
Sumaste las dos pérdidas. Se multiplican.
:::
:::si 1.8
Usaste 10 en vez de $10-1$.
:::
:::pista
$1+9\cdot0.05=1.45$.
:::
:::solución
$$1.2\cdot(1+9\cdot0.05)=1.74$$
:::
### Entrevistas que se piden
Se necesitan 1000 entrevistas efectivas. El efecto por pesos es 1.4 y por puntos, 1.5. ¿Cuántas entrevistas hay que lograr?
:::respuesta 2100
Correcto.
:::
:::si 1900
Sumaste 0.4 y 0.5. Las partes se multiplican.
:::
:::si 476
Dividiste. Para tener 1000 efectivas hacen falta más, no menos.
:::
:::pista
$1.4\cdot1.5=2.1$.
:::
:::solución
$$1000\cdot1.4\cdot1.5=2100$$
Son entrevistas logradas. Las direcciones que se visitan son más, por los que no contestan.
:::
### Reducción del efecto
El efecto previsto es 2.4: 1.2 por pesos y 2 por puntos. El presupuesto no alcanza. ¿Qué se cambia primero?
:::opciones
- Menos entrevistas por punto y más puntos :: Correcto. Es la parte grande, y depende de ti.
- Quitar los pesos al analizar :: El efecto bajaría en el papel, y el resultado tendría sesgo.
- Más entrevistas en los mismos puntos :: Con eso el efecto sube, y se gana muy poco.
:::
:::pista
¿Cuál de las dos partes es mayor?
:::
:::solución
La primera. Antes se compara el costo de abrir más puntos.
:::

## Cuándo no vale
- **Los pesos van con lo que se mide.** Si las empresas grandes tienen más probabilidad y venden más, los pesos bajan el error en vez de subirlo.
- **Los puntos tienen tamaños muy distintos.** Con el promedio de $b$ se queda corto. Se usa un promedio que da más peso a los grandes.
- **Para informar el error final.** Esto es una previsión. Con los datos se calcula de verdad: [[ultimo|último conglomerado]].
- **Cada pregunta tiene su $\rho$.** En servicios del barrio, como agua o basura, es mucho más alto que en opiniones.

## En R
```r
deff <- function(p, b, rho) p * (1 + (b - 1) * rho)
b <- c(5, 13); round(deff(1.25, b, .05), 2)                   # 1.5 2.0
data.frame(b, entrevistas = 800 * deff(1.25, b, .05), puntos = round(800 * deff(1.25, b, .05) / b))
round(1500 * 1.206 * (1 + 4.45 * .10))                        # 2614
```

## Para el informe
:::anota
"Se previó un efecto de diseño de 2.0: {1:1.25 por la elección de una persona por hogar} y {2:1.6 por entrevistar a 13 personas en cada manzana}. {3:Las 1600 entrevistas equivalen a 800 de una muestra simple}."
1 arriba | por pesos
2 abajo | por conglomerados
3 abajo | lo que compra el cliente
:::

## Dónde leerlo
- @lohr(7.4), sobre el efecto de diseño.
- <a href="https://www.europeansocialsurvey.org/sites/default/files/2023-06/ESS10_sampling_guidelines.pdf" target="_blank" rel="noreferrer">Guía de muestreo de la Encuesta Social Europea</a>, abierta y en inglés. La regla de las 1500 y el caso de Irlanda, paso a paso.
- <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/1999001/article/4718-eng.pdf" target="_blank" rel="noreferrer">Artículo que justifica la fórmula de Kish</a>, abierto y en inglés. Con qué supuestos se pueden multiplicar las dos partes.
