---
en: absence of evidence and equivalence testing
simbolos: [TOST]
alias: [no significativo, no hay diferencia, no salió significativo, equivalencia, prueba de equivalencia, ausencia de evidencia, TOST, equivalence test, efecto nulo]
preguntas: ["No salió significativo, ¿puedo decir que no hay efecto?", "¿Cómo demuestro que dos grupos son iguales?"]
respuesta: "Que no puedas descartar el cero no prueba que sea cero. Mira qué otros valores tampoco puedes descartar."
formula: |
  $$\n{1}{-\Delta}<\n{2}{\hat\delta\pm1.645\operatorname{SE}}<\n{3}{\Delta}$$
  1 abajo | lo que te importaría, hacia abajo
  2 arriba | el intervalo del 90 %
  3 abajo | y hacia arriba
  lee | todo el intervalo del 90 % queda entre menos y más la diferencia que te importaría.
figura: no-es-no
confunde:
  - [poder, "**\"No es estadísticamente significativo, así que el programa no sirve.\"** Es falso. Puede servir y que falten datos para verlo. El intervalo dice qué efectos siguen siendo posibles. El poder avisa antes si el estudio puede ver algo."]
---
## La idea
Un intervalo de la diferencia va de $-1$ a 9 puntos.
:::anota
$$\n{1}{-1}\;\cdots\;\n{2}{0}\;\cdots\;\cdots\;\cdots\;\n{3}{9}$$
1 arriba | quizá empeora un poco
2 abajo | quizá no pasa nada
3 arriba | quizá cambia muchísimo
:::
Incluye el cero, así que el resultado no es significativo. Pero también incluye 5 y 8, que serían diferencias grandes. Decir "no hay diferencia" elige uno de esos valores y omite los demás.

**Hay tres conclusiones posibles.** Que hay diferencia, que si la hay es tan chica que no importa, o que no se sabe.

Para llegar a la segunda, decide antes de ver los datos cuál es la diferencia más chica que cambiaría algo. Llámala $\Delta$. Si el intervalo del 90 % cabe entero entre $-\Delta$ y $\Delta$, puedes decir que una diferencia de ese tamaño queda descartada.

**Uso del 90 %.** Son dos pruebas, cada una al 5 %: que la diferencia no llega a $\Delta$ y que no baja de $-\Delta$. Cada una mira un solo lado y usa 1.645. Solo una de las dos puede ser una falsa alarma, porque la diferencia real no puede estar en los dos extremos a la vez. Por eso el 5 % se mantiene.

## Un ejemplo resuelto
Decidiste que menos de 3 puntos no importa. Encuentras una diferencia de 1, con error estándar de 1.2.
:::anota
$$\n{1}{1}\pm\n{2}{1.645\cdot1.2}\;\Rightarrow\;\n{3}{(-0.97,\;2.97)}$$
1 arriba | lo que viste
2 abajo | el margen del 90 %
3 arriba | cabe entre −3 y 3
:::
Cabe entre $-3$ y 3. Puedes escribir que, si hay diferencia, es menor de lo que importa.

## Problemas
### Límite superior del intervalo del 90 %
Lo más chico que importa son 4 puntos. Encuentras 1.5, con error estándar de 1.8. ¿Hasta dónde llega por arriba el intervalo del 90 %?
:::respuesta 4.461 0.02 puntos
Correcto. Pasa de 4, así que no puedes descartar una diferencia que importa.
:::
:::si 5.028
Usaste el 1.96 del 95 %.
:::
:::si 3.3
Sumaste un solo error estándar.
:::
:::pista
Para un intervalo de 90 %, el multiplicador no es 1.96.
:::
:::pista
$1.5+1.645\cdot1.8$.
:::
:::solución
:::anota
$$\n{1}{1.5}+\n{2}{1.645\cdot1.8}=\n{3}{4.461}$$
1 arriba | lo que viste
2 abajo | el margen del 90 %
3 arriba | pasa de 4
:::
Tampoco es significativo, así que la conclusión es que no se sabe.
:::
### Dos estudios no significativos
El estudio A da un intervalo de $-0.4$ a 0.6. El B, de $-9$ a 12. Lo más chico que importa es 2. ¿Qué concluyes?
:::opciones
- A descarta efectos que importan y B no :: Correcto. Los dos incluyen el cero, y solo uno informa.
- Los dos muestran que no hay efecto :: B es compatible con efectos de 10. Eso no es una ausencia.
- Se contradicen :: Todo el intervalo de A está dentro del de B.
:::
:::pista
¿Qué valores que importan quedan dentro de cada uno?
:::
:::solución
A es un resultado preciso cercano a cero. B es un estudio demasiado chico.
:::

## Cuándo no vale
- **Si eliges $\Delta$ después de ver el resultado,** siempre encontrarás uno que se ajuste.
- **Para demostrar que dos cosas son parecidas** hace falta una [[equivalencia|prueba de equivalencia]].
- **No dice que la diferencia sea cero.** Dice que es menor que $\Delta$.
- **Con muy poca gente no se llega nunca** a la segunda conclusión, aunque sea cierta.
- **Otra manera de medir el apoyo a "no hay diferencia"** es el [[factor-bayes|factor de Bayes]].

## En R
```r
d <- 1; ee <- 1.2
d + c(-1, 1) * qnorm(0.95) * ee   # -0.97  2.97
```

## Para el informe
"La diferencia fue de 1 punto (IC 90 %: −1.0 a 3.0). Los datos descartan diferencias de 3 puntos o más, el mínimo que consideramos relevante antes del estudio."

## Dónde leerlo
- Lakens (2017) explica la prueba de equivalencia paso a paso: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5502906/" target="_blank" rel="noreferrer">el artículo es libre</a>.
- Amrhein, Greenland y McShane (2019) hallaron esta mala lectura en 51 % de 791 artículos.
