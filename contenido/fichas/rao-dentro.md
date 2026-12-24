---
en: Rao-Scott correction, generalized design effects
simbolos: ["δⱼ"]
alias: [rao scott por dentro, efectos de diseño generalizados, suma de chi cuadrado, combinación de chi cuadrado, corrección de primer orden, corrección de segundo orden, satterthwaite]
preguntas: ["¿Por qué la chi cuadrado normal falla en una encuesta con manzanas?"]
respuesta: "En una tabla grande hay un efecto de diseño por cada dirección, y son valores propios. La corrección de Rao-Scott divide entre su promedio."
formula: |
  $$\n{1}{X^2}\approx\n{2}{\delta_1}\n{3}{Z_1^2}+\dots+\delta_qZ_q^2$$
  1 arriba | qué tan lejos está la tabla de lo esperado
  2 abajo | cuánto infla el diseño esa dirección; se lee "delta"
  3 arriba | puro azar, al cuadrado
  lee | la chi cuadrado se parece a una suma de azares al cuadrado, cada uno inflado por el diseño.
figura: rao-dentro
confunde:
  - [rao-scott, "**\"Una tabla tiene un solo efecto de diseño.\"** Es falso si es más grande que dos por dos. Hay uno por cada dirección en que se puede alejar de lo esperado, y la corrección usa su promedio. Con dos porcentajes, como en la otra ficha, sí hay uno solo."]
---
## La idea
La chi cuadrado mide qué tan lejos están las casillas de lo esperado. Con $q$ grados de libertad hay $q$ direcciones en que una tabla se puede alejar.

En una muestra simple, cada dirección varía lo mismo: $X^2=Z_1^2+\dots+Z_q^2$, con las $Z$ normales estándar. De ahí sale el corte de siempre.

Con conglomerados, cada dirección tiene su propia varianza, según cuánto se parecen los vecinos en ella. Con tres opciones de voto hay dos direcciones:
:::anota
$$X^2\approx\n{1}{2.35}\,Z_1^2+\n{2}{1.10}\,Z_2^2$$
1 arriba | votar por la primera o no: los vecinos coinciden
2 abajo | elegir entre las otras dos: casi como una muestra simple
:::
Los $\delta_j$ son los valores propios de la matriz de efectos de diseño.

- **Primer orden:** divide $X^2$ entre $\bar\delta$, el promedio, y usa el corte de siempre. Corrige el promedio de la distribución, pero no su forma.
- **Segundo orden:** ajusta también los grados de libertad. Es lo que hace `svychisq` por defecto, con una prueba F.

:::anota
$$\frac{\n{1}{X^2}}{\n{2}{\bar\delta}}$$
1 arriba | la chi cuadrado común, que sale inflada
2 abajo | el efecto de diseño promedio
:::

## Demostración
**El plan.** Con conglomerados, las desviaciones de la tabla varían distinto y se relacionan entre sí. Se miden en las direcciones propias, donde ya no están correlacionadas. Ahí $X^2$ es una suma de cuadrados de normales, cada uno con su propio peso.

### Distribución de $X^2$ con diseño complejo
Junta las desviaciones de la tabla en un vector $\mathbf z$, medido de modo que con muestra simple tendría covarianza $I$. Entonces $X^2=\mathbf z'\mathbf z$. Con el diseño real, su covarianza es otra matriz simétrica, $D$.

Por el teorema espectral, $D$ tiene direcciones perpendiculares $\mathbf v_j$ con valores $\delta_j$. Mide $\mathbf z$ en ellas: $c_j=\mathbf v_j'\mathbf z$. No están correlacionadas, y cada una tiene varianza $\delta_j$. Con muestras grandes son normales, así que $c_j=\sqrt{\delta_j}\,Z_j$, con las $Z_j$ independientes. Girar no cambia el largo:
:::anota
$$X^2=\sum\n{1}{c_j^2}=\sum\n{2}{\delta_j}Z_j^2$$
1 arriba | lo que la tabla se alejó en esa dirección
2 abajo | la raíz de $\delta_j$, al cuadrado
:::
**Queda probado.** El promedio de $X^2$ es $\sum\delta_j=q\bar\delta$, porque $E(Z^2)=1$. Al dividir entre $\bar\delta$, el promedio vuelve a ser $q$.
:::usa espectral
Una simétrica solo estira, en direcciones perpendiculares.
:::

## Un ejemplo resuelto
40 manzanas de 10 personas y tres opciones de voto. Los vecinos se parecen, sobre todo en la primera opción. En una simulación, los efectos de diseño por dirección fueron 2.35 y 1.10.

1. **Corte de siempre,** con 2 grados de libertad: 5.99.
1. **Falsas alarmas sin corregir:** la probabilidad de que $2.35Z_1^2+1.10Z_2^2$ pase de 5.99 es 17 %, y no 5 %.
1. **El promedio:** $(2.35+1.10)/2=1.73$.
1. **Después de dividir,** la probabilidad baja a 5.5 %.

:::anota
$$\n{1}{5.99}\cdot\n{2}{1.725}=\n{3}{10.3}$$
1 arriba | el corte de una muestra simple
2 abajo | el efecto de diseño promedio
3 arriba | el corte corregido
:::

No queda en 5 % exacto porque las dos direcciones son distintas. Con los $\delta$ iguales, quedaría exacto.

## Problemas
### Estadístico corregido
Una tabla con 3 grados de libertad tiene efectos de diseño 3, 1.5 y 1.5. El $X^2$ común es 12. ¿Cuánto vale el corregido?
:::respuesta 6
Correcto. El corte es 7.81: el resultado no lo pasa.
:::
:::si 2
Se divide entre el promedio, no entre la suma.
:::
:::pista
El promedio es 2.
:::
:::solución
:::anota
$$\frac{\n{1}{12}}{\n{2}{(3+1.5+1.5)/3}}=\frac{12}2=6$$
1 arriba | lo que salió sin corregir
2 abajo | el promedio de los tres efectos
:::
:::
### Promedio del estadístico sin relación
Con esos mismos efectos de diseño, ¿cuánto vale $X^2$ en promedio si no hay ninguna relación?
:::respuesta 6
Correcto. Una muestra simple daría 3.
:::
:::si 3 vecinos
Eso es sin conglomerados.
:::
:::pista
La suma de los $\delta_j$.
:::
:::solución
$3+1.5+1.5=6$.
:::
### Tablas con el mismo promedio
En una tabla, los tres efectos de diseño son 2, 2 y 2. En otra, son 4, 1 y 1. En las dos se divide $X^2$ entre 2, el promedio. ¿En cuál el resultado sigue mejor una ji cuadrado con 3 grados de libertad?
:::opciones
- En la de 2, 2 y 2 :: Correcto. Al dividir entre 2, los tres sumandos quedan con peso 1, como en una ji cuadrado.
- En la de 4, 1 y 1 :: Al dividir quedan pesos 2, 0.5 y 0.5. El promedio coincide, pero el resultado varía más.
- En las dos por igual :: Coinciden en el promedio. En la variación, no.
:::
:::pista
Divide cada efecto de diseño entre 2 y compara los pesos que quedan.
:::
:::solución
La varianza de la suma es $2\sum\delta_i^2$ dividida entre $2^2$. En la primera es $24/4=6$, igual a la de una ji cuadrado con 3 grados de libertad. En la segunda es $36/4=9$.
:::

## Cuándo no vale
- **Los $\delta_j$ se estiman,** y con pocas manzanas se estiman mal.
- **Si son muy distintos,** el primer orden todavía da demasiadas falsas alarmas. Usa el segundo.
- **No corrige casillas vacías** ni esperados muy chicos.

## En R
```r
z <- matrix(rnorm(2e5), 2)
x2 <- 2.35 * z[1, ]^2 + 1.10 * z[2, ]^2
mean(x2 > qchisq(0.95, 2))           # cerca de 0.17
mean(x2 / 1.725 > qchisq(0.95, 2))   # cerca de 0.055

library(survey)
# svychisq(~voto + zona, disenio)    # segundo orden
```

## De vuelta a Lohr
@lohr(10.2) presenta las correcciones de primer y segundo orden para tablas.
