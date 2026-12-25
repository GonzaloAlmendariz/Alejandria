---
en: regression diagnostics, residual plot
simbolos: ["e", "r"]
alias: [diagnóstico de regresión, gráfico de residuos, análisis de residuos, supuestos de la regresión, residuo estandarizado, heterocedasticidad, linealidad]
preguntas: ["¿Cómo reviso si la regresión cumple los supuestos?", "¿Los datos tienen que ser normales para hacer una regresión?"]
respuesta: "Los residuos muestran lo que el modelo no captó. Si al graficarlos contra lo predicho aparece una forma, falta algo: una curva, un grupo o una variación que cambia."
formula: |
  $$\n{1}{e_i}=\n{2}{y_i}-\n{3}{\hat y_i}$$
  1 abajo | lo que el modelo no captó
  2 arriba | lo observado
  3 abajo | lo que predice el modelo
  lee | el residuo de la persona i es lo observado menos lo predicho.
figura: diagnostico
confunde:
  - [ajuste-distribucion, "**\"Las variables tienen que ser normales.\"** Es falso. Ni $X$ ni $Y$ necesitan serlo. Lo que se mira son los residuos, y con muchos casos la normalidad casi no importa para los coeficientes."]
  - [robusto, "Si la variación cambia, los coeficientes siguen bien y el error estándar no. El error robusto lo corrige, sin arreglar una forma equivocada."]
---
## La idea
Una regresión siempre da un resultado, aunque el modelo no tenga sentido. Los residuos son la manera de descubrirlo. Si el modelo captó lo que había, lo que sobra no tiene forma: puntos repartidos sin orden alrededor del cero.

No todos los supuestos pesan igual. En orden de importancia:

| Supuesto | Qué se ve si falla | Qué hacer |
|:--|:--|:--|
| La forma es correcta | los residuos hacen una curva | [[curvas|agregar una curva]] o un logaritmo |
| Los casos son independientes | residuos parecidos dentro de un barrio o un aula | [[agrupados|errores por conglomerado]] |
| La variación es pareja | un embudo que se abre | [[robusto|error robusto]] |
| Los residuos son normales | se apartan de la recta en el gráfico de cuantiles | casi nada, si hay muchos casos |

El último es el que más se revisa y el que menos importa para los coeficientes. Sí importa para el [[prediccion|intervalo de predicción]] de una persona.

**El residuo estandarizado** permite comparar. Un punto que está lejos del centro de $X$ atrae a la recta y tiene un residuo más chico de lo que debería. Se corrige así:
:::anota
$$r_i=\frac{e_i}{s\sqrt{1-\n{1}{h_i}}}$$
1 abajo | qué tan alejado está en $X$, de 0 a 1
:::

Valores mayores que 3 merecen una mirada. Con muchos casos, algunos aparecen siempre.

## Un ejemplo resuelto
Se modela el gasto mensual según el ingreso en 400 hogares. El gráfico de residuos contra lo predicho se abre como un embudo: los hogares de más ingreso varían mucho más.

1. **La recta** pasa por el centro del embudo. El coeficiente describe bien el promedio.
2. **El error estándar usual** está mal, porque supone una sola variación. Con el robusto pasa de 0.021 a 0.034.
3. **Para predecir un hogar,** un solo margen no sirve. Con el logaritmo del gasto el embudo desaparece, y el margen queda en porcentaje.

Los números de este ejemplo son inventados. La lección es que una misma forma en el gráfico obliga a corregir una cosa y deja otra como está.

## Problemas
### Residuo estandarizado
Un residuo es 12. La desviación de los residuos es 5 y el punto tiene $h=0.36$. ¿Cuánto vale el residuo estandarizado?
:::respuesta 3
Correcto.
:::
:::si 2.4
Dividiste solo entre 5. Falta $\sqrt{1-h}$.
:::
:::si 3.75
Falta la raíz de $1-h$.
:::
:::pista
$\sqrt{1-0.36}=0.8$.
:::
:::solución
$12/(5\cdot0.8)=3$.
:::
### Residuos grandes esperados
Con 400 casos y residuos normales, ¿cuántos se espera que pasen de 1.96 desviaciones, hacia cualquier lado?
:::respuesta 20
Correcto. No son errores ni hay que quitarlos.
:::
:::si 10
Ese es solo un lado.
:::
:::si 0
Un modelo correcto también tiene residuos grandes.
:::
:::pista
El 5 % de los casos.
:::
:::solución
$400\cdot0.05=20$. Borrar los residuos grandes haría que el modelo parezca más preciso de lo que es.
:::
### Curva en los residuos
Los residuos son negativos en los extremos y positivos en el centro. ¿Qué se hace?
:::opciones
- Agregar una curva al modelo :: Correcto. La recta pasa por encima en los extremos y por debajo en el centro.
- Usar errores robustos :: Corrigen el error estándar. La forma seguiría equivocada.
- Quitar los casos de los extremos :: Son los que muestran que la relación no es una recta.
:::
:::pista
¿Qué línea dejaría los residuos sin forma?
:::
:::solución
La relación sube y luego baja, o sube cada vez menos. Una parábola, un logaritmo o una curva por tramos la siguen mejor.
:::

## Cuándo no vale
- **No detecta una variable omitida.** Los residuos pueden verse perfectos y el coeficiente estar mal por una [[omitida|variable omitida]].
- **Con un resultado de sí o no,** los residuos caen en dos líneas y el gráfico no se entiende. Se comparan porcentajes observados y predichos por tramos.
- **Con miles de casos,** los puntos se tapan. Conviene graficar el promedio de los residuos en 20 tramos.
- **Un modelo descriptivo** puede ser útil aunque no sea exacto. Se dice qué forma se aproximó.

## En R
```r
12 / (5 * sqrt(1 - 0.36))            # 3
m <- lm(mpg ~ wt, data = mtcars)     # una base que viene con R
plot(fitted(m), resid(m)); abline(h = 0)
range(rstandard(m))                  # de -1.5 a 2.3
```

## Para el informe
Va en el anexo: "Los residuos no muestran curvatura. Su variación crece con el ingreso, por lo que se usaron errores estándar robustos."

## Dónde leerlo
<a href="https://stats.oarc.ucla.edu/wp-content/uploads/2019/02/R_reg_part2.html" target="_blank" rel="noreferrer">Regresión con R, parte 2</a>, de la Universidad de California en Los Ángeles, en inglés: cada gráfico de diagnóstico con su código.
