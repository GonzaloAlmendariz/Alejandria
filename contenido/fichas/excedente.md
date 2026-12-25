---
en: consumer surplus, rule of a half
simbolos: ["p", "q"]
alias: [excedente del consumidor, consumer surplus, regla de la mitad, rule of a half, tráfico generado, beneficio de los usuarios]
preguntas: ["¿Cuánto gana la gente si baja un precio o un costo?", "¿Cómo valoro los viajes nuevos que trae un puente?"]
respuesta: "Es lo que las personas ganan al pagar menos de lo que estarían dispuestas. Si un costo baja, quien ya usaba el servicio gana todo y el nuevo, la mitad."
formula: |
  $$\text{ganan}=\frac{(\n{1}{p_0-p_1})\cdot(\n{2}{q_0+q_1})}{\n{3}{2}}$$
  1 arriba | cuánto baja el costo de cada uso
  2 arriba | los usos de antes más los de después
  3 abajo | se toma el promedio de los dos
  lee | lo que ganan es la baja del costo, por la suma de los usos de antes y de después, entre dos.
figura: excedente
confunde:
  - [disposicion-pagar, "**\"Cada viaje nuevo gana lo mismo que uno de antes.\"** Es falso. Quien empieza a viajar ahora no lo hacía porque no le convenía. Gana menos que quien ya pagaba el costo completo."]
  - [elasticidad-precio, "Dice cuánto cambia la cantidad si cambia el precio. Con las dos cantidades, aquí se calcula cuánto ganan las personas."]
---
## La idea
Un puente abarata el cruce. ¿Cuánto vale eso para quienes cruzan? Hay dos grupos.

**Quienes ya cruzaban** se ahorran toda la diferencia, en cada viaje.

**Los viajes nuevos** no se hacían porque no valían lo que costaban. A alguien le faltaban diez céntimos para decidirse y hoy gana casi toda la rebaja. Otro se decide por muy poco y gana casi nada. En promedio ganan la mitad.

Juntar los dos grupos da la fórmula. $p_0$ y $p_1$ son el costo de antes y de después. $q_0$ y $q_1$, los usos.

Por costo se entiende todo lo que pone la persona: pasaje, tiempo y molestias.

## Un ejemplo resuelto
Datos inventados. Cruzar un río cuesta 10 soles entre pasaje y espera. Con el puente cuesta 8. Los cruces pasan de 1000 a 1400 al día.
:::anota
$$\frac{(\n{1}{10-8})\cdot(\n{2}{1000+1400})}{\n{3}{2}}=2400$$
1 arriba | 2 soles menos por cruce
2 arriba | cruces de antes y de después
3 abajo | el promedio de los dos
:::
Son 2400 soles al día. De ellos, 2000 son de los 1000 cruces de siempre, y 400 de los 400 nuevos, a un sol cada uno.

Contar la rebaja completa en los 1400 cruces daría 2800, 17 % de más. Olvidar los nuevos daría 2000.

## Problemas
### Ahorro en un camino
El costo de un viaje baja de 5 a 4 soles. Los viajes suben de 200 a 300 al día. ¿Cuántos soles al día ganan los usuarios?
:::respuesta 250
Correcto.
:::
:::si 200
Contaste solo los viajes de antes.
:::
:::si 300
A los viajes nuevos les diste la rebaja completa.
:::
:::pista
Los nuevos ganan medio sol cada uno.
:::
:::solución
$(5-4)\cdot(200+300)/2=250$.
:::
### Alza de una tarifa
Una tarifa de agua sube de 2.00 a 2.40 soles por metro cúbico. El consumo baja de 500 a 400 metros cúbicos. ¿Cuántos soles pierden los usuarios?
:::respuesta 180
Correcto.
:::
:::si 200
Supusiste que siguen usando 500.
:::
:::si 160
Es solo lo que pagan de más. Falta lo que pierden por usar menos agua.
:::
:::pista
La fórmula sirve también si el precio sube.
:::
:::solución
$0.40\cdot(500+400)/2=180$. Dejar de usar 100 metros cúbicos también es una pérdida, de 20 soles.
:::
### Viajes que cambiaron de ruta
Abre una carretera y se cuentan 900 viajes al día. De ellos, 700 antes iban por la ruta vieja, que era más cara. ¿Cuántos son viajes nuevos?
:::opciones
- 200, los que no se hacían por ninguna ruta :: Correcto. Los otros 700 ya viajaban y ganan la rebaja completa.
- 900, porque la carretera es nueva :: La carretera es nueva. La mayoría de los viajes, no.
- Ninguno, porque solo cambian de ruta :: 700 cambiaron de ruta y 200 no se hacían.
:::
:::pista
¿Quiénes no viajaban antes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el costo baja mucho.** Con más de 25 % de rebaja, la mitad deja de ser buena aproximación y se calcula por tramos.
- **Si antes no existía el servicio,** no hay costo inicial. Hay que estimar la demanda completa.
- **Si el pasaje queda en manos del Estado,** lo que el usuario paga de más o de menos es una transferencia y se cancela con lo que el Estado cobra.

## Para el informe
:::anota
"El puente ahorra a los usuarios 2400 soles al día. {1:Los viajes nuevos se valoraron a la mitad}, {2:y se restaron los que cambiaron de ruta}."
1 arriba | el supuesto habitual
2 abajo | para no contarlos como nuevos
:::

## Dónde leerlo
- Universidad de Leeds y Banco Mundial, <a href="https://its.leeds.ac.uk/projects/WBToolkit/Note6.htm" target="_blank" rel="noreferrer">The rule of a half</a>, en inglés. La fórmula y los casos en que falla.
- Banco Mundial, <a href="https://assets.publishing.service.gov.uk/media/57a08c7140f0b6497400120a/C21-trn-11-EENote2.pdf" target="_blank" rel="noreferrer">Treatment of induced traffic</a>, en inglés. Cómo separar los viajes nuevos. Se leyó salvo el tramo final.
