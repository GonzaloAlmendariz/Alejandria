---
en: validity of selection procedures, structured interview
simbolos: ["r", "z"]
alias: [validez predictiva, predictive validity, selección de personal, entrevista estructurada, entrevista de trabajo, contratar personal, pruebas de selección]
preguntas: ["¿Sirve la entrevista para elegir a quién contratar?", "¿Qué predice mejor el desempeño en un trabajo?"]
respuesta: "Es la correlación entre lo que se midió al contratar y cómo trabaja después. La entrevista con las mismas preguntas para todos ronda 0.42: ayuda, y se equivoca seguido."
formula: |
  $$\text{desempeño}=\n{1}{r}\cdot\n{2}{z}$$
  1 abajo | validez de la prueba
  2 arriba | qué tan arriba salió el candidato
  lee | el desempeño esperado, en desviaciones, es la validez por el puntaje, también en desviaciones.
figura: validez-seleccion
confunde:
  - [punto-corte, "Decide desde qué puntaje se aprueba. Aquí se mide si el puntaje anuncia algo."]
  - [correlacion, "Es la misma cuenta. Se llama validez cuando una de las dos es el desempeño que se quería anticipar."]
---
## La idea
Toda forma de contratar es un pronóstico. **Se puede medir cuánto acierta:** se guarda el puntaje de cada persona y se compara, un año después, con su trabajo.

$r$ es esa correlación. $z$ dice cuántas desviaciones estándar salió el candidato por encima del promedio. Con $r=0$ la entrevista es un sorteo. Con 1, adivina.

Una revisión de 2022 juntó décadas de estudios:

| Forma de elegir | Validez |
|:--|--:|
| Entrevista con preguntas iguales para todos | 0.42 |
| Prueba de conocimientos del puesto | 0.40 |
| Hacer una parte del trabajo | 0.33 |
| Prueba de razonamiento | 0.31 |

**Ninguna pasa de la mitad.** Combinar dos que miden cosas distintas ayuda más que afinar una.

## Un ejemplo resuelto
Una candidata sale una desviación y media por encima del promedio en una entrevista con preguntas iguales para todos:
:::anota
$$\n{1}{0.42}\cdot\n{2}{1.5}=0.63$$
1 abajo | validez de la entrevista
2 arriba | desviaciones sobre el promedio
:::
Se espera que trabaje 0.63 desviaciones mejor que el promedio, no 1.5. **La entrevista exagera a los mejores,** como toda [[regresion-media|medición con ruido]].

Con validez 0.42, si se contrata a alguien que sale una desviación arriba, la probabilidad de que rinda más que el promedio es 68 %. Al azar sería 50 %.

## Problemas
### Desempeño esperado
Una prueba tiene validez 0.30. Un candidato sale dos desviaciones por encima del promedio. ¿Cuántas desviaciones se espera que rinda por encima?
:::respuesta 0.6
Correcto.
:::
:::si 2
Así sería con una prueba perfecta.
:::
:::si 0.15
Dividiste. Se multiplica.
:::
:::pista
Validez por puntaje.
:::
:::solución
$0.30\cdot2=0.6$.
:::
### Diferencias explicadas
La validez de una entrevista es 0.40. ¿Qué porcentaje de las diferencias de desempeño explica? Es el cuadrado de la correlación.
:::respuesta 16
Correcto.
:::
:::si 40
Es la correlación. Falta elevarla al cuadrado.
:::
:::pista
0.40 por 0.40.
:::
:::solución
$0.40^2=0.16$. El 84 % restante depende de otras cosas: el jefe, el equipo, la vida.
:::
### Un error de contratación
Con entrevistas iguales para todos, una empresa contrató bien a siete de diez. El gerente quiere volver a conversar libremente porque "falló con tres". ¿Qué se le dice?
:::opciones
- Que se compare con lo que acertaba antes, no con diez de diez :: Correcto. Ningún método acierta siempre. Importa cuál falla menos.
- Que tiene razón, el método falló :: Fallar tres de diez puede ser mejor que lo anterior.
- Que diez casos demuestran que funciona :: Son muy pocos para demostrarlo.
:::
:::pista
¿Contra qué se juzga un método?
:::
:::solución
La primera. Se guardan los puntajes de todos y se revisa con más casos.
:::

## Cuándo no vale
- **Solo se ve a los contratados.** De los rechazados no se sabe cómo habrían trabajado, y eso baja la correlación: [[rango-recortado|validez entre los contratados]].
- **Si el desempeño es la nota del jefe,** se mide lo que piensa el jefe: [[nota-jefe|notas de distintos jefes]].
- **Un método válido puede dejar fuera a un grupo** sin razón. Se revisa siempre: [[cuatro-quintos|regla de los cuatro quintos]].

## Para el informe
:::anota
"Se propone {1:una entrevista con las mismas seis preguntas y una hoja de puntaje}. {2:Acierta más que una conversación libre y también se equivoca}."
1 arriba | qué se hará
2 abajo | qué esperar
:::

## Dónde leerlo
- Sociedad de Psicología Industrial de Estados Unidos, <a href="https://www.siop.org/tip-article/is-cognitive-ability-the-best-predictor-of-job-performance" target="_blank" rel="noreferrer">¿Es la habilidad cognitiva el mejor predictor?</a>, en inglés. Resume la revisión de Sackett y otros, de 2022, de donde salen los cuatro valores.
