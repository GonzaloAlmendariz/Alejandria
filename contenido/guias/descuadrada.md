---
orden: 4
titulo: Arreglar una muestra descuadrada
preguntas: ["Mi muestra salió con demasiadas mujeres", "¿Cómo pondero para que cuadre con el censo?", "Me contestaron pocos jóvenes"]
---
Que la muestra no se parezca al censo no la invalida. Lo que importa es por qué pasó y si lo que falta tiene que ver con lo que preguntas.

## Separa el diseño del accidente
Quizá elegiste a más gente de una zona a propósito. Eso lo arregla el [[peso|peso de diseño]], y va primero. Lo que siga descuadrado después de ese peso es falta de respuesta o suerte.

## Pregunta quién faltó
Compara a quienes contestaron con la lista de elegidos: zona, tipo de vivienda, día y hora de visita. Si faltan jóvenes y los jóvenes opinan distinto, hay sesgo. Si opinan igual, solo perdiste casos. Mira [[no-responde|cuándo sesga no contestar]].

## Lleva la muestra a totales conocidos
La [[calibracion|calibración]] mueve los pesos lo menos posible hasta que coincidan con el censo. Usa variables que expliquen la respuesta y también lo que preguntas. La cuenta de abajo es de dos variables.
:::calculadora calibracion
:::

## Revisa los pesos extremos
Si alguien termina pesando diez veces más que otro, pocas entrevistas deciden el resultado. Junta categorías o [[recorte|recorta]], y anota cuántos casos tocaste.
:::calculadora desiguales
:::

## Cuenta qué hiciste
:::copia
Los datos se ponderaron por la probabilidad de selección y se calibraron a los totales de sexo, edad y región del censo. El ajuste supone que, dentro de cada combinación de esas variables, quienes no respondieron opinan de forma parecida a quienes sí.
:::
