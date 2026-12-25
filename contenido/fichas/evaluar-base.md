---
en: secondary data appraisal, fitness for use
simbolos: ["n_útil"]
alias: [base secundaria, datos secundarios, microdatos, evaluar una encuesta, metadatos, diccionario de datos, calidad de una encuesta, fitness for use, datos abiertos]
preguntas: ["¿Me sirve esta base pública?", "¿Qué reviso antes de usar una encuesta ajena?", "¿Por qué dos fuentes dan cifras distintas?"]
respuesta: "Es la revisión que se hace antes de usar una encuesta de otros: a quién cubre, cómo se sorteó, qué preguntó y cuántos casos quedan de tu grupo."
formula: |
  $$n_{\text{útil}}=\frac{\n{1}{n\cdot p}\cdot\n{2}{r}}{\n{3}{\text{deff}}}$$
  1 arriba | personas en la base, por la parte que es de tu grupo
  2 arriba | cuántas de ellas contestaron tu pregunta
  3 abajo | lo que se pierde por entrevistar a vecinos
  lee | las personas de la base que son de tu grupo y contestaron, divididas entre el efecto de diseño.
figura: evaluar-base
confunde:
  - [publicable, "**\"Una encuesta de 12 000 personas alcanza para cualquier cosa.\"** Es falso. Lo que cuenta es cuántas son de tu grupo y contestaron tu pregunta. La otra ficha revisa una cifra ya calculada. Esta se usa antes, para decidir si vale la pena empezar."]
---
## La idea
Usar una encuesta pública ahorra meses de campo. A cambio, otra persona ya decidió a quién entrevistar y qué preguntar. Antes de abrir la base se responden siete preguntas:

| Pregunta | Dónde está | Señal de alerta |
|:--|:--|:--|
| 1. ¿A quién representa? | Ficha técnica | Deja fuera a tu población |
| 2. ¿Cómo se sorteó? | Ficha técnica | No dice estratos ni conglomerados |
| 3. ¿Hasta qué nivel sirve? | "Niveles de inferencia" | Necesitas un distrito y llega a región |
| 4. ¿Qué preguntó, con qué palabras? | Cuestionario | Tu concepto se mide con otra pregunta |
| 5. ¿Quién contestó? | Manual, diccionario | Una persona informó por todo el hogar |
| 6. ¿Cuándo fue? | Ficha técnica | Hubo un hecho grande después |
| 7. ¿Qué cambió entre años? | Notas metodológicas | Otra pregunta, otro marco, otro modo |

**Cada unidad tiene su peso.** Una misma encuesta puede traer un factor para hogares, otro para personas y otro para una persona sorteada. El diccionario dice cuál va con cada archivo.

**Dos fuentes que no coinciden** casi nunca significan que una mienta. Se compara, en este orden: la definición, la población, la fecha y el margen. Lo que quede sin explicar se informa.

## Un ejemplo resuelto
Una encuesta con datos inventados tiene 12 000 personas. Te interesan los jóvenes de zona rural, que son el 4 %. Contestó tu pregunta el 90 % de ellos y el efecto de diseño es 2.
:::anota
$$n_{\text{útil}}=\frac{12\,000\cdot0.04\cdot0.90}{\n{1}{2}}=\n{2}{216}$$
1 abajo | muchos son vecinos y se parecen
2 arriba | de las 12 000 personas iniciales
:::
**El margen,** para un porcentaje cerca de 50: $98/\sqrt{216}=6.7$ puntos. Alcanza para describir al grupo. Para comparar dos regiones dentro de él, no.

## Problemas
### Casos de un grupo pequeño
Una encuesta tiene 8000 personas. Tu grupo es el 5 %, contestó tu pregunta el 80 % y el efecto de diseño es 1.6. ¿A cuántas personas independientes equivale?
:::respuesta 200
Correcto. Son 320 entrevistas que informan como 200.
:::
:::si 320
Esas son las que contestaron. Falta dividir entre el efecto de diseño.
:::
:::si 512
Multiplicaste por el efecto de diseño. Los vecinos se parecen, así que se divide.
:::
:::si 250
Te faltó quitar a quienes no contestaron.
:::
:::pista
Empieza por cuántas personas son de tu grupo.
:::
:::solución
$$\frac{8000\cdot0.05\cdot0.80}{1.6}=\frac{320}{1.6}=200$$
:::
### Dos cifras de desempleo
Dos encuestas públicas del mismo año dan tasas de desempleo de 4 y 7 %. ¿Qué comparas primero?
:::opciones
- La definición y la población de cada una :: Correcto. Una puede cubrir solo ciudades o contar a quienes ya no buscan trabajo.
- El tamaño de las dos muestras, y te quedas con la mayor :: Una muestra más grande de otra población sigue siendo de otra población.
- El promedio de las dos, para equilibrar :: Si miden cosas distintas, el promedio no describe ninguna.
:::
:::pista
¿Las dos contaron lo mismo, entre las mismas personas?
:::
:::solución
La primera. El margen de error se mira al final, cuando las definiciones coinciden.
:::
### Base sin conglomerados
La base trae pesos y no dice qué personas son del mismo conglomerado. ¿Qué puedes hacer?
:::opciones
- Calcular los porcentajes y avisar que el margen real es mayor :: Correcto. Con los pesos, el porcentaje está bien. Sin los conglomerados, el margen que calculas es un mínimo. También se puede pedir la variable.
- Nada: la base no sirve :: Los porcentajes con peso sí se pueden usar.
- Calcular el margen como siempre :: Saldría corto, porque trata a los vecinos como si no se parecieran.
:::
:::pista
¿Qué parte del cálculo usa los conglomerados?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Tener muchos casos no arregla una mala pregunta.** Si el cuestionario mide otra cosa, 10 000 respuestas miden otra cosa.
- **El efecto de diseño cambia con la variable.** El del agua potable es alto, porque se comparte en la manzana. El de una opinión suele ser bajo.
- **Una base muy limpia también se revisa:** alguien decidió qué valores borrar y cuáles completar.
- **Si la base sirve, falta prepararla:** revisar la clave, los códigos y las reglas. Se empieza por [[clave-base|la clave]].

## En R
```r
n <- 8000; p <- .05; r <- .80; deff <- 1.6
util <- n * p * r / deff
c(util = util, margen = round(98 / sqrt(util), 1))   # 200 6.9
```

## Para el informe
:::anota
"Se usaron datos de {1:la encuesta, su año y su institución}. El grupo analizado tiene {2:432 casos}, con un margen de ±6.7 puntos."
1 arriba | para que otra persona la encuentre
2 abajo | los del grupo, no los de toda la encuesta
:::

## Dónde leerlo
- <a href="https://ccsg.isr.umich.edu/chapters/survey-quality/appendix-a" target="_blank" rel="noreferrer">Cross-Cultural Survey Guidelines, calidad de una encuesta</a>, abierto y en inglés. Lista siete dimensiones, con señales para revisar cada una.
- @lohr(4.3) trata los subgrupos, que es donde se acaban los casos.
