---
en: power of pre-trends tests
simbolos: ["g", "t"]
alias: [poder de la prueba de tendencias previas, tendencias previas no significativas, prueba de tendencias, pre-trends test, pretest, power of pre-trends]
preguntas: ["¿Basta con que las tendencias previas no sean significativas?", "¿Cuánto puede engañar una tendencia que no se detecta?"]
respuesta: "Una prueba de tendencias que sale bien puede dejar pasar un desvío real. Ese desvío crece con los años y puede ser tan grande como el efecto."
formula: |
  $$\text{sesgo}=\n{1}{g}\cdot\n{2}{t}$$
  1 arriba | desvío de cada año
  2 abajo | años desde que empezó
  lee | lo que se confunde con efecto es el desvío de cada año, por los años que pasaron.
figura: prueba-previas
confunde:
  - [paralelas, "**\"No fue significativo, así que las tendencias son paralelas.\"** Es falso. Quizá la prueba no podía verlo. La otra ficha explica el supuesto. Esta, cuánto vale haber pasado la prueba."]
  - [aguanta, "Es lo que se hace después: decir cuánto desvío soporta la conclusión."]
---
## La idea
Un informe muestra los años previos, dice "no se encontraron diferencias significativas" y pasa al efecto. **Falta una pregunta: si hubiera un desvío, ¿la prueba lo habría visto?**

Supón que la brecha entre los dos grupos se abría 1 punto por año antes del programa, por su cuenta. El error estándar de cada año también es de 1 punto. Con un año de comparación, la prueba lo detecta **17 veces de cada 100**. Las otras 83, el informe diría que todo está bien.

**El desvío no se detiene.** Tres años después del programa ya suma 3 puntos, y se leen como efecto.

Un artículo revisó **12 estudios** de revistas importantes con esa pregunta. Buscó el desvío que la prueba detectaría solo la mitad de las veces. En muchos, el sesgo era parecido al efecto que publicaron. Y encontró algo menos evidente: **quedarse solo con los estudios que pasan la prueba puede empeorarlo.** Cuando el azar esconde el desvío de antes, suele exagerar el cambio que viene después.

En la cuenta, $g$ es el desvío de cada año y $t$ los años desde que empezó el programa.

## Un ejemplo resuelto
Un programa de riego informa 4 puntos de mejora al tercer año. La diferencia previa no fue significativa, con error estándar de 1. Los datos son inventados.

**Qué desvío habría pasado sin verse.** La prueba detecta la mitad de las veces un desvío de 1.96 errores estándar. Uno de 1 punto casi siempre pasa.

:::anota
$$\n{1}{1}\cdot\n{2}{3}=\n{3}{3}$$
1 arriba | un desvío que la prueba casi no ve
2 abajo | años desde el programa
3 arriba | puntos que no son efecto
:::
De los 4 puntos, 3 podrían ser la tendencia que ya venía. No está probado que sea así. Lo que no se puede es usar la prueba previa como garantía.

**Qué poner en su lugar:**

1. El gráfico de los años previos con sus intervalos, no solo "no significativo".
1. El desvío más chico que la prueba habría visto.
1. Cuánto desvío resiste la conclusión: ve [[aguanta|sensibilidad del resultado]].
1. La razón por la que los grupos habrían cambiado igual.

## Problemas
### Sesgo acumulado
Antes del programa, la brecha se abría 0.8 puntos al año y nadie lo notó. ¿Cuántos puntos de sesgo hay al cuarto año?
:::respuesta 3.2
Correcto.
:::
:::si 0.8
Es lo de un año.
:::
:::si 0.2
Dividiste. El desvío se acumula año a año.
:::
:::pista
$g\cdot t$.
:::
:::solución
$0.8\cdot4=3.2$.
:::
### Desvío que se ve la mitad de las veces
El error estándar de la diferencia previa es de 1.5 puntos. La prueba usa 1.96. ¿Qué desvío detectaría la mitad de las veces?
:::respuesta 2.94
Correcto. Cualquier desvío menor pasa más veces de las que se detecta.
:::
:::si 1.5
Un desvío de un error estándar se detecta 17 de cada 100 veces.
:::
:::si 4.2
Es el que se detecta 80 de cada 100 veces, con 2.8.
:::
:::pista
Si el desvío está justo en el límite de la prueba, la mitad de las veces cae a cada lado.
:::
:::solución
$1.96\cdot1.5=2.94$.
:::
### Revisar un informe
El informe dice: "La prueba de tendencias previas dio p = 0.31, por lo que se cumple el supuesto". ¿Qué pides?
:::opciones
- El intervalo de las diferencias previas y cuánto desvío resiste el efecto :: Correcto. Con eso se ve si el p alto es porque no hay desvío o porque no se podía ver.
- Que repitan la prueba al 10 % :: Cambia el umbral y sigue sin decir qué desvío se escapa.
- Nada, 0.31 está lejos de 0.05 :: Con pocos datos, un desvío grande también da 0.31.
:::
:::pista
¿Qué número falta para saber si la prueba podía ver algo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cuenta supone un desvío parejo,** el mismo cada año. Uno que aparece de golpe junto con el programa no se ve en ningún año previo.
- **Con muchos años previos** y poco error, la prueba sí informa. El problema es fiarse de ella sin mirar su alcance.
- **Que se pueda explicar por un desvío no prueba que lo haya.** Se informa como un límite.

## Para el informe
:::anota
"Antes del programa la diferencia no fue significativa, {1:pero la prueba solo habría detectado con facilidad desvíos de más de 2.8 puntos al año}. {2:Un desvío de 1 punto al año explicaría 3 de los 4 puntos de mejora}. {3:Por eso damos el efecto como probable}."
1 arriba | el alcance de la prueba
2 abajo | cuánto podría engañar
3 abajo | la conclusión, a su medida
:::

## Dónde leerlo
- Roth, <a href="https://scholar.harvard.edu/sites/scholar.harvard.edu/files/jroth/files/roth_pretrends_testing.pdf" target="_blank" rel="noreferrer">Pre-test with Caution</a>, en inglés. De ahí sale la revisión de los 12 estudios.
