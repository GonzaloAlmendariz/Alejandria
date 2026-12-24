---
en: ratio estimation
simbolos: ["B̂"]
alias: [estimador de razón, razón, cociente, ratio, ratio estimator, estimación por razón, estimador de hajek, hajek, variable auxiliar, tasa, por hogar]
preguntas: ["¿Cómo calculo gasto por persona a partir de una muestra de hogares?", "¿Cómo uso un total que ya conozco para mejorar mi estimación?"]
respuesta: "Divide dos totales de la misma muestra. Si suben y bajan juntos, buena parte de la variación se cancela al dividir."
formula: |
  $$\n{1}{\hat B}=\frac{\n{2}{\sum_{\mathcal S}w_iy_i}}{\n{3}{\sum_{\mathcal S}w_ix_i}}$$
  1 arriba | soles por persona, estimado
  2 arriba | todos los soles
  3 abajo | todas las personas
  lee | el total de una cosa entre el total de la otra, los dos de la misma muestra.
figura: razon
confunde:
  - [recta, "**\"La razón es el promedio de las divisiones de cada persona.\"** Es falso. Primero se suman los dos totales y después se divide, y el resultado suele ser distinto. La razón también es una recta obligada a pasar por el origen. La recta libre usa además el punto de partida."]
  - [calibracion, "Ajustar los pesos para que cuadren con un total conocido generaliza esta idea."]
---
## La idea
Dos situaciones llevan a la misma cuenta.

**Estimar un cociente.** Gasto por persona, alumnos por docente. El número de personas también cambia con la muestra, así que divides dos cantidades al azar.

**Aprovechar un total conocido.** Quieres el agua que consume una provincia y sabes cuántos habitantes tiene. Mides en tu muestra los litros por habitante, $\hat B$, y multiplicas por la población conocida.

**Origen del error.** Si todas las familias consumieran lo mismo, las comunidades caerían en la recta. El error sale de cuánto se apartan. Estas cuatro se apartan más que las del ejemplo, para que se note:
:::boceto origen 10 28 20 32 30 70 40 70

Escribe el error del cociente con $B=t_y/t_x$, el valor real:
:::anota
$$\n{1}{\hat B-B}=\frac{\n{2}{\bar y-B\bar x}}{\n{3}{\bar x}}$$
1 abajo | cuánto se equivoca tu cociente
2 arriba | el promedio de lo que cada casa se sale de la recta
3 abajo | el promedio de familias en tu muestra
:::
Arriba está el promedio de los residuos $d_i=y_i-Bx_i$, que en la población suman cero. Con una muestra simple grande, abajo hay casi $\bar x_{\mathcal U}$, y entonces
:::anota
$$V(\hat B)\approx\n{1}{\frac1{\bar x_{\mathcal U}^2}}\,\n{2}{\Bigl(1-\frac nN\Bigr)}\frac{\n{3}{S_d^2}}n$$
1 abajo | por dividir entre $\bar x$
2 arriba | se achica si visitas a casi todos
3 arriba | qué tanto se salen de la recta
:::
Ya no importa cuánto varía $y$.

Es una aproximación, porque se reemplazó $\bar x$ por su valor real. La prueba completa usa [[delta|linealización]].

**La media ponderada es una razón:** arriba el total de $y$, abajo la suma de los pesos.

## Un ejemplo resuelto
Cuatro comunidades de 10, 20, 30 y 40 familias consumen 21, 39, 62 y 78 metros cúbicos de agua. En total, 100 familias y 200 metros. Visitas dos.

| Comunidades | Promedio simple por comunidad | Con la razón |
|---|---|---|
| A y B | 30 | 50 |
| A y C | 41.5 | 51.9 |
| A y D | 49.5 | 49.5 |
| B y C | 50.5 | 50.5 |
| B y D | 58.5 | 48.8 |
| C y D | 70 | 50 |

La última columna, para A y B:
:::anota
$$\n{1}{25}\cdot\frac{\n{2}{21+39}}{\n{3}{10+20}}=25\cdot2=50$$
1 abajo | familias por comunidad: se conoce de antes
2 arriba | el agua de A y B
3 abajo | las familias de A y B
:::

El valor real es 50. El error estándar baja de 12.5 a 1.0, y queda un sesgo de 0.1.

## Problemas
### Gasto por persona
En tu muestra, tres hogares gastan 60, 90 y 50 soles y tienen 4, 5 y 1 personas. ¿Cuánto gastan por persona?
:::respuesta 20 soles
Correcto: 200 entre 10.
:::
:::si 27.67 sin-pesos
Promediaste los tres cocientes. Así, la persona que vive sola cuenta tanto como un hogar de cinco.
:::
:::si 66.67
Ese es el gasto por hogar.
:::
:::pista
Total de soles entre total de personas.
:::
:::solución
:::anota
$$\frac{\n{1}{60+90+50}}{\n{2}{4+5+1}}=\frac{200}{10}=20$$
1 arriba | todos los soles juntos
2 abajo | todas las personas juntas, y recién divides
:::
:::
### Variable auxiliar sin relación
Conoces el número de ventanas de cada casa. ¿Te sirve para mejorar la estimación del promedio de llamadas telefónicas?
:::opciones
- No, y puede empeorarla :: Correcto. Las llamadas no crecen con las ventanas. Dividir entre algo que no tiene relación agrega su variación.
- Sí, cualquier dato conocido ayuda :: Solo si va en proporción con lo que mides.
- Sí, porque divide entre un número grande :: El tamaño no importa. Importa que suban y bajen juntos.
:::
:::pista
¿Los residuos de $y-Bx$ serían chicos?
:::
:::solución
La primera. Con una muestra grande ayuda si la correlación supera la mitad de $\text{cv}(x)/\text{cv}(y)$.
:::

## Cuándo no vale
- **Con muestras muy chicas,** el sesgo puede notarse y la fórmula del error se queda corta.
- **Si la relación no pasa por cero,** conviene [[recta|regresión]].
- **Si el total conocido es viejo o de otra población,** tu estimación hereda su error.

:::anota
$$\hat t_y=\n{1}{\hat B}\cdot\n{2}{t_x}$$
1 arriba | bien medido en tu muestra
2 abajo | si el censo se quedó 10 % corto, tu total también
:::

## En R
```r
x <- c(10, 20, 30, 40); y <- c(21, 39, 62, 78)
s <- combn(4, 2)
simple <- apply(s, 2, function(i) mean(y[i]))
razon  <- apply(s, 2, function(i) 25 * mean(y[i]) / mean(x[i]))
sqrt(c(mean((simple - 50)^2), mean((razon - 50)^2)))   # 12.55 0.96
# con una encuesta: survey::svyratio(~gasto, ~personas, d)
```

## Para el informe
:::anota
"El gasto por persona se estimó como {1:el cociente entre el gasto total y el número de personas} de los hogares encuestados."
1 abajo | una sola división, al final; no el promedio de cada hogar
:::

## Dónde leerlo
@lohr(4.1) desarrolla la estimación de razón y su sesgo.
