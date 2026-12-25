---
en: class imbalance, rare outcomes, undersampling, SMOTE
simbolos: []
alias: [clases desbalanceadas, desbalance de clases, class imbalance, smote, submuestreo, sobremuestreo, resultado poco frecuente, evento raro en un modelo, fraude, balancear la muestra]
preguntas: ["Solo el 2 % es fraude. ¿Tengo que balancear la base?", "¿Por qué mi modelo nunca predice que sí?"]
respuesta: "Casi nunca hace falta balancear. Eso infla las probabilidades sin ordenar mejor. Basta con mover el corte desde el que se dice que sí."
formula: |
  $$\n{1}{\frac{1}{9}}\cdot\n{2}{49}=5.4\;\longrightarrow\;\n{3}{84\,\%}$$
  1 arriba | momios reales de este caso: 10 %
  2 abajo | cuánto los infla balancear una base con 2 %
  3 arriba | lo que dirá el modelo balanceado
  lee | un noveno por cuarenta y nueve da cinco punto cuatro, que es ochenta y cuatro por ciento.
figura: resultado-raro
confunde:
  - [punto-corte, "Ahí se elige el corte según los costos. Eso resuelve casi todo lo que se busca al balancear."]
  - [desiguales, "**\"Tomar más casos de un grupo sesga.\"** No sesga si después se corrige con los pesos. Balancear sin corregir, sí."]
---
## La idea
De cada 100 reclamos, 2 son fraude. El modelo dice "no es fraude" en todos y acierta el 98 %. Parece que no aprendió nada.

**El consejo que se repite** es balancear: botar casos sin fraude, o copiar los que tienen, hasta que haya mitad y mitad. El modelo entonces sí marca fraudes, y da la impresión de haber mejorado.

**Lo que pasó en realidad** es que todas las probabilidades se inflaron. Un reclamo con 10 % de probabilidad de fraude aparece con 84 %. El orden de los reclamos, de más a menos sospechoso, es casi el mismo que antes.

El problema nunca fue el modelo. Fue el corte. Los programas dicen "sí" desde 50 %, y con un resultado raro casi nadie llega. **Se deja el modelo como está y se baja el corte,** según lo que cueste cada error.

En un estudio con pacientes y en 24 simulaciones, balancear no mejoró el orden y dejó las probabilidades muy por encima de la realidad. Bajar el corte logró lo mismo sin estropearlas.

## Un ejemplo resuelto
Una aseguradora tiene 100\,000 reclamos, 2000 con fraude. Son datos inventados. Botó casos sin fraude hasta quedarse con 2000 y 2000.

Los que no eran fraude se redujeron 49 veces, de 98\,000 a 2000. Entonces los momios que ve el modelo quedan multiplicados por 49.

| Probabilidad real | Momios reales | Multiplicados por 49 | Lo que dice el modelo |
|--:|--:|--:|--:|
| 1 % | 0.0101 | 0.49 | 33 % |
| 2 % | 0.0204 | 1.00 | 50 % |
| 10 % | 0.111 | 5.44 | **84 %** |

**Cómo se deshace.** Se dividen los momios entre 49:
:::anota
$$\frac{\n{1}{0.84/0.16}}{\n{2}{49}}\approx0.11\;\longrightarrow\;\n{3}{10\,\%}$$
1 arriba | momios que dice el modelo
2 abajo | cuánto se redujo el grupo grande
3 arriba | la probabilidad real
:::

**El corte que hace lo mismo.** Decir "sí" desde 50 % en el modelo balanceado es decir "sí" desde 2 % en el original. Balancear fue una forma complicada de bajar el corte sin saber a cuánto.

## Problemas
### Deshacer el balanceo
Para balancear se botaron 9 de cada 10 casos sin deserción. El modelo da 60 % a un estudiante. ¿Cuánto es su probabilidad real, en porcentaje?
:::respuesta 13 %
Correcto.
:::
:::si 60
Ese es el número inflado. Los momios reales son diez veces menores.
:::
:::si 6
Dividiste la probabilidad entre 10. Se dividen los momios.
:::
:::pista
Los momios son $0.6/0.4=1.5$. Entre 10, 0.15.
:::
:::solución
$0.15/1.15=0.13$, o sea 13 %.
:::
### Corte equivalente
En una base el 5 % enferma, y se balanceó a mitad y mitad. Decir "sí" desde 50 % en el modelo balanceado, ¿a qué corte equivale en la base completa, en porcentaje?
:::respuesta 5 %
Correcto.
:::
:::si 50
Eso sería sin balancear. El balanceo infló todas las probabilidades.
:::
:::si 2.5
No es la mitad del 5 %. Los momios de 1 a 1 se dividen entre 19.
:::
:::pista
Hay 19 sanos por cada enfermo.
:::
:::solución
Momios de 1 entre 19 son una probabilidad de $1/20=5\,\%$. El corte equivalente es siempre el porcentaje original.
:::
### El 98 % de aciertos
Un equipo descarta un modelo porque "solo dice que no y acierta el 98 %". ¿Qué le propones?
:::opciones
- Mirar si ordena bien y elegir el corte según los costos :: Correcto. El modelo puede ordenar muy bien aunque ninguna probabilidad pase de 50 %.
- Balancear la base :: Cambiaría las respuestas sin ordenar mejor, y arruinaría las probabilidades.
- Buscar un modelo con más aciertos :: Con 2 % de fraude, los aciertos no dicen casi nada.
:::
:::pista
¿Los reclamos con fraude tienen probabilidades más altas que los demás?
:::
:::solución
Se revisan, por ejemplo, los 500 reclamos con mayor probabilidad y se cuenta cuántos fraudes hay. Si son 150, el modelo encontró quince veces más que el azar.
:::

## Cuándo no vale
- **Si hay muy pocos casos con el resultado,** el problema es ese, y copiarlos no agrega información. Se juntan más años o se usa un modelo con pocas variables.
- **Con millones de casos sin fraude,** botar una parte ahorra tiempo. Se corrigen los momios al final.
- **Si el modelo solo se usa para ordenar,** que las probabilidades estén infladas importa menos.
- **El estudio citado usó regresión logística.** En otros modelos hay menos evidencia, y conviene comprobarlo con datos apartados.

## En R
```r
infla <- function(p, k) { o <- p / (1 - p) * k; o / (1 + o) }
infla(c(0.01, 0.02, 0.10), 49)                       # 0.33, 0.50 y 0.84
infla(0.60, 1 / 10)                                  # 0.13, al deshacerlo
infla(0.50, 1 / 19)                                  # 0.05
```

## Para el informe
"El modelo se ajustó con todos los reclamos, sin balancear. Se revisan a mano los que pasan de 4 % de probabilidad de fraude, el corte que resulta del costo de una revisión y de un fraude no detectado."

## Dónde leerlo
El <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9382395" target="_blank" rel="noreferrer">estudio de van den Goorbergh y otros</a> compara tres formas de balancear con no hacer nada, en pacientes y en simulaciones. En inglés.
