---
en: range restriction
simbolos: ["r", "u"]
alias: [restricción de rango, range restriction, correlación entre seleccionados, muestra recortada, corrección de Thorndike]
preguntas: ["¿Por qué el puntaje de ingreso no se relaciona con las notas de los admitidos?", "¿Por qué mi examen parece inútil entre los que contraté?"]
respuesta: "Entre los elegidos todos tienen puntajes altos y parecidos, así que el puntaje casi no los distingue. La correlación sale más baja que entre todos los que postularon."
formula: |
  $$\text{real}=\frac{\n{1}{r}\cdot\n{2}{u}}{\sqrt{1+r^2\cdot(\n{3}{u^2-1})}}$$
  1 arriba | correlación entre los elegidos
  2 arriba | cuántas veces más varían los postulantes
  3 abajo | sin recorte vale cero
  lee | la correlación real es la de los elegidos por u, entre la raíz de uno más erre al cuadrado por u al cuadrado menos uno.
figura: rango-recortado
confunde:
  - [sesgo-seleccion, "Es un caso particular. Aquí el sesgo tiene dirección conocida, hacia cero, y se puede corregir si se conoce la dispersión de los postulantes."]
  - [error-en-x, "También baja la correlación, por medir mal. Aquí se midió bien, pero en un grupo muy parecido."]
---
## La idea
Una universidad compara el puntaje de ingreso con las notas de sus alumnos y no ve relación. Alguien propone eliminar el examen. **Pero solo mira a los que aprobaron.** Entre ellos los puntajes casi no cambian.

Es como estudiar si la estatura ayuda en el baloncesto mirando solo a profesionales. Todos son altos, y entonces deciden otras cosas.

$r$ es la correlación entre los elegidos. $u$ compara la desviación estándar del puntaje entre todos los postulantes con la de los elegidos. Si es 2, los postulantes varían el doble.

## Un ejemplo resuelto
Datos inventados. Entre los contratados, el examen y el desempeño tienen una correlación de 0.25. Los puntajes de los postulantes varían el doble:
:::anota
$$\frac{\n{1}{0.25}\cdot\n{2}{2}}{\sqrt{1+0.25^2\cdot\n{3}{3}}}=0.46$$
1 arriba | la que se ve
2 arriba | 10 puntos frente a 5
3 abajo | dos al cuadrado, menos uno
:::
El examen parecía flojo y era razonable. Sin él habrían entrado también los puntajes bajos, y ahí se habría notado.

## Problemas
### Correlación sin recorte
Entre los admitidos la correlación es 0.30. Los postulantes varían el doble que los admitidos. ¿Cuál sería la correlación entre todos? Usa dos decimales.
:::respuesta 0.53
Correcto.
:::
:::si 0.6
Solo multiplicaste por 2. Falta dividir entre la raíz.
:::
:::si 0.15
Dividiste entre 2. Sin recorte la correlación es mayor, no menor.
:::
:::pista
Arriba queda 0.60. Abajo, la raíz de 1.27.
:::
:::solución
$0.60/\sqrt{1+0.09\cdot3}=0.60/1.127=0.53$.
:::
### Cuánto se recortó
La desviación estándar del puntaje es 10 entre los postulantes y 4 entre los contratados. ¿Cuánto vale $u$?
:::respuesta 2.5
Correcto.
:::
:::si 0.4
Dividiste al revés. Los postulantes van arriba.
:::
:::pista
La de todos entre la de los elegidos.
:::
:::solución
$10/4=2.5$.
:::
### Eliminar el examen
Una empresa contrata solo a quienes pasan de 90 puntos. Entre ellos, el puntaje no anuncia quién rinde más. ¿Se elimina el examen?
:::opciones
- No con ese dato: falta ver cómo rendirían los de puntaje bajo :: Correcto. Entre 90 y 100 el examen casi no distingue. Entre 40 y 100, quizá sí.
- Sí, no predice nada :: No predice entre personas que ya son casi iguales en eso.
- No, el examen funciona bien :: Tampoco se sabe. Podría no servir.
:::
:::pista
¿A quién no se está viendo?
:::
:::solución
La primera. Una forma de saberlo es contratar a algunos sin mirar el puntaje y seguirlos.
:::

## Cuándo no vale
- **Si la relación no es una recta,** la fórmula no corresponde.
- **Si se eligió por varias cosas a la vez,** como el examen y la entrevista, el recorte es otro y esta cuenta no lo corrige bien.
- **Corregir de más es fácil.** La revisión de 2022 encontró que durante décadas se infló la validez de las pruebas por usar un $u$ demasiado grande. Se informan la original y la corregida.

## Para el informe
:::anota
"Entre los contratados la correlación es 0.25. {1:Entre todos los postulantes sería cerca de 0.46}, {2:si solo se eligió por el examen}."
1 arriba | la corregida, junto a la original
2 abajo | el supuesto
:::

## Dónde leerlo
- Sociedad de Psicología Industrial de Estados Unidos, <a href="https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance" target="_blank" rel="noreferrer">¿Es la habilidad cognitiva el mejor predictor?</a>, en inglés. Por qué las correcciones antiguas eran demasiado grandes.
