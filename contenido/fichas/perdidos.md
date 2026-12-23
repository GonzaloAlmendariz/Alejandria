---
en: attrition
simbolos: []
alias: [atrición, deserción del estudio, pérdida de casos, casos perdidos, pérdida de seguimiento, cotas, bounds]
preguntas: ["Perdí a parte de la gente en la segunda encuesta, ¿qué hago?", "¿Cuánta pérdida es demasiada?"]
respuesta: "Son quienes estaban al inicio y no al final. Importa quiénes se fueron de cada grupo, y no solo cuántos."
figura: perdidos
confunde:
  - [no-responde, "Allí faltan desde el principio. Aquí entraron al sorteo y se fueron después."]
---
## La idea
Un sorteo forma dos grupos comparables. Si después se va gente, los que quedan pueden ya no serlo. Si del grupo con programa se van los que peor iban, su promedio sube solo, sin que el programa haya hecho nada.

Perder al 10 % de cada lado al azar cuesta un poco de precisión. Perder al 5 % de un solo lado, y justo a los peores, puede inventar un efecto.

**Tres revisiones.** ¿Se fue la misma parte de cada grupo? ¿Se parecen, en lo que mediste al inicio, los que se fueron de cada lado? ¿Cambia la conclusión si supones lo peor?

**Suponer lo peor** se puede hacer con cuentas cuando el resultado es sí o no. Primero imagina que todos los perdidos del grupo con programa salieron mal y todos los del control, bien. Después, al revés. El efecto real en los sorteados está entre esos dos números.

## Un ejemplo resuelto
Se sortean 100 personas para un curso y 100 para el control. Al final encuentras a 80 y a 90. Trabajan 48 y 45.

**Con los que quedan:** $48/80-45/90=60-50=10$ puntos.

**El peor caso:** los 20 perdidos del curso no trabajan y los 10 del control sí:
$$\frac{48}{100}-\frac{45+10}{100}=-7\text{ puntos}$$
**El mejor:** $\dfrac{48+20}{100}-\dfrac{45}{100}=23$ puntos.

Entre −7 y 23. Con estas pérdidas no se puede asegurar ni siquiera que ayudó, aunque el 10 se vea bien.

## Problemas
### El peor caso
De 200 con programa encuentras a 180, y 90 terminaron la escuela. De 200 sin él encuentras a 190, y 76 terminaron. En el peor caso para el programa, ¿de cuántos puntos es la diferencia?
:::respuesta 2
Correcto. Aun en el peor caso queda 2 puntos a favor.
:::
:::si 10
Esa es la diferencia con los que encontraste.
:::
:::si 17
Ese es el mejor caso.
:::
:::pista
Los 20 perdidos con programa no terminaron. Los 10 sin él, sí.
:::
:::solución
$\tfrac{90}{200}-\tfrac{76+10}{200}=45-43=2$ puntos.
:::
### La misma cantidad de cada lado
Se fue el 15 % de cada grupo. ¿Ya no hay problema?
:::opciones
- Puede haberlo, si son personas distintas en cada grupo :: Correcto. Del curso se pudieron ir los que consiguieron trabajo, y del control, los que se desanimaron.
- No hay problema, la pérdida es pareja :: La cantidad es igual. Quiénes se fueron puede ser muy distinto.
- Siempre lo hay, y el estudio se descarta :: Hay que revisar quiénes son y cuánto cambia la conclusión. No se descarta sin mirar.
:::
:::pista
¿Por qué se iría alguien de cada grupo?
:::
:::solución
Que los porcentajes coincidan es buena señal, y no alcanza. Compara a los que se fueron con lo que sabías de ellos al inicio.
:::

## Cuándo no vale
- **Las cotas del peor caso suelen ser muy anchas.** Hay otras más angostas, como las de Lee, que piden suponer que el programa solo empuja la pérdida hacia un lado.
- **Ponderar por lo que mediste al inicio** ayuda solo si eso explica por qué se fueron.

## Para el informe
"Se volvió a encuestar al 80 % del grupo con programa y al 90 % del control. En el peor caso, el efecto sería de −7 puntos."

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 9, sobre el desgaste de la muestra.
