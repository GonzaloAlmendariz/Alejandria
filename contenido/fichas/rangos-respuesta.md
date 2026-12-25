---
en: response alternatives, scale range effects
simbolos: []
alias: [rangos de respuesta, categorías de frecuencia, alternativas de respuesta, efecto del rango, response alternatives, response range]
preguntas: ["¿Doy rangos de horas o pido el número?", "¿Cómo elijo los tramos de una pregunta de frecuencia?"]
respuesta: "Los rangos que se ofrecen le dicen a la persona qué es normal. Con rangos altos, contesta más. Para saber cuánto, se pide el número."
formula: |
  $$\text{contesta}=(1-\n{1}{a})\,\text{recuerdo}+a\,\n{2}{\text{centro}}$$
  1 arriba | cuánto se apoya en la escala
  2 abajo | la mitad de los rangos que ve
  lee | lo que contesta queda entre lo que recuerda y el centro de la escala.
figura: rangos-respuesta
confunde:
  - [orden-preguntas, "**\"Los rangos solo sirven para anotar más rápido.\"** Es falso: también informan. En la otra ficha una pregunta cambia la respuesta de la siguiente. Aquí, las opciones cambian la respuesta de su propia pregunta."]
---
## La idea
"¿Cuántas horas de televisión ve al día?" Casi nadie lo sabe. La persona mira las opciones y busca ayuda: **la del medio debe ser lo normal**, y yo veo un poco más que lo normal.

**En un panel de Holanda se sortearon tres formatos** entre unas 2400 personas. Una escala tenía casi todos sus rangos por debajo de dos horas y media. Otra, casi todos por encima. A un tercer grupo se le pidió el número:

| Dijeron más de | Rangos bajos | Rangos altos | El número |
|:--|--:|--:|--:|
| 2.5 horas de televisión al día | **22.0 %** | **53.6 %** | 52.1 % |
| 17 cumpleaños al año | 25.6 % | 44.6 % | 39.4 % |
| 9 idas a la peluquería al año | 15.3 % | 27.9 % | 18.5 % |
| 17 días de vacaciones al año | 46.1 % | 53.4 % | 50.2 % |

**Afecta más a lo que nadie cuenta.** Las vacaciones se recuerdan una por una, y ahí la escala influyó menos.

**Qué se hace:**
- Se pide el número: "¿cuántas horas?", con un espacio para escribir.
- Si hacen falta rangos, se eligen con un piloto donde se pidió el número.
- Nunca se comparan dos encuestas con rangos distintos.

## Un ejemplo resuelto
Es un modelo para razonar, con números inventados. Una persona recuerda 2 horas. Se apoya en la escala en un 30 %. El centro de la escala baja es 1.2 y el de la alta, 3.5:
:::anota
$$0.7\cdot2+0.3\cdot\n{1}{1.2}=1.76$$
1 arriba | la escala baja tira hacia abajo
:::
Con la escala alta sale $0.7\cdot2+0.3\cdot3.5=2.45$. **La misma persona declara 40 minutos más.**

Con el número abierto, contesta 2.

## Problemas
### Respuesta con una escala
Una persona recuerda 4 visitas al médico en el año. Se apoya en la escala en un 25 %. El centro de los rangos es 8. Con el modelo de la ficha, ¿cuántas contesta?
:::respuesta 5
Correcto.
:::
:::si 6
Promediaste las dos por igual. El recuerdo pesa el 75 %.
:::
:::si 7
Cruzaste los pesos. La escala pesa el 25 %.
:::
:::pista
$0.75\cdot4$, y falta la parte de la escala.
:::
:::solución
$$0.75\cdot4+0.25\cdot8=5$$
:::
### Dos encuestas de internet
Una encuesta usa rangos hasta "más de 2 horas" y otra, hasta "más de 6 horas". En la segunda, el 30 % pasa de 2 horas y en la primera, el 18 %. ¿Creció el uso?
:::opciones
- No se sabe: los rangos distintos ya producen una diferencia así :: Correcto. En Holanda, los rangos movieron la televisión más de 30 puntos.
- Sí, doce puntos :: Las dos preguntas no miden igual.
- Sí, si son del mismo país :: El problema está en las opciones.
:::
:::pista
¿Qué le sugiere cada escala a quien no lleva la cuenta?
:::
:::solución
La primera.
:::
### Preguntas delicadas
Se quiere saber cuántas cervezas toma la gente por semana. Se teme que digan menos. ¿Sirve poner rangos altos?
:::opciones
- Puede ayudar a que lo admitan, y también inflar a los demás :: Correcto. Se prueba por sorteo contra la pregunta abierta, y se decide antes de salir a campo.
- Sí, cuanto más altos, mejor :: Quien toma poco también se correrá hacia arriba.
- No, los rangos no influyen :: Influyen, como se vio con la televisión.
:::
:::pista
¿A quiénes mueve la escala, además de los que ocultan?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La persona sabe el número.** Cuántos hijos tiene no cambia con los rangos.
- **Pedir el número produce muchos vacíos.** Pasa con el ingreso. Ve [[ingreso-tramos|ingreso por tramos]].
- **El modelo es una simplificación.** Dice hacia dónde se mueve la respuesta. Cuánto se mueve se mide con un sorteo.
- **"Seguido", "a veces", "casi nunca".** Evitan los rangos y traen otro problema: cada quien entiende algo distinto.

## En R
```r
contesta <- function(recuerdo, centro, a) (1 - a) * recuerdo + a * centro
c(baja = contesta(2, 1.2, .3), alta = contesta(2, 3.5, .3))      # 1.76 2.45
contesta(4, 8, .25)                                              # 5
```

## Para el informe
:::anota
"Las horas de internet {1:se preguntaron con número abierto}. {2:La mediana es 3 horas al día}. {3:Los rangos del gráfico se armaron después, con esas respuestas}."
1 arriba | nadie vio una escala
2 abajo | resiste a quien exagera
3 abajo | agrupar va al final
:::

## Dónde leerlo
- <a href="https://core.ac.uk/download/420788613.pdf" target="_blank" rel="noreferrer">Toepoel, Vis, Das y Van Soest (2006)</a>, abierto y en inglés. El experimento de Holanda.
- <a href="https://core.ac.uk/download/15987756.pdf" target="_blank" rel="noreferrer">Schwarz y otros (1991)</a>, abierto y en inglés. Hasta los médicos juzgan un síntoma según la escala en la que viene.
