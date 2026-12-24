---
orden: 1
titulo: Muestra elegida a ojo
capitulo: 1
fichas: [poblacion, inclusion, dos-etapas]
linea: "Un mapa con 101 parcelas. Se eligen cinco que parezcan representarlas y se comparan con cinco al azar."
apuesta:
  p: "¿Cuántos cuadros mide en promedio una parcela de este mapa?"
  unidad: cuadros
  min: 1
  max: 16
  rangos:
    - [2.5, 16, "Las parcelas grandes ocupan casi todo el mapa, pero son pocas: 83 de las 101 miden un solo cuadro. El promedio cuenta cada parcela una vez."]
---
Este mapa inventado tiene 101 parcelas. La más chica mide un cuadro.

Elige cinco que, a simple vista, representen el tamaño promedio, sin contar cuadros. Después escribe cuánto crees que mide el promedio de todas.

## Después
Una parcela mide en promedio 2.0 cuadros. Al elegir a ojo es fácil quedar por encima, porque las grandes llaman más la atención. Quien elige no lo nota, y tampoco se corrige eligiendo más parcelas de la misma forma.

Al azar, cada parcela tiene la misma [[inclusion|probabilidad de inclusión]]. Una muestra de cinco puede quedar lejos, pero el promedio de muchas muestras coincide con el real.

No todo azar es igual. Si se toma la parcela donde cae un punto del mapa, una de 16 cuadros tiene 16 veces más probabilidad que una de un cuadro. Esas muestras promedian 6.1 cuadros. Esa forma de elegir también es útil, siempre que después se use un peso que la corrija. Es la [[dos-etapas|selección con probabilidad proporcional al tamaño]].

## Señal de aprendizaje
Antes de usar una muestra, preguntas cómo se eligió y si algunos casos tenían más probabilidad de entrar.

## Gemelo
### Encuesta en las aulas
Un colegio tiene 4 aulas de 10 alumnos y una de 60. Se eligen alumnos al azar y a cada uno se le pregunta cuántos hay en su aula. ¿Cuál será, en promedio, la respuesta?
:::respuesta 40
Sí. Seis de cada diez alumnos están en el aula de 60, aunque el promedio por aula es 20.
:::
:::si 20
Ese es el promedio de las cinco aulas. Aquí se eligen alumnos, y el aula grande aparece más.
:::
:::si 35
Ese es el punto medio entre 10 y 60. Cuenta cuántos alumnos darían cada respuesta.
:::
:::pista
Hay 100 alumnos: 40 responden 10 y 60 responden 60.
:::
:::solución
$(40\times10+60\times60)/100=40$.
:::
