---
en: confidence interval as inverted test
simbolos: ["θ₀", "z"]
alias: [inversión de la prueba, dualidad, valores compatibles, confidence interval inversion, test duality, wilson, intervalo de wilson, intervalos que se cruzan, intervalos superpuestos, "prop.test"]
preguntas: ["¿Qué relación hay entre el intervalo y el valor p?", "Los intervalos se cruzan, ¿no hay diferencia?", "¿Por qué R me da otro intervalo?"]
respuesta: "Prueba todos los valores posibles y quédate con los que tus datos no descartan. Esa lista es el intervalo de confianza."
formula: |
  $$\{\theta_0:\;\n{1}{|\hat\theta-\theta_0|}\le\n{2}{1.96\operatorname{SE}}\}=\n{3}{\hat\theta\pm1.96\operatorname{SE}}$$
  1 arriba | qué tan lejos queda un valor de lo que viste
  2 abajo | hasta aquí no lo descartas
  3 arriba | la misma lista, escrita como intervalo
  lee | los valores que están a 1.96 errores estándar o menos de lo que viste forman el intervalo.
figura: lista-valores
apuesta:
  p: "En tu encuesta, 52 % dice que sí, y el intervalo va de 48 a 56. ¿Qué dicen los datos sobre 50 % y sobre 54 %?"
  o: [Son igual de compatibles con los dos, "Son más compatibles con 50 %, porque no hay mayoría", "Descartan 54 %"]
  x: "Los dos están a 2 puntos de lo que viste, así que tienen el mismo valor p. Decir solo que no se descarta el 50 % deja fuera parte del resultado."
confunde:
  - [intervalo, "**\"Todos los valores del intervalo son igual de compatibles con los datos.\"** Es falso. El centro es el más compatible, y hacia los extremos lo son cada vez menos. Allí el intervalo se ve como una red alrededor del promedio. Aquí, como la lista de lo que no se descarta."]
  - [conjugados, "Un intervalo bayesiano dice qué valores son probables. Este dice cuáles no se contradicen con los datos."]
---
## Notación
Sorteas dos de las cuatro casas y salen A y C, que gastan 2 y 6. ¿Puede ser 7 el promedio de las cuatro?
:::anota
$$\frac{\n{1}{4-7}}{\n{2}{1.291}}=\n{3}{-2.32}$$
1 arriba | tu promedio menos el que supones
2 abajo | tu error estándar
3 arriba | más de dos errores de distancia: es raro
:::
- $\theta$ | **El valor real** que buscas. Se lee "zeta", y en inglés, "theta". | la media, $5$
- $\hat\theta$ | **Tu estimación.** | $4$
- $\operatorname{SE}$ | **Su error estándar.** | $1.29$
- $\theta_0$ | **Un valor que supones** para ponerlo a prueba. | por ejemplo, $7$
- $z(\theta_0)$ | **A cuántos errores estándar** queda tu estimación de lo que supones. | $\tfrac{4-7}{1.291}=-2.32$
- $z_{\alpha/2}$ | **El corte.** Es 1.96 si $\alpha=0.05$. | $1.96$
- $\Phi$ | **El área de la campana a la izquierda de un número.** Se lee "fi". | $\Phi(-1.96)=0.025$

### Símbolos de fichas anteriores
- $\alpha$ | **Falsas alarmas que aceptas.** $1-\alpha$ es la confianza. | $0.05$

## Definición y supuestos
**Prueba de $\theta_0$.** Calcula
:::anota
$$z(\theta_0)=\frac{{\n{1}{\hat\theta-\theta_0}}}{\n{2}{\operatorname{SE}}}$$
1 arriba | lo que viste menos lo que supones
2 abajo | cuánto suele moverse una estimación
:::
y descarta $\theta_0$ si $|z(\theta_0)|>z_{\alpha/2}$. El valor p es $2\,\Phi(-|z(\theta_0)|)$, donde $\Phi$ es el área de la campana a la izquierda.

**Intervalo.** Es el conjunto de los $\theta_0$ que no descartas.

Se supone que:
1. $\hat\theta$ es insesgado, y su distribución muestral, la montaña del [[error-estandar|error estándar]], tiene forma de campana.
1. $\operatorname{SE}$ se conoce, o se estima bien, y no cambia según el $\theta_0$ que pruebes.

## Teorema
### a. Igualdad entre la lista y el intervalo
:::anota
$$\begin{aligned}&\n{1}{|z(\theta_0)|\le z_{\alpha/2}}\\[4pt]&\iff\n{2}{\theta_0\in\hat\theta\pm z_{\alpha/2}\operatorname{SE}}\end{aligned}$$
1 arriba | no lo descartas
2 abajo | está dentro del intervalo
:::
### b. Cobertura del intervalo
:::anota
$$P(\n{1}{\theta\in\text{intervalo}})=\n{2}{1-\alpha}$$
1 arriba | el intervalo contiene el valor real
2 abajo | 95 de cada 100 veces, si el corte es 0.05
:::
### c. Intervalos que se tocan en un punto
Con dos estimaciones independientes y el mismo error, si los intervalos del 95 % se tocan en un punto, la diferencia tiene $p\approx0.006$.

## Demostración
**El plan.** Hay infinitos valores que probar y no se pueden recorrer uno por uno. Pero todos se prueban con la misma distancia, y la distancia entre dos números es igual vista desde cualquiera de ellos. Así la lista se vuelve un intervalo. (b) pregunta cuándo queda fuera el valor real, y (c) mide dos intervalos que se tocan.

### 1. Despeje del valor supuesto
$|\hat\theta-\theta_0|\le z_{\alpha/2}\operatorname{SE}$ quiere decir que la distancia entre los dos números no pasa de $z_{\alpha/2}\operatorname{SE}$. La distancia es la misma vista desde cualquiera de los dos. Visto desde $\hat\theta$, $\theta_0$ está entre $\hat\theta-z_{\alpha/2}\operatorname{SE}$ y $\hat\theta+z_{\alpha/2}\operatorname{SE}$. **Queda probado (a).**
:::cuenta En las cuatro casas
$4\pm1.96\cdot1.29$ va de $1.47$ a $6.53$. El 7 queda fuera y su $z$, $-2.32$, pasa de 1.96. El 5 queda dentro. Con dos casas la distribución no tiene forma de campana, y el cálculo solo ilustra el procedimiento.
:::
### 2. Prueba del valor real
El intervalo deja fuera a $\theta$ solo cuando la prueba de $\theta_0=\theta$ descarta. En ese caso descartas algo cierto, y eso pasa con probabilidad $\alpha$, porque $z(\theta)$ sigue la campana y el corte se eligió así:
:::anota
$$P(\n{1}{\theta\notin\text{intervalo}})=P(\n{2}{|z(\theta)|>z_{\alpha/2}})=\alpha$$
1 arriba | el valor real queda fuera
2 abajo | descartaste algo cierto
:::
**Queda probado (b).**
:::usa valor-p b
Es la falsa alarma: rechazar cuando lo que supones es verdad.
:::
:::cuenta Con 95 % de confianza
$\alpha=0.05$. De cada 100 intervalos, 5 dejan fuera el valor real y 95 lo contienen.
:::
### 3. Error estándar de una diferencia
Si dos estimaciones son independientes y tienen el mismo $\operatorname{SE}$, la varianza de su diferencia es la suma de las dos:
:::anota
$$\operatorname{SE}(\hat\theta_1-\hat\theta_2)=\sqrt{\n{1}{\operatorname{SE}^2+\operatorname{SE}^2}}=\n{2}{\sqrt2\operatorname{SE}}$$
1 arriba | las varianzas se suman, también al restar
2 abajo | 1.41 veces el error, no el doble
:::
:::usa covarianza b
Al restar independientes, las varianzas se suman.
:::
:::cuenta Dos errores de 2 puntos
$\sqrt{2^2+2^2}=2.83$ puntos, que es $1.41\cdot2$.
:::
### 4. Distancia cuando se tocan
Los intervalos se tocan cuando la distancia entre las estimaciones es $2\cdot1.96\operatorname{SE}$. Medida en errores de la diferencia,
:::anota
$$z=\frac{{\n{1}{2\cdot1.96\operatorname{SE}}}}{\n{2}{\sqrt2\operatorname{SE}}}=1.96\sqrt2\approx\n{3}{2.77}$$
1 arriba | la distancia cuando apenas se tocan
2 abajo | el error de la resta
3 arriba | muy por encima de 1.96
:::
y $2\,\Phi(-2.77)\approx0.0056$. **Queda probado (c).** Que dos intervalos se crucen un poco no quiere decir que no haya diferencia.
:::cuenta Dos errores de 2 puntos
Se tocan cuando las estimaciones están a $2\cdot1.96\cdot2=7.84$ puntos. $7.84/2.83=2.77$.
:::

## Un ejemplo resuelto
En una encuesta de 600 personas, 312 dicen que sí: 52 %. El error estándar es $\sqrt{0.52\cdot0.48/600}\approx0.0204$.

**Prueba con 50 %,** para saber si se descarta un empate.
:::anota
$$z=\frac{\n{1}{0.52-0.50}}{\n{2}{0.0204}}\approx\n{3}{0.98}$$
1 arriba | lo que viste menos lo que supones
2 abajo | el error estándar
3 arriba | no llega a 1.96
:::
Su valor p es 0.33. No lo descartas.

**Lista completa:** de 48.0 a 56.0 %. El 54 % tiene también $p\approx0.33$, porque está igual de lejos de 52 que el 50. Los datos no descartan un empate y tampoco una ventaja de 8 puntos.
:::nota Intervalo de Wilson en R
En una proporción, el error estándar depende del valor que supones: $\sqrt{p_0(1-p_0)/n}$. Si pruebas cada $p_0$ con su propio error, la lista ya no es simétrica. Se llama **intervalo de Wilson** y es el que da `prop.test`. Con 600 casos no se nota. Con 2 de 50, la cuenta a mano llega a $-1.4$ %, que no existe, y Wilson da de 1.1 a 13.5 %.
:::

:::repite
- Personas | 600 | 400 | 1000 | 500
- Proporción que dice que sí | 0.52 | 0.55 | 0.47 | 0.54
- Valor que se prueba | 0.5 | 0.5 | 0.5 | 0.5
- Error estándar :: la raíz de $\hat p(1-\hat p)/n$ | 0.0204 | 0.0249 | 0.0158 | [0.0223]
- Margen al 95 % :: 1.96 por el error estándar | 0.040 | 0.049 | [0.031] | [0.044]
- Distancia en errores estándar :: lo que viste menos lo que pruebas, entre el error estándar | 0.98 | [2.01] | [−1.90] | [1.79]
si Distancia en errores estándar | 0.50 | 1.03 | −0.97 | 0.92 | Dividiste entre el margen. Va el error estándar.
:::

## Problemas
### Prueba de un gasto de 48 soles
Estimas un gasto de 52 soles, con error estándar de 1.5. ¿Cuánto vale $|z|$ para la hipótesis de que el gasto real es 48?
:::respuesta 2.667 0.01
Correcto: se descarta al 5 %.
:::
:::si 4
Falta dividir entre el error estándar.
:::
:::pista
¿Cuántos errores de 1.5 caben en la distancia?
:::
:::solución
:::anota
$$\frac{\n{1}{52-48}}{\n{2}{1.5}}\approx\n{3}{2.67}$$
1 arriba | los soles de distancia
2 abajo | lo que mide un error
3 arriba | pasa de 1.96
:::
El 48 no está en el intervalo, que va de 49.1 a 54.9.
:::
### Error estándar a partir del intervalo
Un informe da solo el intervalo del 95 % de una diferencia: de 1.2 a 8.0. ¿Cuánto vale el error estándar?
:::respuesta 1.735 0.01
Correcto.
:::
:::si 3.469
Usaste el ancho completo. El intervalo va 1.96 errores a cada lado.
:::
:::si 3.4
Ese es el margen. Falta dividir entre 1.96.
:::
:::pista
La mitad del ancho son 1.96 errores estándar.
:::
:::solución
:::anota
$$\frac{\n{1}{(8.0-1.2)/2}}{\n{2}{1.96}}\approx1.735$$
1 arriba | medio ancho: el margen, 3.4
2 abajo | los errores que caben en el margen
:::
:::
### Diferencia entre dos regiones
Dos regiones, con encuestas independientes: 40 ± 5 y 47 ± 5 puntos, con 95 %. Los intervalos se cruzan entre 42 y 45. ¿Hay una diferencia al 5 %?
:::opciones
- Casi: el margen de la diferencia es 7.07 y la diferencia es 7 :: Correcto. Está justo al borde, y a simple vista parecía que no había nada.
- No, porque los intervalos se cruzan :: Cruzarse no alcanza para decirlo. El margen de la resta es menor que la suma de los dos.
- Sí, porque 47 no está en el primer intervalo :: Eso trata al 47 como si fuera exacto, y también tiene error.
:::
:::pista
¿Cuánto es $\sqrt{5^2+5^2}$?
:::
:::solución
El margen de la diferencia es:
:::anota
$$\sqrt{\n{1}{5^2}+\n{2}{5^2}}\approx\n{3}{7.07}$$
1 arriba | el margen de una región
2 abajo | el de la otra
3 arriba | menos que 5 + 5
:::
El intervalo de la diferencia va de $-0.07$ a $14.07$: toca el cero por muy poco.
:::
### Corte más exigente
Sin cambiar los datos, pasas de $\alpha=0.05$ a $\alpha=0.01$. ¿Qué le pasa a la lista de valores no descartados?
:::opciones
- Crece :: Correcto. Descartar pide más evidencia, así que quedan más valores. Por eso el del 99 % es más ancho.
- Se achica :: Se achica lo que descartas. Lo que queda dentro aumenta.
- No cambia, porque los datos son los mismos :: Cambió el corte. Mueve la línea en la figura.
:::
:::pista
Con un corte más exigente, ¿descartas más valores o menos?
:::
:::solución
Crece. El corte pasa de 1.96 a 2.576 errores estándar.
:::
### Intervalo sin el cero y valor p
Demuestra que un intervalo del 95 % para una diferencia no incluye el cero exactamente cuando $p<0.05$, con el mismo error estándar en las dos cuentas.
:::pista
Usa el teorema (a) con $\theta_0=0$.
:::
:::solución
Por (a), el cero está fuera del intervalo exactamente cuando $|z(0)|>1.96$. El valor p es $2\,\Phi(-|z(0)|)$, que baja cuando $|z(0)|$ sube y vale 0.05 en 1.96. Entonces $|z(0)|>1.96$ equivale a $p<0.05$.
:::

## Cuándo no vale
- **Con pocos casos,** la campana no sirve: usa [[t-no-z|la t]] o [[valor-p|baraja]].
- **Con proporciones cerca de 0 o 100 %,** usa Wilson.
- **Si la muestra está mal elegida,** la lista habla de la población que sí pudiste alcanzar, no de la que te interesa.

## En R
```r
x <- 312; n <- 600; m <- x / n; ee <- sqrt(m * (1 - m) / n)
m + c(-1, 1) * 1.96 * ee                       # 0.480 0.560
2 * pnorm(-abs(m - c(0.50, 0.54)) / ee)        # 0.327 0.327
prop.test(2, 50, correct = FALSE)$conf.int     # 0.011 0.135
```

## Para el informe
"El apoyo es de 52 % (IC 95 %: 48 a 56). Los datos son compatibles con un empate y también con una mayoría clara."

## Dónde leerlo
- @lohr(2.5) para los intervalos de una muestra sorteada.
- Rafi y Greenland (2020) proponen hablar de valores compatibles con los datos: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7528258" target="_blank" rel="noreferrer">el artículo es libre</a>.

## Explícalo sin mirar
1. Cómo se arma un intervalo probando valores uno por uno.
1. Por qué 50 y 54 % tienen el mismo valor p si viste 52.
1. Por qué dos intervalos que se cruzan pueden tener una diferencia significativa.
1. Por qué el del 99 % es más ancho.
