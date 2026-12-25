---
en: blinded outcome assessment
simbolos: []
alias: [evaluación a ciegas, a ciegas, doble ciego, simple ciego, cegamiento, enmascaramiento, blinding, masking, evaluador ciego, sesgo del observador, observer bias]
preguntas: ["¿Quien mide debe saber quién recibió el programa?", "¿Se puede hacer a ciegas una evaluación social?"]
respuesta: "Es medir sin saber quién recibió el programa. Quien lo sabe tiende a ver lo que espera, sobre todo cuando el resultado depende de su criterio."
confunde:
  - [cambio-inicial, "Mira cuánto mejora quien empezó peor. No depende de quién mide."]
  - [invitacion, "**\"Con el sorteo alcanza.\"** El sorteo hace comparables a los grupos. No evita que se los mida de otra manera después."]
  - [evaluador-azar, "Allí el azar está en qué juez le toca a cada caso. Aquí se cuida que el juez no sepa el grupo."]
---
## La idea
Dos observadores visitan aulas y califican la clase de 1 a 5. Uno sabe qué docentes recibieron la capacitación. Ante una clase regular, al que sabe le cuesta no pensar que "se nota el taller".

**No hace falta mala fe.** Basta con dudar entre un 3 y un 4.

Se puede ocultar el grupo a cuatro personas, y no siempre a todas:

| Quién | Qué puede inclinar | En un programa social |
|:--|:--|:--|
| Quien participa | Lo que contesta, su ánimo | Casi nunca se puede |
| Quien entrega el programa | El esfuerzo que pone | Casi nunca |
| **Quien mide** | La calificación, la repregunta | **Muchas veces sí** |
| Quien analiza | Qué casos quita, qué resultado elige | Siempre: los grupos se llaman 1 y 2 |

**Qué tanto importa** depende del resultado. Pesar un saco casi no admite criterio. Calificar una clase, un ensayo o el orden de una casa, mucho.

## Un ejemplo resuelto
Una revisión juntó 16 ensayos médicos donde el mismo resultado lo midieron dos evaluadores: uno sabía el grupo y el otro no. Los que no sabían vieron un efecto promedio de 0.34 desviaciones. Los que sabían, 0.23 más.
:::anota
$$\frac{\n{1}{0.23}}{\n{2}{0.34}}=\n{3}{68\ \%}$$
1 arriba | lo que se agrega al saber
2 abajo | el efecto medido a ciegas
3 arriba | la exageración
:::

El intervalo va de 14 % a 230 %, muy ancho. Eran resultados que dependían del criterio de quien evalúa, así que no vale para cualquier medición.

**En campo se puede hacer así:**

1. Quien encuesta no participó en el programa ni tiene la lista de quiénes sí.
1. Las preguntas sobre el programa van **al final,** cuando lo demás ya está anotado.
1. Los videos, ensayos o fotos se califican con un código, mezclados.
1. Al terminar, se pregunta a quien midió qué grupo cree que era. Si acierta mucho más de la mitad, no estaba a ciegas.

## Problemas
### Tamaño de la exageración
Medido a ciegas, un taller sube la calificación 4 puntos. Con evaluadores que conocen el grupo, 5. ¿En qué porcentaje exageran?
:::respuesta 25 0 %
Correcto.
:::
:::si 20
Dividiste entre 5. La referencia es lo que se ve a ciegas.
:::
:::si 1
Esos son los puntos de diferencia.
:::
:::pista
La diferencia, entre el efecto medido a ciegas.
:::
:::solución
$(5-4)/4=25$ %.
:::
### Aciertos sobre el grupo
Al final, 200 mediciones se acompañan de la pregunta "¿qué grupo cree que era?", con dos grupos iguales. Los evaluadores aciertan 110. ¿Cuántos aciertos más que los esperados adivinando?
:::respuesta 10 0
Correcto. Adivinando se esperan 100.
:::
:::si 110
Esos son todos los aciertos. La mitad sale al azar.
:::
:::si 90
Esos son los errores.
:::
:::pista
¿Cuántos acertaría una moneda?
:::
:::solución
$110-100=10$. Por azar puede haber hasta unos 14 de más, así que no hay señal de que supieran.
:::
### Una capacitación docente
Los docentes saben si fueron capacitados y eso no se puede ocultar. ¿Qué parte de la evaluación todavía se puede hacer a ciegas?
:::opciones
- La calificación de videos de clase por personas externas :: Correcto. Los videos se mezclan y llevan un código.
- Ninguna, porque los docentes saben :: Que ellos sepan es un límite. Quien califica puede no saberlo.
- Las respuestas de los docentes sobre su propia práctica :: Justo ahí es donde saber el grupo pesa más.
:::
:::pista
¿Quién necesita saber qué docente fue capacitado?
:::
:::solución
Conviene revisar que el video no lo delate, por ejemplo con materiales del taller en la pared.
:::

## Cuándo no vale
- **Si el resultado no depende de nadie,** como un registro de asistencia por huella, ocultar el grupo cambia poco.
- **Si el evaluador puede adivinar** por carteles o materiales, el ocultamiento es solo de nombre.
- **No corrige lo que responde el participante.** Para eso ayuda usar un dato que no venga de su palabra: [[complacencia]].
- **La cifra del 68 % no se traslada** a una encuesta social. Sirve para saber que el problema existe y puede ser grande.

## En R
```r
set.seed(7)
videos <- data.frame(docente = 1:60, grupo = rep(c("taller", "control"), 30))
videos$codigo <- sample(1000:9999, 60)                  # lo único que ve quien califica
hoja <- videos[order(videos$codigo), "codigo", drop = FALSE]
binom.test(110, 200)$p.value                            # 0.18: no adivinan
```

## Para el informe
"Las clases se calificaron en video, por personas externas que no sabían qué docentes habían sido capacitados."

## Dónde leerlo
La revisión de <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3589328" target="_blank" rel="noreferrer">Hróbjartsson y otros, 2013</a>, compara evaluadores que sabían y que no. En inglés.
