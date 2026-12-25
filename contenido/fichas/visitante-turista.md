---
en: visitor, tourist, same-day visitor, usual environment
simbolos: []
alias: [turista, excursionista, visitante, entorno habitual, viajero, definición de turista, usual environment, same-day visitor]
preguntas: ["¿Quién cuenta como turista?", "¿Un viaje de trabajo es turismo?"]
respuesta: "Turista es quien duerme al menos una noche fuera de los lugares donde hace su vida, por menos de un año y sin que le pague un empleador de allí."
formula: |
  $$V=\n{1}{T}+\n{2}{E}$$
  1 arriba | duermen al menos una noche
  2 abajo | van y vuelven el mismo día
  lee | los visitantes son los turistas más los excursionistas.
figura: visitante-turista
confunde:
  - [estadia-visitantes, "**\"Bajaron 1000 personas en el terminal: llegaron 1000 turistas.\"** Es falso: ahí vienen vecinos que vuelven y gente que trabaja. En la otra ficha se mide cuánto se quedan los que ya se sabe que son visitantes."]
---
## La idea
Una municipalidad quiere saber cuántos turistas recibe. Lo primero es **ponerse de acuerdo en la palabra.** Naciones Unidas publicó unas recomendaciones que sirven de referencia a los países, y se resumen en cuatro preguntas:

1. **¿Está fuera de su entorno habitual?** Es la zona donde la persona hace su vida: casa, trabajo, estudio y los lugares a los que va seguido. Quien viaja 40 kilómetros cada día para trabajar no es visitante.
1. **¿Se quedará menos de un año?** Si no, se está mudando.
1. **¿Le paga un empleador de ese lugar?** Quien va a cosechar por un sueldo no es visitante. Quien va a una reunión de su empresa sí.
1. **¿Duerme ahí?** Si duerme es **turista.** Si no, **excursionista.**

**El motivo puede ser cualquiera:** vacaciones, familia, salud, estudios, negocios, religión. En el Perú, visitar a la familia en las fiestas del pueblo es turismo.

**"Seguido" hay que definirlo.** Por ejemplo, más de una vez por semana. La regla se escribe en la ficha técnica. Una casa de campo a la que se va cada mes se cuenta aparte.

## Un ejemplo resuelto
Son datos inventados. Un sábado bajan 1000 personas en un terminal, y se pregunta a todas:

| | Personas |
|---|--:|
| Viven en la ciudad y regresan | 400 |
| Vienen a trabajar o estudiar, como siempre | 220 |
| Contratadas por una empresa de la ciudad | 30 |
| Visitantes que duermen | 210 |
| Visitantes que vuelven hoy | 140 |

:::anota
$$\n{1}{210}+\n{2}{140}=350$$
1 arriba | turistas
2 abajo | excursionistas
:::
**De 1000 pasajeros, 350 son visitantes y 210, turistas.** El titular "llegaron mil turistas" multiplica casi por cinco.

**Y no gastan igual.** El turista paga cama y tres comidas. Por eso los dos grupos se reportan separados.

## Problemas
### Visitantes en un terminal
De 800 pasajeros, 320 viven en la ciudad y 160 vienen cada día a trabajar. De los demás, 200 se quedan a dormir. ¿Cuántos son excursionistas?
:::respuesta 120
Correcto.
:::
:::si 320
Esos son todos los visitantes. Faltan quitar los que duermen.
:::
:::si 280
Contaste como excursionistas a los que vienen a trabajar cada día.
:::
:::pista
$800-320-160-200$.
:::
:::solución
$$800-320-160=320,\qquad320-200=120$$
:::
### Gasto promedio de un visitante
Un turista gasta en promedio 300 soles y un excursionista, 60. En una ciudad, el 25 % de los visitantes son turistas. ¿Cuánto gasta un visitante, en promedio?
:::respuesta 120 soles
Correcto.
:::
:::si 180
Promediaste 300 y 60 como si hubiera la misma cantidad de cada uno.
:::
:::si 75
Falta sumar lo que gastan los excursionistas.
:::
:::pista
$0.25\cdot300+0.75\cdot60$.
:::
:::solución
$$75+45=120$$
:::
### Quién es turista
¿Cuál de estas personas es turista en Ayacucho?
:::opciones
- Alguien que vive en otra región y va a pasar Semana Santa donde sus tíos, cuatro noches :: Correcto. Dormir en casa de familia también es turismo.
- Una ingeniera contratada por seis meses por una constructora de Ayacucho :: Le paga un empleador del lugar.
- Un comerciante de Huanta que va a Ayacucho tres veces por semana :: Ayacucho es parte de su entorno habitual.
:::
:::pista
Aplica las cuatro preguntas.
:::
:::solución
La primera. Una encuesta hecha solo en hoteles no la encontraría.
:::

## Cuándo no vale
- **Contar solo en hoteles.** Quien duerme donde la familia no aparece, y puede ser mucha gente.
- **Comparar con otra fuente sin ver su definición.** Una entrada a un museo cuenta visitas, incluidas las de vecinos.
- **Personas que se mueven por necesidad.** Migrantes y refugiados no son turistas aunque duerman menos de un año.

## En R
```r
p <- c(residentes = 400, habitual = 220, contratados = 30, turistas = 210, excursionistas = 140)
sum(p[c("turistas", "excursionistas")])               # 350
round(100 * p["turistas"] / sum(p[4:5]))              # 60
```

## Para el informe
:::anota
"Se considera {1:visitante a quien sale de su entorno habitual por menos de un año y sin un empleo pagado en la ciudad}. {2:Del total, 60 % durmió al menos una noche}. {3:No incluye a quien va más de una vez por semana}."
1 arriba | la definición, antes que la cifra
2 abajo | turistas y excursionistas, separados
3 abajo | la regla que se eligió
:::

## Dónde leerlo
- <a href="https://unstats.un.org/unsd/tradeserv/IRTS%202008%20edited%20whitecover.pdf" target="_blank" rel="noreferrer">Naciones Unidas, recomendaciones para estadísticas de turismo, 2008</a>, abierto, en inglés. El capítulo 2 define visitante, turista y entorno habitual.
