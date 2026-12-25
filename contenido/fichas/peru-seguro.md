---
en: what works, public health insurance
simbolos: ["v", "g", "s"]
alias: [Seguro Integral de Salud, SIS, aseguramiento universal, seguro gratuito, health insurance, gasto en salud]
preguntas: ["¿El SIS bajó el gasto en salud de las familias?", "¿Por qué sube el gasto si el seguro es gratis?"]
respuesta: "El SIS hizo que mucha más gente se atienda. El gasto propio no bajó: con más consultas aparecen medicinas y análisis que se pagan aparte."
formula: |
  $$\text{gasto}=\n{1}{v}\cdot\n{2}{g}\cdot\n{3}{(1-s)}$$
  1 arriba | atenciones al año
  2 abajo | costo de cada una
  3 arriba | parte que no cubre el seguro
  lee | el gasto propio es el número de atenciones, por lo que cuesta cada una, por la parte que el seguro no cubre.
figura: peru-seguro
confunde:
  - [gasto-salud, "**\"Si el gasto propio sube, el seguro fracasó.\"** Es falso. Puede subir porque antes la gente no se atendía. Esa ficha explica cómo se mide ese gasto."]
  - [filtraciones, "Es el método del estudio: comparar a uno y otro lado del corte de pobreza."]
---
## La idea
Quien no tiene seguro muchas veces no gasta en salud, porque no va. **Con el seguro empieza a ir,** y ahí aparecen gastos que antes no existían.

Un estudio miró a 4161 personas de Lima sin empleo formal en 2011. Comparó hogares apenas por debajo y apenas por encima del puntaje de pobreza que da derecho al SIS. Para quienes se afiliaron por estar debajo del corte:

| Resultado | Cambio |
|:--|--:|
| Consulta médica | +51 puntos |
| Medicinas | +53 puntos |
| Análisis | +21 puntos |
| Gasto propio al año | cerca de 1000 soles más |

**El promedio esconde a pocos con mucho.** El aumento del gasto está en los hogares que más gastan. Una explicación es que, ya dentro del sistema, a la persona le encuentran algo y paga lo que el establecimiento no tiene.

Los efectos son grandes y vienen de un grupo chico: cruzar el corte solo subía la afiliación 14 puntos. Por eso cada cifra lleva bastante incertidumbre.

En la cuenta, $v$ son las atenciones, $g$ el costo de cada una y $s$ la parte que cubre el seguro.

## Un ejemplo resuelto
Antes del seguro, una familia se atendía una vez al año y pagaba los 120 soles. Con seguro se atiende 5 veces y le cubren el 70 %. Son cifras inventadas.
:::anota
$$\n{1}{5}\cdot\n{2}{120}\cdot\n{3}{(1-0.70)}=180$$
1 arriba | atenciones con seguro
2 abajo | soles cada una
3 arriba | lo que paga la familia
:::
Paga 180 soles, 60 más que antes. Recibe atenciones por 600 soles. **Está mejor atendida y gasta más.** Las dos cosas van en el informe.

Si solo se reporta el gasto, el programa parece un fracaso. Si solo se reportan las consultas, nadie revisa por qué faltan medicinas.

## Problemas
### Gasto con seguro
Una persona se atiende 6 veces al año. Cada atención cuesta 80 soles y el seguro cubre el 75 %. ¿Cuántos soles paga al año?
:::respuesta 120
Correcto.
:::
:::si 360
Es lo que paga el seguro.
:::
:::si 480
Es el costo total, sin seguro.
:::
:::pista
Paga la cuarta parte.
:::
:::solución
$6\cdot80\cdot0.25=120$.
:::
### Atenciones sin gastar más
Antes una familia pagaba 2 atenciones completas al año. Ahora el seguro cubre el 80 %. ¿Cuántas atenciones puede tener al año sin gastar más que antes?
:::respuesta 10
Correcto. Desde la número once gasta más.
:::
:::si 2.5
Dividiste entre lo que cubre el seguro.
:::
:::si 1.6
Multiplicaste. Con seguro alcanza para más, no para menos.
:::
:::pista
Cada atención le cuesta ahora la quinta parte.
:::
:::solución
$2/0.20=10$.
:::
### Qué medir
Vas a evaluar un seguro de salud y el cliente propone un solo indicador: el gasto propio. ¿Qué agregas?
:::opciones
- Las atenciones y qué se pagó aparte :: Correcto. Así se distingue más uso de peor cobertura.
- La satisfacción con el médico :: Sirve, y no explica por qué cambia el gasto.
- Nada, el gasto lo resume todo :: El gasto puede subir por una razón buena o por una mala.
:::
:::pista
El gasto es atenciones por costo no cubierto.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lejos del corte de pobreza,** o fuera de Lima, el estudio no dice nada.
- **Las reglas cambiaron desde 2011.** Hay más formas de afiliarse al SIS que entonces.
- **No se hallaron cambios claros en la salud.** Se midió con lo que la gente dice y en un solo año.

## Para el informe
:::anota
"El seguro {1:aumentó las atenciones}, y con ellas {2:el gasto en lo que no cubre}. Recomendamos {3:revisar primero la entrega de medicinas y análisis}."
1 arriba | lo que sí logró
2 abajo | por qué sube el gasto
3 abajo | dónde actuar
:::

## Dónde leerlo
- Bernal, Carpio y Klein, <a href="https://epflicht.ulb.uni-bonn.de/download/pdf/153888" target="_blank" rel="noreferrer">versión de trabajo</a>, en inglés. Se publicó en 2017 en Journal of Public Economics. Se leyó la versión de trabajo, salvo el tramo final, y las cifras son de ella.
