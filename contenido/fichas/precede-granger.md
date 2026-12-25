---
en: Granger causality
simbolos: []
alias: [causalidad de Granger, Granger causality, precedencia en el tiempo, una serie anticipa a otra, indicador adelantado, VAR, vectores autorregresivos]
preguntas: ["¿Las búsquedas en internet anticipan las ventas?", "¿Granger prueba que una cosa causa otra?"]
respuesta: "Comprueba si el pasado de una serie ayuda a pronosticar otra, cuando ya se usa el pasado de esa otra. Es anticipar, no causar."
confunde:
  - [contrafactual, "Eso es causar: qué pasaría si se cambiara una cosa. Aquí solo se pregunta qué ocurre antes."]
  - [rezagos, "Allí se supone que una actúa sobre la otra y se mide cuánto dura. Aquí se pregunta si aporta algo al pronóstico."]
---
## La idea
Se hacen dos pronósticos de las ventas de este mes:
1. Con las ventas de los meses anteriores.
1. Con eso **y** las búsquedas de los meses anteriores.

Si el segundo se equivoca bastante menos, las búsquedas **anticipan** a las ventas. Se compara lo que sobra en cada caso:
:::anota
$$F=\frac{(\n{1}{S_1}-\n{2}{S_2})/q}{S_2/\text{gl}}$$
1 arriba | error sin las búsquedas
2 abajo | error con ellas
:::
$S$ es la suma de los errores al cuadrado, $q$ cuántos datos se agregaron y gl, los grados de libertad del segundo modelo.

**El nombre engaña.** Se conoce como "causalidad de Granger", y no es causalidad. Las tarjetas de Navidad se venden antes de la Navidad, y no la causan. El barómetro baja antes de la lluvia.

**Para qué sirve de verdad:** para elegir un indicador que avise antes. Para decidir qué hacer, no.

## Un ejemplo resuelto
Con 40 meses inventados se ajustan los dos modelos, con dos meses anteriores de cada serie. El segundo tiene cinco coeficientes. Los errores suman 120 sin las búsquedas y 90 con ellas.
:::anota
$$F=\frac{(120-90)/\n{1}{2}}{90/\n{2}{35}}=5.8$$
1 arriba | dos búsquedas agregadas
2 abajo | $40-5$
:::

El valor crítico es 3.27, así que **las búsquedas mejoran el pronóstico.** El error típico baja de 1.80 a 1.60, 11 %. Es útil para planear el inventario.

**No dice que conviene pagar por más búsquedas.** Quizá la gente busca porque ya decidió comprar.

## Problemas
### Valor F con un mes anterior
Los errores suman 80 sin la segunda serie y 64 con un mes anterior de ella. Quedan 32 grados de libertad. ¿Cuánto vale F?
:::respuesta 8 0.01
Correcto.
:::
:::si 0.25
Falta dividir entre los grados de libertad.
:::
:::pista
$64/32=2$.
:::
:::solución
$(16/1)/2=8$. El crítico está cerca de 4.1.
:::
### Grados de libertad
Hay 50 meses útiles. El modelo completo lleva una constante, tres meses anteriores de una serie y tres de la otra. ¿Cuántos grados de libertad quedan?
:::respuesta 43 0
Correcto.
:::
:::si 47
Faltan los tres meses anteriores de la otra serie y la constante.
:::
:::pista
Son $1+3+3$ coeficientes.
:::
:::solución
$50-7=43$. Con series cortas, cada mes anterior que se agrega cuesta.
:::
### Policías y delitos
En una ciudad, más patrullas en un mes anticipan más denuncias al siguiente. ¿Conviene reducirlas?
:::opciones
- No se sabe con esto: quizá se envían patrullas donde se espera que suban los delitos :: Correcto. Lo que anticipa puede ser una respuesta a lo que viene.
- Sí, porque las patrullas ocurren antes que las denuncias :: Que algo ocurra antes no quiere decir que lo cause.
- No, porque la prueba debió dar lo contrario :: El resultado puede ser correcto. Lo que falla es la conclusión.
:::
:::pista
¿Por qué se decidió poner más patrullas?
:::
:::solución
También puede ser que con más patrullas se denuncie más. Para saber qué causan hace falta un cambio que no dependa de los delitos esperados.
:::

## Cuándo no vale
- **Si falta una tercera serie que mueve a las dos,** una parecerá anticipar a la otra solo porque reacciona más rápido.
- **Con series que vagan sin nivel,** la prueba da falsas alarmas. Se usan los cambios: [[paseo-azar]].
- **Con datos anuales** no se ve lo que ocurre en semanas.
- **Mejorar dentro de los datos no asegura mejorar afuera.** Se comprueba pronosticando meses que el modelo no vio.

## En R
```r
f <- ((120 - 90) / 2) / (90 / 35); c(f, qf(.95, 2, 35))          # 5.83 y 3.27
round(sqrt(c(120 / 37, 90 / 35)), 2)                             # 1.80 y 1.60
# con dos series: lmtest::grangertest(ventas ~ busquedas, order = 2)
```

## Para el informe
"Las búsquedas de los dos meses anteriores mejoran el pronóstico de ventas ($F=5.8$, 40 meses). Se propone usarlas como aviso. No se concluye que las causen."

## Dónde leerlo
La <a href="https://en.wikipedia.org/wiki/Granger_causality" target="_blank" rel="noreferrer">página de Wikipedia</a> da la prueba paso a paso y sus límites. El <a href="https://otexts.com/fpp2/VAR.html" target="_blank" rel="noreferrer">libro de Hyndman y Athanasopoulos</a> muestra el modelo con varias series. En inglés.
