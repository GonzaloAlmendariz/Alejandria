---
en: what works, micronutrient powders for anaemia
simbolos: ["N", "p", "c"]
alias: [anemia infantil, micronutrientes, chispitas, hierro para niños, micronutrient powders, home fortification, anaemia]
preguntas: ["¿Cuánto baja la anemia con micronutrientes?", "¿Por qué bajó la cifra de anemia si no cambió nada?"]
respuesta: "Los micronutrientes en polvo bajan la anemia cerca de 18 %, no la eliminan. Y desde 2024 la cifra peruana depende de la regla con que se cuente."
formula: |
  $$\text{casos evitados}=\n{1}{N}\cdot\n{2}{p}\cdot\n{3}{c}$$
  1 arriba | niños que lo reciben
  2 abajo | parte que tiene anemia
  3 arriba | parte de esos casos que se evita
  lee | los casos evitados son los niños que reciben, por la parte con anemia, por la parte de los casos que se evita.
figura: funciona-anemia
confunde:
  - [resultado-sustituto, "**\"Entregamos todos los sobres, así que bajará la anemia.\"** Es falso si no se comen. Entregar es el primer paso, y comerlo a diario es otro. La otra ficha trata de medir una cosa en lugar de la que importa."]
  - [funciona-desayuno, "Esa es comida en la escuela, para niños mayores. La anemia que más preocupa es la de antes de los tres años."]
---
## La idea
En el Perú, cuatro de cada diez niños de 6 a 35 meses tienen anemia. Una receta conocida es mezclar en su comida un sobre de vitaminas y minerales. **¿Cuánto se puede prometer?**

Una revisión juntó **29 estudios con más de 33 000 niños**:

| Resultado | Cambio |
|:--|:--|
| Riesgo de anemia | Baja 18 % |
| Falta de hierro | Baja 53 % |
| Peso para la edad | No cambia |

**¿Por qué baja mucho más la falta de hierro que la anemia?** Porque no toda anemia viene de ahí. También hay infecciones, parásitos y otras causas que el sobre no toca.

**La cifra también depende de la regla.** Desde 2024 se usa un límite nuevo para decir quién tiene anemia. Con la regla anterior, ese año fueron 43.7 %. Con la nueva, 35.3 %. **Son los mismos niños.** Una serie que mezcla las dos reglas muestra una mejora de 8 puntos que no ocurrió. Con cualquiera de las dos, la anemia subió entre 2021 y 2024.

En la cuenta, $N$ son los niños, $p$ la parte con anemia y $c$ la parte de los casos que se evita.

## Un ejemplo resuelto
Una región atiende a 10 000 niños, con la anemia nacional de 2024 y la regla anterior:
:::anota
$$\n{1}{10\,000}\cdot\n{2}{0.437}\cdot\n{3}{0.18}=787$$
1 arriba | niños
2 abajo | 4370 con anemia
3 arriba | lo que se evita
:::
De 4370 casos quedarían cerca de 3580. La anemia pasa de 43.7 a 35.8 %. **Es un avance importante y está lejos de "erradicar".**

Eso, si toman los sobres como en los estudios. En 2024, solo el 33.8 % de los niños había recibido hierro en los siete días anteriores a la encuesta.

## Problemas
### Casos evitados
Un programa llega a 5000 niños y el 40 % tiene anemia. Se evita el 18 % de los casos. ¿Cuántos casos evita?
:::respuesta 360
Correcto.
:::
:::si 900
Aplicaste el 18 % a todos los niños. Se aplica a los 2000 con anemia.
:::
:::si 1640
Son los casos que quedan.
:::
:::pista
Primero, cuántos tienen anemia.
:::
:::solución
$5000\cdot0.40\cdot0.18=360$.
:::
### Cambio de regla
Una región informa que la anemia bajó de 45 a 36 %. Ese año empezó a usar la regla nueva, que por sí sola resta 8 puntos. ¿Cuántos puntos bajó de verdad?
:::respuesta 1
Correcto. Los otros 8 son la regla.
:::
:::si 9
Incluye el cambio de regla.
:::
:::si 17
Sumaste la regla. Hay que quitarla.
:::
:::pista
De los 9 puntos, ¿cuántos no dependen de los niños?
:::
:::solución
$45-36-8=1$.
:::
### Meta de un plan
Un plan propone bajar la anemia a la mitad en dos años, solo con sobres. ¿Qué respondes?
:::opciones
- Con lo que se conoce, los sobres evitan cerca de uno de cada cinco casos, y para la mitad hacen falta otras medidas :: Correcto. La meta se puede discutir con un número.
- Se logra si se compran más sobres :: El límite no es la compra. Es que se tomen, y que haya anemia por otras causas.
- No vale la pena usarlos :: Evitar uno de cada cinco casos a bajo costo es bastante.
:::
:::pista
Compara la mitad con el 18 %.
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El 18 % es de riesgo relativo.** Donde hay poca anemia, los puntos que baja son pocos.
- **En los estudios hubo seguimiento cercano.** En un programa grande se toman menos sobres.
- **Es información para evaluar programas.** Qué debe tomar un niño lo decide el personal de salud.

## Para el informe
:::anota
"Con una entrega y un consumo como los de los estudios, el programa {1:evitaría cerca de 790 de 4370 casos}. {2:La anemia pasaría de 43.7 a 35.8 %}. {3:Las dos cifras usan la regla anterior a 2024}."
1 arriba | casos de menos
2 abajo | lo que se verá en la encuesta
3 abajo | para no mezclar reglas
:::

## Dónde leerlo
- Cochrane, <a href="https://www.cochrane.org/evidence/CD008959_using-vitamin-and-mineral-powder-mixed-complementary-foods-improve-health-and-nutrition-children" target="_blank" rel="noreferrer">revisión sobre micronutrientes en polvo</a>, en inglés. Se leyó el resumen.
- INEI, <a href="https://proyectos.inei.gob.pe/endes/2024/ppr2/indicadores_de_resultados_de_los_programas_presupuestales_endes_2024.pdf" target="_blank" rel="noreferrer">indicadores de los programas presupuestales, ENDES 2024</a>. Trae la serie con las dos reglas.
