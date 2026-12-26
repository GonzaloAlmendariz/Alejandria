---
en: compositional isotemporal substitution
simbolos: []
alias: [sustitución de tiempo composicional, reasignar minutos, compositional isotemporal substitution, cambio de diez minutos, efecto no simétrico]
preguntas: ["¿Quitar diez minutos de ejercicio cuesta lo mismo que agregarlos?", "¿Por qué el resultado cambia según el sentido?"]
respuesta: "En un modelo con razones, diez minutos pesan más cuando la parte es chica. Quitarle diez a una parte de veinte cuesta más de lo que suma dárselos."
figura: mover-tiempo
confunde:
  - [partes-explican, "Allí ir y volver da el mismo número con signo cambiado. Aquí no."]
  - [log, "La forma curva sale del logaritmo. Aquí el que cambia es el cociente de dos partes."]
---
## La idea
El primer cuarto de hora de ejercicio importa más que el quinto. Un modelo con el logaritmo de la razón lo recoge solo. Al mover $m$ minutos de estar sentado a hacer ejercicio, el resultado cambia en
:::anota
$$\n{1}{\beta}\left[\ln\frac{\n{2}{e+m}}{\n{3}{s-m}}-\ln\frac{e}{s}\right]$$
1 abajo | coeficiente del modelo
2 arriba | ejercicio nuevo
3 abajo | tiempo sentado nuevo
:::
Aquí $e$ son los minutos de ejercicio y $s$, los que se pasa sentado.

**Depende del punto de partida y del sentido.** Diez minutos son la mitad de 20 y casi nada de 600.

Se informa siempre **desde qué día** se calcula. Lo común es partir del día promedio del grupo.

## Un ejemplo resuelto
Una persona con 20 minutos de ejercicio y 600 sentada. El modelo inventado de un puntaje de salud tiene $\beta=4$.

| Cambio | Ejercicio | Sentada | Puntaje |
|:--|--:|--:|--:|
| Agregar 10 minutos | 30 | 590 | $+1.7$ |
| Quitar 10 minutos | 10 | 610 | $-2.8$ |

:::anota
$$4\left[\n{1}{\ln\frac{30}{590}}-\n{2}{\ln\frac{20}{600}}\right]=4\cdot0.42=1.7$$
1 abajo | día nuevo
2 arriba | día de partida
:::
Con una recta, los dos cambios serían iguales. **Lo que dice la tabla es que conviene cuidar que nadie pierda los pocos minutos que hace.** Eso sale en parte del modelo elegido, y hay que comprobar que los datos también se curvan.

## Problemas
### El doble de ejercicio
Con $\beta=5$, alguien pasa de 30 a 60 minutos. Si se ignora el cambio en el tiempo sentado, ¿cuánto sube el resultado?
:::respuesta 3.47 0.01
Correcto.
:::
:::si 10
Multiplicaste por 2. Se multiplica por el logaritmo de 2.
:::
:::pista
$5\ln(60/30)$.
:::
:::solución
$5\cdot0.693=3.47$.
:::
### Diez minutos de quien ya hace mucho
Con $\beta=4$, alguien pasa de 100 a 110 minutos. Si se ignora el tiempo sentado, ¿cuánto sube?
:::respuesta 0.381 0.002
Correcto. Quien hacía 20 ganaba cuatro veces más con los mismos 10 minutos.
:::
:::si 1.62
Es el cambio de 20 a 30 minutos.
:::
:::pista
$4\ln1.1$.
:::
:::solución
$4\cdot0.0953=0.381$.
:::
### Recomendación a partir del modelo
El modelo usa una encuesta donde cada persona fue medida una vez. ¿Qué se puede decir?
:::opciones
- Que quienes hacen 10 minutos más tienen un puntaje mayor :: Correcto. Son personas distintas, no cambios en una persona.
- Que agregar 10 minutos sube el puntaje en 1.7 :: Haría falta un experimento o ver cambios en las mismas personas.
- Que nadie debe pasar tiempo sentado :: El modelo no se puede usar tan lejos de los datos.
:::
:::pista
¿Alguien cambió su día en los datos?
:::
:::solución
La salud también influye en cuánto ejercicio se hace.
:::

## Cuándo no vale
- **Hay gente con cero minutos.** El logaritmo no existe, y son quienes más interesan: [[cero-partes]].
- **El cambio es grande.** Mover 3 horas sale de lo que se observó.
- **La relación real no se curva así.** Se compara con el modelo en minutos de [[partes-explican]] y con la nube de puntos.

## En R
```r
cambio <- function(m, e = 20, s = 600, b = 4) b * (log((e + m) / (s - m)) - log(e / s))
round(c(cambio(10), cambio(-10)), 1)                      # 1.7 y -2.8
round(c(5 * log(2), 4 * log(110 / 100)), 3)               # 3.466 y 0.381
```

## Para el informe
"A partir del día promedio (20 minutos de ejercicio), 10 minutos más van con 1.7 puntos más de salud, y 10 menos, con 2.8 puntos menos. Son diferencias entre personas."

## Dónde leerlo
El <a href="https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0139984" target="_blank" rel="noreferrer">estudio de Chastin y otros</a> mueve diez minutos entre actividades y encuentra que el sentido importa. En inglés.
