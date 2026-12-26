---
en: gravity model
simbolos: ["A", "B", "d", "k"]
alias: [modelo gravitacional, ecuación de gravedad, comercio y distancia, flujos entre ciudades, demanda de una ruta, viajes esperados]
preguntas: ["¿Cuántos viajes habrá entre dos ciudades?", "¿Cuánto frena la distancia al comercio?"]
respuesta: "El movimiento entre dos lugares crece con el tamaño de ambos y baja con la distancia. En comercio, 10 % más de distancia va con cerca de 9 % menos."
formula: |
  $$\text{flujo}=\n{1}{k}\cdot\frac{\n{2}{A\cdot B}}{\n{3}{d}}$$
  1 abajo | número que ajusta la escala
  2 arriba | tamaño de los dos lugares
  3 abajo | distancia entre ellos
  lee | el flujo entre dos lugares es una constante por el tamaño de uno, por el tamaño del otro, entre la distancia.
figura: modelo-gravedad
confunde:
  - [origen-destino, "**\"Si hay pocos viajes entre las dos ciudades, no hay interés.\"** Es falso si son chicas o están lejos. La pregunta es si hay menos de lo esperado para su tamaño y distancia."]
---
## La idea
¿Cuántos pasajeros tendrá una ruta nueva? ¿Cuánto comercio traería un puente? Sin historia, se parte de una regularidad que aparece en comercio, viajes, migración y llamadas: **los lugares grandes se atraen y la distancia separa.**

La forma simple divide entre la distancia. ¿Se cumple? Se juntaron 1467 estimaciones de 103 estudios de comercio entre países, y el promedio fue 0.9: **con 10 % más de distancia hay cerca de 9 % menos de comercio.** Casi lo que dice la división.

**Dos usos en un encargo:**

- **Anticipar** lo que tendría una ruta, una tienda o un hospital.
- **Buscar lo que se aparta.** Si entre dos regiones hay la mitad de lo esperado, ahí puede haber una mala carretera, un trámite o un conflicto.

La distancia puede ser en kilómetros, en horas o en soles. *En la sierra las horas dicen mucho más que los kilómetros.*

## Un ejemplo resuelto
Dos ciudades inventadas, de 200 y 50 mil habitantes, a 4 horas. Con otras rutas se ajustó $k=0.8$, para viajes por día.
:::anota
$$\n{1}{0.8}\cdot\frac{\n{2}{200\cdot50}}{\n{3}{4}}=2000$$
1 abajo | sale de rutas que ya existen
2 arriba | en miles de habitantes
3 abajo | horas
:::
**Una carretera nueva la baja a 2.5 horas:** 3200 viajes, un 60 % más. Es un primer número. Al abrir la ruta se cuenta y se corrige.

## Problemas
### Ruta entre dos pueblos
Dos pueblos de 30 y 20 mil habitantes están a 3 horas. En la zona, $k=0.5$ viajes al día. ¿Cuántos viajes diarios se esperan?
:::respuesta 100
Correcto.
:::
:::si 300
Falta dividir entre la distancia.
:::
:::pista
Multiplica los tamaños y divide entre las horas.
:::
:::solución
$0.5\cdot600/3=100$.
:::
### El doble de lejos
Entre dos ciudades hay 900 viajes al día y están a 2 horas. Un derrumbe obliga a un desvío y pasan a 3 horas. ¿Cuántos viajes se esperan?
:::respuesta 600
Correcto.
:::
:::si 450
Eso sería si pasaran a 4 horas.
:::
:::si 1350
Más horas, menos viajes.
:::
:::pista
¿Por cuánto se divide ahora?
:::
:::solución
$900\cdot2/3=600$.
:::
### Menos de lo esperado
Entre dos provincias se esperan 1000 viajes y hay 300. ¿Qué se concluye?
:::opciones
- Algo más las separa y vale la pena averiguarlo :: Correcto. Una carretera mala, idiomas, o que las dos producen lo mismo.
- Que el modelo está mal :: Puede ser. Pero si acierta en las demás rutas, esta es la rara.
- Que falta un bus :: Es una hipótesis entre varias.
:::
:::pista
¿Qué no está en la fórmula?
:::
:::solución
La primera. El modelo sirve de vara. Lo que se aparta dice dónde mirar.
:::

## Cuándo no vale
- **Ajustado en otro contexto.** La $k$ de rutas de costa no vale en la selva.
- **Relación no es causa.** Las carreteras se hacen donde ya había movimiento. Acortar una no siempre trae lo que dice la fórmula.
- **Lugares con un único atractivo.** Un santuario o una frontera mueve gente sin tener habitantes.

## Para el informe
:::anota
"Se esperan {1:unos 3200 viajes al día, entre 2200 y 4500}. {2:Sale de comparar con 14 rutas de la región según tamaño y horas de viaje}."
1 arriba | con un rango: el error es grande
2 abajo | de dónde sale
:::

## Dónde leerlo
- Disdier y Head, <a href="https://blogs.ubc.ca/khead/files/2016/07/meta.pdf" target="_blank" rel="noreferrer">The puzzling persistence of the distance effect on bilateral trade</a>, 2008, en inglés.
