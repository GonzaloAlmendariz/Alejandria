---
en: pilot survey, field pretest
simbolos: []
alias: [prueba piloto, piloto, pretest, prueba de campo, ensayo, regla del tres, duración de la encuesta, pilot survey, field test]
preguntas: ["¿Para qué sirve una prueba piloto?", "¿Cuántos casos necesita un piloto?"]
respuesta: "Es un ensayo de toda la encuesta con pocos casos. Sirve para medir la duración, encontrar problemas y planear el campo, no para adelantar resultados."
formula: |
  $$\n{1}{p_{\text{máx}}}\approx\frac{\n{2}{3}}{\n{3}{n}}$$
  1 abajo | hasta qué parte de la gente podría tener el problema
  2 arriba | sale de pedir 95 % de confianza
  3 abajo | los casos del piloto, todos sin el problema
  lee | si nadie de $n$ tuvo el problema, todavía podría tenerlo hasta 3 de cada $n$.
figura: prueba-piloto
confunde:
  - [cognitiva, "**\"Con el piloto ya se puede ver cómo va el resultado.\"** Es falso. Con 30 o 50 casos el margen es de 14 a 18 puntos. La entrevista cognitiva se hace antes y busca qué entiende la gente. El piloto ensaya la encuesta entera, con sus encuestadores y sus equipos."]
---
## La idea
El piloto se hace en las condiciones reales: los mismos encuestadores, el mismo aparato, barrios parecidos a los de la muestra pero fuera de ella. **Cada cosa que mide sirve para una decisión.**

| Qué se mide | Qué se decide |
|:--|:--|
| Duración de cada módulo | Qué se recorta y cuánto se paga |
| "No sabe" y sin respuesta por pregunta | Qué se vuelve a redactar |
| Preguntas en que casi todos contestan igual | Qué se quita |
| Saltos y filtros | Qué se corrige en el programa |
| Puertas tocadas por entrevista lograda | Cuántas viviendas llevar al campo |
| Entrevistas por día y encuestador | Cuánta gente y cuántos días |

**Lo que un piloto no encuentra.** Si en 30 entrevistas nadie tuvo un problema, no quiere decir que no exista. La **regla del tres** dice hasta dónde podría llegar: con 95 % de confianza, a no más de 3 de cada 30, un 10 %.

De dónde sale: si el problema le ocurre a una parte $p$ de la gente, la probabilidad de no verlo en $n$ casos es $(1-p)^n$. Se busca la $p$ más grande con la que eso todavía pasa el 5 % de las veces.
:::anota
$$\n{1}{(1-p)^n}=0.05\;\Rightarrow\;p\approx\frac{\n{2}{-\ln0.05}}n=\frac{\n{3}{3.00}}n$$
1 abajo | que no aparezca en ningún caso
2 arriba | porque $\ln(1-p)\approx-p$ si $p$ es chica
3 abajo | de ahí viene el 3
:::

## Un ejemplo resuelto
En un piloto de 40 entrevistas, la duración promedio fue 38 minutos, con una desviación estándar de 12. Se habían presupuestado 30.

:::anota
$$38\pm\n{1}{2.02}\cdot\frac{12}{\n{2}{\sqrt{40}}}=38\pm3.8$$
1 arriba | la $t$ con 39 grados de libertad
2 abajo | cuarenta entrevistas
:::

El intervalo va de 34 a 42 minutos y no llega a 30. **Hay que recortar o cambiar el presupuesto.** Con 1200 entrevistas, 8 minutos de más son 160 horas de campo.

En las mismas 40, ninguna tableta falló. Todavía podría fallar hasta $3/40=7.5\,\%$ de las entrevistas, unas 90 de 1200. Conviene llevar cuestionarios en papel.

## Problemas
### Problema que no apareció
En 60 entrevistas de prueba nadie se negó a dar su DNI. Con la regla del tres, ¿hasta qué porcentaje de la gente podría negarse?
:::respuesta 5 %
Correcto.
:::
:::si 0
Que no haya ocurrido en 60 casos no garantiza que no ocurra.
:::
:::si 1.67
Eso es 1 entre 60. La regla usa 3.
:::
:::pista
$3/n$.
:::
:::solución
$$\frac3{60}=0.05$$
En 2000 entrevistas podrían negarse hasta unas 100 personas.
:::
### Uso de los datos del piloto
En el piloto de 50 casos, 62 % aprueba el programa. El cliente pide publicarlo. ¿Qué le contestas?
:::opciones
- Que el margen es de unos 13 puntos y que los casos no se sortearon :: Correcto. El piloto se diseñó para probar el cuestionario.
- Que se puede publicar con la nota "resultado preliminar" :: La nota no corrige que los casos se eligieron por comodidad.
- Que hace falta ponderarlo antes de publicarlo :: Los pesos necesitan probabilidades de selección, y en un piloto no suele haberlas.
:::
:::pista
¿Cómo se eligieron los 50 casos?
:::
:::solución
La primera. $1.96\sqrt{0.62\cdot0.38/50}=13.5$ puntos, y eso solo si hubieran salido por sorteo.
:::

## Cuándo no vale
- **La regla del tres es solo para cero casos.** Si el problema apareció una vez, se calcula un intervalo para una proporción pequeña.
- **Un piloto en una zona fácil** no dice cuánto cuesta el campo en una zona difícil. Conviene incluir las dos.
- **Los casos del piloto no se juntan con la encuesta** si después cambió el cuestionario.
- **La correlación intraclase de un piloto es muy inestable.** Con pocos conglomerados conviene tomarla de una encuesta grande parecida.

## En R
```r
n <- 40
c(regla = 3 / n, exacto = 1 - .05^(1 / n))       # 0.075 0.072
38 + c(-1, 1) * qt(.975, n - 1) * 12 / sqrt(n)   # 34.2 41.8
```

## Para el informe
:::anota
"La prueba piloto se hizo con {1:40 hogares de dos distritos fuera de la muestra}. A partir de ella se retiraron seis preguntas y {2:la duración bajó de 38 a 29 minutos}."
1 arriba | no se mezclan con la encuesta
2 abajo | qué cambió gracias al piloto
:::

## Dónde leerlo
- @lohr(1.5) recomienda probar el cuestionario y @lohr(2.4) usa un piloto para calcular el tamaño de la muestra.
- <a href="https://core.ac.uk/download/286229969.pdf" target="_blank" rel="noreferrer">Lenzner, Neuert y Otto (2016)</a>, en inglés, distinguen la entrevista cognitiva de la prueba en campo y ubican a cada una en el calendario.
