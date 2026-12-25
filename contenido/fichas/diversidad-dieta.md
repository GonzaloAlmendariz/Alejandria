---
en: Minimum Dietary Diversity for Women, MDD-W
simbolos: [g]
alias: [diversidad de la dieta, diversidad alimentaria, dieta variada, grupos de alimentos, MDD-W, recordatorio de 24 horas, dietary diversity]
preguntas: ["¿Cómo mido si la gente come variado?", "¿Qué grupos de alimentos se preguntan?", "¿Puedo decir que una mujer come mal?"]
respuesta: "Es la parte de las mujeres de 15 a 49 años que ayer comió de al menos cinco de diez grupos de alimentos. Describe al grupo, no a cada una."
formula: |
  $$\text{diversidad}=\frac{\n{1}{\#\{g\ge5\}}}{\n{2}{n}}$$
  1 arriba | mujeres con cinco grupos o más
  2 abajo | todas las entrevistadas
  lee | de cada cien mujeres, cuántas comieron ayer de cinco grupos o más.
figura: diversidad-dieta
confunde:
  - [hambre, "**\"Comió de tres grupos, así que pasa hambre.\"** Es falso. Puede comer mucho y poco variado. En la otra ficha se pregunta si faltó comida. Aquí, de qué se compuso."]
---
## La idea
Medir todo lo que come una persona toma horas. Contar de cuántos grupos comió ayer toma pocos minutos, y dice bastante sobre las vitaminas y minerales de la dieta de una población.

Los diez grupos:

| | |
|:--|:--|
| 1. Cereales, papa, yuca, plátano de freír | 6. Huevos |
| 2. Menestras | 7. Verduras de hoja verde oscuro |
| 3. Nueces y semillas | 8. Otras verduras y frutas con vitamina A |
| 4. Leche, queso, yogur | 9. Otras verduras |
| 5. Carne, ave, pescado | 10. Otras frutas |

**Cada grupo cuenta una vez.** Arroz con papa es un grupo. Mango y zapallo caen en el mismo, el 8.

**Lo mínimo no cuenta.** Los alimentos que se suelen comer en menos de 15 gramos no van en la lista, y lo que solo da sabor no se marca. El culantro del aderezo no es una verdura comida.

**Dos maneras de preguntar.** Leer una lista de alimentos, uno por uno, o pedir que cuente todo lo que comió ayer y marcar los grupos. La lista es más rápida. Lleva los nombres que se usan en la zona.

## Un ejemplo resuelto
Son datos inventados. Ocho mujeres comieron de 3, 4, 4, 4, 5, 5, 6 y 7 grupos.
:::anota
$$\frac{\n{1}{4}}{8}=50\,\%\qquad\text{promedio}=\n{2}{4.75}$$
1 arriba | las de 5, 5, 6 y 7
2 arriba | ayuda a ver cuánto falta
:::
**La mitad llega al mínimo.** Tres se quedaron a un solo grupo. Si el proyecto promueve huevos o menestras, esas tres pueden pasar.

Se dan las dos cifras y, además, qué parte comió de cada grupo. Eso dice qué falta.

## Problemas
### Grupos de un día
Una mujer comió ayer arroz, papa, frejoles, un huevo, tomate y una manzana. ¿De cuántos grupos comió?
:::respuesta 5
Correcto. Llega justo al mínimo.
:::
:::si 6
Arroz y papa son del mismo grupo.
:::
:::si 4
El tomate y la manzana son de grupos distintos: otras verduras y otras frutas.
:::
:::pista
Arroz y papa cuentan una vez.
:::
:::solución
Cereales y raíces, menestras, huevos, otras verduras, otras frutas: cinco.
:::
### Resultado de una persona
Una promotora quiere usar la pregunta para decir qué madres necesitan consejería. ¿Qué le respondes?
:::opciones
- Que el indicador describe al grupo, porque un solo día no representa a cada una :: Correcto. Ayer pudo ser un día raro. En un grupo grande, los días raros se compensan.
- Que use el corte de cinco, que para eso está :: El corte sirve para la población. Una mujer que ayer comió de cuatro puede comer de siete casi siempre.
- Que pregunte por la última semana :: La gente recuerda mal una semana entera, y casi todos llegarían a cinco.
:::
:::pista
¿Comes lo mismo todos los días?
:::
:::solución
La primera. La guía de Naciones Unidas dice que no se use para la dieta de una persona.
:::

## Cuándo no vale
- **Se compara sin mirar la época.** En cosecha hay fruta. Dos rondas se hacen en el mismo mes.
- **Se encuestó en feriado o después de una fiesta.** Se reparten las entrevistas entre los días de la semana.
- **Se usa con niños pequeños.** Tienen su propia lista y su propio corte.
- **Se lee como calidad de la dieta.** No mide exceso de azúcar, de sal ni de frituras.
- **Se cambió la lista de alimentos entre rondas.** Una lista más larga recoge más grupos.

## En R
```r
g <- c(3, 4, 4, 4, 5, 5, 6, 7)
c(minimo = 100 * mean(g >= 5), promedio = mean(g), a_un_grupo = sum(g == 4))   # 50 4.75 3
```

## Para el informe
:::anota
"El 50 % de las mujeres de 15 a 49 años {1:consumió el día anterior al menos cinco de diez grupos de alimentos}. Los menos consumidos fueron {2:hojas verdes y huevos}. El indicador {3:no describe la dieta de cada persona}."
1 arriba | la definición completa
2 abajo | lo que sirve para actuar
3 abajo | el límite
:::

## Dónde leerlo
- <a href="https://unstats.un.org/sdgs/metadata/files/Metadata-02-02-04b.pdf" target="_blank" rel="noreferrer">Naciones Unidas, indicador 2.2.4</a>, abierto y en inglés. Los diez grupos, los 15 gramos y lo que el indicador no dice.
