---
en: time-mean and space-mean speed
simbolos: ["v̄_e", "v̄_t"]
alias: [velocidad media, velocidad espacial, velocidad temporal, media armónica, velocidad promedio de los autos, space mean speed, time mean speed, Wardrop]
preguntas: ["¿Por qué el radar da más velocidad que los videos desde el aire?", "¿Cómo promedio velocidades?"]
respuesta: "Depende de a quién se promedia. En un punto de la pista pasan más autos rápidos. En una foto del tramo hay más autos lentos."
formula: |
  $$\bar v_t=\n{1}{\bar v_e}+\n{2}{\frac{\sigma_e^2}{\bar v_e}}$$
  1 abajo | promedio de los autos que están en el tramo
  2 arriba | lo que agrega contar a los rápidos más veces
  lee | en un punto se mide el promedio del tramo, más su varianza dividida entre ese promedio.
figura: velocidad-media
apuesta:
  p: "La mitad de los autos que pasan frente a un radar va a 60 km/h y la otra mitad, a 30. ¿Qué velocidad promedio tienen los autos que están en la pista en un instante?"
  o: ["40 km/h", "45 km/h", "50 km/h"]
  x: "Los lentos tardan el doble en cruzar el tramo. En una foto hay dos lentos por cada rápido."
confunde:
  - [inspeccion, "**\"El promedio de velocidades es uno solo.\"** Es falso: cambia según se cuenten autos que pasan o autos que están. La otra ficha trata del que llega y encuentra un intervalo largo. Aquí, del punto fijo que ve más autos rápidos. La idea de fondo es la misma."]
---
## Notación
Por una avenida pasan, cada hora, 60 autos a 30 km/h y 60 autos a 60 km/h. Son datos inventados.

- $v_i$ | **Velocidad del grupo $i$** de autos. | $30$ y $60$ km/h
- $q_i$ | **Autos del grupo que pasan por hora** frente a un punto. | $60$ y $60$
- $d_i$ | **Autos del grupo que hay en un kilómetro** en un instante. | $2$ y $1$
- $\bar v_t$ | **Velocidad media en un punto.** Promedia a los que pasan. | $45$ km/h
- $\bar v_e$ | **Velocidad media en el tramo.** Promedia a los que están. | $40$ km/h
- $\sigma_e^2$ | **Varianza de las velocidades** entre los que están en el tramo. | $200$

## Definición y supuestos
Las dos medias usan pesos distintos:
$$\bar v_t=\frac{\sum q_iv_i}{\sum q_i}\qquad\bar v_e=\frac{\sum d_iv_i}{\sum d_i}$$
1. **Cada auto mantiene su velocidad** en el tramo.
1. **El tránsito no cambia** mientras se mide: entran tantos como salen.
1. Nadie está detenido. Con velocidad 0, un auto no pasaría nunca por el punto.

## Teorema
### a. Con los datos de un punto
La velocidad del tramo es la **media armónica** de las que mide el radar:
:::anota
$$\bar v_e=\frac{\n{1}{\sum q_i}}{\n{2}{\sum q_i/v_i}}$$
1 arriba | autos que pasan en una hora
2 abajo | autos que hay en un kilómetro
:::
### b. Cuánto difieren
$$\bar v_t=\bar v_e+\frac{\sigma_e^2}{\bar v_e}$$
Por eso $\bar v_t$ nunca es menor que $\bar v_e$. Son iguales solo si todos van a la misma velocidad.

## Demostración
**El plan.** Se ve cuántos autos de cada grupo hay en un kilómetro. Con eso se escribe una media en términos de la otra. Al final aparece un promedio de cuadrados, que es una varianza más un cuadrado.

### 1. De los que pasan a los que están
En una hora, un auto del grupo $i$ recorre $v_i$ kilómetros. Frente al punto pasan todos los que estaban en esos $v_i$ kilómetros:
:::anota
$$\n{1}{q_i}=\n{2}{d_i}\,\n{3}{v_i}$$
1 abajo | pasan en una hora
2 arriba | hay en cada kilómetro
3 abajo | kilómetros que alcanzan a pasar
:::
Entonces $d_i=q_i/v_i$.
:::usa sumatorias
Se multiplica una cantidad por kilómetro por los kilómetros.
:::
:::cuenta En la avenida
$60/30=2$ autos lentos y $60/60=1$ rápido por kilómetro.
:::
### 2. La media del tramo con datos del punto
En la definición de $\bar v_e$ se cambia $d_iv_i$ por $q_i$ arriba, y $d_i$ por $q_i/v_i$ abajo:
$$\bar v_e=\frac{\sum d_iv_i}{\sum d_i}=\frac{\sum q_i}{\sum q_i/v_i}$$
**Queda probado (a).**
:::usa promedio-grupo ficha
Es un promedio con pesos: cada grupo pesa según los autos que tiene.
:::
:::cuenta En la avenida
$120/(2+1)=40$ km/h.
:::
### 3. La media del punto con datos del tramo
Ahora se cambia $q_i$ por $d_iv_i$ en $\bar v_t$. Se divide arriba y abajo entre $\sum d_i$:
:::anota
$$\bar v_t=\frac{\sum d_iv_i^2}{\sum d_iv_i}=\frac{\n{1}{\sum d_iv_i^2/\sum d_i}}{\n{2}{\bar v_e}}$$
1 arriba | promedio de los cuadrados, en el tramo
2 abajo | promedio en el tramo
:::
:::usa sumatorias
Dividir arriba y abajo entre lo mismo no cambia la fracción.
:::
:::cuenta En la avenida
$(2\cdot900+1\cdot3600)/3=1800$, y $1800/40=45$ km/h.
:::
### 4. El promedio de los cuadrados
Un promedio de cuadrados es la varianza más el cuadrado del promedio, $\sigma_e^2+\bar v_e^2$. Se divide entre $\bar v_e$:
$$\bar v_t=\frac{\sigma_e^2+\bar v_e^2}{\bar v_e}=\frac{\sigma_e^2}{\bar v_e}+\bar v_e$$
Como la varianza no puede ser negativa, $\bar v_t\ge\bar v_e$. **Queda probado (b).**
:::usa varianzas ficha
La varianza es el promedio de los cuadrados menos el cuadrado del promedio.
:::
:::cuenta En la avenida
$\sigma_e^2=1800-1600=200$, y $200/40+40=45$.
:::

## Un ejemplo resuelto
Un radar mide cinco autos: 20, 30, 40, 50 y 60 km/h. ¿Cuánto tarda en promedio un kilómetro?
:::anota
$$\frac{5}{\n{1}{\frac1{20}+\frac1{30}+\frac1{40}+\frac1{50}+\frac1{60}}}=\n{2}{34.5}$$
1 abajo | horas que suman los cinco en un kilómetro
2 abajo | velocidad del tramo
:::
El promedio simple es 40 km/h. **Con 40, un kilómetro tomaría 1.5 minutos. En realidad toma 1.74,** que es el promedio de los cinco tiempos. Para hablar de tiempos de viaje se usa la media armónica.

## Problemas
### Ida y vuelta
Un bus va a 40 km/h y vuelve por la misma ruta a 60 km/h. ¿Cuál es su velocidad promedio en todo el viaje?
:::respuesta 48
Correcto.
:::
:::si 50
Promediaste las velocidades. El bus pasa más tiempo yendo a 40.
:::
:::si 52
El peso está al revés: el tiempo largo es el de 40.
:::
:::pista
Con 120 km de ida, tarda 3 horas, y 2 de vuelta.
:::
:::solución
$$\frac{120+120}{3+2}=48$$
:::
### Autos en un kilómetro
Frente a un punto pasan 900 autos por hora, todos a 45 km/h. ¿Cuántos autos hay en un kilómetro?
:::respuesta 20
Correcto.
:::
:::si 0.05
Dividiste al revés: esos son los kilómetros por auto.
:::
:::si 40500
Multiplicaste. Se divide lo que pasa entre la velocidad.
:::
:::pista
$q=d\,v$.
:::
:::solución
$$\frac{900}{45}=20$$
:::
### Del tramo al radar
En un video aéreo, los autos de una vía van en promedio a 50 km/h, con varianza 100. ¿Qué promedio mediría un radar?
:::respuesta 52
Correcto.
:::
:::si 60
Sumaste la desviación estándar. Va la varianza dividida entre el promedio.
:::
:::si 48
El radar ve más autos rápidos: se suma.
:::
:::pista
$50+\dfrac{100}{50}$.
:::
:::solución
$$50+2=52$$
:::
### Velocidad antes y después
Una municipalidad midió con radar antes de poner un semáforo y con video aéreo después. El promedio bajó de 45 a 40 km/h. ¿Qué se concluye?
:::opciones
- Nada todavía: con el mismo tránsito, las dos maneras de medir pueden dar esa diferencia :: Correcto. En el ejemplo de esta ficha, 45 y 40 describen los mismos autos.
- Que el semáforo bajó la velocidad :: Puede ser, y con dos instrumentos distintos no se sabe.
- Que el radar estaba mal calibrado :: Los dos pueden medir bien. Promedian a autos distintos.
:::
:::pista
¿A quién promedia cada uno?
:::
:::solución
La primera. Se mide antes y después de la misma manera, o se pasa de una media a la otra.
:::

## Cuándo no vale
- **Hay autos detenidos.** En un atasco, un punto de la pista no ve a los que no se mueven. Se mide por tramo.
- **La velocidad cambia en el tramo.** Con semáforos, se mide el tiempo de punta a punta.
- **El promedio esconde a los veloces.** Para seguridad se informa la velocidad que no pasa el 85 % de los autos: [[cuantiles|cuantiles]].
- **Si todos van parecido,** las dos medias casi coinciden y no importa cuál se use.

## En R
```r
q <- c(60, 60); v <- c(30, 60); d <- q / v
c(punto = weighted.mean(v, q), tramo = weighted.mean(v, d))          # 45 40
e <- weighted.mean(v, d); s2 <- weighted.mean((v - e)^2, d); e + s2 / e     # 45
r <- c(20, 30, 40, 50, 60)
round(c(armonica = 1 / mean(1 / r), minutos = mean(60 / r)), 2)      # 34.48 1.74
```

## Para el informe
:::anota
"La velocidad media del tramo fue de {1:34 km/h}, {2:calculada como media armónica de las mediciones de radar}. {3:El promedio simple de las mediciones es 40 km/h}."
1 arriba | la que da el tiempo de viaje
2 abajo | cómo se obtuvo
3 abajo | para quien compare con otro estudio
:::

## Dónde leerlo
- <a href="https://web.mit.edu/1.041/www/lectures/L5-traffic-flow-theory-2024sp.pdf" target="_blank" rel="noreferrer">MIT, clase de flujo de tránsito, 2024</a>, abierta. Las dos medias y por qué casi siempre se usa la del tramo.

## Explícalo sin mirar
1. A quién cuenta cada una de las dos medias.
1. Por qué en un kilómetro hay más autos lentos de los que se ven pasar.
1. De dónde sale la varianza en la fórmula.
1. Cuándo las dos medias son iguales.
:::modelo Por qué en un kilómetro hay más autos lentos de los que se ven pasar.
Un auto lento tarda más en cruzar el kilómetro. Si pasan tantos lentos como rápidos, en una foto se encuentran más lentos, porque cada uno se queda más tiempo.
- Pasan 60 y 60 por hora.
- Los que van a 30 tardan 2 minutos en el kilómetro; los que van a 60, uno.
- En la foto hay dos lentos por cada rápido.
falta | Decir qué consecuencia tiene: el promedio de la foto queda por debajo del que mide un punto fijo.
:::
