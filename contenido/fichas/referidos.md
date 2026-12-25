---
en: respondent-driven sampling
simbolos: [RDS, "dᵢ"]
alias: [bola de nieve, muestreo por referidos, RDS, respondent driven sampling, snowball, poblaciones ocultas, población difícil, cupones, semillas, migrantes, población escondida]
preguntas: ["¿Cómo encuesto a una población sin lista?", "¿La bola de nieve sirve para estimar porcentajes?"]
respuesta: "Cada entrevistado trae a otros. Quienes conocen a más gente aparecen de más, y se corrige ponderando por el inverso de sus contactos."
formula: |
  $$\hat p=\frac{\sum_i \n{1}{y_i}/\n{2}{d_i}}{\n{3}{\sum_i 1/d_i}}$$
  1 arriba | 1 si dice que sí, 0 si no
  2 arriba | sus contactos: quien tiene muchos pesa poco
  3 abajo | la suma de todos los pesos
  lee | de todo el peso, qué parte dijo que sí. Quien conoce a mucha gente pesa menos.
figura: referidos
confunde:
  - [varias-aulas, "**\"Con muchos entrevistados, ya no importa por quién se empezó.\"** Es falso si las cadenas son cortas, porque el resultado describe a los conocidos de las semillas. La corrección por contactos es la de varias aulas, pero allá las aulas se sortean."]
---
## La idea
No hay lista de trabajadores del hogar, de migrantes recientes ni de personas que se inyectan drogas. Pero se conocen entre sí. Empiezas con unas pocas **semillas**, les das cupones, y cada persona trae a otras.

Si la cadena camina al azar por la red durante mucho tiempo, la probabilidad de pasar por alguien es proporcional a sus contactos $d_i$. Por eso se pondera por $1/d_i$: el estimador es el mismo que cuando alguien está en [[varias-aulas|varias aulas]].

**Los supuestos** son muchos más que en un sorteo:
1. Que la red está conectada, y se puede llegar de cualquiera a cualquiera.
1. Que cada quien reparte los cupones al azar entre sus contactos.
1. Que la gente sabe cuántos contactos tiene.
1. Que las cadenas son bastante largas para que ya no importe quiénes fueron las semillas.

**Y la varianza es grande.** Quienes se refieren entre sí se parecen, como los vecinos de una manzana. En dos redes reales, el efecto de diseño típico fue 5.9 y 11, y los intervalos del 95 % contuvieron el valor real entre 42 y 72 % de las veces.

## Un ejemplo resuelto
Cinco personas tienen 2, 5, 10, 20 y 3 contactos. Dicen que sí la primera, la segunda y la quinta.

- **Sin ponderar:** 3 de 5, 60 %.
- **Con $1/d_i$:** los que tienen pocos contactos pesan más.

:::anota
$$\frac{\n{1}{0.5+0.2+0.333}}{\n{2}{0.5+0.2+0.1+0.05+0.333}}=\frac{1.033}{1.183}=87\,\%$$
1 arriba | los tres que dicen sí: 1/2, 1/5 y 1/3
2 abajo | los cinco; quien tiene 20 contactos pesa 0.05
:::

Las dos personas con más contactos dijeron que no, y sin ponderar contaban de más.

:::nota Estudio en Lima, 2011
El método se probó con hombres que tienen sexo con hombres y mujeres trans. Con 24 semillas se llegó a 103 personas, la mitad de las cadenas no pasó de una ola y dos cadenas juntaron el 52 % de los casos. Los autores decidieron no aplicar el estimador.
:::

## Problemas
### Dos grupos con distinto número de contactos
Entrevistas a 40 personas con 4 contactos cada una y a 60 con 12. Usa el servicio el 50 % de las primeras y el 20 % de las segundas. ¿Qué porcentaje estimas al ponderar por los contactos?
:::respuesta 40 %
Correcto.
:::
:::si 32 sin-pesos
Eso es sin ponderar.
:::
:::si 25.5
Ponderaste por los contactos y no por su inverso.
:::
:::pista
Los pesos suman $40/4=10$ y $60/12=5$.
:::
:::solución
:::anota
$$\frac{\n{1}{10}\cdot50+\n{2}{5}\cdot20}{\n{3}{15}}=40$$
1 arriba | 40 personas entre 4 contactos
2 arriba | 60 personas entre 12 contactos
3 abajo | todo el peso
:::
:::
### Tamaño equivalente
Tienes 300 entrevistas por referidos y el efecto de diseño es 6. ¿Cuántas personas sorteadas valen?
:::respuesta 50
Correcto. El margen de un porcentaje de 50 sería de ±14 puntos.
:::
:::si 300 vecinos
Falta el efecto de diseño: la cadena trae gente parecida.
:::
:::pista
$n/\text{deff}$.
:::
:::solución
$300/6=50$.
:::
### Peso según los contactos
En una muestra por referidos, Rosa tiene 2 contactos en el grupo y Mario, 10. ¿Quién recibe más peso?
:::opciones
- Rosa, cinco veces más :: Correcto. Era más difícil llegar a ella, y el peso lo compensa.
- Mario, cinco veces más :: Con 10 contactos ya aparece de más en la muestra. Darle más peso aumenta el sesgo.
- Los dos por igual :: Así quedarían de más quienes conocen a mucha gente.
:::
:::pista
El peso es el inverso del número de contactos.
:::
:::solución
$\dfrac{1/2}{1/10}=5$.
:::

## Cuándo no vale
- **Si la población no forma una red,** no hay cadena que seguir.
- **Si las cadenas son cortas,** el resultado describe a los amigos de las semillas.
- **Pagar por traer gente** puede atraer a quien no es de la población. Hace falta un filtro.
- **Para describir experiencias** sirve sin tantos supuestos. Para dar porcentajes, hay que declararlos todos.
- **Si el grupo se junta en sitios conocidos,** otra salida son las [[puntos|encuestas en lugares]]. Para saber cuántos son, [[captura|captura y recaptura]].
- **Para describir la red misma,** y no solo llegar por ella a la gente, está [[densidad-red]].

## En R
```r
d <- c(2, 5, 10, 20, 3); y <- c(1, 1, 0, 0, 1)
mean(y)                       # 0.60
weighted.mean(y, 1 / d)       # 0.87
```

## Para el informe
:::anota
"Se usó muestreo por referidos con {1:12 semillas y hasta 6 olas}. Los porcentajes se ponderaron por el inverso del número de contactos declarado y {2:no deben leerse como una muestra probabilística}."
1 arriba | cuánto avanzó la cadena
2 abajo | avisa que depende de muchos supuestos
:::

## Dónde leerlo
- @lohr(14.1) reúne maneras de llegar a poblaciones poco frecuentes.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2872407" target="_blank" rel="noreferrer">Goel y Salganik (2010)</a> prueban el método en redes reales. El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4065637" target="_blank" rel="noreferrer">estudio de Lima</a> también está abierto.
