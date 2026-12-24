---
orden: 4
titulo: Ponderación de una muestra desbalanceada
preguntas: ["Mi muestra salió con demasiadas mujeres", "¿Cómo pondero para que cuadre con el censo?", "Me contestaron pocos jóvenes"]
---
Una muestra distinta del censo todavía puede usarse. Importa por qué es distinta y si esa diferencia se relaciona con lo que se pregunta.

## Peso de diseño
Si se eligió a más gente de una zona a propósito, lo corrige el [[peso|peso de diseño]], que se aplica primero. Las diferencias que quedan después se deben a la falta de respuesta o al azar.

## Perfil de quienes no respondieron
Compara a quienes contestaron con la lista de elegidos: zona, tipo de vivienda, día y hora de visita. Si faltan jóvenes y los jóvenes opinan distinto, hay sesgo. Si opinan igual, solo se pierden casos. La explicación está en [[no-responde|sesgo por falta de respuesta]].

## Calibración a totales conocidos
La [[calibracion|calibración]] cambia los pesos lo menos posible hasta que coincidan con el censo. Conviene usar variables relacionadas con la respuesta y con el tema de la encuesta. El cálculo siguiente usa dos variables.
:::calculadora calibracion
:::

## Pesos extremos
Si una persona pesa diez veces más que otra, pocas entrevistas deciden el resultado. Se pueden juntar categorías o [[recorte|recortar los pesos]]. Anota cuántos casos cambiaron.
:::calculadora desiguales
:::

## Texto para el informe
:::copia
Los datos se ponderaron por la probabilidad de selección y se calibraron a los totales de sexo, edad y región del censo. El ajuste supone que la diferencia entre quienes respondieron y quienes no se explica por esas variables, cada una por separado.
:::

Si se ponderó por cada combinación de sexo, edad y región, y no por totales separados, el supuesto es otro: dentro de cada combinación, quienes no respondieron opinan de forma parecida a quienes sí.
