---
en: analytical quality assurance
alias: [control de calidad del análisis, revisión de cálculos, doble verificación, revisión por otra persona, trazabilidad, registro de decisiones, quality assurance, peer review, reproducible analysis, AQuA Book]
preguntas: ["¿Cómo reviso un informe antes de entregarlo?", "¿Qué hago para que no se me pase un número equivocado?", "¿Quién debe revisar mi análisis?"]
respuesta: "Es revisar que cada número salga bien y que responda la pregunta correcta. Lo hace alguien que no hizo el análisis, con más cuidado cuanto más dependa de él."
figura: control-calidad
confunde:
  - [supervision, "La supervisión de campo revisa entrevistas. Esto revisa lo que pasa después: la base, el código, los cuadros y el texto."]
  - [revisar-evaluacion, "**\"Si el código corre sin errores, el análisis está bien.\"** Es falso. Puede correr perfecto y contar dos veces a los mismos hogares. Allí se revisa el estudio de otro ya terminado; aquí, el propio antes de entregarlo."]
---
## La idea
Hay dos preguntas y hacen falta las dos:

- **¿Está bien hecho?** Los números salen de la base correcta, con los filtros y pesos que se dijo. En inglés, *verification*.
- **¿Es lo que había que hacer?** El cuadro responde la pregunta del cliente. En inglés, *validation*.

Quien hizo el análisis revisa primero, pero no alcanza: vuelve a leer lo que quiso escribir. La guía del gobierno británico separa a quien analiza de quien asegura la calidad, y pide que no sean la misma persona.

**Lista mínima antes de entregar:**

1. **Cada cifra del texto tiene su origen:** el archivo y la línea de código que la produce.
1. **Los totales cierran.** Las categorías suman la base, y la base es la misma en todos los cuadros o se explica por qué no.
1. **Un cuadro se rehace desde cero,** por otra persona y sin ver el código. Se elige el más importante.
1. **Prueba con algo conocido:** la población por región, un dato publicado, un resultado que debería dar cero.
1. **Texto contra cuadro.** "Subió", "la mayoría" y "el doble" se comprueban una por una.
1. **Registro de decisiones:** qué casos se quitaron, por qué y quién lo aprobó.

**Cuánto revisar.** Depende de lo que pasaría si hubiera un error y de qué tan fácil es que lo haya. Un cuadro interno se mira una vez. Una cifra que mueve un presupuesto se rehace dos.

## Un ejemplo resuelto
Una revisora encuentra 7 de cada 10 errores. Un segundo revisor, por su cuenta, encuentra 6 de cada 10. ¿Cuántos pasan los dos filtros?
:::anota
$$\n{1}{(1-0.7)}\cdot\n{2}{(1-0.6)}=0.12$$
1 arriba | lo que se le pasa a la primera
2 abajo | lo que se le pasa al segundo
:::
Pasa el 12 %. Eso vale si revisan **por separado**. Si el segundo mira lo que marcó la primera, o los dos leen con la misma idea equivocada, se les pasa lo mismo a ambos. Por eso el segundo rehace la cuenta en lugar de releerla.

Si un informe tiene 25 errores al empezar, después de los dos quedan unos 3.

## Problemas
### Errores que pasan
Un revisor encuentra la mitad de los errores y otro, por separado, el 80 %. ¿Qué parte de los errores pasa los dos filtros?
:::respuesta 0.1
Correcto.
:::
:::si 0.4
Esa cuenta multiplica lo que encuentran. Se multiplica lo que se les pasa.
:::
:::si 0.2
Eso se le pasa solo al segundo.
:::
:::pista
$0.5\cdot0.2$.
:::
:::solución
$(1-0.5)(1-0.8)=0.1$.
:::
### Un total que no cierra
Un cuadro por región suma 1180 casos y el informe dice que la base es de 1200. ¿Qué se hace primero?
:::opciones
- Buscar los 20 casos y anotar qué pasó con ellos :: Correcto. Pueden no tener región, o haberse perdido al unir dos archivos. Lo segundo afecta a todo lo demás.
- Poner una nota que diga "los totales pueden no coincidir" :: Avisa del problema sin saber cuál es.
- Cambiar la base del cuadro a 1180 :: Puede ser lo correcto al final, después de saber por qué faltan.
:::
:::pista
La diferencia es un síntoma.
:::
:::solución
La primera.
:::
### Qué se rehace
Hay tiempo para rehacer un solo cuadro de los 30 del informe. ¿Cuál?
:::opciones
- El que sostiene la recomendación principal :: Correcto. Es donde un error cuesta más.
- El más fácil, para confirmar que el código funciona :: Confirma lo que casi seguro estaba bien.
- Uno elegido al azar :: Es buena idea para estimar cuántos errores hay. Aquí conviene proteger primero lo que más importa.
:::
:::pista
¿Dónde haría más daño un error?
:::
:::solución
La primera. Si sobra tiempo, el azar viene después.
:::

## Cuándo no vale
- **Revisar al final llega tarde.** Si el error está en la pregunta o en la muestra, ya no se corrige. Se revisa también el plan.
- **No quita la incertidumbre.** Un cálculo perfecto sobre 100 encuestas sigue teniendo un margen grande.
- **Una lista larga se marca sin leer.** Es mejor corta y con el nombre de quien revisó cada punto.

## Para el informe
:::anota
"Los cuadros 1 a 4 {1:los rehízo otra persona a partir de la base original}, con el mismo resultado. {2:Se excluyeron 14 entrevistas incompletas}; el anexo 5 lista cada decisión."
1 arriba | qué se revisó y cómo
2 abajo | lo que otro necesita para repetirlo
:::

## Dónde leerlo
- Gobierno británico, <a href="https://www.gov.uk/guidance/the-aqua-book" target="_blank" rel="noreferrer">The AQuA Book</a>, en inglés. Define quién encarga, quién analiza, quién asegura y quién aprueba, y cuánto revisar según el riesgo.
- <a href="https://docs.data-community.publishing.service.gov.uk/analysis/best-practice/analytical-quality-assurance" target="_blank" rel="noreferrer">Quality assuring analysis</a>, en inglés. Es una versión de una página.
