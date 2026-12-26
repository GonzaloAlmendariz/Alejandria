---
en: electoral threshold, small percentages near a cutoff
simbolos: []
alias: [umbral electoral, barrera electoral, 5 por ciento de votos válidos, partido que pasa la valla, electoral threshold]
preguntas: ["¿Cómo sé si un partido pasará la valla?", "¿El 4 % de una encuesta alcanza para la valla de 5 %?"]
respuesta: "Es el mínimo de votos que un partido necesita para recibir escaños. Se compara con sus votos válidos en la encuesta y con el margen de una cifra chica."
formula: |
  $$z=\frac{\n{1}{\hat p}-c}{\n{2}{\sqrt{\hat p(1-\hat p)/n_v}}}$$
  1 arriba | parte de los votos válidos
  2 abajo | con los que eligieron a alguien
  lee | la distancia a la valla es la parte de los válidos menos la valla, entre su error estándar.
figura: valla-electoral
confunde:
  - [voto-valido, "**\"Sacó 4 % en la encuesta, no pasa.\"** Es falso si ese 4 es sobre todos los entrevistados. En la otra ficha se explica el paso a votos válidos. Aquí se agrega cuánta seguridad hay cuando se está cerca del mínimo."]
---
## La idea
En el Perú, para entrar al reparto de escaños de 2026 un partido debía cumplir **dos condiciones a la vez** en cada cámara:

| | Diputados, 130 | Senado, 60 |
|:--|--:|--:|
| Parte de los votos válidos del país | 5 % | 5 % |
| Escaños que habría ganado | 7 | 3 |

**En las encuestas hay muchos partidos cerca del 5 %,** y ahí se cometen tres errores:

1. **Comparar con la base equivocada.** La valla es sobre votos válidos. La encuesta suele dar el porcentaje de todos los entrevistados.
1. **Usar el margen de la ficha técnica.** El ±2.8 es para un porcentaje cercano a 50. Para uno de 5, con la misma gente, es la mitad o menos.
1. **Decir "pasa" o "no pasa".** Cerca del límite, lo honesto es una probabilidad.

**El porcentaje chico tiene menos margen, pero ese margen importa más.** Un punto y medio sobre 50 no cambia nada. Sobre 5, decide si hay bancada.

## Un ejemplo resuelto
Son datos inventados. De 1200 entrevistados, 48 eligen al partido C: 4 %. El 30 % vota en blanco, nulo o no sabe, así que 840 eligen a alguien.

:::anota
$$\hat p=\frac{48}{\n{1}{840}}=5.7\,\%\qquad\frac{5.71-\n{2}{5}}{0.80}=0.89$$
1 abajo | los que eligieron a alguien
2 abajo | la valla
:::
El error estándar es $\sqrt{0.0571\cdot0.9429/840}=0.80$ puntos.

**Un 4 % que parecía quedarse fuera está por encima.** A 0.89 le corresponde 81 % de probabilidad de pasar, si los demás votan como quienes ya eligieron.

**El intervalo va de 4.1 a 7.3 %.** Con esta encuesta no se puede asegurar.

**Falta la otra condición.** Un partido con el 5.7 % repartido por todo el país puede no juntar siete diputados. Eso se ve por región.

## Problemas
### Paso a votos válidos
Un partido tiene 3 % de los entrevistados. El 40 % vota en blanco, nulo o no sabe. ¿Qué porcentaje de los válidos es?
:::respuesta 5
Correcto. Está justo en la valla.
:::
:::si 7.5
Dividiste entre el 40 % que no elige. Va entre el 60 que sí.
:::
:::si 1.8
Multiplicaste por 0.6. Al quitar gente de abajo, el porcentaje sube.
:::
:::pista
$3/60$.
:::
:::solución
$$\frac{3}{60}=5\,\%$$
:::
### Margen de un porcentaje chico
De 900 que eligieron a alguien, 63 eligen a un partido: 7 %. ¿De cuántos puntos es el margen de 95 %?
:::respuesta 1.67 0.02
Correcto. El intervalo va de 5.3 a 8.7: supera la valla.
:::
:::si 3.27
Usaste 50 %. Para 7 % el margen es casi la mitad.
:::
:::si 0.85
Ese es el error estándar. Falta multiplicar por 1.96.
:::
:::pista
$1.96\sqrt{0.07\cdot0.93/900}$.
:::
:::solución
$$1.96\cdot0.85=1.67$$
:::
### Partido con votos en una región
Un partido tiene 6 % de los válidos del país, casi todo en una región que elige 5 diputados. ¿Qué se dice?
:::opciones
- Que pasa los votos y le faltaría el número de diputados :: Correcto. Aun ganando los 5, no llega a 7.
- Que pasa, porque tiene más de 5 % :: Son dos condiciones a la vez.
- Que no pasa, porque sus votos están en un solo lugar :: El lugar no importa para el porcentaje. Lo que falta son escaños.
:::
:::pista
¿Cuántos diputados podría ganar como máximo?
:::
:::solución
La primera. Le faltan dos en otras regiones.
:::

## Cuándo no vale
- **Las reglas cambian.** Las de la tabla son las que el Jurado Nacional de Elecciones aplicó en 2026. Se revisan en cada elección.
- **La gente vota mirando la valla.** Quien cree que su partido no pasará puede cambiarse al final, y la encuesta no lo ve.
- **Muy pocas menciones.** Con menos de 10 o 15 personas que lo eligen, se usa el [[wilson|intervalo de Wilson]].
- **El error real es mayor.** Lo de aquí es solo el azar, con una muestra simple.

## En R
```r
p <- 48 / 840; e <- sqrt(p * (1 - p) / 840); z <- (p - 0.05) / e
round(c(100 * p, 100 * e, z, 100 * pnorm(z)), 2)               # 5.71 0.80 0.89 81.4
round(100 * (p + c(-1.96, 1.96) * e), 1)                       # 4.1 y 7.3
```

## Para el informe
:::anota
"{1:El partido C tiene 5.7 % de los votos válidos}, {2:entre 4.1 y 7.3}. {3:Es más probable que pase el porcentaje a que no}, y le faltaría asegurar siete diputados."
1 arriba | con la base correcta
2 abajo | su margen
3 abajo | sin decir "pasa"
:::

## Dónde leerlo
- <a href="https://elperuano.pe/noticia/293108-elecciones-2026-asi-se-aplicara-valla-electoral-para-distribucion-de-escanos-en-congreso" target="_blank" rel="noreferrer">El Peruano, cómo se aplicó la valla en 2026</a>, abierto. Las dos condiciones en cada cámara.
