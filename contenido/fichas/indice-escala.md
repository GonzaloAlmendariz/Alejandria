---
en: reflective and formative indicators, causal indicators
simbolos: []
alias: [reflectivo, formativo, indicadores causales, indicadores de efecto, escala o índice, modelo formativo, formative, reflective]
preguntas: ["¿Mis preguntas son una escala o un índice?", "¿Tiene sentido calcular el alfa de mi índice?"]
respuesta: "En una escala, lo que se mide causa las respuestas. En un índice, las respuestas arman lo que se mide. El alfa solo sirve para la escala."
confunde:
  - [fiabilidad, "**\"El índice de carencias tiene un alfa de 0.3, así que está mal hecho.\"** Es falso. A una casa le puede faltar agua sin que le falte luz. El alfa pide que vayan juntas, y aquí no tienen por qué."]
  - [validez, "Que sea escala o índice dice cómo revisar si las piezas encajan. Que mida lo que debe se prueba aparte, en los dos casos."]
---
## La idea
Se hacen cinco preguntas y se suman. Antes de revisar si la suma está bien hecha, hay que decidir hacia dónde va la flecha:

| | Escala | Índice |
|:--|:--|:--|
| La flecha va | de lo que se mide a las respuestas | de las respuestas a lo que se mide |
| Ejemplo | ánimo decaído: tristeza, cansancio, llanto | carencias: sin agua, sin luz, piso de tierra |
| ¿Las respuestas van juntas? | Tienen que ir juntas | No hace falta |
| ¿Se puede quitar una? | Sí: las demás miden lo mismo | No: se pierde una parte |
| Cómo se revisa | [[fiabilidad]], [[factorial]] | que no falte ni se repita nada |

**La prueba rápida.** Imagina que lo que mides cambia. ¿Cambiarían todas las respuestas? Si una persona se anima, duerme mejor, llora menos y se cansa menos: es una escala. Ahora cambia una sola respuesta. ¿Cambia lo que mides? Si a una casa le ponen agua, tiene menos carencias, y la luz sigue igual: es un índice.

El **nivel socioeconómico** suele tratarse como escala y es más bien un índice. Quien pierde el trabajo baja de nivel, y no por eso pierde su título.

## Un ejemplo resuelto
Una encuesta pregunta por cinco golpes del último año: enfermedad grave, robo, pérdida del trabajo, sequía y muerte de un familiar. Los analistas calculan el alfa, da 0.21, y proponen quitar "robo" porque así sube a 0.30.

**No se quita.** Un robo no causa una sequía, y nadie esperaba que fueran juntos. Es un índice de golpes. Sin "robo", una familia a la que le robaron todo aparecería sin problemas.

**Qué se revisa entonces.** Que no falte ningún golpe importante, que no se cuente dos veces el mismo y que el total vaya con algo que debería seguirle, como vender animales o endeudarse.

## Problemas
### Correlación baja entre dos preguntas
En un índice de acceso a servicios, "tiene agua" y "tiene internet" casi no van juntas. ¿Qué se hace?
:::opciones
- Dejar las dos :: Correcto. Son partes distintas del acceso. Que no vayan juntas es información.
- Quitar la que menos se relaciona con el total :: Se perdería una parte de lo que se quiere medir.
- Repetir la encuesta :: No hay nada mal en los datos.
:::
:::pista
¿El acceso a servicios causa tener agua, o tener agua es parte del acceso?
:::
:::solución
Es un índice: las respuestas lo forman. Se dejan las dos.
:::
### Escala con una pregunta menos
Una escala de ánimo tiene diez preguntas, con correlación promedio de 0.4 entre ellas. Se quita una por ahorrar tiempo. El alfa de diez es 0.870. ¿Cuánto vale el de nueve?
:::respuesta 0.857 0.002
Correcto. En una escala casi no se pierde nada.
:::
:::si 0.783
Bajaste el alfa en una décima parte. La fiabilidad no se reparte entre las preguntas.
:::
:::pista
$\dfrac{k\,r}{1+(k-1)\,r}$, con $k=9$ y $r=0.4$.
:::
:::solución
$\dfrac{9\cdot0.4}{1+8\cdot0.4}=\dfrac{3.6}{4.2}=0.857$. En un índice, quitar una de diez partes es quitar una parte de lo medido.
:::
### Flecha en los dos sentidos
Un cuestionario de empoderamiento pregunta si la mujer decide en qué gasta, si puede salir sola y si tiene cuenta propia. ¿Es escala o índice? Escribe un argumento para cada lado.
:::pista
Pregunta qué cambia si le abren una cuenta.
:::
:::solución
**Como escala:** una mujer con más poder en su casa decide, sale y abre una cuenta, así que las tres reflejan lo mismo. **Como índice:** si un programa le abre una cuenta, tiene más poder que antes aunque siga sin poder salir. La decisión se escribe antes de analizar, porque de ella depende qué se revisa. En evaluaciones de programas suele convenir tratarlo como índice y mostrar cada parte.
:::

## Cuándo no vale
- **Muchos cuestionarios mezclan las dos cosas.** Se separan: una parte se revisa como escala y la otra como índice.
- **Las palabras cambian según el autor.** "Reflectivo" y "formativo" se usan mucho, y hay quienes evitan la segunda por ambigua. Lo que importa es decir hacia dónde va la flecha.
- **Los datos no lo deciden.** Una correlación alta puede darse en un índice y una baja, en una escala mala.

## En R
```r
alfa <- function(k, r) k * r / (1 + (k - 1) * r)
round(alfa(10:9, 0.4), 3)                            # 0.870 y 0.857
# Con datos: psych::alpha(preguntas), solo si es una escala
```

## Para el informe
"El índice suma cinco golpes que no tienen por qué ocurrir juntos, así que no se informa un alfa. Su contenido se revisó con el equipo de campo y con tres grupos de discusión."

## Dónde leerlo
Bainter y Bollen explican la diferencia entre <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4267575" target="_blank" rel="noreferrer">indicadores que son efecto y que son causa</a>, y por qué evitan la palabra "formativo". En inglés y abierto.
