---
en: sensitivity analysis, tornado chart
simbolos: []
alias: [análisis de sensibilidad, gráfico de tornado, tornado, supuesto que más pesa, sensitivity analysis, one-at-a-time]
preguntas: ["¿Cuál de mis supuestos importa más?", "¿Qué dato conviene averiguar mejor?"]
respuesta: "Se mueve cada supuesto entre un valor bajo y uno alto, dejando quietos los demás, y se mira cuánto cambia el resultado. El que más lo mueve merece más trabajo."
figura: sensibilidad-supuestos
confunde:
  - [aguanta, "Ahí se cambia el análisis: qué controles, qué casos, qué modelo. Aquí se cambian los datos de entrada de un cálculo."]
  - [punto-equilibrio, "La sensibilidad mueve cada supuesto en su rango y mide el efecto. El valor de cambio busca hasta dónde hay que moverlo para que la decisión sea otra."]
---
## La idea
Un presupuesto depende de varios supuestos. No todos merecen la misma atención. El **análisis de sensibilidad** los mueve de a uno y ordena sus efectos. Dibujado, con el más ancho arriba, parece un embudo, y por eso se le dice **gráfico de tornado**.

**Cada supuesto lleva su propio rango.** Mover todos en ±10 % es cómodo y engaña: el alquiler de oficina ya está firmado y la tasa de respuesta puede variar a la mitad. El rango sale de datos anteriores o de personas que conocen el tema: [[rangos-expertos]].

**Lo que se hace con el resultado:**
- El supuesto que más mueve se averigua mejor, se negocia o se vigila.
- El que casi no mueve se deja con un valor redondo y se deja de discutir.

## Un ejemplo resuelto
El costo de campo de 1200 entrevistas depende de tres cosas: cuántas visitas terminan en entrevista, cuánto cuesta cada visita y los gastos fijos.
:::anota
$$\frac{\n{1}{1200}}{\n{2}{0.50}}\times\n{3}{15}+30\,000=66\,000$$
1 arriba | entrevistas pedidas
2 abajo | visitas que terminan en entrevista
3 arriba | soles por visita
:::

| Supuesto | Rango | Costo total | Ancho |
|:--|:--|:--|--:|
| Costo por visita | 12 a 20 soles | 58\,800 a 78\,000 | 19\,200 |
| Visitas con entrevista | 0.60 a 0.40 | 60\,000 a 75\,000 | 15\,000 |
| Gastos fijos | 27\,000 a 35\,000 | 63\,000 a 71\,000 | 8000 |

El costo por visita es lo que más pesa. Se piden tres cotizaciones de transporte antes de discutir los fijos.

**Los tres en contra a la vez** dan 95 mil, y no los 92 mil que saldrían de sumar las tres subidas. Más visitas y más caras se multiplican.

## Problemas
### Resultado con un supuesto cambiado
Se piden 1200 entrevistas. Cada visita cuesta 15 soles y los fijos son 30\,000 soles. Si el 60 % de las visitas termina en entrevista, ¿cuántos soles cuesta el campo?
:::respuesta 60000 soles 10
Correcto.
:::
:::si 40800
Multiplicaste por 0.60. Si solo una parte de las visitas sirve, hacen falta más visitas que entrevistas.
:::
:::si 30000
Falta sumar los gastos fijos.
:::
:::pista
Hacen falta $1200/0.60=2000$ visitas.
:::
:::solución
$2000\times15+30\,000=60\,000$.
:::
### Todo en contra
En ese campo de 1200 entrevistas, cada visita pasa a costar 20 soles, solo el 40 % termina en entrevista y los fijos suben a 35\,000. ¿Cuántos soles cuesta?
:::respuesta 95000 soles 10
Correcto.
:::
:::si 92000
Sumaste cada subida por separado. El costo por visita se paga también en las visitas que se agregaron.
:::
:::pista
Son 3000 visitas.
:::
:::solución
$3000\times20+35\,000=95\,000$.
:::
### Un rango igual para todos
Un informe mueve los ocho supuestos en ±10 % y concluye que el más importante es el sueldo del equipo, ya fijado por contrato. ¿Qué se corrige?
:::opciones
- El rango de cada supuesto, según lo que de verdad puede variar :: Correcto. El sueldo no se va a mover, así que su barra desaparece.
- Nada: con el mismo cambio se comparan bien :: Se compara cuánto pesa cada uno en la cuenta. Falta cuánto puede fallar.
- El porcentaje, que debería ser ±20 % :: El orden quedaría casi igual y el problema también.
:::
:::pista
¿Puede ese supuesto salir distinto?
:::
:::solución
Lo que importa junta dos cosas: cuánto pesa el dato y cuánto se desconoce.
:::

## Cuándo no vale
- **Mueve un supuesto por vez.** No dice qué pasa si fallan varios juntos. Para eso está la [[simulacion-montecarlo|simulación]].
- **No da probabilidades.** El extremo de una barra puede ser muy raro.
- **Si dos supuestos van juntos,** como la distancia y el costo por visita, moverlos por separado describe algo que no ocurre.

## En R
```r
costo <- function(tasa = .5, visita = 15, fijo = 30000) 1200 / tasa * visita + fijo
rbind(visita = c(costo(visita = 12), costo(visita = 20)), tasa = c(costo(.6), costo(.4)), fijo = c(costo(fijo = 27000), costo(fijo = 35000)))
costo(.4, 20, 35000)                                                     # 95000
```

## Para el informe
"El costo previsto es 66 mil soles. Lo que más puede cambiarlo es el transporte: según las cotizaciones, el total iría de 59 a 78 mil."

## Dónde leerlo
<a href="https://assets.publishing.service.gov.uk/media/6a7096412d9e185c82e5b448/tag-uncertainty-toolkit-May-2026.pdf" target="_blank" rel="noreferrer">La guía de incertidumbre del Ministerio de Transporte británico</a>, en inglés: cuándo basta con mover supuestos, cuándo usar escenarios y cuándo simular.
