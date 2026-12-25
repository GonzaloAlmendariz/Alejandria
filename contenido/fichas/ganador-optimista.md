---
en: winner's curse
simbolos: ["e", "n"]
alias: [maldición del ganador, "winner's curse", ganar y perder dinero, oferta demasiado baja, propuesta mal costeada]
preguntas: ["¿Por qué pierdo dinero en los concursos que gano?", "¿La oferta más barata se equivocó?"]
respuesta: "Cuando todos estiman el mismo costo, gana quien lo estimó más bajo, que suele ser quien más se equivocó. Hay que subir la oferta contando con eso."
formula: |
  $$\text{error del ganador}=\n{1}{e}\cdot\frac{\n{2}{n-1}}{\n{3}{n+1}}$$
  1 abajo | el mayor error posible al estimar
  2 arriba | los otros postores
  3 abajo | todos los postores más uno
  lee | el error esperado del ganador es el mayor error posible, por los postores menos uno, entre los postores más uno.
figura: ganador-optimista
confunde:
  - [efecto-inflado, "Es la misma trampa con estudios: entre muchos, se publica el que por azar dio más. Aquí, entre muchas ofertas, gana la que por azar costeó menos."]
  - [regresion-media, "Explica por qué lo extremo vuelve hacia el promedio. La maldición es su consecuencia cuando se firma un contrato con lo extremo."]
---
## La idea
Cinco consultoras calculan cuánto costará una encuesta. El trabajo es el mismo, así que el costo real también. **Cada una se equivoca un poco,** unas hacia arriba y otras hacia abajo. En promedio aciertan.

Pero no gana el promedio. **Gana la que calculó más bajo.** Si nadie corrige, el contrato se firma casi siempre con quien más se quedó corto.

$e$ es lo máximo que alguien se equivoca, hacia cualquier lado. Con más postores hay más ocasiones de que alguien se equivoque mucho, y el error del ganador crece.

## Un ejemplo resuelto
La encuesta cuesta de verdad 200 mil soles y las estimaciones caen, parejo, entre 170 y 230. Datos inventados. Con cinco postores:
:::anota
$$\n{1}{30}\cdot\frac{\n{2}{5-1}}{\n{3}{5+1}}=20$$
1 abajo | miles de soles, el mayor error
2 arriba | las otras cuatro
3 abajo | seis tramos
:::
La ganadora espera haber costeado 180. **Si no agregó un margen mayor de 20, pierde dinero.** Una oferta con 10 % de utilidad, $180\cdot1.10=198$, no alcanza a cubrir los 200.

En un experimento con estudiantes de negocios se subastaron frascos con 8 dólares en monedas. En promedio la gente calculó 5.13, menos de lo que había. Aun así **la oferta ganadora promedio fue de 10.01:** quien ganó pagó dos dólares de más.

## Problemas
### Dos postores
El mayor error es de 30 mil soles y solo se presentan dos. ¿Cuántos miles se espera que se haya quedado corta la ganadora?
:::respuesta 10
Correcto.
:::
:::si 20
Es el error con cinco postores.
:::
:::si 15
Dividiste entre dos. Dos estimaciones forman tres tramos.
:::
:::pista
Usa $n=2$.
:::
:::solución
$30\cdot1/3=10$. Con menos competidores, menos riesgo de ser el que más se equivocó.
:::
### Oferta con corrección
Tu cálculo da 150 mil soles. El mayor error es 24 mil y se presentan tres. Si ganas, ¿cuál es el costo que conviene esperar, en miles?
:::respuesta 162
Correcto.
:::
:::si 150
Es tu cálculo. Si ganas, lo más probable es que haya sido bajo.
:::
:::si 174
Sumaste el mayor error posible, y no el esperado.
:::
:::pista
Suma a tu cálculo el error esperado del ganador.
:::
:::solución
$24\cdot2/4=12$, y $150+12=162$.
:::
### Muchas propuestas ganadas
Una consultora gana casi todos los concursos donde lo único incierto son las horas de campo, y termina casi todos en rojo. ¿Qué explica mejor las dos cosas?
:::opciones
- Calcula menos horas que los demás :: Correcto. Gana porque se queda corta, y pierde por lo mismo.
- Es más eficiente :: Entonces ganaría y no terminaría en rojo.
- Tuvo mala suerte :: Una vez, sí. Casi siempre, no.
:::
:::pista
¿Qué tienen en común los concursos que gana?
:::
:::solución
La primera. Conviene comparar horas calculadas y horas reales de los trabajos ganados, y corregir la siguiente propuesta.
:::

## Cuándo no vale
- **Si el costo es distinto para cada una.** Una empresa que ya tiene vehículos puede ofrecer menos y ganar bien. Ahí no hay maldición.
- **Si todos ya corrigen.** Quien suma su margen deja de perder, y también gana menos veces.
- **La fórmula supone errores parejos entre $-e$ y $e$.** Con otra forma cambia el número. El sentido no.

## Para el informe
:::anota
"Nuestro cálculo es de 150 mil soles. {1:Como solo ganaríamos si calculamos menos que los demás}, {2:se propone presupuestar 162 mil}."
1 arriba | por qué se corrige
2 abajo | la cifra corregida
:::

## Dónde leerlo
- Bazerman y Samuelson (1983), <a href="https://www.cs.princeton.edu/courses/archive/spr10/cos444/papers/BazermanSamuelson83.pdf" target="_blank" rel="noreferrer">I Won the Auction But Don't Want the Prize</a>, en inglés. El experimento de los frascos, con 48 subastas.
