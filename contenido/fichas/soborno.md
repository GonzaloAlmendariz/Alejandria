---
en: bribery prevalence, corruption survey
simbolos: []
alias: [corrupción, encuesta de corrupción, coima, soborno, prevalencia del soborno, percepción de corrupción, bribery, "16.5.1", pago por un trámite]
preguntas: ["¿Cómo se mide la corrupción con una encuesta?", "¿Entre quiénes se calcula el porcentaje de sobornos?"]
respuesta: "Es la parte de quienes trataron con un funcionario en el año y pagaron un soborno o se lo pidieron. Quien no trató con ninguno no entra."
formula: |
  $$\text{prevalencia}=\frac{\n{1}{B}}{\n{2}{C}}$$
  1 arriba | pagaron, o se lo pidieron
  2 abajo | trataron con un funcionario en el año
  lee | los que pagaron un soborno o a los que se lo pidieron, entre los que trataron con algún funcionario.
figura: soborno
confunde:
  - [victimizacion, "**\"Si la gente cree que hay más corrupción, es que hay más.\"** Es falso: la opinión también sube con las noticias. La victimización se divide entre todas las personas. Aquí, entre quienes tuvieron la ocasión."]
---
## La idea
Preguntar "¿cuánta corrupción cree que hay?" mide una **opinión**. Sirve para saber qué piensa la gente. Para saber qué pasó se pregunta por la **experiencia** propia.

El indicador de los Objetivos de Desarrollo Sostenible se arma así:

1. **¿Trató con alguno de estos funcionarios en los últimos 12 meses?** Se lee una lista: policía, médico, profesor, juez, municipio, aduana. Con la lista se recuerda más que con una pregunta general.
2. **¿Tuvo que darle dinero, un regalo o un favor?** O a través de un intermediario.
3. **¿Se lo pidieron y no lo dio?** También cuenta. En muchas encuestas esto falta, y el número queda bajo.

**¿Por qué dividir solo entre quienes tuvieron trato?** Porque a los demás nadie pudo pedirles nada. Si se divide entre todos, un lugar donde la gente casi no hace trámites parece más limpio.

**La palabra asusta.** Se pregunta por "dinero extra, un regalo o un favor", y no por "soborno". Se explica que son casos comunes y que nadie verá la respuesta con su nombre.

## Un ejemplo resuelto
Son datos inventados. Dos ciudades, 1000 entrevistas en cada una:

| | Trataron con un funcionario | Pagaron o se lo pidieron | Entre todos | Entre los que trataron |
|:--|--:|--:|--:|--:|
| Ciudad A | 800 | 80 | 8.0 % | 10 % |
| Ciudad B | 400 | 72 | 7.2 % | 18 % |

:::anota
$$\frac{72}{\n{1}{400}}=18\,\%$$
1 abajo | a los otros 600 nadie pudo pedirles nada
:::
**Entre todos, la A parece peor. Entre quienes hicieron un trámite, la B casi duplica a la A.** El informe da las dos cosas: cuánta gente trata con funcionarios y a qué parte de ella le pasó.

## Problemas
### Prevalencia de sobornos
De 1500 entrevistados, 900 trataron con algún funcionario en el año. A 72 les pidieron un pago o lo hicieron. ¿Cuál es la prevalencia?
:::respuesta 8 %
Correcto.
:::
:::si 4.8
Dividiste entre los 1500. Hay 600 que no trataron con nadie.
:::
:::si 60
Es la parte que trató con un funcionario.
:::
:::pista
¿A cuántos les pudo pasar?
:::
:::solución
$$\frac{72}{900}=0.08$$
:::
### Los que no quisieron pagar
Trataron con la policía 600 personas. Pagaron 60. A otras 30 se lo pidieron y se negaron. ¿Cuál es la prevalencia?
:::respuesta 15 %
Correcto.
:::
:::si 10
Faltan los 30 que se negaron. El funcionario pidió igual.
:::
:::si 5
Son solo los que se negaron.
:::
:::pista
La cuenta incluye a quien pagó y a quien se lo pidieron.
:::
:::solución
$$\frac{60+30}{600}=0.15$$
:::
### Opinión y experiencia
Tras un escándalo en las noticias, la parte que cree que "hay mucha corrupción" sube de 60 % a 80 %. La parte con experiencia propia sigue en 9 %. ¿Qué se informa?
:::opciones
- Las dos, diciendo qué mide cada una :: Correcto. Cambió la opinión. En el trato diario con funcionarios no se ve un cambio. Y la encuesta no puede ver la gran corrupción, que no pasa por una ventanilla.
- Que la corrupción subió 20 puntos :: Subió lo que la gente cree.
- Que el escándalo era falso :: La encuesta no mide eso. A casi nadie le toca tratar con altos funcionarios.
:::
:::pista
¿A quién le preguntan por algo que vivió?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La gran corrupción.** Contratos arreglados y desvíos no los ve una encuesta de hogares.
- **Pocos casos por tipo de funcionario.** Con 40 personas que fueron a un juzgado no se publica un porcentaje.
- **Hay miedo a contestar.** Se usan tarjetas que la persona llena sola o una [[lista-directa|lista]]. La cifra directa es un mínimo.
- **Se cuentan sobornos y no personas.** Quien pagó cinco veces es una persona. El promedio de pagos va aparte.

## En R
```r
trato <- c(A = 800, B = 400); casos <- c(A = 80, B = 72)
rbind(entre_todos = 100 * casos / 1000, entre_trato = 100 * casos / trato)     # 8 7.2; 10 18
c(100 * 72 / 900, 100 * (60 + 30) / 600)                                       # 8 15
# Con diseño: svyratio(~soborno, ~trato, diseno)
```

## Para el informe
:::anota
"{1:El 40 % trató con algún funcionario en los últimos 12 meses}. {2:De ellos, al 18 % le pidieron un pago indebido o lo hizo}. {3:La encuesta no mide la corrupción en contratos públicos}."
1 arriba | cuántos tuvieron la ocasión
2 abajo | entre esos
3 abajo | lo que queda fuera
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-16-05-01.pdf" target="_blank" rel="noreferrer">Ficha del indicador 16.5.1, Naciones Unidas</a>, abierta y en inglés. La fórmula, y por qué contar también a quien se negó.
- <a href="https://www.unodc.org/e4j/es/anti-corruption/module-1/key-issues/measuring-corruption.html" target="_blank" rel="noreferrer">Medición de la corrupción, UNODC</a>, abierto y en español. Opinión, experiencia y sus límites.
