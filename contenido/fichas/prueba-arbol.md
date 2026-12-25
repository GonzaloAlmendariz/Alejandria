---
en: tree testing
simbolos: []
alias: [prueba de árbol, prueba del menú, menú de una página web, encontrar un trámite, arquitectura de información, nombres de un menú, tree test, information architecture]
preguntas: ["¿La gente encuentra lo que busca en el menú?", "¿Cómo pruebo un menú antes de construir la página?"]
respuesta: "Se muestra solo el menú, en palabras y sin diseño, y se pide buscar algo. Se cuenta quién llega al lugar correcto y quién llega sin dar vueltas."
formula: |
  $$\text{éxito}=\frac{\n{1}{\text{directo}}+\n{2}{\text{con vueltas}}}{\n{3}{\text{todas}}}$$
  1 arriba | a la primera
  2 arriba | retrocedió y llegó
  3 abajo | también las que no llegaron
  lee | las que llegaron, a la primera o con vueltas, entre todas las que buscaron.
figura: prueba-arbol
confunde:
  - [tarjetas-grupos, "**\"Agruparon así las tarjetas, entonces van a encontrar todo.\"** Es falso: ordenar no es buscar. En la otra ficha la gente arma los grupos y se propone un menú. Aquí ese menú se pone a prueba."]
---
## La idea
Una municipalidad tiene 80 trámites en su página. ¿Van por área, "Gerencia de Rentas", o por lo que la gente quiere hacer, "Pagar"? **Se puede saber antes de diseñar nada.** Se escribe el menú como una lista que se abre por niveles y se pide: "Quiere pagar los arbitrios de su casa. ¿Dónde entraría?".

**Se miran tres números por tarea:**
- **Éxito.** Qué parte termina en el lugar correcto.
- **Éxito directo.** Qué parte llega sin retroceder.
- **Primer paso.** A dónde entra al inicio. Si la mayoría entra mal ahí, el nombre del primer nivel engaña.

**Cómo leer las combinaciones:**

| Éxito | Directo | Qué pasa |
|:--|:--|:--|
| Alto | Alto | El menú funciona |
| Alto | Bajo | Se encuentra, buscando en varios sitios |
| Bajo | Alto | Van seguros al lugar equivocado |
| Bajo | Bajo | No saben por dónde empezar |

**Cuánta gente y cuántas tareas.** Una guía de la Universidad de Glasgow pide de 15 a 50 personas y de 5 a 8 tareas. Más tareas cansan, y la gente aprende el menú.

**La tarea no usa las palabras del menú.** Si el menú dice "Arbitrios", se pide "pagar la limpieza y el serenazgo".

## Un ejemplo resuelto
Son datos inventados. A 40 personas se les pide buscar dónde pagar los arbitrios: 18 llegan directo, 10 llegan después de retroceder y 12 terminan en otro lugar.
:::anota
$$\frac{\n{1}{18+10}}{40}=70\,\%\qquad\frac{18}{40}=\n{2}{45\,\%}$$
1 arriba | llegaron
2 arriba | llegaron a la primera
:::
De las 40, 21 abrieron primero "Servicios", y la respuesta estaba en "Tributos". **El arreglo es poner el enlace en los dos sitios o cambiar el nombre.**

## Problemas
### Éxito total
De 50 personas, 20 llegan directo y 15 llegan con vueltas. ¿Qué porcentaje de éxito es?
:::respuesta 70
Correcto.
:::
:::si 40
Ese es el éxito directo.
:::
:::si 30
Esa es la parte que no llegó.
:::
:::pista
$20+15$ de 50.
:::
:::solución
$$35/50=70\,\%$$
:::
### Directos entre los que llegaron
De 50 personas, 20 llegan directo y 15 llegan con vueltas. Entre quienes llegaron, ¿qué porcentaje fue directo?
:::respuesta 57.1 0.2
Correcto.
:::
:::si 40
Dividiste entre las 50. Se pide entre las que llegaron.
:::
:::si 75
Dividiste 15 entre 20.
:::
:::pista
Llegaron 35.
:::
:::solución
$$20/35=57.1\,\%$$
:::
### Seguros y equivocados
En una tarea, solo el 25 % llega al lugar correcto. Casi nadie retrocede. ¿Qué problema hay?
:::opciones
- Un nombre del menú promete algo que no tiene, y la gente confía en él :: Correcto. Se mira a dónde entraron y se cambia ese nombre.
- El menú es muy largo :: Con un menú largo se verían vueltas y dudas.
- Las personas no se esforzaron :: Fueron a un lugar, y casi todas al mismo.
:::
:::pista
¿Dudaron o estaban seguras?
:::
:::solución
La primera. Es peor que perderse, porque nadie pide ayuda.
:::

## Cuándo no vale
- **La gente usa el buscador.** Si casi todos escriben en vez de abrir el menú, se prueba el buscador.
- **El diseño también guía.** Un botón grande en la portada cambia todo. Esto prueba solo las palabras.
- **Hay dos respuestas correctas y se anotó una.** Se listan todas antes de empezar.
- **Se prueba con quienes trabajan ahí.** Ya saben qué hace cada gerencia.

## En R
```r
directo <- c(18, 20); vueltas <- c(10, 15); todas <- c(40, 50)
rbind(exito = 100 * (directo + vueltas) / todas, directo = 100 * directo / todas)      # 70 70, 45 40
round(100 * 20 / 35, 1)                                                                # 57.1
```

## Para el informe
:::anota
"{1:El 70 % encontró dónde pagar los arbitrios, y el 45 % a la primera} (40 personas). {2:La mitad entró primero a "Servicios"}. {3:Se propone enlazarlo desde ahí}."
1 arriba | los dos porcentajes
2 abajo | por qué
3 abajo | el arreglo
:::

## Dónde leerlo
- <a href="https://www.gla.ac.uk/myglasgow/ux/deliver/treetesting" target="_blank" rel="noreferrer">Universidad de Glasgow, prueba de árbol</a>, abierta. Pasos, número de personas y de tareas.
