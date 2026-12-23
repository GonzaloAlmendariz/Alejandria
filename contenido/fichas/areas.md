---
en: small area estimation, Fay-Herriot
simbolos: ["γ"]
alias: [estimación en áreas pequeñas, small area estimation, sae, fay herriot, mapa de pobreza, estimador compuesto, estimar por distrito, estimador sintético, dominios pequeños, mrp, post-estratificación con regresión multinivel]
preguntas: ["¿Cómo doy resultados por distrito si tengo pocas encuestas?", "¿Cómo se hace un mapa de pobreza?"]
respuesta: "Mezcla lo poco que dice cada distrito con lo que predice un modelo. Pesa más el que se equivoca menos."
formula: |
  $$\hat\theta_d=\n{1}{\gamma_d}\,\n{2}{\hat y_d}+\n{3}{(1-\gamma_d)}\,\n{4}{m_d}$$
  1 arriba | cuánto le crees al distrito
  2 abajo | lo que dicen sus pocas encuestas
  3 arriba | el resto del peso
  4 abajo | lo que predice el modelo
  lee | un poco de la encuesta del distrito y un poco de lo que el censo hace esperar.
figura: areas
calculadora: areas
confunde:
  - [multinivel, "Allá todas las aulas se acercan al mismo promedio. Aquí cada distrito se acerca a su propia predicción."]
  - [subgrupos, "Un subgrupo grande se estima con sus propios datos. Esto es para cuando no alcanza."]
---
## La idea
Tu encuesta nacional tiene 1200 casos y te piden resultados por distrito. En algunos hay 15 personas, y en otros, ninguna.

Tienes dos cosas:
- **El estimador directo** $\hat y_d$: lo que dicen esas pocas personas. No tiene sesgo y su error, $v_d$, es enorme.
- **Una predicción** $m_d$: de un modelo que usa datos que hay para todos los distritos, como el censo o registros. Se equivoca en cada uno con error típico $\sqrt a$, y no salta.

La mejor mezcla ya la conoces de [[combinar|combinar dos fuentes]] y del [[multinivel|multinivel]]:
:::anota
$$\gamma_d=\frac{\n{1}{a}}{a+\n{2}{v_d}}$$
1 arriba | cuánto falla el modelo, al cuadrado
2 abajo | cuánto falla la encuesta en ese distrito, al cuadrado
:::

Con muchas encuestas, $v_d$ es chico y manda el distrito. Sin ninguna, manda el modelo. El error cuadrático de la mezcla es $\gamma_dv_d$, menor que el de las dos fuentes por separado.

## Un ejemplo resuelto
El modelo predice 38 % de hogares sin desagüe para dos distritos parecidos, con error típico de 4 puntos.

| Distrito | Directo | Su error | $\gamma$ | Estimado | Error |
|---|---|---|---|---|---|
| 1 | 30 | 3 | 0.64 | 32.9 | 2.4 |
| 2 | 50 | 8 | 0.20 | 40.4 | 3.6 |

El segundo tenía muy pocas encuestas, y su 50 % se modera casi hasta el modelo. El primero conserva buena parte de lo suyo.

El distrito 2, por partes:
:::anota
$$\n{1}{0.2}\cdot\n{2}{50}+\n{3}{0.8}\cdot\n{4}{38}=40.4$$
1 arriba | $16/(16+64)$: pocas encuestas, poco peso
2 abajo | lo que dieron
3 arriba | el resto del peso
4 abajo | lo que dice el modelo
:::

Su error es $\sqrt{0.2\cdot64}=3.6$.

## Problemas
### Un tercer distrito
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
### El alcalde reclama
El alcalde del distrito 2 dice que le bajaste el 50 % a 40 %. ¿Qué respondes?
:::opciones
- Que 50 venía de muy pocas encuestas, con un margen de unos 16 puntos, y que 40 combina eso con el censo :: Correcto. Y muestra las dos cifras.
- Que el modelo es más objetivo :: El modelo también se equivoca. Pesa más aquí porque hay pocos datos.
- Que se corrige el año que viene :: Si faltan encuestas en su distrito, se puede pedir más muestra. No hay nada mal calculado.
:::
:::pista
¿Cuánto es dos errores estándar del directo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un distrito especial se borra.** Si pasa algo que el modelo no conoce, la mezcla lo acerca a los demás. Por eso se publican también los directos y se avisa cuáles son casi puro modelo.
- **Los errores $v_d$ se suponen conocidos.** Con 10 encuestas, el error estándar también es una estimación muy mala.
- **Ajusta los totales.** La suma de los distritos debe calzar con el dato nacional que sí es confiable.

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
1 arriba | las dos fuentes, dichas de entrada
2 abajo | $\gamma$ menor que 0.5, en palabras
:::

## De vuelta a Lohr
@lohr(14.2) es el capítulo sobre áreas pequeñas, con los estimadores directo, sintético y compuesto.
