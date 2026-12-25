---
en: triangle test, sensory discrimination
simbolos: ["p_c", "p_d"]
alias: [prueba triangular, prueba de producto, prueba a ciegas, cambio de receta, prueba sensorial, degustación, triangle test, discrimination test, blind test]
preguntas: ["¿La gente nota el cambio de receta?", "¿Cuántos catadores necesito?", "Acertó la mitad, ¿la mitad nota la diferencia?"]
respuesta: "Cada persona prueba tres vasos, dos iguales y uno distinto, y señala el distinto. Un tercio acierta por suerte, así que hay que descontarlo."
formula: |
  $$\n{1}{p_c}=\n{2}{\frac13}+\frac23\,\n{3}{p_d}$$
  1 arriba | parte que acierta
  2 abajo | los que aciertan adivinando
  3 arriba | parte que de verdad la nota
  lee | aciertan los que notan la diferencia, y un tercio de los que no.
figura: prueba-triangular
confunde:
  - [binomial, "**\"Acertó el 47 %, así que casi la mitad nota la diferencia.\"** Es falso. De los que no notan nada, uno de cada tres acierta igual. Con 47 % de aciertos la nota un 20 %."]
---
## La idea
Una empresa cambia el azúcar por otro endulzante. Quiere saber si sus clientes lo notarán. Preguntar "¿lo nota?" no sirve: muchos dicen que sí por quedar bien.

**Tres vasos.** Dos tienen la misma bebida y uno, la otra. La persona dice cuál es el distinto. Si no nota nada, elige al azar y acierta una de cada tres veces.

**De los aciertos a quienes la notan.** Los que la notan aciertan siempre. Los demás, un tercio. Se despeja:
:::anota
$$p_d=\frac{\n{1}{3\,p_c-1}}2$$
1 arriba | con 33 % de aciertos da cero
:::

**Qué se cuida:**
- El orden de los vasos se sortea: hay seis maneras de ponerlos.
- Los vasos llevan códigos al azar, no A y B.
- Misma temperatura, misma cantidad y mismo color de luz.
- Se prueba con clientes, si la pregunta es sobre clientes. Un catador entrenado nota más.

## Un ejemplo resuelto
Son datos inventados. De 60 clientes, 28 señalan bien el vaso distinto: 47 %.
:::anota
$$p_d=\frac{3\cdot\n{1}{0.467}-1}{2}=0.20$$
1 arriba | $28/60$
:::
**La nota un 20 % de los clientes.** Si nadie la notara, sacar 28 aciertos o más pasaría 2 de cada 100 veces. La diferencia existe.

**Que exista no dice que importe.** Falta preguntar, en otra prueba, cuál prefieren. Puede que ese 20 % prefiera la nueva.

## Problemas
### Quienes notan el cambio
De 90 personas, 48 aciertan. ¿Qué porcentaje nota la diferencia?
:::respuesta 30
Correcto.
:::
:::si 53.3
Esos son los aciertos. Incluyen a los que adivinaron.
:::
:::si 20
Restaste un tercio y ahí paraste. El tercio de suerte es solo de los que no la notan.
:::
:::pista
$48/90=0.533$.
:::
:::solución
$$\frac{3\cdot0.533-1}2=0.30$$
Son 27 personas. De las otras 63, 21 acertaron por suerte: $27+21=48$.
:::
### Prueba con pocas personas
Con 24 personas aciertan 10. Por suerte se esperaban 8. ¿Qué se informa?
:::opciones
- Que la prueba no alcanza para decidir :: Correcto. Con 24 personas, 10 o más aciertos salen por suerte una de cada cuatro veces. Tampoco descarta que un buen grupo la note.
- Que nadie nota la diferencia :: No encontrarla no prueba que no exista.
- Que el 42 % la nota :: Esos son los aciertos, y la mayoría pudo adivinar.
:::
:::pista
¿Qué se puede decir de un resultado que sale seguido por suerte?
:::
:::solución
La primera. Para afirmar que "casi nadie lo nota" se fija antes cuánto es poco, por ejemplo 20 %, y se calcula el tamaño para descartarlo: [[equivalencia|prueba de equivalencia]].
:::

## Cuándo no vale
- **Diferencias muy pequeñas.** Si solo un 10 % la notara, harían falta unas 300 personas para encontrarla 8 de cada 10 veces.
- **Se repite la prueba con la misma persona.** Sus respuestas se parecen. No son 60 clientes, sino 20 probando tres veces.
- **El producto cansa.** Con picante o alcohol el tercer vaso ya no sabe igual.
- **Se busca probar que son iguales.** Esa es otra pregunta y necesita más gente.
- **Los que prueban son empleados.** Conocen el producto y suelen querer que salga bien.

## En R
```r
pd <- function(x, n) (3 * x / n - 1) / 2
round(c(pd(28, 60), pd(48, 90)), 2)                                # 0.20 0.30
round(1 - pbinom(27, 60, 1/3), 3)                                  # 0.022
round(1 - pbinom(9, 24, 1/3), 2)                                   # 0.25
```

## Para el informe
:::anota
"En una prueba triangular, {1:28 de 60 clientes} identificaron la muestra distinta (p = 0.022). Descontado el azar, se estima que {2:cerca del 20 % percibe el cambio}. La prueba {3:no mide preferencia}."
1 arriba | los aciertos
2 abajo | los que la notan
3 abajo | lo que falta saber
:::

## Dónde leerlo
- <a href="https://search.r-project.org/CRAN/packages/sensR/vignettes/methodology.pdf" target="_blank" rel="noreferrer">Guía del paquete sensR</a>, abierta y en inglés. Las pruebas de discriminación, su tamaño de muestra y la diferencia entre buscar un cambio y descartarlo.
