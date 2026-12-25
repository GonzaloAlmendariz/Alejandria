---
en: effect size conversion
simbolos: []
alias: [convertir efectos, tamaños del efecto para un metaanálisis, g de Hedges, Hedges g, error estándar desde el intervalo, efecto desde un valor t, extraer datos de estudios, pasar razón de momios a desviaciones]
preguntas: ["Un estudio da el valor t y otro, porcentajes. ¿Cómo los junto?", "El informe no trae el error estándar. ¿Lo puedo recuperar?"]
respuesta: "Casi siempre se puede recuperar el efecto y su error a partir de lo que el informe sí trae: el intervalo, el valor t o los porcentajes con sus muestras."
confunde:
  - [tamano-efecto, "Allí se define la diferencia en desviaciones. Aquí se reconstruye desde informes que no la dan."]
  - [momios-riesgo, "Allí se pasa de momios a probabilidades. Aquí, de momios a desviaciones estándar, para juntar respuestas de sí o no con puntajes."]
---
## La idea
Para juntar estudios hacen falta dos números de cada uno, **el efecto y su error estándar,** en la misma escala. Los informes rara vez los dan así.

| El informe trae | Se obtiene |
|:--|:--|
| Intervalo de 95 % | Error estándar: el ancho entre 3.92 |
| Valor $t$ y tamaños de grupo | $d=t\sqrt{1/n_1+1/n_2}$ |
| Promedios, desviaciones y tamaños | $d$: la diferencia entre la desviación común |
| Porcentajes de sí en cada grupo | Logaritmo de la razón de momios |
| Error estándar de cada promedio | Desviación: el error por $\sqrt n$ |

**Si unos miden puntajes y otros, sí o no,** se pasa el logaritmo de la razón de momios a desviaciones, multiplicando por $\sqrt3/\pi=0.551$. Supone que detrás del sí o no hay una escala continua con un corte.

**Con muestras chicas, $d$ sale algo grande.** La versión corregida se llama $g$ de Hedges: $g=d\,(1-3/(4n-9))$, con $n$ el total de personas. Con 20 personas baja 4 %. Con 200, nada.

**En razones se trabaja con logaritmos.** El intervalo de una razón se pasa primero a logaritmos y después se divide el ancho.

## Un ejemplo resuelto
Tres informes inventados sobre el mismo programa.

**Informe 1.** "La diferencia fue 1.58 puntos (IC 95 %: 0.60 a 2.56)."
:::anota
$$\text{EE}=\frac{\n{1}{2.56-0.60}}{3.92}=0.50$$
1 arriba | el ancho
:::

**Informe 2.** "$t=2.5$, con 50 personas en cada grupo."
:::anota
$$d=\n{1}{2.5}\sqrt{\tfrac1{50}+\tfrac1{50}}=0.50$$
1 arriba | el valor t
:::

**Informe 3.** "Aprobó el 60 % con el programa y el 45 % sin él."
:::anota
$$\ln\frac{\n{1}{0.60/0.40}}{\n{2}{0.45/0.55}}=0.61\quad\Rightarrow\quad d=0.61\cdot0.551=0.33$$
1 arriba | momios con programa
2 abajo | momios sin programa
:::

Se anota de dónde salió cada número. Quien revise el trabajo empezará por ahí.

## Problemas
### Efecto desde un valor t
Un informe da $t=3$, con 40 personas en el programa y 60 en la comparación. ¿Cuál es el efecto en desviaciones?
:::respuesta 0.61 0.005 desviaciones
Correcto.
:::
:::si 0.6
Eso supone 50 y 50. Con grupos distintos sale un poco más.
:::
:::pista
$\sqrt{1/40+1/60}=0.204$.
:::
:::solución
$3\cdot0.204=0.612$.
:::
### Error de una razón
Una razón de momios es 2, con intervalo de 1 a 4. ¿Cuál es el error estándar de su logaritmo?
:::respuesta 0.35 0.005
Correcto.
:::
:::si 0.77
Las razones se pasan a logaritmos antes de restar.
:::
:::pista
$\ln4-\ln1=1.386$.
:::
:::solución
$1.386/3.92=0.354$. En logaritmos el 2 queda justo en el centro: $\ln2=0.693$.
:::
### Efecto que no se debe mezclar
Un estudio mide a los participantes antes y después, sin grupo de comparación, y da un efecto de 0.8 desviaciones. Los demás comparan con un grupo sin programa. ¿Se junta con ellos?
:::opciones
- No, porque su cambio incluye lo que habría pasado sin el programa :: Correcto. Se informa aparte, o se deja fuera según las reglas escritas antes.
- Sí, porque los dos están en desviaciones :: La unidad es igual y la pregunta que contestan no.
- Sí, dándole la mitad del peso :: Un peso menor no quita el sesgo. Solo lo reparte.
:::
:::pista
¿Con qué se compara en cada estudio?
:::
:::solución
Convertir unidades no vuelve comparables a dos diseños. Primero se decide qué estudios responden la misma pregunta.
:::

## Cuándo no vale
- **Una desviación no vale lo mismo en todas partes.** En un grupo muy parejo, el mismo cambio en puntos da un $d$ mayor.
- **Si el estudio sorteó escuelas,** el $t$ calculado como si fueran personas sueltas da un error demasiado chico. Hay que corregirlo: [[deff]].
- **"No significativo" no es un dato.** No se puede poner cero. Se pide el número a los autores o se deja como faltante y se dice.
- **Revisa el signo.** En un estudio, más puntaje es mejor y en otro, peor. Es el error más común al pasar datos.

## En R
```r
(2.56 - .60) / (2 * qnorm(.975))                 # 0.50
d <- 2.5 * sqrt(1 / 50 + 1 / 50); d              # 0.50
d * (1 - 3 / (4 * 100 - 9))                      # 0.496, la g de Hedges
(qlogis(.60) - qlogis(.45)) * sqrt(3) / pi       # 0.33
```

## Para el informe
"De los 14 estudios, nueve informaban el efecto y su error. En cuatro se calcularon con el valor t o el intervalo, y en uno, con los porcentajes. El anexo 2 muestra cada cálculo."

## Dónde leerlo
La <a href="https://doing-meta.guide/es-calc" target="_blank" rel="noreferrer">guía de Harrer y otros</a> tiene un capítulo solo para estas conversiones, con funciones de R. En inglés.
