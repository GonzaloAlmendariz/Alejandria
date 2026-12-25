---
en: A/B testing, nimble evaluation
simbolos: ["n", "d"]
alias: [prueba A/B, prueba rápida, evaluación ágil, test A/B, iteración, A/B testing, nimble evaluation, rapid evaluation, test and learn]
preguntas: ["¿Cómo pruebo rápido cuál mensaje funciona mejor?", "¿Cuánta gente necesito para una prueba A/B?"]
respuesta: "Es un sorteo entre dos maneras de hacer lo mismo, medido con un resultado que aparece pronto. Sirve para mejorar la entrega de un programa."
formula: |
  $$\n{1}{n}\approx\frac{\n{2}{16}\,\n{3}{p(1-p)}}{\n{4}{d}^2}$$
  1 arriba | personas en cada versión
  2 arriba | para poder de 80 %
  3 arriba | cuánto varía un sí o no
  4 abajo | la diferencia que importa
  lee | en cada versión hacen falta unas dieciséis veces pe por uno menos pe, dividido entre el cuadrado de la diferencia que se quiere detectar.
figura: prueba-rapida
confunde:
  - [varias-versiones, "**\"Si la versión B gana, el programa funciona.\"** Es falso. Se sabe que B logra más que A en ese resultado. Las dos podrían no cambiar lo que importa al final. La otra ficha compara versiones de un programa con un grupo sin programa."]
  - [muchas, "Mirar los datos cada día y parar cuando sale significativo aumenta las falsas alarmas. La cantidad de gente se fija antes."]
---
## La idea
Un programa invita a 4000 familias a una campaña de vacunación. Hay dos mensajes de texto posibles. En vez de discutir cuál es mejor, se sortea: 2000 familias reciben uno y 2000 el otro. En dos semanas se cuenta cuántas asistieron.

Eso es una **prueba A/B** (*A/B test*). Es un sorteo como cualquier otro, con tres ventajas prácticas: nadie queda sin atención, el resultado llega pronto y muchas veces ya está en los registros. Por eso se puede repetir: la versión ganadora compite con una nueva.

**La cantidad de gente** depende del cuadrado de la diferencia que importa. Detectar una diferencia de la mitad exige cuatro veces más personas.

## Un ejemplo resuelto
Asistió el 24 % con el primer mensaje y el 30 % con el segundo.

- **Diferencia:** 6 puntos porcentuales.
- **Error estándar:** $\sqrt{\frac{0.24\cdot0.76}{2000}+\frac{0.30\cdot0.70}{2000}}=0.014$.
- **Intervalo de 95 %:** de 3.3 a 8.7 puntos.

El segundo mensaje se queda. Antes de enviarlos se había calculado cuánta gente hacía falta para ver 6 puntos, con una asistencia cercana al 27 %:
:::anota
$$n\approx\frac{\n{1}{16}\cdot\n{2}{0.27\cdot0.73}}{\n{3}{0.06}^2}\approx\n{4}{876}$$
1 arriba | poder de 80 %
2 arriba | asistencia esperada
3 abajo | la diferencia
4 arriba | por mensaje: 2000 alcanzan
:::

## Problemas
### Personas por versión
La asistencia ronda el 20 % y se quiere detectar una diferencia de 4 puntos. ¿Cuántas personas hacen falta en cada versión?
:::respuesta 1600
Correcto.
:::
:::si 64
Falta elevar al cuadrado la diferencia.
:::
:::si 3200
Ese es el total de las dos versiones.
:::
:::pista
$16\cdot0.2\cdot0.8/0.04^2$.
:::
:::solución
$16\cdot0.16=2.56$ y $2.56/0.0016=1600$.
:::
### Resultado que se eligió
Un curso en línea prueba dos portadas. La B logra más clics. Al mes, los alumnos de A y B terminan el curso en la misma proporción. ¿Qué portada conviene?
:::opciones
- Depende de si lo que importa es entrar o terminar :: Correcto. Si terminan en igual proporción y con B entran más, habrá más egresados. Si B atrae a gente a la que no le sirve, hay que mirarlo aparte.
- La A, porque la B no mejoró la proporción que termina :: Falta contar cuántos entraron.
- La B siempre, porque ganó la prueba :: Ganó en clics. Hay que ver qué relación tienen con lo que se busca.
:::
:::pista
Cuenta cuántas personas terminan en total con cada una.
:::
:::solución
La primera. Antes de empezar conviene escribir qué resultado decide y por qué uno rápido lo anticipa.
:::
### Prueba que se detiene antes
El equipo mira los datos cada mañana y detiene la prueba el primer día en que B gana con $p<0.05$. ¿Qué problema hay?
:::opciones
- Aumenta la probabilidad de declarar una diferencia que no existe :: Correcto. Cada mirada es otra oportunidad de que el azar cruce el límite.
- Ninguno, porque se sorteó :: El sorteo evita el sesgo, no las falsas alarmas por mirar muchas veces.
- Se necesita un $p<0.05$ dos días seguidos :: Ayuda poco, porque los datos de un día incluyen los del anterior.
:::
:::pista
¿Cuántas veces se prueba lo mismo?
:::
:::solución
La primera. Se fija la cantidad de gente antes y se mira una vez, o se usa un método hecho para mirar varias veces.
:::

## Cuándo no vale
- **Revisar cada día y parar al ver un ganador** aumenta las falsas alarmas. Si hace falta parar antes, [[mirar-antes|se planean las revisiones]].
- **No reemplaza la evaluación de impacto.** Dice cuál versión entrega mejor, no si el programa cambia la vida de alguien.
- **Los resultados rápidos pueden engañar.** Un mensaje alarmante puede llevar más gente hoy y menos la próxima vez.
- **Si las personas se hablan entre sí,** las que recibieron A se enteran de B: ve [[derrames|derrames]].
- **La regla del 16 es aproximada.** Vale para dos grupos iguales, poder de 80 % y prueba al 5 %. Con lugares sorteados completos hace falta más.
- **Si solo hay un centro donde probar,** no hay a quién sortear. Se empieza con [[ciclo-mejora|ciclos de mejora]].

## En R
```r
n <- function(p, d) 16 * p * (1 - p) / d^2
n(0.27, 0.06)                                              # 876
prop.test(c(600, 480), c(2000, 2000), correct = FALSE)$conf.int   # 0.033 a 0.087
```

## Para el informe
:::anota
"El segundo mensaje llevó a 6 de cada 100 familias más (intervalo de 95 %: de 3 a 9). {1:La cantidad de familias se fijó antes de empezar}. {2:La prueba no dice si la campaña redujo enfermedades}."
1 arriba | no se paró cuando convenía
2 abajo | qué pregunta queda abierta
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/blog/8-14-26/test-learn-adapt-designing-nimble-evaluations-faster-learning" target="_blank" rel="noreferrer">Test, learn, adapt</a>, en inglés. Explica cuándo basta un resultado rápido y da ejemplos de pruebas sucesivas en educación.
