---
en: population growth rate, doubling time
simbolos: ["r"]
alias: [tasa de crecimiento, crecimiento poblacional, tiempo de duplicación, crecimiento exponencial, población entre censos, proyección de población, growth rate, doubling time]
preguntas: ["¿Cuánto crece una población al año?", "¿Cuánta gente había entre dos censos?"]
respuesta: "La tasa anual sale del logaritmo del cociente entre las dos poblaciones, dividido entre los años. Dividir el porcentaje total entre los años da de más."
formula: |
  $$r=\frac{\n{1}{\ln(P_2/P_1)}}{\n{2}{t}}$$
  1 arriba | cuántas veces creció, en logaritmo
  2 abajo | años entre las dos fechas
  lee | la tasa es el logaritmo de la población final entre la inicial, dividido entre los años.
figura: crecimiento
calculadora: crecimiento
confunde:
  - [log, "**\"Creció 30 % en 8 años: 3.75 % por año.\"** Es falso: el segundo año crece sobre lo que ya creció el primero. Con 3.75 % anual se habría pasado del 30 %."]
---
## La idea
Una población crece sobre sí misma, como un ahorro que gana intereses. Con una tasa constante $r$:
:::anota
$$P_2=P_1\,\n{1}{e^{rt}}$$
1 arriba | por cuánto se multiplica en $t$ años
:::

Al despejar $r$ sale la fórmula de arriba. Con ella se responden tres preguntas:

**¿Cuánta gente había en un año intermedio?** Se usa la misma fórmula con ese $t$. Sirve para el denominador de una tasa entre dos censos.

**¿En cuánto tiempo se duplica?** Cuando $e^{rt}=2$:
:::anota
$$t=\frac{\n{1}{\ln2}}{r}\approx\frac{\n{2}{70}}{r\text{ en }\%}$$
1 arriba | $0.693$
2 arriba | una regla para hacerla de memoria
:::

**¿De dónde viene?** De los que nacen menos los que mueren, y de los que llegan menos los que se van.

En el Perú, según el INEI, la población crecía 2.8 % al año entre 1961 y 1972. A ese ritmo se duplicaba en 25 años. Entre 2017 y 2025 creció 1.2 %: serían 58.

## Un ejemplo resuelto
Un distrito tenía 20 000 habitantes en un censo y 26 000 ocho años después, con datos inventados.
:::anota
$$r=\frac{\ln\n{1}{1.3}}{8}=\frac{0.262}{8}=\n{2}{3.28\,\%}$$
1 arriba | $26\,000/20\,000$
2 abajo | al año
:::

Cinco años después del primer censo había $20\,000\cdot e^{0.0328\cdot5}=23\,564$. Una línea recta habría dado 23 750.

A ese ritmo se duplicaría en $69.3/3.28=21$ años.

## Problemas
### Tasa anual
Una ciudad pasa de 50 000 a 60 000 habitantes en 10 años. ¿Cuánto crece al año, en porcentaje?
:::respuesta 1.82 0.006 %
Correcto.
:::
:::si 2
Repartiste el 20 % en partes iguales. No cuenta que cada año crece sobre el anterior.
:::
:::pista
$\ln1.2=0.1823$.
:::
:::solución
$0.1823/10=1.82\,\%$.
:::
### Tiempo de duplicación
Una zona crece 3.5 % al año. Con la regla de 70, ¿en cuántos años se duplica?
:::respuesta 20 0.3
Correcto.
:::
:::si 28.6
Dividiste 100 entre la tasa. Eso supone que cada año se agrega la misma cantidad de gente.
:::
:::pista
$70/3.5$.
:::
:::solución
$20$ años. Exacto, 19.8. En ese tiempo hacen falta el doble de aulas solo para quedar igual.
:::
### Proyección a treinta años
Un distrito nuevo creció 9 % al año en la última década. Un plan calcula con esa tasa su población dentro de 30 años. ¿Qué le dirías?
:::opciones
- Que saldrían 15 veces más habitantes: esa tasa viene de gente que llegó y no puede seguir igual :: Correcto. El suelo se acaba y la migración cambia.
- Que está bien, es la tasa observada :: Una tasa de diez años describe esos diez años.
- Que debe sumar 9 % treinta veces :: Eso da 3.7 veces y tampoco responde al problema.
:::
:::pista
Calcula $e^{0.09\times30}$.
:::
:::solución
$e^{2.7}=14.9$. Las proyecciones serias trabajan por edades, con supuestos sobre nacimientos, muertes y migración, y muestran más de un escenario.
:::

## Cuándo no vale
- **Para proyectar lejos.** La tasa constante es una cuenta para un intervalo corto.
- **Si cambió el límite del distrito** o la forma de contar entre los dos censos.
- **Si el conteo tuvo omisión,** y sobre todo si fue distinta en cada censo. Dos puntos de omisión en un censo mueven la tasa de diez años en 0.2 puntos.
- **Con pérdidas de golpe,** como un desastre. No hay una tasa que describa eso.
- **De dónde sale el tiempo de duplicación** está en [[crece-porcentaje]].

## En R
```r
r <- log(26000 / 20000) / 8
100 * r                                        # 3.28
20000 * exp(r * 5)                             # 23563.8
log(2) / r                                     # 21.1 años
```

## Para el informe
"La población del distrito creció 3.3 % al año entre los dos censos. A mitad del periodo se estima en 23 000 habitantes, con crecimiento constante, y ese número se usa como denominador."

## Dónde leerlo
<a href="https://grodri.github.io/demography/grdt" target="_blank" rel="noreferrer">Growth Rates and Doubling Times</a>, de Germán Rodríguez, en inglés, con doscientos años de censos de Estados Unidos. Las tasas del Perú vienen de <a href="https://www.gob.pe/en/institucion/inei/noticias/1207380-inei-poblacion-del-peru-superara-los-39-millones-en-el-2050" target="_blank" rel="noreferrer">una nota del INEI</a>.
