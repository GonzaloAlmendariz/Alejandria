---
en: tampering, overadjustment
simbolos: []
alias: [ajustar de más, tampering, sobreajuste de un proceso, corregir cada desviación, reaccionar a cada dato, experimento del embudo de Deming]
preguntas: ["Cada vez que sale alto lo bajo un poco. ¿Está bien?", "¿Por qué el servicio varía más desde que lo vigilamos?"]
respuesta: "Si el proceso es estable, corregir cada desviación agrega la de ayer a la de hoy. La variación crece 41 %, y el esfuerzo empeora lo que quería arreglar."
figura: ajustar-de-mas
confunde:
  - [regresion-media, "Tras un dato extremo, el siguiente suele estar más cerca del promedio. Por eso cada corrección parece haber funcionado."]
  - [sobreajuste, "Allí un modelo aprende el azar de los datos. Aquí es una persona la que responde a él."]
---
## La idea
Una máquina debe servir raciones de 300 gramos. Sirve 300 en promedio, con algo de variación. Sale una de 308 y el operario baja el ajuste 8 gramos. La siguiente habría salido de 297 y sale de 289. Entonces lo sube 11.

**Cada dato lleva ahora dos azares: el suyo y el de la corrección anterior.** Como son independientes, sus varianzas se suman:
:::anota
$$V=\n{1}{\sigma^2}+\n{2}{\sigma^2}=2\sigma^2$$
1 arriba | la variación de siempre
2 abajo | la que se agregó al corregir
:::
La desviación crece $\sqrt2=1.41$ veces.

**Corregir solo una parte agrega menos.** Si se corrige una fracción $a$ de cada desviación, la varianza queda en $2\sigma^2/(2-a)$. Con $a=0.2$ sube 11 %.

**Esto pasa en las oficinas todo el tiempo.** Cambiar las rutas porque ayer hubo demora. Llamar la atención al equipo que tuvo la peor semana. Mover la meta según el último mes.

**La regla:** se corrige cuando hay una señal, no cuando hay una diferencia.

## Un ejemplo resuelto
Raciones con desviación de 10 gramos. Se acepta entre 280 y 320. Las cifras son inventadas.

| Qué se hace | Desviación | Fuera de lo aceptado |
|:--|--:|--:|
| Nada | 10 | 4.6 % |
| Corregir una quinta parte | 10.5 | 5.8 % |
| Corregir todo | 14.1 | 15.7 % |

:::anota
$$2\,\Phi\Bigl(-\frac{20}{\n{1}{14.1}}\Bigr)=15.7\,\%$$
1 abajo | $10\sqrt2$
:::

El operario más cuidadoso, el que no deja pasar ninguna diferencia, **produce tres veces más raciones malas.**

## Problemas
### Variación al corregir todo
Un proceso estable tiene desviación de 6. Después de cada dato se corrige la diferencia completa. ¿Cuál es la nueva desviación?
:::respuesta 8.49 0.01
Correcto.
:::
:::si 12
Se suman las varianzas, no las desviaciones.
:::
:::pista
$\sqrt{36+36}$.
:::
:::solución
$6\sqrt2=8.49$.
:::
### Corrección de la mitad
Un proceso estable tiene desviación de 3 y se corrige la mitad de cada diferencia. ¿Cuál es la nueva desviación?
:::respuesta 3.46 0.01
Correcto.
:::
:::si 4.24
Esa es la de corregir todo.
:::
:::pista
La varianza se multiplica por $2/(2-0.5)$.
:::
:::solución
$3\sqrt{1.333}=3.46$. Menos daño, y daño igual.
:::
### Corrección que sí hace falta
¿En cuál de estos casos conviene ajustar?
:::opciones
- Nueve raciones seguidas salieron por encima de 300 :: Correcto. Es una señal: el nivel cambió, y se ajusta una vez.
- La última ración pesó 312 y la desviación es de 10 :: Está dentro de lo que ocurre siempre.
- Las dos últimas pesaron menos que la anterior :: Ocurre a cada rato sin que nada cambie.
:::
:::pista
¿Cuál es raro si nada cambió?
:::
:::solución
Nueve del mismo lado ocurren por azar 4 de cada mil veces.
:::

## Cuándo no vale
- **Si el proceso se desvía solo,** como una herramienta que se gasta, corregir ayuda. La cuenta supone que no lo hace.
- **Si cada dato se parece al anterior,** hoy dice algo sobre mañana y una corrección parcial es útil.
- **No es una excusa para no actuar.** Un proceso estable que da malos resultados se cambia de raíz, no dato por dato.

## En R
```r
set.seed(1); e <- rnorm(1e5, 0, 10)
c(sd(e), sd(diff(e)))                          # cerca de 10 y 14.1
round(100 * 2 * pnorm(-20 / (10 * sqrt(2 / (2 - c(0, .2, 1))))), 1)   # 4.6, 5.8 y 15.7
```

## Para el informe
"El reparto de personal se ajustaba cada semana según la espera de la anterior. Como la espera era estable, esos cambios aumentaron la variación. Se propone ajustar solo ante una señal del gráfico."

## Dónde leerlo
La <a href="https://www.england.nhs.uk/wp-content/uploads/2019/12/making-data-count-strengthening-your-decisions.pdf" target="_blank" rel="noreferrer">guía del servicio de salud inglés</a> advierte que límites demasiado estrechos llevan a esto. En inglés.
