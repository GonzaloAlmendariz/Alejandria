---
orden: 8
titulo: La segunda visita
capitulo: 8
fichas: [segunda-visita, no-responde]
linea: "La mitad no abre la puerta, y quienes más gastan abren menos. ¿Qué haces?"
apuesta:
  p: "¿A cuántos soles del valor real quedará tu promedio, en lo típico? Si crees que saldrá por debajo, escribe un número negativo."
  unidad: soles
  min: -100
  rangos: []
---
En esta ciudad, quien gasta mucho casi nunca está en casa. Con una sola visita contesta cerca de la mitad de los hogares.

Tienes varias formas de juntar encuestas. Todas suenan razonables. Elige una y di qué tan lejos te va a dejar.

## Después
Tocar más puertas junta más respuestas, pero del mismo tipo de hogar. La montaña se angosta en el sitio equivocado. Reemplazar por el vecino entrega la muestra completa y en el informe se ve perfecta, aunque conserva la mayor parte del error.

Volver a la misma casa hace menos visitas, junta menos encuestas y se equivoca la mitad, porque trae a quienes faltaban. El tamaño de la muestra no aparece en la fórmula del sesgo: míralo en [[no-responde|cuándo sesga no contestar]].

El modelo es optimista en algo. Supone que cada visita tiene la misma probabilidad de éxito y que nadie rechaza para siempre. En campo la tercera rinde menos.

## Se nota que lo aprendiste cuando
Te dicen que la respuesta fue baja y propones volver a visitar, no agrandar la muestra.

## Gemelo
### Los que no están
Responde el 60 %, con un promedio de 20. Los que no responden promedian 30. ¿Por cuánto te equivocas? Escribe negativo si quedas por debajo.
:::respuesta -4
Sí. Y si duplicas la muestra, sigues 4 por debajo.
:::
:::si 4
La cuenta está bien. El signo no: quienes responden gastan menos.
:::
:::si -10
Esa es la distancia entre los dos grupos. Multiplícala por la parte que no responde.
:::
:::pista
El promedio real mezcla los dos grupos: 60 % y 40 %.
:::
:::solución
El real es $0.6\times20+0.4\times30=24$. Tu promedio dice 20: quedas 4 por debajo.
:::
