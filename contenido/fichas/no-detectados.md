---
en: nondetects, left-censored data
simbolos: [LD]
alias: [no detectado, límite de detección, valores por debajo del límite, menor que, datos censurados, laboratorio, nondetects, detection limit, left-censored]
preguntas: ["¿Qué hago con los resultados que dicen menor que 5?", "¿Puedo reemplazar por la mitad del límite?"]
respuesta: "Es una medida tan baja que el aparato no la distingue de cero. Se sabe que está entre cero y un límite, y así se usa, sin inventarle un valor."
formula: |
  $$\n{1}{\frac{\sum y}{n}}\le\bar y\le\n{2}{\frac{\sum y+m\cdot LD}{n}}$$
  1 abajo | los no detectados como cero
  2 arriba | los m no detectados, en el límite
  lee | el promedio está entre poner ceros y poner el límite de detección.
figura: no-detectados
confunde:
  - [valor-tope, "**\"No detectado quiere decir cero.\"** Es falso: puede haber algo, menos de lo que el aparato alcanza a ver. En la otra ficha los valores chocan con un máximo. Aquí se pierden por abajo."]
---
## La idea
El laboratorio devuelve una tabla con arsénico en el agua: 6, 8, "menor que 5", 14. **"Menor que 5" es un dato.** Dice que el valor está entre 0 y 5. No dice cuál.

**Lo que se hace casi siempre está mal:**
- **Borrarlos.** Quedan solo los altos y el promedio sube.
- **Poner cero.** El promedio baja más de lo que se sabe.
- **Poner la mitad del límite.** Parece razonable, y le inventa al dato un valor que nadie midió. Un estadístico del servicio geológico de Estados Unidos lo revisó durante años: puede borrar diferencias que existen y mostrar otras que no.

**Lo que sí se puede hacer, de más simple a menos:**
1. **Decir los dos extremos:** con ceros y con el límite.
1. **Usar la mediana y los cuantiles.** Si menos de la mitad es no detectada, la mediana no cambia por lo que haya abajo.
1. **Contar cuántos pasan la norma.** Si la norma es mayor que el límite de detección, la cuenta es exacta.
1. **Un modelo de supervivencia,** al revés: los datos se cortan por abajo en vez de por arriba. En R está el paquete NADA.

**Antes de contratar al laboratorio** se pregunta el límite de detección. Si es igual o mayor que la norma, el estudio no podrá decir quién cumple.

## Un ejemplo resuelto
Son datos inventados. Diez pozos, en microgramos por litro, con límite de detección 5: cuatro no detectados, y 6, 7, 8, 10, 14 y 25.
:::anota
$$\n{1}{\frac{70}{10}}=7\qquad\n{2}{\frac{70+4\cdot5}{10}}=9$$
1 abajo | con ceros
2 abajo | con el límite
:::
**El promedio está entre 7 y 9.** La mediana es 6.5, porque los puestos 5 y 6 son 6 y 7, pase lo que pase abajo. Dos de diez pozos superan 10. Ese 20 % es exacto.

Con solo los seis detectados, el promedio sería 11.7. Está fuera de lo posible.

## Problemas
### El promedio más alto posible
De 20 muestras, 5 salieron "menor que 2". Las otras 15 suman 60. ¿Cuál es el promedio más alto que pueden tener las 20?
:::respuesta 3.5
Correcto.
:::
:::si 3
Ese es el más bajo, con ceros.
:::
:::si 4
Dividiste entre 15. Las no detectadas también son muestras.
:::
:::pista
Cada una de las 5 vale como mucho 2.
:::
:::solución
$$\frac{60+5\cdot2}{20}=3.5$$
:::
### Mediana con no detectados
Nueve muestras: tres "menor que 1", y 2, 3, 4, 6, 9 y 20. ¿Cuál es la mediana?
:::respuesta 3
Correcto.
:::
:::si 5
Esa es la mediana de las seis detectadas.
:::
:::si 7.33
Ese es el promedio de las detectadas.
:::
:::pista
El del medio de nueve es el quinto.
:::
:::solución
Los tres primeros puestos son los no detectados. El cuarto es 2 y el quinto, 3.
:::
### Dos laboratorios
El río A se midió con un aparato que ve desde 1, y el B, con uno que ve desde 10. Ninguna muestra tuvo plomo detectable. Alguien puso la mitad del límite. ¿Qué concluirá?
:::opciones
- Que B tiene diez veces más plomo, sin ninguna prueba de eso :: Correcto. Salen 0.5 y 5. Lo que se comparó fueron los aparatos.
- Que los dos ríos están limpios :: Esa sería una lectura prudente, pero con la mitad del límite no sale eso.
- Que no hay diferencia :: Los números que puso, 0.5 y 5, sí se diferencian.
:::
:::pista
¿Cuánto es la mitad de cada límite?
:::
:::solución
La primera. Lo único que se sabe es que A está por debajo de 1 y B, por debajo de 10.
:::

## Cuándo no vale
- **Casi todo es no detectado.** Con 9 de 10 no hay promedio ni mediana que informar. Se dice cuántos se detectaron.
- **Hay varios límites.** Un "menor que 10" puede ser más bajo que un 6. La mediana ya no sale de ordenar: hace falta el modelo.
- **"No detectado" sin límite.** Sin el número no se puede usar. Se le pide al laboratorio.
- **Los extremos están muy separados.** Entonces el aparato no servía para la pregunta.

## En R
```r
y <- c(6, 7, 8, 10, 14, 25); m <- 4; LD <- 5; n <- length(y) + m
c(ceros = sum(y) / n, limite = (sum(y) + m * LD) / n, borrados = round(mean(y), 1))     # 7.0 9.0 11.7
c(mediana = median(c(rep(0, m), y)), pasan = 100 * sum(y > 10) / n)                    # 6.5 20.0
(60 + 5 * 2) / 20                                                                      # 3.5
```

## Para el informe
:::anota
"En 4 de 10 pozos no se detectó arsénico, {1:con un límite de detección de 5}. {2:La mediana es 6.5}. {3:El promedio está entre 7 y 9}."
1 arriba | sin esto no se entiende
2 abajo | no depende de los que faltan
3 abajo | los dos extremos
:::

## Dónde leerlo
- <a href="https://pubs.usgs.gov/publication/70028920" target="_blank" rel="noreferrer">Helsel (2006), sobre reemplazar no detectados</a>. Se leyó el resumen; el artículo completo no estaba abierto.
- <a href="https://r-project.org/nosvn/conferences/useR-2008/abstracts/Helsel+Lee.pdf" target="_blank" rel="noreferrer">Helsel y Lee, el paquete NADA</a>, abierto. Qué métodos trae.
