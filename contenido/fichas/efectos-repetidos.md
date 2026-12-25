---
en: dependent effect sizes
simbolos: []
alias: [varios efectos por estudio, efectos dependientes, dependent effect sizes, metaanálisis multinivel, tres niveles, robust variance estimation, varios resultados de un mismo estudio]
preguntas: ["Un estudio trae cinco resultados. ¿Pongo los cinco?", "Hay 14 estudios y 33 efectos. ¿Cuántos casos tengo?"]
respuesta: "Los resultados de un mismo estudio se parecen, porque son las mismas personas. Contarlos como estudios distintos da un error demasiado chico."
confunde:
  - [agrupados, "Es el mismo problema con personas de una misma escuela. Aquí son resultados de un mismo estudio."]
  - [muchas, "Allí el riesgo es que alguno salga significativo por azar. Aquí, que se cuente varias veces la misma evidencia."]
---
## La idea
Un estudio midió lectura, escritura y vocabulario en los mismos 200 niños. Si se ponen los tres resultados en el metaanálisis, esos niños cuentan tres veces y el estudio pesa el triple.

**Lo que aportan varios resultados.** Si cada uno tiene varianza $v$ y se parecen con correlación $\rho$, el promedio de los $m$ tiene varianza
:::anota
$$v\cdot\frac{\n{1}{1+(m-1)\rho}}{\n{2}{m}}$$
1 arriba | lo que se repite
2 abajo | lo que se ganaría si fueran independientes
:::
Si $\rho=1$ no se gana nada. Si $\rho=0$, se gana como con estudios distintos.

**Tres salidas, de simple a completa:**
1. **Elegir uno por estudio,** con una regla escrita antes.
1. **Promediar** los de cada estudio y usar ese promedio con su varianza correcta.
1. **Un modelo de tres niveles:** resultados dentro de estudios, y estudios. Dice cuánto varían los efectos dentro de un mismo estudio y cuánto entre estudios.

**Otra dependencia escondida:** un estudio con dos programas y un solo grupo de comparación. Ese grupo aparece en las dos comparaciones.

## Un ejemplo resuelto
Un estudio da cuatro resultados. Cada uno tiene un error estándar de 0.20 y entre ellos la correlación es 0.6. Son datos inventados.

| Cómo se cuenta | Error estándar del estudio |
|:--|--:|
| Un solo resultado | 0.200 |
| Cuatro, como si fueran independientes | 0.100 |
| Cuatro, con su parecido | **0.167** |

:::anota
$$\sqrt{0.04\cdot\frac{\n{1}{1+3\cdot0.6}}{4}}=0.167$$
1 arriba | 2.8, casi tres veces lo que se ve
:::

Contarlos como independientes le daría al estudio $(0.167/0.100)^2=2.8$ veces el peso que le toca.

**Cuando se corrige, el resultado puede cambiar.** Una guía analiza 33 efectos de 14 estudios. Casi toda la variación estaba repartida entre estudios (59 %) y dentro de ellos (40 %). Con errores que respetan esa estructura, los intervalos se ensancharon mucho.

## Problemas
### Error de dos resultados parecidos
Un estudio da dos resultados, cada uno con error estándar de 0.20 y correlación de 0.5. ¿Cuál es el error estándar de su promedio?
:::respuesta 0.17 0.005
Correcto.
:::
:::si 0.14
Eso los toma como independientes.
:::
:::pista
$0.04\cdot1.5/2$.
:::
:::solución
$\sqrt{0.03}=0.173$. El segundo resultado bajó el error muy poco.
:::
### Grupo de comparación compartido
Un estudio compara tres versiones de un programa con un mismo grupo de 90 personas. Si se quiere usar las tres comparaciones por separado, ¿cuántas personas de ese grupo se asignan a cada una?
:::respuesta 30 0 personas
Correcto. Así cada persona cuenta una sola vez.
:::
:::si 90
Las mismas 90 personas contarían tres veces.
:::
:::pista
Se reparte en partes iguales.
:::
:::solución
$90/3=30$. Es una salida sencilla. También se pueden juntar las tres versiones en un solo grupo de programa.
:::
### Regla para elegir un resultado
Se decidió usar un solo resultado por estudio. ¿Cuál es una buena regla?
:::opciones
- El que el estudio declaró como principal o, si no lo hizo, la prueba más usada en los demás :: Correcto. Se puede aplicar sin mirar los efectos.
- El de mayor efecto, porque muestra lo que el programa puede lograr :: Infla el promedio de todos los estudios.
- El que resultó significativo :: También lo infla, y además deja fuera los estudios sin ninguno.
:::
:::pista
¿Se puede decidir antes de ver los resultados?
:::
:::solución
Cualquier regla que mire los efectos sesga. La regla se escribe en el protocolo.
:::

## Cuándo no vale
- **La correlación casi nunca se informa.** Se prueba con 0.4, 0.6 y 0.8 y se ve si la conclusión cambia.
- **Promediar resultados muy distintos** borra lo interesante. Si el programa mejora lectura y no matemática, se hacen dos metaanálisis.
- **Con menos de unos diez estudios,** los errores que corrigen la dependencia son poco estables. Se usa la corrección para muestras chicas.

## En R
```r
ee <- function(e, m, rho) sqrt(e^2 * (1 + (m - 1) * rho) / m)
round(ee(.20, 4, c(1, 0, .6)), 3)       # 0.200, 0.100 y 0.167
round(ee(.20, 2, .5), 3)                # 0.173
# con muchos estudios: metafor::rma.mv(y, v, random = ~ 1 | estudio/efecto)
```

## Para el informe
"Se juntaron 33 resultados de 14 estudios. Como varios resultados vienen de las mismas personas, se usó un modelo que los trata como parte de un mismo estudio."

## Dónde leerlo
La <a href="https://doing-meta.guide/multilevel-ma" target="_blank" rel="noreferrer">guía de Harrer y otros</a> desarrolla el modelo de tres niveles con esos 33 efectos. En inglés.
