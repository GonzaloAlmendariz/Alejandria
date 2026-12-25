---
en: substitution, field replacement
simbolos: []
alias: [reemplazos, sustitución, suplentes, titular y reemplazo, vivienda de reserva, cambiar de casa, reemplazo 1, substitution]
preguntas: ["¿Puedo reemplazar a quien no contesta?", "¿Los reemplazos arreglan la falta de respuesta?", "¿Cómo se hacen bien los reemplazos?"]
respuesta: "Es entrevistar a otra vivienda cuando la sorteada no contesta. Recupera el número de entrevistas y deja el mismo sesgo, porque entra quien sí contesta."
formula: |
  $$\text{sesgo}=\n{1}{(1-r)}\,(\n{2}{\bar Y_r}-\n{3}{\bar Y_{nr}})$$
  1 abajo | la parte de los sorteados que no contestó
  2 arriba | promedio de quienes contestan, titulares y reemplazos
  3 abajo | promedio de quienes no contestan
  lee | es el mismo error que sin reemplazos, si el reemplazo se parece a los que contestan.
figura: reemplazos
confunde:
  - [segunda-visita, "**\"Reemplazo al que no abre y así no hay falta de respuesta.\"** Es falso: se cambia a alguien que no contesta por alguien que sí. La segunda visita hace lo contrario: gasta en una parte de los que faltan para saber cómo son."]
---
## La idea
La casa titular no contesta y se pasa a otra. La base llega a 1000 entrevistas y parece completa. Pero **el reemplazo es alguien que sí contesta**, igual que los otros que contestaron. Quienes no abren siguen sin estar, y ahora ni se nota.

Hay tres consecuencias:

1. **El sesgo queda igual,** y se deja de ver.
1. **El margen se angosta,** porque hay más entrevistas. El número equivocado parece más seguro.
1. **Se insiste menos.** Si pasar a la casa de al lado es fácil, nadie vuelve a la primera.

**A veces ayudan.** Si el reemplazo se elige de antemano dentro del mismo barrio y del mismo tamaño de hogar, funciona como un ajuste por esas variables. En una encuesta de salud de Bélgica cada hogar tenía tres suplentes parecidos. Contestó el 56 % de las personas de los hogares titulares, y los suplentes dieron resultados de salud casi iguales. El mismo estudio avisa que no pudo comparar con quienes nunca contestaron.

| Manera de elegir | Qué pasa |
|:--|:--|
| El encuestador busca otra casa | Entra quien está a la mano. No hay probabilidad |
| La casa de al lado | Algo mejor. Sigue entrando quien está en casa |
| Lista de reserva sorteada, con permiso del supervisor | La única que se puede defender |

La otra opción es **no reemplazar**: llevar desde el inicio [[tamano-campo|más viviendas]] y corregir con pesos. Es lo que piden las encuestas DHS.

## Un ejemplo resuelto
Se sortean 1000 casas. Contestan 600 y el 40 % usa el servicio. De los 400 que no contestan lo usa el 55 %. Se consiguen 400 reemplazos, que contestan como los primeros: 40 %.
:::anota
$$\text{Real: }\n{1}{0.6\cdot40+0.4\cdot55}=46\,\%\qquad\text{Encuesta: }\n{2}{40\,\%}$$
1 abajo | los 1000 sorteados
2 arriba | con o sin reemplazos
:::

Sin reemplazos el margen sería ±3.9 y el valor real ya quedaba fuera. Con ellos es ±3.0: **más angosto, alrededor del mismo número equivocado**.

## Problemas
### Tasa con reservas
Había 500 titulares y contestaron 300. Para completar 500 entrevistas se abrieron 350 viviendas de reserva. ¿Cuál fue la tasa de respuesta, en %?
:::respuesta 58.8 %
Correcto.
:::
:::si 100
Llegar a 500 entrevistas es cumplir la meta. Faltan todas las puertas que no contestaron.
:::
:::si 60
Esa es solo la de los titulares. Las reservas también se tocaron.
:::
:::pista
¿Cuántas viviendas se intentaron en total?
:::
:::solución
$$\frac{500}{500+350}=0.588$$
Conviene informar las dos: 60 % entre titulares y 58.8 % en total.
:::
### Casa sin nadie
Martes, 3 de la tarde. Nadie abre en la casa titular. ¿Qué corresponde?
:::opciones
- Volver otro día y a otra hora antes de pensar en un reemplazo :: Correcto. A esa hora falta quien trabaja, y es justo a quien la encuesta tiende a perder.
- Pasar a la primera reserva, que ya está sorteada :: La reserva se usa cuando se agotaron las visitas. Si no, entra siempre quien está en casa un martes a las 3.
- Preguntar a los vecinos y llenar lo que sepan :: Los vecinos sirven para saber a qué hora volver, no para contestar por otros.
:::
:::pista
¿Quién no está en casa un martes a las 3?
:::
:::solución
La primera. Lo usual es de tres a cuatro visitas, con al menos una de noche o en fin de semana.
:::

## Cuándo no vale
- **Si quien no contesta es igual a quien contesta,** no hay sesgo con reemplazos ni sin ellos. Es un supuesto y conviene decirlo.
- **Una vivienda que no servía** (vacía, negocio) sí se puede cambiar por otra sorteada: no había a quién entrevistar.
- **Con colegios o empresas** hay pocas unidades grandes, y perder una pesa mucho. Ahí se sortea el reemplazo desde el inicio, en el mismo estrato.

## Para el informe
:::anota
"El {1:22 % de las entrevistas corresponde a viviendas de reemplazo}, sorteadas de antemano en la misma manzana y usadas {2:después de tres visitas a la titular}."
1 arriba | cuántas fueron
2 abajo | cuándo se autorizaba el cambio
:::

## Dónde leerlo
- @lohr(8.1) explica por qué agregar entrevistas no corrige la falta de respuesta.
- <a href="https://documentserver.uhasselt.be/bitstream/1942/25777/2/Substitution_manuscript_revised_clean.pdf" target="_blank" rel="noreferrer">Demarest y otros (2017)</a>, abierto y en inglés, es el estudio de Bélgica.
