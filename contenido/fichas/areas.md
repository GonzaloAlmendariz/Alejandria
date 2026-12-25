---
en: small area estimation, Fay-Herriot
simbolos: ["γ"]
alias: [estimación en áreas pequeñas, small area estimation, sae, fay herriot, mapa de pobreza, estimador compuesto, estimar por distrito, estimador sintético, dominios pequeños, mrp, post-estratificación con regresión multinivel]
preguntas: ["¿Cómo doy resultados por distrito si tengo pocas entrevistas?", "¿Cómo se hace un mapa de pobreza?"]
respuesta: "Combina la encuesta de cada distrito con lo que predice un modelo. Pesa más la fuente que tiene menos error."
formula: |
  $$\hat\theta_d=\n{1}{\gamma_d}\,\n{2}{\hat y_d}+\n{3}{(1-\gamma_d)}\,\n{4}{m_d}$$
  1 arriba | cuánto pesa la encuesta del distrito
  2 abajo | lo que dicen sus pocas entrevistas
  3 arriba | el resto del peso
  4 abajo | lo que predice el modelo
  lee | la estimación combina la encuesta del distrito con la predicción del modelo.
figura: areas
calculadora: areas
confunde:
  - [multinivel, "**\"La estimación de un distrito sale solo de sus entrevistas.\"** Es falso con esta técnica. Una parte viene del modelo, y en un distrito sin entrevistas, toda. En el multinivel, las aulas se acercan a un mismo promedio. Aquí cada distrito se acerca a su propia predicción."]
  - [subgrupos, "Un subgrupo grande se estima con sus propios datos. Esto es para cuando no alcanza."]
---
## La idea
Tu encuesta nacional tiene 1200 casos y te piden resultados por distrito. En algunos hay 15 personas, y en otros, ninguna.

Tienes dos cosas:
- **El estimador directo** $\hat y_d$: lo que dicen esas pocas personas. No tiene sesgo y su error, $v_d$, es enorme.
- **Una predicción** $m_d$: de un modelo que usa datos que hay para todos los distritos, como el censo o registros. Se equivoca en cada uno por unos $\sqrt a$ puntos, y es estable.

La mejor mezcla ya la conoces de [[combinar|combinar dos fuentes]] y del [[multinivel|multinivel]]:
:::anota
$$\gamma_d=\frac{\n{1}{a}}{a+\n{2}{v_d}}$$
1 arriba | cuánto falla el modelo, al cuadrado
2 abajo | cuánto falla la encuesta en ese distrito, al cuadrado
:::

Con muchas entrevistas, $v_d$ es chico y pesa más el distrito. Sin ninguna, todo el peso va al modelo. El error cuadrático de la mezcla es $\gamma_dv_d$, menor que el de las dos fuentes por separado.

## Un ejemplo resuelto
El modelo predice 38 % de hogares sin desagüe para dos distritos parecidos, y falla por unos 4 puntos.

| Distrito | Directo | Su error | $\gamma$ | Estimado | Error |
|---|---|---|---|---|---|
| 1 | 30 | 3 | 0.64 | 32.9 | 2.4 |
| 2 | 50 | 8 | 0.20 | 40.4 | 3.6 |

El segundo tenía muy pocas entrevistas, y su estimación queda cerca del modelo. La del primero queda más cerca de su propia encuesta.

El distrito 2, por partes:
:::anota
$$\n{1}{0.2}\cdot\n{2}{50}+\n{3}{0.8}\cdot\n{4}{38}=40.4$$
1 arriba | $16/(16+64)$: pocas entrevistas, poco peso
2 abajo | lo que dieron
3 arriba | el resto del peso
4 abajo | lo que dice el modelo
:::

Su error es $\sqrt{0.2\cdot64}=3.6$.

## Problemas
### Errores iguales
El modelo predice 38 con error 4. El directo da 44 con error 4. ¿Cuánto estimas?
:::respuesta 41
Correcto. Errores iguales, mitad y mitad.
:::
:::si 44
Ese es solo el directo.
:::
:::pista
$\gamma=16/32$.
:::
:::solución
:::anota
$$\n{1}{0.5}\cdot44+\n{2}{0.5}\cdot38=41$$
1 arriba | la encuesta
2 abajo | el modelo: falla lo mismo, pesa lo mismo
:::
:::
### Reclamo de un alcalde
El alcalde del distrito 2 dice que le bajaste el 50 % a 40 %. ¿Qué respondes?
:::opciones
- Que el 50 venía de pocas entrevistas :: Correcto. Su margen era de unos 16 puntos, y el 40 lo combina con el censo. Y muestra las dos cifras.
- Que el modelo es más objetivo :: El modelo también se equivoca. Pesa más aquí porque hay pocos datos.
- Que se corrige el año que viene :: Si faltan entrevistas en su distrito, se puede pedir más muestra. No hay nada mal calculado.
:::
:::pista
¿Cuánto es dos errores estándar del directo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un distrito atípico queda subestimado o sobrestimado.** Si pasa algo que el modelo no conoce, la mezcla lo acerca a los demás. Por eso se publican también los directos y se avisa cuáles dependen casi por completo del modelo.
- **Los errores $v_d$ se suponen conocidos.** Con 10 entrevistas, el error estándar también es una estimación muy mala.
- **Ajusta los totales.** La suma de los distritos debe coincidir con el dato nacional que sí es confiable.
- **Con conteos de casos raros,** como muertes por distrito, el peso de cada uno sale de su número esperado: [[distritos-chicos|tasas en distritos chicos]].

## En R
```r
mezcla <- function(directo, ee, modelo, ee_modelo) {
  g <- ee_modelo^2 / (ee_modelo^2 + ee^2)
  c(estimado = g * directo + (1 - g) * modelo, error = sqrt(g) * ee)
}
mezcla(50, 8, 38, 4)          # 40.4 3.6

library(sae)
mseFH(directo ~ x1 + x2, vardir, data = distritos)
```

## Para el informe
:::anota
"Las cifras distritales {1:combinan la encuesta con un modelo} basado en el censo. En los distritos marcados, {2:más de la mitad del resultado proviene del modelo}."
1 arriba | las dos fuentes, desde el inicio
2 abajo | $\gamma$ menor que 0.5, en palabras
:::

## De vuelta a Lohr
@lohr(14.2) es el capítulo sobre áreas pequeñas, con los estimadores directo, sintético y compuesto.
