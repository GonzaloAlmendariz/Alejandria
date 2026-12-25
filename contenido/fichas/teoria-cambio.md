---
en: theory of change, results chain
simbolos: ["p_1", "p_2", "p_3"]
alias: [teoría del cambio, teoría de cambio, cadena de resultados, theory of change, results chain, teoría del programa]
preguntas: ["¿Cómo explico de qué manera el programa produciría el cambio?", "El programa no funcionó, ¿falló la idea o la ejecución?"]
respuesta: "Explica paso a paso cómo un programa produciría el cambio que busca, y qué tiene que cumplirse para pasar de un paso al siguiente."
formula: |
  $$\text{llegan al final}=\n{1}{p_1}\times\n{2}{p_2}\times\n{3}{p_3}$$
  1 arriba | la parte que recibe el servicio
  2 abajo | de esos, la parte que lo usa
  3 arriba | de los que lo usan, la parte que mejora
  lee | la parte que recibe, por la parte que usa entre quienes reciben, por la parte que mejora entre quienes usan.
figura: teoria-cambio
confunde:
  - [contrafactual, "**\"Si la teoría del cambio está bien hecha, el programa funciona.\"** Es falso. La teoría dice qué debería pasar. Para saber si pasó se mide cada paso, y para saber si se debió al programa hace falta un contrafactual."]
---
## La idea
Una municipalidad capacita a docentes para que los niños lean mejor. Entre el taller y la lectura hay pasos que alguien tiene que dar: el docente asiste, cambia su clase y el niño practica más. La **teoría del cambio** (*theory of change*) escribe esos pasos y, junto a cada flecha, lo que se está suponiendo.

| Paso | Ejemplo | Supuesto para llegar al siguiente |
|---|---|---|
| Actividad | Taller de 5 días | El horario permite asistir |
| Producto | Docentes capacitados | El taller enseña algo que no sabían |
| Resultado intermedio | Clases distintas | El director lo permite y hay materiales |
| Resultado final | Niños que leen mejor | Los niños asisten con regularidad |

La última columna es la más útil. Ahí está lo que puede fallar, y en su mayoría no lo controla quien ejecuta el programa.

**Dos fallas distintas.** Si los docentes no asistieron, falló la **ejecución**: la idea sigue sin probarse. Si asistieron, cambiaron su clase y los niños no mejoraron, falló la **teoría**. La primera se corrige ejecutando mejor. La segunda pide otro programa. Sin medir los pasos intermedios, las dos dan el mismo resultado final y no se distinguen.

## Un ejemplo resuelto
En un caso inventado hay 200 docentes. Asiste el 80 %. De los que asisten, el 50 % cambia su clase. De esas aulas, el 60 % mejora.
:::anota
$$200\cdot\n{1}{0.8}\cdot\n{2}{0.5}\cdot\n{3}{0.6}=\n{4}{48}$$
1 arriba | asisten 160
2 abajo | cambian su clase 80
3 arriba | mejoran 48 aulas
4 abajo | el 24 % del total
:::

Ningún paso parece malo por separado, y aun así mejora una de cada cuatro aulas. El paso más débil es el segundo: subirlo de 50 % a 75 % llevaría el total de 48 a 72 aulas. Lograr que asistan todos lo llevaría solo a 60.

## Problemas
### Hogares que llegan al resultado
Un programa entrega cocinas mejoradas a 500 hogares. La instala el 90 % de ellos. De los que la instalan, el 40 % la usa todos los días. ¿Cuántos hogares la usan todos los días?
:::respuesta 180 hogares
Correcto: 450 la instalan y 180 la usan.
:::
:::si 200
Aplicaste el 40 % a los 500. Ese porcentaje es de los que la instalaron.
:::
:::si 250
Restaste el 40 % del 90 %. Cada porcentaje se aplica sobre los que quedaron en el paso anterior.
:::
:::pista
Empieza por cuántos hogares la instalan.
:::
:::solución
$500\cdot0.9=450$ hogares la instalan. De ellos la usan $450\cdot0.4=180$.
:::
### Falla de ejecución o de teoría
Un programa da charlas de nutrición a madres para mejorar la dieta de los niños. Las charlas se dictaron, asistió el 95 % y las madres aprendieron lo que se enseñó. La dieta no cambió: en esas familias la compra y la comida las decide la abuela. ¿Qué falló?
:::opciones
- La teoría: supuso que quien aprende es quien decide :: Correcto. Todo se ejecutó como estaba previsto. El supuesto equivocado estaba en la flecha entre aprender y cambiar la dieta.
- La ejecución: hacían falta más charlas :: Asistieron casi todas y aprendieron. Más charlas a la misma persona no cambian quién decide.
- La medición: la dieta es difícil de medir :: Puede serlo, pero el caso ya da una explicación que se puede comprobar.
:::
:::pista
Revisa cada paso y busca el primero que no se cumplió.
:::
:::solución
Las charlas, la asistencia y el aprendizaje se cumplieron. La cadena se corta después, donde se suponía que la madre decide qué se come. Algo parecido encontró la evaluación de un programa de nutrición en Bangladesh.
:::
### Paso que conviene medir
Un programa de becas espera que, en cinco años, los becarios ganen más. La evaluación termina en dos. ¿Qué se puede informar entonces?
:::opciones
- Si se cumplen los pasos previos, como matrícula y permanencia :: Correcto. Si ya fallan, el resultado final no llegará. Si se cumplen, la teoría sigue en pie, sin quedar demostrada.
- El ingreso de los becarios a los dos años :: Muchos todavía estudian. Un ingreso bajo no diría que la beca falló.
- Nada, hay que esperar los cinco años :: Los pasos intermedios ocurren antes y dicen si el programa va por donde se esperaba.
:::
:::pista
¿Qué tiene que pasar antes de que suba el ingreso?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Un dibujo de cajas y flechas no es una teoría.** Falta decir por qué un paso llevaría al siguiente y qué lo puede impedir.
- **La multiplicación supone una sola cadena.** Si alguien puede mejorar por otro camino, por ejemplo con ayuda de otro programa, el resultado total es mayor que el producto.
- **La teoría no se escribe una vez.** Si el programa se adapta en el camino, se actualiza y se guarda la versión anterior, con su fecha.
- **Antes de la teoría va el problema.** Las causas que se decide atender salen del [[arbol-problemas|árbol de problemas]].

## En R
```r
pasos <- c(asiste = 0.8, aplica = 0.5, mejora = 0.6)
200 * cumprod(pasos)            # 160  80  48
# cuánto se ganaría si un solo paso llegara a 100 %
200 * prod(pasos) / pasos       # 60  96  80
```

## Para el informe
:::anota
"El programa {1:capacitó al 80 % de los docentes}, y la mitad de ellos aplicó lo aprendido. {2:La mejora se detiene en ese paso}, antes de llegar a los alumnos."
1 arriba | qué se cumplió, con su cifra
2 abajo | dónde se corta la cadena
:::

## Dónde leerlo
- Rogers, <a href="https://cnxus.org/wp-content/uploads/2022/04/Theory_of_Change_ENG.pdf" target="_blank" rel="noreferrer">Theory of Change</a>, guía breve de UNICEF, en inglés. Cuenta el caso de Bangladesh.
- La evaluación de impacto en la práctica, capítulo 2, sobre la cadena de resultados.
