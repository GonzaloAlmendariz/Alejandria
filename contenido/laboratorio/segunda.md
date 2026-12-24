---
orden: 10
titulo: Estrategias ante la falta de respuesta
capitulo: 8
fichas: [segunda-visita, no-responde]
antes: no-responde
linea: "La mitad de los hogares no responde, y quienes más gastan responden menos."
apuesta:
  p: "¿A cuántos soles del valor real quedará el promedio, por lo general? Si crees que quedará por debajo, escribe un número negativo."
  unidad: soles
  min: -100
  rangos:
    - [0, 0, "El promedio no queda centrado en el valor real, porque los hogares que no abren gastan más que los que abren."]
    - [3.6, 4, "El tamaño es correcto y el signo es el contrario. Responden más los hogares que gastan menos.", una]
segunda:
  - [[3], "Ahora son 200 puertas, con hasta tres visitas en cada una."]
  - [[0], "Ahora son 400 puertas, con una sola visita en cada una."]
---
En esta ciudad, quien gasta mucho casi nunca está en casa. Con una sola visita contesta cerca de la mitad de los hogares.

Hay varias estrategias para conseguir más respuestas. Elige una y calcula a qué distancia del valor real quedará el promedio.

## Después
Visitar más hogares da más respuestas del mismo tipo de hogar. La montaña se angosta alrededor de un valor equivocado. Reemplazar por el vecino completa la muestra y conserva la mayor parte del error.

Volver a la misma casa requiere menos visitas, da menos entrevistas y se equivoca la mitad, porque incluye a quienes faltaban. El tamaño de la muestra no aparece en la fórmula del sesgo, que está en [[no-responde|sesgo por falta de respuesta]].

El modelo supone que cada visita tiene la misma probabilidad de éxito y que nadie rechaza de forma definitiva. En campo, la tercera visita suele dar menos respuestas.

## Señal de aprendizaje
Ante una tasa de respuesta baja, propones volver a visitar antes que ampliar la muestra.

## Gemelo
### Sesgo por falta de respuesta
Responde el 60 %, con un promedio de 20. Los que no responden promedian 30. ¿Cuál es el error del promedio? Escribe un número negativo si queda por debajo.
:::respuesta -4
Sí. Con el doble de muestra, el promedio sigue 4 por debajo.
:::
:::si 4
El cálculo está bien y el signo no: quienes responden gastan menos.
:::
:::si -10
Esa es la distancia entre los dos grupos. Multiplícala por la parte que no responde.
:::
:::pista
El promedio real mezcla los dos grupos: 60 % y 40 %.
:::
:::solución
El real es $0.6\times20+0.4\times30=24$. El promedio observado es 20 y queda 4 por debajo.
:::
