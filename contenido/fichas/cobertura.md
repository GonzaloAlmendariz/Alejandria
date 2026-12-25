---
en: targeting, undercoverage, leakage
alias: [cobertura, focalización, subcobertura, filtración, población potencial, población objetivo, población priorizada, error de exclusión, error de inclusión, undercoverage, leakage, targeting]
preguntas: ["¿El programa llegó a quienes debía?", "¿Qué diferencia hay entre población potencial y objetivo?"]
respuesta: "Compara a quienes debía llegar un programa con quienes atendió. La subcobertura cuenta a los que faltaron, y la filtración, a los atendidos que no correspondían."
formula: |
  $$S=\frac{\n{1}{F}}{\n{2}{O}}\qquad L=\frac{\n{3}{E}}{\n{4}{A}}$$
  1 arriba | les tocaba y no recibieron
  2 abajo | todos los que debían recibir
  3 arriba | recibieron y no les tocaba
  4 abajo | todos los atendidos
  lee | la subcobertura son los que faltaron entre los que debían recibir. La filtración son los que sobran entre los atendidos.
figura: cobertura
confunde:
  - [indicadores, "**\"Atendimos a 300 de una meta de 300, así que la cobertura fue de 100 %.\"** Es falso si parte de los 300 no era del grupo objetivo. La meta cuenta atenciones. La cobertura pregunta cuántos de los que debían recibir recibieron."]
  - [otro-lugar, "Aquí se mira a quién llegó el programa, no si el efecto se repetiría en otra población."]
---
## La idea
Un comedor popular debía atender a los 400 hogares pobres de un distrito. Atendió a 300 hogares y cumplió su meta. Al cruzar las listas se ve que solo 240 de ellos eran pobres.

Hay dos errores distintos, y cada uno se divide entre un grupo diferente:

- **Subcobertura** (*undercoverage*). Faltaron 160 hogares pobres de 400: el 40 %.
- **Filtración** (*leakage*). De los 300 atendidos, 60 no eran pobres: el 20 %.

Para calcularlos hay que definir antes a quién se debía llegar. Los programas presupuestales del Perú distinguen tres grupos:

| Grupo | Quiénes son | Ejemplo |
|---|---|---|
| **Población potencial** | Todos los que tienen el problema | Hogares con inseguridad alimentaria |
| **Población objetivo** | Los que además cumplen los criterios del programa | Los que están clasificados como pobres |
| **Población priorizada** | A los que alcanza este año | Los de los primeros cinco distritos |

Elegir los criterios que separan a la población objetivo de la potencial se llama **focalización** (*targeting*).

## Un ejemplo resuelto
El programa puede ampliar el puntaje con que admite. Datos inventados, con 400 hogares pobres:

| Puntaje máximo | Atendidos | De ellos, pobres | Subcobertura | Filtración |
|---|---|---|---|---|
| 30 | 200 | 180 | 55 % | 10 % |
| 40 | 300 | 240 | 40 % | 20 % |
| 50 | 520 | 338 | 15.5 % | 35 % |

Al subir el corte entran más pobres y también más hogares que no lo son. No hay un corte sin errores. Elegirlo es decidir qué error preocupa más, y eso no lo resuelve la estadística.

## Problemas
### Hogares que faltaron
Un programa de becas estaba dirigido a 500 jóvenes. Atendió a 400, y 350 de ellos eran del grupo objetivo. ¿Cuál es la subcobertura?
:::respuesta 0.3
Correcto. Faltaron 150 de 500.
:::
:::si 0.2
Restaste todos los atendidos. Cincuenta de ellos no eran del grupo objetivo.
:::
:::si 0.7
Esa es la parte que sí recibió. La subcobertura es la que faltó.
:::
:::pista
¿Cuántos de los 500 no recibieron?
:::
:::solución
$(500-350)/500=0.3$.
:::
### Atendidos que no correspondían
Un subsidio llegó a 800 hogares, y 600 eran pobres. En la zona hay 1000 hogares pobres. ¿Cuál es la filtración?
:::respuesta 0.25
Correcto. De cada cuatro atendidos, uno no correspondía.
:::
:::si 0.2
Dividiste entre los 1000 hogares pobres. La filtración se calcula entre los atendidos.
:::
:::si 0.4
Esa es la subcobertura.
:::
:::pista
El total de abajo son los atendidos.
:::
:::solución
$(800-600)/800=0.25$.
:::
### Reducción de la filtración
Un ministerio exige más documentos para que no entre nadie que no corresponda. ¿Qué efecto secundario se debe vigilar?
:::opciones
- Que suba la subcobertura :: Correcto. Los hogares más pobres suelen tener menos documentos y menos tiempo para conseguirlos.
- Que suba la filtración :: Es lo que la medida intenta bajar.
- Ninguno, porque los requisitos son iguales para todos :: Un mismo requisito no cuesta lo mismo a todos.
:::
:::pista
¿A quién le cuesta más reunir los papeles?
:::
:::solución
La primera. Por eso las dos cifras se informan juntas.
:::

## Cuándo no vale
- **Bajar un error puede subir el otro.** Cuánto conviene elegir y cuándo es mejor dar a todos está en [[focalizar-o-todos|focalizar o dar a todos]].
- **No dice cuánto se equivocó.** Dejar fuera al hogar más pobre cuenta igual que dejar fuera a uno que está justo bajo el corte.
- **No dice cuánto recibió cada uno.** Dos programas con la misma cobertura pueden entregar montos muy distintos.
- **Depende de cómo se mida la pobreza.** Si la encuesta usa el gasto y el programa usa un puntaje, parte del error es de la medida y no del programa.
- **Llegar no es servir.** Una cobertura completa puede no tener ningún efecto.
- **Cuenta personas, no soles.** Cuánto dinero llega a cada grupo se ve en la [[curva-concentracion]].
- **Se quiere decidir dónde abrir.** Medir la cobertura no basta: [[cubrir-zonas]].

## Para el informe
:::anota
"El programa llegó a {1:240 de los 400 hogares pobres}. De los 300 atendidos, {2:60 no cumplían el criterio}."
1 arriba | subcobertura de 40 %
2 abajo | filtración de 20 %
:::

## Dónde leerlo
- MEF, <a href="https://mef.gob.pe/contenidos/presu_publ/anexos/Anexo2_Contenidos_minimos_PP.pdf" target="_blank" rel="noreferrer">Contenidos mínimos de un programa presupuestal</a>. Define población potencial, objetivo y priorizada.
- <a href="https://ageconsearch.umn.edu/record/16448/files/fc020125.pdf" target="_blank" rel="noreferrer">Cómo ubicar a los pobres con distintos indicadores</a>, IFPRI, en inglés. Compara la subcobertura y la filtración de varias medidas y explica qué no muestran.
