---
en: what works, relocation housing
simbolos: ["n", "a"]
alias: [vivienda social, reubicación, Techo Propio, mudar a familias de un barrio, housing lottery, viviendas abandonadas]
preguntas: ["¿Sirve dar una casa nueva lejos del centro?", "¿Cuántas viviendas entregadas siguen ocupadas?"]
respuesta: "En una ciudad de la India se sortearon casas mejores en las afueras. Catorce años después, solo un tercio de los ganadores vivía ahí, y no ganaban más."
formula: |
  $$\text{siguen ahí}=1-\n{1}{n}-\n{2}{a}$$
  1 arriba | parte que nunca se mudó
  2 abajo | parte que se mudó y se fue
  lee | la parte que sigue en su casa es uno, menos la que nunca se mudó, menos la que se mudó y después se fue.
figura: politica-vivienda
confunde:
  - [funciona-titulos, "**\"Una casa propia siempre mejora la vida de la familia.\"** Es falso. Depende de dónde está. Allí la familia recibe el título del lugar donde ya vive."]
  - [despues-proyecto, "Esa revisa qué queda después de un proyecto, en general."]
---
## La idea
Una casa no es solo paredes. **Es también a cuánto queda el trabajo y quién vive al lado.**

En una ciudad de la India se sorteó entre familias de barrios pobres el derecho a una vivienda mejor, en las afueras. Catorce años después se comparó a quienes ganaron con quienes no:

- El **34 %** de los ganadores nunca se mudó.
- Otro **32 %** se mudó y después se fue.
- El ingreso de la familia y la educación de los hijos eran iguales que los de quienes no ganaron.
- Los ganadores estaban más lejos de sus parientes y tenían menos a quién pedir ayuda en un apuro.

**Rechazar la casa también es un dato.** Dos de cada tres terminaron viviendo en otro lado.

En la cuenta, $n$ es la parte que nunca se mudó y $a$ la que se mudó y se fue.

## Un ejemplo resuelto
Con las cifras del estudio:
:::anota
$$1-\n{1}{0.34}-\n{2}{0.32}=\n{3}{0.34}$$
1 arriba | nunca se mudó
2 abajo | se mudó y se fue
3 arriba | uno de cada tres
:::
Si cada vivienda cuesta 60 000 soles, cifra inventada, cada una que sigue ocupada por su ganador costó unos 176 000.

**El informe de obra dice "100 % entregadas".** La pregunta de evaluación es cuántas siguen habitadas, y por qué se fueron las demás.

## Problemas
### Siguen ahí
De 500 viviendas entregadas, el 20 % nunca se ocupó y el 30 % se desocupó después. ¿Cuántas siguen ocupadas por sus ganadores?
:::respuesta 250
Correcto.
:::
:::si 400
Descontaste solo las que nunca se ocuparon.
:::
:::si 280
El 30 % es de todas, no de las que se ocuparon.
:::
:::pista
Queda el 50 %.
:::
:::solución
$500\cdot(1-0.20-0.30)=250$.
:::
### Costo de vivir lejos
Una casa nueva ahorra 150 soles de alquiler al mes. Queda lejos: son 24 días de trabajo con 8 soles más de pasaje al día. ¿Cuántos soles **pierde** la familia cada mes?
:::respuesta 42
Correcto. Y falta contar las horas de viaje.
:::
:::si 192
Es el gasto en pasajes, sin restar el alquiler que se ahorra.
:::
:::si 342
Sumaste el ahorro como si fuera gasto.
:::
:::pista
Pasajes menos alquiler.
:::
:::solución
$24\cdot8-150=42$.
:::
### Antes de construir
Un gobierno regional quiere reubicar a 300 familias a 18 kilómetros. ¿Qué averiguas primero?
:::opciones
- Dónde trabajan, cuánto gastarían en pasajes y cuántas se mudarían de verdad :: Correcto. Son costos que la casa nueva no muestra.
- Si les gusta el diseño de la casa :: Importa menos que la distancia.
- Cuántas firman la lista de inscritos :: Firmar no cuesta nada. Mudarse sí.
:::
:::pista
¿Qué pierde quien se muda?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el lugar actual es peligroso,** por derrumbes o inundaciones, la comparación es otra: mudarse salva vidas.
- **Con buen transporte y trabajo cerca,** la distancia pesa menos.
- **Si se muda un barrio entero junto,** se conservan los vecinos. En el sorteo se mudaron familias sueltas.

## Para el informe
:::anota
"{1:Proponemos medir la ocupación al año y a los tres años}, no solo la entrega. En un caso de la India {2:solo un tercio se quedó}, así que {3:revisaremos distancia al trabajo y a los parientes}."
1 arriba | el indicador
2 abajo | por qué importa
3 abajo | qué revisar antes
:::

## Dónde leerlo
- Barnhardt, Field y Pande, <a href="https://nber.org/papers/w21419" target="_blank" rel="noreferrer">Moving to Opportunity or Isolation?</a>, en inglés. Se leyó el resumen. El resumen no dice por qué se fue cada familia.
