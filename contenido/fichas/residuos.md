---
en: Frisch-Waugh-Lovell theorem, partialling out, control variables
simbolos: ["x̃"]
alias: [variable de control, covariable, covariate, regresor, controlar, control estadístico, regresión múltiple, ajustar por, frisch waugh lovell, fwl, manteniendo constante, partialling out, variables dummy, colinealidad, multicolinealidad, vif]
preguntas: ["¿Qué significa controlar por otra variable?", "¿Qué quiere decir manteniendo lo demás constante?"]
respuesta: "Controlar es quitarle a x lo que las otras variables ya explican y mirar si lo que sobra se mueve con y."
formula: |
  $$\hat\beta=\frac{\sum\n{1}{\tilde x_i}y_i}{\n{2}{\sum\tilde x_i^2}}$$
  1 arriba | lo que sobra de $x$ al quitarle el control
  2 abajo | cuánta diferencia de $x$ queda para comparar
  lee | la misma pendiente de siempre, hecha solo con lo que el control no explica.
figura: residuos
apuesta:
  p: "Agregas el distrito a la regresión de gasto y estudios, y el coeficiente de estudios baja a la mitad. ¿Qué cambió?"
  o: [Ahora compara hogares del mismo distrito, La primera estaba mal calculada, Los estudios perdieron importancia]
  x: "Son dos preguntas distintas y las dos cuentas están bien."
confunde:
  - [recta, "**\"El coeficiente sin controles estaba mal calculado.\"** Es falso. Las dos cuentas están bien y responden preguntas distintas. La simple usa toda la variación de x. La múltiple, solo la que las otras variables no explican."]
  - [entre-dentro, "Controlar por el grupo es quedarse con lo de dentro."]
---
## Notación
Cuatro casas, dos en la periferia y dos en el centro.

| Casa | Estudios $x$ | Centro $z$ | Gasto $y$ |
|---|---|---|---|
| A | 6 | 0 | 16 |
| B | 10 | 0 | 20 |
| C | 10 | 1 | 28 |
| D | 14 | 1 | 32 |

:::anota
$$\n{1}{\tilde x}_{\n{2}{i}}$$
1 arriba | la onda: ya le quitaste lo que $z$ explica
2 abajo | de la casa número $i$
:::

- $y=\hat\alpha+\hat\beta x+\hat\gamma z+e$ | **La regresión con control,** o larga. | $10+1x+8z$
- $\tilde x_i$ | **El residuo de $x$.** Lo que sobra al predecir $x$ con $z$. | $-2,2,-2,2$
- $\tilde y_i$ | **El residuo de $y$** al predecirla con $z$. | $-2,2,-2,2$
- $R^2_{x\mid z}$ | **Qué parte de $x$ ya explica $z$.** | $0.5$
- $\hat x_i$ | **Lo que $z$ predice de $x$.** Aquí es el promedio de la zona. | $8,8,12,12$
- $\bar x_{g(i)}$ | **El promedio de $x$ en el grupo de la casa $i$.** | $8$ y $12$
- $\hat\alpha,\;\hat\beta,\;\hat\gamma$ | **El punto de partida, lo que agrega $x$ y lo que agrega $z$.** | $10$, $1$ y $8$
- $e_i$ | **El residuo de la larga:** lo que no acierta en la casa $i$. | $0$ en las cuatro
- $w_i$ | **El valor de una variable incluida** en la casa $i$, o un 1 si es el intercepto. |
- $t$ | **Un cambio pequeño en un coeficiente.** Solo sirve para la prueba. |

### Símbolos de fichas anteriores
- $\bar x$ | **El promedio de $x$ en las cuatro casas.** | $10$

## Definición y supuestos
La regresión larga elige $\hat\alpha,\hat\beta$ y $\hat\gamma$ para que $\sum e_i^2$ sea lo más chica posible. $z$ puede ser una variable o varias, y se llama **variable de control** o **covariable** (*covariate*).

Se supone una sola cosa: que $\tilde x$ no sea cero en todos los casos. Si $z$ predice $x$ a la perfección, no queda nada que comparar. Se dice que son **colineales**.

## Teorema
### a. Coeficiente con control
:::anota
$$\hat\beta=\frac{\n{1}{\sum\tilde x_iy_i}}{\sum\tilde x_i^2}=\frac{\n{2}{\sum\tilde x_i\tilde y_i}}{\sum\tilde x_i^2}$$
1 arriba | con limpiar $x$ basta
2 arriba | limpiar también $y$ da lo mismo
:::

### b. Control por grupos
:::anota
$$\tilde x_i=x_i-\n{1}{\bar x_{g(i)}}$$
1 abajo | el promedio de su propio grupo
:::
### c. Variación restante
:::anota
$$\n{1}{\sum\tilde x_i^2}=\n{2}{(1-R^2_{x\mid z})}\sum(x_i-\bar x)^2$$
1 arriba | lo que queda para comparar
2 abajo | la parte de $x$ que $z$ no explica
:::

## Demostración
**El plan.** La regresión larga calcula todos los coeficientes a la vez, y cuesta ver qué hace cada uno. La idea es multiplicar por $\tilde x$, la parte de $x$ que los controles no explican: todo lo demás se anula y queda $\hat\beta$. Los pasos 1 y 2 prueban que se anula, y los dos últimos aplican el resultado.

### 1. Residuos de cualquier regresión
Cambia un coeficiente en $t$. Los residuos pasan de $e_i$ a $e_i-tw_i$, donde $w$ es su variable (o puros unos, si es el intercepto). La suma pasa a
:::anota
$$\sum e_i^2-\n{1}{2t\sum e_iw_i}+\n{2}{t^2\sum w_i^2}$$
1 arriba | con un $t$ chico, esto baja la suma
2 abajo | y esto casi no la sube
:::

Si $\sum e_iw_i$ no fuera cero, un $t$ chico con su mismo signo la bajaría. Como ya era la menor, **$\sum e_iw_i=0$ para cada variable incluida.**
:::usa recta b
Lo mismo que $\sum e_i=0$ y $\sum e_ix_i=0$ en la recta, ahora con más variables.
:::
:::cuenta Gasto y estudios, sin la zona
La recta es $4+2x$. Los residuos son 0, $-4$, 4 y 0. Suman cero, y por $x$ también: $-4\cdot10+4\cdot10=0$.
:::
### 2. Propiedades de $\tilde x$
$\tilde x$ es el residuo de predecir $x$ con $z$. Por el paso 1, $\sum\tilde x_i=0$ y $\sum\tilde x_iz_i=0$. Además $x=\hat x+\tilde x$, donde $\hat x$ se arma solo con unos y $z$. Entonces
:::anota
$$\sum\tilde x_ix_i=\n{1}{\sum\tilde x_i\hat x_i}+\sum\tilde x_i^2=\sum\tilde x_i^2$$
1 abajo | cero: $\hat x$ está hecho de unos y $z$
:::
:::cuenta Las cuatro casas
$\tilde x$ es $-2,2,-2,2$. Por la zona: $-2+2=0$. Por $x$: $-12+20-20+28=16$, igual que $4+4+4+4$.
:::
### 3. Producto con la regresión larga
Multiplica $y_i=\hat\alpha+\hat\beta x_i+\hat\gamma z_i+e_i$ por $\tilde x_i$ y suma:
:::anota
$$\begin{aligned}\sum\tilde x_iy_i&=\n{1}{\hat\alpha\sum\tilde x_i}+\hat\beta\sum\tilde x_ix_i\\[6pt]&\quad+\n{2}{\hat\gamma\sum\tilde x_iz_i+\sum\tilde x_ie_i}\end{aligned}$$
1 arriba | cero: lo que sobra suma cero
2 abajo | cero los dos
:::

Queda $\sum\tilde x_iy_i=\hat\beta\sum\tilde x_i^2$. El de $e$ es cero porque $\tilde x=x-\hat x$ se arma con unos, $z$ y $x$, y $e$ suma cero con cada una. Despeja $\hat\beta$. Cambiar $y$ por $\tilde y$ no altera nada, pues difieren en algo hecho de unos y $z$. **Queda probado (a).**
:::cuenta Las cuatro casas
$\sum\tilde xy=-32+40-56+64=16$ y $\sum\tilde x^2=16$. Sale $\hat\beta=1$.
:::
### 4. Caso de los grupos
Si $z$ son variables de 0 y 1, una por grupo, la mejor predicción de $x$ dentro de un grupo es una constante, y la constante que da menos error al cuadrado es su promedio. **Queda probado (b).**
:::usa entre-dentro ficha
La desviación dentro del grupo.
:::
:::cuenta La zona de C y D
Los estudios son 10 y 14. Con el promedio, 12, los errores al cuadrado suman 8. Con 11 suman 10, y con 13, también.
:::
### 5. Suma de cuadrados restante
$R^2_{x\mid z}$ es, por definición, $1-\sum\tilde x_i^2/\sum(x_i-\bar x)^2$. Despeja. **Queda probado (c).**
:::cuenta Las cuatro casas
$\sum(x-\bar x)^2=16+0+0+16=32$. Quedan 16, la mitad.
:::

## Un ejemplo resuelto
**Sin controlar.** El promedio de estudios es 10.
:::anota
$$\frac{\n{1}{(-4)(16)+(4)(32)}}{\n{2}{16+16}}=\frac{64}{32}=\n{3}{2}$$
1 arriba | A y D; las otras dos están justo en el promedio
2 abajo | las dos distancias, al cuadrado
3 arriba | soles por año, entre todas las casas
:::

**Controlando la zona.** Resta a cada casa el promedio de su zona. En estudios, los promedios son 8 y 12. En gasto, 18 y 30.

| Casa | $\tilde x$ | $\tilde y$ |
|---|---|---|
| A | −2 | −2 |
| B | 2 | 2 |
| C | −2 | −2 |
| D | 2 | 2 |

:::anota
$$\frac{\n{1}{4+4+4+4}}{\n{2}{4+4+4+4}}=\n{3}{1}$$
1 arriba | $\tilde x$ por $\tilde y$, casa por casa
2 abajo | $\tilde x$ al cuadrado
3 arriba | soles por año, entre casas de la misma zona
:::

De A a B hay 4 años más y 4 soles más, y de C a D también.

El 2 mezclaba dos cosas: estudiar más y vivir en el centro. Las dos pendientes son ciertas. Responden preguntas distintas.

## Problemas
### Quitar el promedio del grupo
Un aula tiene alumnos con 2, 4 y 6 horas de estudio y notas de 10, 11 y 15. Otra, con 6, 8 y 10 horas y notas de 8, 12 y 13. ¿Qué pendiente sale controlando por aula?
:::respuesta 1.25
Correcto.
:::
:::si 0.35
Esa es sin controlar. El aula que estudia más tiene notas algo menores.
:::
:::pista
En las dos aulas, $\tilde x=-2,0,2$.
:::
:::solución
:::anota
$$\frac{\n{1}{(-20+30)}+\n{2}{(-16+26)}}{\n{3}{16}}=1.25$$
1 arriba | la primera aula
2 arriba | la segunda aula
3 abajo | $\tilde x^2$ de los seis alumnos
:::
:::
### Variación restante tras un control
La educación de la madre explica el 80 % de la del hijo en tu base de 1000. ¿A cuántos casos equivale la variación que queda después de controlarla?
:::respuesta 200
Correcto. El error estándar de $\hat\beta$ se parece al de una base de 200.
:::
:::si 800
Esa es la parte que se fue.
:::
:::pista
Usa (c).
:::
:::solución
Queda el 20 %. Por eso dos variables casi iguales en una regresión dan coeficientes inestables.
:::
### Edad y año de nacimiento
Calculas la edad como 2026 menos el año de nacimiento, y pones en la regresión las dos cosas. ¿Qué pasa?
:::opciones
- No se puede calcular ninguno de los dos :: Correcto. Lo que sobra de edad al quitar el año es cero, y el programa descarta una de las dos.
- Cada una se queda con la mitad del efecto :: No hay nada que reparta entre ellas.
- Mejora la precisión, porque hay más información :: Es la misma información dos veces.
:::
:::pista
¿Cuánto vale $\tilde x$?
:::
:::solución
La primera. El denominador de (a) es cero.
:::
### Zona descontada solo del gasto
Una colega quita la zona al gasto, pero deja los estudios enteros. Con las cuatro casas, ¿qué pendiente obtiene?
:::respuesta 0.5
Correcto. No es 1.
:::
:::si 1
Calcula: $\sum u\tilde y/\sum u^2$, con los estudios sin tocar.
:::
:::pista
$u=-4,0,0,4$ y $\tilde y=-2,2,-2,2$.
:::
:::solución
$(8+0+0+8)/32=0.5$. Hay que quitar la zona de $x$. Quitarla de $y$ es opcional.
:::
### Control sin covarianza
Demuestra que si $x$ y $z$ tienen covarianza cero, agregar $z$ no mueve el coeficiente de $x$.
:::pista
¿Qué predice $z$ sobre $x$?
:::
:::solución
La pendiente de $x$ sobre $z$ es cero, así que $\hat x=\bar x$ y $\tilde x_i=x_i-\bar x=u_i$. (a) se vuelve la fórmula de la recta simple. Es lo que ocurre, en promedio, cuando $x$ se sorteó.
:::

## Cuándo no vale
- **"Manteniendo lo demás constante"** es una frase sobre la cuenta. No mantuviste nada: comparaste a quienes ya se parecían.
- **Solo controla la parte recta.** Si $z$ actúa en curva, queda un resto. Ponerla en categorías ayuda.
- **Donde no hay casos comparables, la recta extrapola.** Si en el centro nadie tiene menos de 10 años de estudio, la comparación en ese tramo sale solo de la forma de la recta.

## En R
```r
casas <- data.frame(x = c(6, 10, 10, 14), z = c(0, 0, 1, 1),
                    y = c(16, 20, 28, 32))
coef(lm(y ~ x, casas))["x"]              # 2
coef(lm(y ~ x + z, casas))["x"]          # 1

sobra <- resid(lm(x ~ z, casas))
coef(lm(y ~ sobra, casas))["sobra"]      # 1
```

## Para el informe
:::anota
"{1:Entre hogares del mismo distrito}, cada año adicional de estudios se asocia con {2:1.1 soles más} de gasto diario."
1 arriba | el control, dicho en palabras
2 abajo | sin el control eran 1.9
:::

## De vuelta a Lohr
@lohr(11.1) repasa la regresión con sus supuestos habituales. Esta lectura por residuos ayuda a entender qué dice cada coeficiente en @lohr(11.4).

## Explícalo sin mirar
1. Los dos pasos para obtener un coeficiente con control.
1. Qué se le hace a cada caso cuando el control es un grupo.
1. Por qué dos controles muy parecidos agrandan el error.
1. Con un cuadro tuyo: "entre personas con el mismo..., ...".
