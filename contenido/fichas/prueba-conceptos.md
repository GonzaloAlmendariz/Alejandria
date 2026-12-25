---
en: concept test, monadic design, sequential monadic design
simbolos: []
alias: [prueba de concepto, prueba monádica, monádico secuencial, test de concepto, probar envases, monadic test]
preguntas: ["¿Muestro una idea o varias a cada persona?", "¿Qué diseño gana?"]
respuesta: "Se comparan ideas, envases o avisos antes de lanzarlos. Cada persona ve uno solo o ve varios. Con varios se necesita menos gente, y el orden cambia las notas."
formula: |
  $$n=\frac{\n{1}{K}\cdot\n{2}{n_1}}{\n{3}{v}}$$
  1 arriba | ideas por comparar
  2 arriba | personas que deben ver cada una
  3 abajo | ideas que ve cada persona
  lee | la gente que hace falta es el número de ideas por las personas de cada una, entre las que ve cada persona.
figura: prueba-conceptos
confunde:
  - [conjunto, "**\"Si cada persona ve todas las ideas, la comparación es más justa.\"** Es falso si todas las ven en el mismo orden. En la otra ficha se combinan características. Aquí se muestra cada idea completa."]
---
## La idea
Hay cuatro diseños para un envase. ¿Se le muestran los cuatro a cada persona?

| | Una idea por persona | Varias por persona |
|:--|:--|:--|
| Personas | Muchas | Menos |
| Se parece a la compra real | Más: nadie ve cuatro versiones juntas | Menos |
| Preguntas por idea | Se puede profundizar | Pocas, o se cansan |
| Riesgo | Los grupos salen distintos por azar | El orden cambia la nota |

**Qué hace el orden.** Un estudio mostró tres ideas seguidas a cada persona y halló dos cosas:

- La que se ve primero recibe mejor nota que las que siguen.
- Una idea fuerte baja la nota de la siguiente, y una floja la sube.

**Cómo se controla:**

1. El orden se sortea para cada persona.
2. Cada idea aparece las mismas veces en cada lugar.
3. Se guarda el orden en la base y se mira la nota por lugar.
4. Si hay dudas, se analiza solo la primera que vio cada uno. Es una prueba de una idea por persona, con menos gente.

## Un ejemplo resuelto
Son datos inventados. Se comparan 4 envases y se quiere que 200 personas opinen de cada uno.
:::anota
$$\frac{4\cdot200}{\n{1}{1}}=800\qquad\frac{4\cdot200}{\n{2}{2}}=400$$
1 abajo | uno por persona
2 abajo | dos por persona
:::
Se eligen dos por persona. El envase verde saca 7.0 cuando va primero y 6.2 cuando va segundo. Como fue mitad y mitad, su nota es 6.6.

El envase azul saca 6.9 y 6.1: promedio 6.5. **Si el verde hubiera ido siempre segundo, habría perdido 6.2 contra 6.9.** El orden pesa ocho veces más que la diferencia entre los dos.

## Problemas
### Tamaño con tres por persona
Hay 5 avisos y cada uno debe verlo 150 personas. Cada persona ve 3. ¿Cuántas personas hacen falta?
:::respuesta 250
Correcto. Con uno por persona serían 750.
:::
:::si 750
Eso es si cada persona ve uno solo.
:::
:::si 50
Faltó multiplicar por los 5 avisos.
:::
:::pista
$5\cdot150$ vistas, tres por persona.
:::
:::solución
$$\frac{5\cdot150}{3}=250$$
:::
### Nota con el orden repartido
Una idea saca 7.4 cuando va primera y 6.8 cuando va segunda. La mitad de la gente la vio primero. ¿Cuál es su nota?
:::respuesta 7.1
Correcto.
:::
:::si 7.4
Esa es solo de quienes la vieron primero. Vale si a todas las ideas se les mira así.
:::
:::si 6.8
Esa es solo de quienes la vieron después.
:::
:::pista
El promedio de las dos.
:::
:::solución
$$\frac{7.4+6.8}{2}=7.1$$
:::
### Siempre después de la mejor
Por un error, el diseño B se mostró siempre después del A, que gustó mucho. B saca 6.0 y A, 7.8. ¿Qué se puede decir?
:::opciones
- Que la distancia está inflada y no se sabe cuánto :: Correcto. B sufrió por ir segundo y por seguir a una idea fuerte.
- Que A es 1.8 puntos mejor :: Una parte de eso la puso el orden.
- Que B es mejor de lo que parece y gana :: Es mejor de lo que parece. No se sabe si alcanza.
:::
:::pista
¿Qué dos cosas cambian además del diseño?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La diferencia es chica.** Con 200 personas por idea, 0.1 puntos no se distinguen del azar. Se calcula antes: [[tamano-comparar|muestra para comparar dos grupos]].
- **Una idea cambia cómo se entienden las otras.** Quien ya vio la versión con precio no puede olvidarlo. Ahí va una sola por persona.
- **La nota no es una compra.** Gustar más no asegura vender más: [[intencion-compra|intención de compra]].
- **Se muestran muchas.** Con seis o más, las últimas reciben respuestas de compromiso. Es mejor dar a cada persona un grupo de dos o tres.

## En R
```r
personas <- function(ideas, por_idea, vistas) ideas * por_idea / vistas
c(personas(4, 200, 1), personas(4, 200, 2), personas(5, 150, 3))   # 800 400 250
c(verde = mean(c(7.0, 6.2)), azul = mean(c(6.9, 6.1)), otra = mean(c(7.4, 6.8)))   # 6.6 6.5 7.1
# Dos ideas por persona, con todos los pares y los dos órdenes
pares <- t(combn(4, 2)); ordenes <- rbind(pares, pares[, 2:1])
table(primero = ordenes[, 1])                                      # 3 veces cada una
```

## Para el informe
:::anota
"{1:Cada persona vio dos de los cuatro envases, en orden sorteado}. El que se vio primero recibió {2:0.8 puntos más}. {3:Todos ocuparon los dos lugares las mismas veces}, así que la comparación es válida."
1 arriba | el diseño
2 abajo | cuánto pesó el orden
3 abajo | por qué no daña el resultado
:::

## Dónde leerlo
- <a href="https://repository.vlerick.com/entities/publication/4edbf9cb-5d1f-48c2-8a30-41998509041b" target="_blank" rel="noreferrer">Estudio sobre el orden en pruebas de tres ideas</a>, en inglés. Se leyó el resumen.
- <a href="https://www.surveymonkey.com/learn/research-and-analysis/monadic-versus-sequential-monadic-survey-design/" target="_blank" rel="noreferrer">Comparación de los dos diseños, SurveyMonkey</a>, abierto y en inglés. Ventajas, costos y tamaños.
