---
en: shift-share decomposition
simbolos: []
alias: [descomposición de la productividad, shift-share, cambio estructural, productividad laboral, productividad dentro y entre sectores, reasignación del empleo]
preguntas: ["Ningún sector mejoró y el promedio subió. ¿Cómo?", "¿La productividad subió por mejorar o por cambiar de sector?"]
respuesta: "Un promedio sube porque cada parte mejora o porque la gente se mueve a las partes mejores. Se separan las dos y casi siempre piden políticas distintas."
figura: productividad-sectores
confunde:
  - [kitagawa, "Es la misma cuenta para comparar dos poblaciones. Aquí se comparan dos años."]
  - [aporte-crecimiento, "Allí se reparte el crecimiento de un total. Aquí, el de un promedio, que cambia también con la composición."]
---
## La idea
La productividad laboral es lo producido entre las personas que trabajan. La de un país es el promedio de la de sus sectores, con el empleo como peso. Puede subir por dos caminos:

- **Dentro:** cada trabajador produce más en su sector.
- **Entre:** los trabajadores pasan a sectores que producen más por persona.
:::anota
$$\Delta P=\n{1}{\sum s_i\,\Delta p_i}+\n{2}{\sum\Delta s_i\,p_i}+\n{3}{\sum\Delta s_i\,\Delta p_i}$$
1 abajo | dentro, con el empleo inicial
2 abajo | entre, con la productividad inicial
3 arriba | las dos a la vez
:::

Aquí $s_i$ es la parte del empleo y $p_i$, la productividad, las dos al inicio.

**El tercer término** es negativo cuando la gente sale justo de los sectores que mejoran. Es lo que pasa a menudo con la agricultura: mejora porque se queda con menos gente.

**La misma cuenta sirve para** la nota promedio de una red de escuelas, la espera promedio de varios hospitales o el gasto promedio por cliente.

## Un ejemplo resuelto
Dos sectores inventados. La productividad está en miles de soles por trabajador.

| | Empleo, antes | Después | Productividad, antes | Después |
|:--|--:|--:|--:|--:|
| Agricultura | 50 % | 40 % | 10 | 12 |
| Servicios | 50 % | 60 % | 30 | 30 |

El promedio pasa de 20 a 22.8.

- **Dentro:** $0.5\cdot2=1.0$
- **Entre:** $-0.1\cdot10+0.1\cdot30=2.0$
- **Las dos a la vez:** $-0.1\cdot2=-0.2$
:::anota
$$\n{1}{1.0}+\n{2}{2.0}-0.2=2.8$$
1 arriba | la agricultura mejoró
2 abajo | la gente cambió de sector
:::

**Siete décimos del aumento vienen de que la gente se movió.** Los servicios no mejoraron nada. Si el traslado se detiene, el crecimiento también.

## Problemas
### Mejora dentro de un sector
La manufactura tiene el 30 % del empleo y su productividad subió 5 mil soles. Los demás sectores no cambiaron y el empleo tampoco. ¿Cuánto subió el promedio, en miles de soles?
:::respuesta 1.5 0.005 mil soles
Correcto.
:::
:::si 5
Solo mejoró el 30 % de los trabajadores.
:::
:::pista
$0.30\cdot5$.
:::
:::solución
$1.5$ mil soles por trabajador, en el promedio del país.
:::
### Traslado de trabajadores
El 10 % de los trabajadores pasa de un sector con productividad de 8 a otro con 20. Ningún sector cambia. ¿Cuánto sube el promedio?
:::respuesta 1.2 0.005
Correcto.
:::
:::si 12
Ganan 12 los que se mueven, y son uno de cada diez.
:::
:::pista
$0.10\cdot(20-8)$.
:::
:::solución
$1.2$. Supone que quienes llegan producen lo mismo que los que ya estaban. Es mucho suponer.
:::
### Promedio que baja
En una red de colegios, cada colegio mejoró su nota y el promedio de la red bajó. ¿Qué pasó?
:::opciones
- Crecieron más los colegios con notas bajas :: Correcto. El efecto entre colegios fue negativo y mayor que la mejora.
- Hay un error, porque un promedio no puede bajar si todos suben :: Puede, si cambian los pesos.
- La prueba fue más difícil :: Entonces no habrían mejorado todos.
:::
:::pista
¿Qué cambió además de las notas?
:::
:::solución
Si la red abrió vacantes donde más falta hacían, es una buena noticia que el promedio cuenta como mala.
:::

## Cuándo no vale
- **Es una cuenta, no una causa.** Que alguien se mude a servicios no prueba que allí produzca como el promedio.
- **Depende de cuántos sectores se usen.** Con más detalle, parte de lo que parecía "dentro" pasa a ser "entre".
- **Con el año final como base** salen otros números. Se dice cuál se usó.

## En R
```r
s0 <- c(.5, .5); s1 <- c(.4, .6); p0 <- c(10, 30); p1 <- c(12, 30)
c(dentro = sum(s0 * (p1 - p0)), entre = sum((s1 - s0) * p0),
  ambos = sum((s1 - s0) * (p1 - p0)), total = sum(s1 * p1 - s0 * p0))   # 1, 2, -0.2 y 2.8
```

## Para el informe
"La productividad subió 2.8 mil soles por trabajador. Dos mil se deben a que el empleo pasó de la agricultura a los servicios. Dentro de los servicios no hubo mejora."

## Dónde leerlo
Una entrada del <a href="https://blogs.worldbank.org/developmenttalk/how-important-sectoral-reallocation-catch-productivity" target="_blank" rel="noreferrer">blog del Banco Mundial</a> usa esta separación en 91 países. En inglés.
