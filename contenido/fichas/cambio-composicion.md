---
en: compositional change
simbolos: ["w"]
alias: [cambio de composición, cambió la gente de la muestra, muestras distintas en cada ronda, compositional change, repeated cross-sections, efecto de composición]
preguntas: ["El promedio subió, ¿mejoró la gente o cambió la gente?", "¿Puedo comparar dos encuestas hechas a personas distintas?"]
respuesta: "Un promedio puede subir porque la gente mejoró o porque ahora hay otra gente. Para separarlo se calcula el segundo promedio con la mezcla del primero."
formula: |
  $$\bar y=\n{1}{w}\cdot\n{2}{\bar y_A}+(1-w)\cdot\n{3}{\bar y_B}$$
  1 arriba | cuánta gente es del grupo A
  2 abajo | cómo le va al grupo A
  3 abajo | cómo le va al resto
  lee | el promedio es la parte del grupo A por su promedio, más la parte del grupo B por el suyo.
figura: cambio-composicion
confunde:
  - [kitagawa, "Esa parte una diferencia en dos pedazos. Aquí se trata de no confundir uno de esos pedazos con el efecto de un programa."]
  - [perdidos, "**\"No perdí a nadie, porque cada ronda es una muestra nueva.\"** Es falso que eso proteja. La población de la que salen puede haber cambiado. En la otra ficha se pierden personas de una misma lista."]
---
## La idea
Un colegio abre una sala de lectura. Al año siguiente su promedio sube un punto. También abrió otro colegio cerca, y los alumnos del campo, que tenían menos nota, se cambiaron. **Nadie aprendió más.** Quedaron los que ya sacaban más.

Pasa cada vez que se compara un grupo con sí mismo en dos momentos y la gente puede entrar o salir:

- **Dos encuestas a personas distintas** en un barrio donde se está mudando gente.
- **Los clientes de una microfinanciera,** porque los que no pagan se van.
- **Quienes trabajan,** al comparar sueldos en una crisis: primero despiden a los que ganan menos, y el sueldo promedio sube.

**Cómo se descubre.** Se compara en las dos rondas lo que un programa no cambia: edad, sexo, educación de los padres, lugar de nacimiento. Si eso se mueve, cambió la gente.

**Cómo se corrige.** Se pesa la segunda ronda para que tenga la mezcla de la primera. Se hace como en la [[calibracion|calibración]].

## Un ejemplo resuelto
El colegio de la sala de lectura, con cifras inventadas:

| | Parte antes | Nota antes | Parte después | Nota después |
|:--|--:|--:|--:|--:|
| Alumnos del campo | 50 % | 10 | 25 % | 10 |
| Alumnos de la ciudad | 50 % | 14 | 75 % | 14 |
| Promedio | | **12** | | **13** |

Con la mezcla de antes, el promedio de después es
:::anota
$$\n{1}{0.5}\cdot\n{2}{10}+0.5\cdot14=12$$
1 arriba | la mezcla de la primera ronda
2 abajo | la nota de la segunda
:::
El punto completo viene de quién quedó. La sala no cambió nada en ninguno de los dos grupos.

**También puede esconder un efecto.** Un programa contra la deserción logra que se queden los alumnos con más dificultades. El promedio baja, y justamente porque funcionó.

## Problemas
### Mejora con la misma mezcla
En la primera ronda, el 60 % es del grupo A, con 10 de nota, y el resto del grupo B, con 14. En la segunda, el 35 % es del grupo A, con 11, y el grupo B sigue en 14. El promedio pasó de 11.6 a 12.95. ¿Cuánto subió, con la mezcla de la primera ronda?
:::respuesta 0.6
Correcto. Menos de la mitad de lo que se veía.
:::
:::si 1.35
Es la subida a simple vista. Incluye que ahora hay menos gente del grupo A.
:::
:::si 1
Es lo que subió el grupo A. El otro no subió nada.
:::
:::pista
Calcula $0.6\cdot11+0.4\cdot14$.
:::
:::solución
$0.6\cdot11+0.4\cdot14=12.2$, y $12.2-11.6=0.6$.
:::
### Un programa que retiene
Un programa logra que dejen de abandonar el colegio los alumnos con peores notas. ¿Qué le pasa al promedio del colegio?
:::opciones
- Puede bajar, aunque el programa funcione :: Correcto. Ahora cuentan alumnos que antes no estaban.
- Sube, porque el programa funciona :: Funciona en retener. Eso agrega notas bajas al promedio.
- No cambia :: Entran al promedio personas con notas distintas de las que ya estaban.
:::
:::pista
¿Qué notas se suman?
:::
:::solución
La primera. Conviene informar cuántos siguen en el colegio, y las notas de quienes habrían seguido igual.
:::
### Qué comparar
Dos encuestas en un barrio, con cinco años entre una y otra. El ingreso subió 20 %. ¿Qué miras para saber si la gente mejoró?
:::opciones
- Desde cuándo vive cada hogar en el barrio y dónde nació el jefe del hogar :: Correcto. Si hay muchos recién llegados, la subida puede ser de quienes se mudaron.
- El tamaño de las dos muestras :: Dice con qué precisión se midió, no quiénes son.
- El ingreso de los barrios vecinos :: Sirve para saber si subió en todas partes. No dice si es la misma gente.
:::
:::pista
¿Son los mismos hogares?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el programa causó el cambio de gente,** pesar no basta. Quienes entraron pueden ser distintos en cosas que no se midieron. Se dan [[cotas-lee|cotas]].
- **Solo corrige lo que se midió.** Si cambió la motivación de la gente, la edad y el sexo no lo muestran.
- **Celdas vacías.** Si en la segunda ronda ya no queda nadie de un grupo, no hay a quién pesar.

## Para el informe
:::anota
"El promedio subió 1.35 puntos. {1:La proporción de alumnos del grupo A bajó de 60 a 35 %}. Con la composición de la primera ronda, {2:la subida es de 0.6 puntos}. {3:Esta es la cifra que comparamos con los demás colegios}."
1 arriba | lo que cambió sin que nadie aprendiera
2 abajo | la parte que sí es mejora
3 abajo | cuál de las dos se usa después
:::

## Dónde leerlo
- Sant'Anna y Xu, <a href="https://arxiv.org/html/2304.13925v3" target="_blank" rel="noreferrer">Difference-in-differences with compositional changes</a>, en inglés y técnico. La introducción cuenta un caso con usuarios de internet.
