---
en: regression kink design
simbolos: []
alias: [regresión con quiebre, cambio de pendiente, tope de un beneficio, seguro de desempleo, regression kink, kink design, RKD]
preguntas: ["El beneficio tiene un tope, ¿puedo aprovecharlo para medir su efecto?"]
respuesta: "Cuando un beneficio deja de crecer en un punto, el resultado también debe doblarse ahí. Cuánto se dobla uno frente al otro da el efecto."
formula: |
  $$\text{efecto}=\frac{\n{1}{\text{cambio de pendiente del resultado}}}{\n{2}{\text{cambio de pendiente del beneficio}}}$$
  1 arriba | cuánto se dobla lo que mides
  2 abajo | cuánto se dobla la regla
  lee | el efecto es el cambio de pendiente del resultado entre el cambio de pendiente del beneficio.
figura: regresion-quiebre
confunde:
  - [rd, "**\"Es una regresión discontinua.\"** Es falso. Allí el beneficio salta en un punto: de un lado sí y del otro no. Aquí no hay salto. El beneficio crece y en un punto deja de crecer, y se busca un doblez."]
  - [filtraciones, "Allí la regla no se cumple del todo y se divide un salto entre otro. Aquí se divide un doblez entre otro."]
---
## La idea
Un seguro paga a quien pierde el empleo la mitad de su sueldo, con un tope de 500 soles. Quien ganaba 800 recibe 400. Quien ganaba 1000 recibe 500, y quien ganaba 1500 también recibe 500.

¿Recibir más hace que la gente tarde más en volver a trabajar? Comparar a quien recibe 300 con quien recibe 500 no sirve, porque ganaban distinto. Pero en 1000 soles pasa algo útil: **el beneficio deja de crecer de golpe y la gente no cambia de golpe**. Los de 990 y los de 1010 son casi iguales.

Si el beneficio influye, el tiempo sin empleo crecerá de una manera antes de 1000 y de otra después. Ese doblez es la huella del beneficio. La **regresión con quiebre** (*regression kink design*) lo mide:

1. Se ajusta una línea a cada lado del quiebre, usando solo los casos cercanos.
2. Se resta una pendiente de la otra, en el resultado y en el beneficio.
3. Se divide.

**Dónde aparece.** Topes y pisos de un subsidio, becas que cubren un porcentaje hasta un máximo, tarifas de agua por tramos e impuestos que cambian de tasa.

## Un ejemplo resuelto
Cifras inventadas. Las pendientes se dan por cada 100 soles de sueldo.

| | Antes de 1000 | Después | Cambio |
|:--|--:|--:|--:|
| Beneficio, en soles | 50 | 0 | −50 |
| Semanas sin empleo | 0.6 | 0.1 | −0.5 |

:::anota
$$\frac{\n{1}{0.1-0.6}}{\n{2}{0-50}}=0.01\text{ semanas por sol}$$
1 arriba | se dobla el tiempo sin empleo
2 abajo | se dobla el beneficio
:::
Cien soles más de beneficio alargan la búsqueda **una semana**. El 0.1 que queda después del tope es lo que tardan más quienes ganaban más, sin que el beneficio cambie. Por eso hay que restar: mirar solo el 0.6 habría cargado eso al seguro.

**Pide muchos datos.** Una pendiente se mide peor que un promedio, y aquí se restan dos. En un estudio de Austria con unos 275 000 casos por grupo, varias maneras usuales de calcularlo dieron resultados sin utilidad.

## Problemas
### Efecto de un tope
Una beca crece 40 soles por cada 100 de pensión, hasta un tope. Las horas de estudio crecen 0.9 por cada 100 soles de pensión antes del tope y 0.3 después. ¿Cuántas horas de estudio agregan 100 soles de beca?
:::respuesta 1.5
Correcto.
:::
:::si 2.25
Usaste solo la pendiente de antes. Falta restar la de después.
:::
:::si 0.6
Es lo que se dobla el resultado. Falta dividir entre lo que se dobla la beca.
:::
:::pista
El resultado se dobla 0.6 y la beca, 40 soles.
:::
:::solución
$(0.9-0.3)/40=0.015$ horas por sol. Por 100 soles, 1.5.
:::
### Salto o doblez
¿En cuál de estos casos se usa una regresión con quiebre?
:::opciones
- La tarifa de agua sube de precio por cada metro cúbico que pase de 20 :: Correcto. En 20 cambia cuánto cuesta cada metro más. El recibo no salta.
- Los hogares con puntaje menor que 40 reciben un bono de 200 soles :: Ahí el beneficio salta. Es una regresión discontinua.
- Un distrito recibe el programa en marzo y otro no :: No hay una variable que se doble. Se compara el cambio de los dos distritos.
:::
:::pista
¿La regla salta, o cambia de inclinación?
:::
:::solución
La primera.
:::
### Señal de alarma
En el punto del tope hay muchos más hogares de lo normal, juntos justo debajo. ¿Qué significa?
:::opciones
- Que algunos acomodaron lo que declaran, y los de cada lado ya no son comparables :: Correcto. El método supone que nadie elige con precisión de qué lado queda.
- Que hay más datos donde más hacen falta :: Se juntaron por la regla. Son hogares distintos de los demás.
- Nada, si las pendientes se ven claras :: Quienes se acomodan pueden ser los que doblan la línea.
:::
:::pista
¿Por qué se juntaría la gente ahí?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Otra regla cambia en el mismo punto.** El doblez sería de las dos.
- **La relación ya era curva.** Una curva parece un doblez si se mira con pocos datos. Se prueba buscando dobleces en puntos donde no hay ninguna regla.
- **Dice el efecto cerca del tope.** Quien gana la mitad puede reaccionar de otra manera.
- **Pocos casos cercanos.** Con encuestas usuales casi nunca alcanza. Se usa con registros administrativos.

## Para el informe
:::anota
"El beneficio deja de crecer en 1000 soles, y {1:el tiempo sin empleo se dobla en el mismo punto}. De ahí estimamos que {2:100 soles más alargan la búsqueda una semana}. {3:Vale para sueldos cercanos a 1000}."
1 arriba | el hecho que se ve en el gráfico
2 abajo | en unidades que se puedan discutir
3 abajo | el límite del resultado
:::

## Dónde leerlo
- Card, Lee, Pei y Weber, 2016, <a href="https://www.nber.org/papers/w22781.pdf" target="_blank" rel="noreferrer">Regression kink design: theory and practice</a>, en inglés. De ahí sale el caso de Austria.
