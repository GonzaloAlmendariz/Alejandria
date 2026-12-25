---
en: satellite-based poverty mapping
simbolos: ["r²"]
alias: [mapa de pobreza con satélite, imágenes satelitales, luces nocturnas, satellite imagery poverty, nightlights, predecir pobreza con imágenes, riqueza desde el espacio]
preguntas: ["¿Se puede medir la pobreza desde un satélite?", "¿Reemplaza una imagen a una encuesta?"]
respuesta: "Un modelo aprende de una encuesta qué aspecto tienen los lugares pobres y lo aplica al resto del mapa. Ordena bien lugares, y mide mal los cambios."
formula: |
  $$\text{error típico}=\n{1}{S}\cdot\sqrt{1-\n{2}{r^2}}$$
  1 abajo | cuánto varían los lugares
  2 arriba | parte de esa variación que acierta
  lee | lo que varían los lugares, por la raíz de la parte que el modelo no explica.
figura: satelite
confunde:
  - [areas, "**\"Con satélite ya no hace falta encuestar.\"** Es falso. El modelo aprende de una encuesta, y sin ella no sabe qué es un techo pobre. En la otra ficha se combinan encuesta y modelo en cada distrito. Aquí casi todos los lugares del mapa solo tienen modelo."]
---
## La idea
Una encuesta visita 300 pueblos de 5000. ¿Qué se sabe de los otros 4700? Desde el aire se ven techos, caminos, cultivos y luces.

**Tres pasos:**
1. Se toma la riqueza de los 300 pueblos encuestados.
1. Un modelo aprende qué imágenes van con cada nivel.
1. Se aplica a las imágenes de los 5000.

**Cuánto acierta.** Un trabajo con cerca de 20 000 pueblos de 23 países de África explicó, en países que el modelo no había visto, el **70 %** de la diferencia de riqueza entre pueblos.

**Con los cambios, no.** Al predecir cuánto cambió la riqueza de un pueblo, explicó entre el **15 y el 17 %**. Un pueblo cambia poco en unos años, y ese cambio pequeño se pierde entre los errores.

**El mapa aplana.** Un modelo que no explica todo se queda cerca del promedio. Los más pobres salen menos pobres y los más ricos, menos ricos. Si $r^2=0.70$, lo que predice varía $\sqrt{0.70}=0.84$ de lo que varía en verdad.

## Un ejemplo resuelto
Son datos inventados. La riqueza de los pueblos tiene una desviación de 20 puntos. El modelo explica el 70 %:
:::anota
$$20\cdot\sqrt{1-\n{1}{0.70}}=\n{2}{11}$$
1 arriba | lo que explica
2 abajo | error típico de un pueblo
:::
**Explicar el 70 % suena a mucho, y el error de un pueblo es más de la mitad de la desviación.** Un pueblo con 30 puntos en el mapa puede tener 20 o 40.

**Para qué alcanza.** Para escoger las 500 zonas donde conviene buscar primero, sí. Para decirle a un pueblo concreto que no recibirá ayuda, no.

## Problemas
### Error de un pueblo
La riqueza varía entre pueblos con una desviación de 10 puntos. El modelo explica el 64 % de la variación. ¿Cuál es el error típico?
:::respuesta 6
Correcto.
:::
:::si 3.6
Falta la raíz.
:::
:::si 8
Usaste lo que explica. El error sale de lo que no explica.
:::
:::pista
No explica el 36 %.
:::
:::solución
$$10\cdot\sqrt{0.36}=6$$
:::
### Mapa aplanado
La riqueza varía entre pueblos con una desviación de 10 puntos. El modelo explica el 64 % de la variación. ¿Qué desviación tienen los valores del mapa?
:::respuesta 8
Correcto.
:::
:::si 6.4
Falta la raíz. Lo que se reparte en partes es la varianza.
:::
:::si 10
Sería así si el modelo acertara todo.
:::
:::pista
La varianza del mapa es el 64 % de 100.
:::
:::solución
$$\sqrt{0.64\cdot100}=8$$
Los pueblos extremos del mapa parecen menos extremos de lo que son.
:::
### Evaluación de una carretera
Se construyó una carretera, y el mapa satelital muestra que los pueblos cercanos son hoy más ricos. ¿Qué problema hay?
:::opciones
- El modelo puede usar la carretera para decidir que un pueblo es rico :: Correcto. Aprendió que donde hay caminos hay riqueza. Al ver el camino nuevo sube la nota, aunque nadie gane más.
- Ninguno, la imagen es objetiva :: La imagen, sí. Pasar de la imagen a la riqueza es una suposición.
- Que falta esperar unos años :: El problema seguiría igual.
:::
:::pista
¿Qué mira el modelo para poner la nota?
:::
:::solución
La primera. Para medir el efecto se encuesta a los hogares.
:::

## Cuándo no vale
- **La encuesta de la que aprende es vieja o de otro lugar.** Un techo de calamina no dice lo mismo en la costa que en la puna.
- **Importa quién es pobre dentro del pueblo.** El mapa da un número por pueblo.
- **Se compara a los pobres con los muy pobres.** Casi todo el acierto viene de separar lugares ricos y pobres, y poco de distinguir entre los pobres.
- **La gente sabe cómo se decide.** Si un techo nuevo quita la ayuda, los techos dejan de cambiarse.

## En R
```r
err <- function(S, r2) S * sqrt(1 - r2)
round(c(err(20, .70), err(10, .64), mapa = 10 * sqrt(.64), sqrt(.70)), 2)     # 10.95 6.00 8.00 0.84
```

## Para el informe
:::anota
"El mapa se hizo con {1:imágenes de satélite y una encuesta a 300 pueblos}. Explica {2:el 70 % de la diferencia entre pueblos que no se usaron para entrenarlo}. {3:Sirve para ordenar zonas. No se usa para decidir sobre un pueblo ni para medir cambios}."
1 arriba | las dos fuentes
2 abajo | probado en otros pueblos
3 abajo | el uso permitido
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7244551" target="_blank" rel="noreferrer">Yeh y otros (2020)</a>, abierto y en inglés. El trabajo con 23 países, con lo que acierta y lo que no.
