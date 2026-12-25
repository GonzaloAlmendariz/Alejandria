---
en: supply and demand gap
simbolos: ["D", "g", "n", "O"]
alias: [brecha oferta demanda, brecha de servicio, demanda proyectada, oferta optimizada, proyección de la demanda, dimensionar un proyecto]
preguntas: ["¿De qué tamaño debe ser el proyecto?", "¿Cómo calculo la brecha entre oferta y demanda?"]
respuesta: "Es lo que faltará dentro de unos años: la demanda proyectada menos lo que se puede atender hoy con mejoras baratas. Da el tamaño del proyecto."
formula: |
  $$\text{brecha}=\n{1}{D}\cdot(1+\n{2}{g})^{\n{3}{n}}-\n{4}{O}$$
  1 abajo | demanda de hoy
  2 abajo | cuánto crece cada año
  3 arriba | años
  4 arriba | lo que se puede atender
  lee | la brecha es la demanda de hoy, por uno más el crecimiento elevado a los años, menos lo que se puede atender.
figura: brecha-oferta
confunde:
  - [con-sin, "Resta dos futuros, con y sin proyecto. La brecha resta lo que se pedirá y lo que se podrá dar."]
  - [cuello-botella, "**\"La oferta es la suma de lo que puede cada área.\"** Es falso. Es lo que puede la más chica: de nada sirven tres consultorios con un médico."]
---
## La idea
Un proyecto se justifica porque falta algo. **La brecha dice cuánto, y por eso decide el tamaño.** Se arma con dos números medidos en la misma unidad, como consultas al año.

**La demanda** se proyecta. $D$ es la de hoy, $g$ lo que crece cada año y $n$, los años que faltan.

**La oferta** $O$ es lo que se puede atender sin el proyecto, después de ordenar lo que ya existe. La manda el recurso más escaso: personal, equipos o espacio.

Cada uno se puede inflar. Una población que crece demasiado rápido o una oferta sin mejoras simples hacen que el proyecto salga más grande de lo necesario.

## Un ejemplo resuelto
Datos inventados. Un centro recibe 5000 pedidos de consulta al mes, que crecen 3 % por año. Hoy atiende 4000 y, con mejores turnos, 4800. En diez años:
:::anota
$$\n{1}{5000}\cdot(1+\n{2}{0.03})^{\n{3}{10}}-\n{4}{4800}=1920$$
1 abajo | pedidos de hoy
2 abajo | crecimiento
3 arriba | años
4 arriba | con los turnos ordenados
:::
La demanda llega a 6720. Quien usa la oferta de hoy sin ordenar obtiene 2720, 42 % más de proyecto.

## Problemas
### Brecha en dos años
Hoy se piden 1000 atenciones y crecen 10 % por año. Se pueden dar 900. ¿Cuántas faltarán en dos años?
:::respuesta 310
Correcto.
:::
:::si 100
Es la brecha de hoy.
:::
:::si 300
Sumaste 10 % dos veces. El segundo año crece sobre 1100.
:::
:::pista
$1000\cdot1.1^2$.
:::
:::solución
$1210-900=310$.
:::
### Recurso más escaso
Hay consultorios para 180 atenciones al día y médicos para 80. Se piden 120. ¿Cuál es la brecha diaria?
:::respuesta 40
Correcto. Y se resuelve con médicos, no con una obra.
:::
:::si -60
Usaste los consultorios. Sin médicos no atienden.
:::
:::si 0
Hay espacio, pero no quién atienda.
:::
:::pista
¿Cuántas se pueden dar de verdad?
:::
:::solución
$120-80=40$.
:::
### Población y demanda
Un distrito tiene 10 000 niños. El proyecto propone 10 000 cupos de guardería. ¿Qué falta?
:::opciones
- Cuántas familias la usarían y cuántas ya tienen otra :: Correcto. No todos la necesitan ni la buscarían. La población es solo el punto de partida.
- Nada, un cupo por niño :: Habría salas vacías.
- Cuántos niños habrá en diez años :: También hace falta, después de saber qué parte la usaría.
:::
:::pista
¿Todos los niños irían?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el servicio nuevo crea su propia demanda,** el registro de hoy se queda corto. La gente no pide lo que sabe que no hay.
- **Si se proyecta a veinte años con tres datos,** el crecimiento es una apuesta. Se muestra con más de uno.
- **Si el problema es de calidad,** puede no faltar nada en cantidad.

## Para el informe
:::anota
"En diez años faltarán 1920 consultas al mes, {1:con un crecimiento de 3 % por año} y {2:después de ordenar los turnos}."
1 arriba | el supuesto que más mueve la cifra
2 abajo | la oferta mejorada
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/capacitacion/20191203/Guia_Formulacion_Evaluacion.pdf" target="_blank" rel="noreferrer">guía de formulación y evaluación</a>. Cómo se arma la brecha y por qué manda el recurso más escaso.
