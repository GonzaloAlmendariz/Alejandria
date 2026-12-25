---
en: equivalence test, TOST
simbolos: ["Δ", "−Δ, Δ"]
alias: [prueba de equivalencia, equivalencia, TOST, dos pruebas de un lado, no inferioridad, margen de equivalencia, menor efecto de interés]
preguntas: ["¿Cómo demuestro que dos métodos dan lo mismo?", "¿Puedo concluir que no hay diferencia?"]
respuesta: "Para afirmar que dos grupos son casi iguales no basta un resultado no significativo. Se fija desde qué diferencia importaría y se prueba que la real es menor."
formula: |
  $$\n{1}{-\Delta}\;<\;\n{2}{\text{intervalo al 90 \%}}\;<\;\n{3}{\Delta}$$
  1 abajo | la menor diferencia que importaría
  2 arriba | todo el intervalo, no solo la estimación
  3 abajo | la misma, hacia el otro lado
  lee | hay equivalencia si todo el intervalo al 90 % cae entre menos delta y delta.
figura: equivalencia
calculadora: equivalencia
confunde:
  - [no-es-no, "**\"No fue significativo, así que son iguales.\"** Es falso. Un estudio chico casi nunca encuentra diferencias. La otra ficha explica por qué. Esta muestra cómo probar que la diferencia es chica."]
  - [emd, "El efecto mínimo detectable depende de la muestra. El margen $\\Delta$ depende de la decisión, y se elige antes de ver los datos."]
---
## La idea
A veces lo que interesa es que no haya diferencia: si una encuesta telefónica da lo mismo que una presencial, si un curso corto sirve tanto como uno largo.

La prueba usual supone que no hay diferencia y busca evidencia en contra. Aquí se da vuelta: se supone que la diferencia es de $\Delta$ o más, y se busca evidencia en contra. Son dos preguntas, una por lado:
:::anota
$$\frac{\hat d\n{1}{+}\Delta}{\text{EE}}>1.645\qquad\text{y}\qquad\frac{\hat d\n{2}{-}\Delta}{\text{EE}}<-1.645$$
1 arriba | no es tan baja como $-\Delta$
2 abajo | no es tan alta como $\Delta$
:::

Las dos se cumplen a la vez justo cuando el intervalo al **90 %** cabe entero entre $-\Delta$ y $\Delta$. Es 90 y no 95 porque cada lado se prueba al 5 %.

El intervalo puede caer de cuatro maneras:

| | Dentro del margen | Sale del margen |
|:--|:--|:--|
| **Incluye el cero** | equivalentes | no se sabe |
| **No incluye el cero** | hay diferencia y es chica | hay diferencia; puede importar |

La casilla más común en estudios chicos es "no se sabe". Con la prueba usual sola se la confunde con "equivalentes".

**De dónde sale $\Delta$.** De la decisión: desde qué diferencia elegirías otra opción. Se fija y se escribe antes de ver los datos.

## Un ejemplo resuelto
Un estudio compara el puntaje de satisfacción por teléfono y en persona. El equipo acordó que una diferencia menor que 3 puntos no cambiaría nada. Salió 0.8, con error estándar 0.9.
:::anota
$$0.8\pm\n{1}{1.645}\cdot0.9:\quad\n{2}{-0.7\text{ a }2.3}$$
1 arriba | para el 90 %
2 abajo | todo cabe entre −3 y 3
:::

Los dos modos son equivalentes con ese margen. Si el error hubiera sido 2, el intervalo iría de −2.5 a 4.1. La diferencia tampoco sería significativa, y no se podría afirmar nada.

## Problemas
### Extremo del intervalo
La diferencia es 1 y su error estándar, 2. ¿Hasta dónde llega el intervalo que se usa para probar equivalencia al 5 %?
:::respuesta 4.29
Correcto.
:::
:::si 4.92
Ese es el del 95 %. Para equivalencia al 5 % va el de 90 %.
:::
:::si 3
Sumaste un solo error estándar.
:::
:::pista
$1+1.645\cdot2$.
:::
:::solución
$1+3.29=4.29$. Con un margen de 3 no se puede afirmar equivalencia.
:::
### Muestra para probar equivalencia
Se quiere probar que dos grupos difieren en menos de 4 puntos, con 80 % de poder si son iguales. La desviación es 10. Con $n=2\sigma^2(1.645+1.282)^2/\Delta^2$, ¿cuántas personas hacen falta por grupo?
:::respuesta 108 1
Correcto.
:::
:::si 99
Usaste $1.96+0.84$, que es para detectar una diferencia. Aquí hay que descartar dos lados.
:::
:::si 54
Falta el 2: hay dos grupos con error.
:::
:::pista
$(2.927)^2=8.57$.
:::
:::solución
$2\cdot100\cdot8.57/16=107.1$, que se sube a 108 por grupo. Probar que algo es chico pide más gente que encontrar que es grande.
:::
### Resultado no significativo
Con 30 personas por grupo, la diferencia entre dos cursos da $p=0.60$. El director concluye que el curso corto rinde igual. ¿Qué falta?
:::opciones
- Un margen y un intervalo que quepa en él :: Correcto. Con 30 personas el intervalo es ancho, y puede incluir diferencias que sí importan.
- Nada: 0.60 está muy lejos de 0.05 :: Un valor p alto dice que los datos son compatibles con cero, y también con muchos otros valores.
- Un valor p mayor que 0.95 :: Ningún valor p de la prueba usual demuestra igualdad.
:::
:::pista
¿Qué otras diferencias son compatibles con esos datos?
:::
:::solución
Hay que decir desde cuántos puntos se preferiría el curso largo y mirar si el intervalo al 90 % los descarta. Si no, la conclusión es "no se sabe".
:::

## Cuándo no vale
- **Si el margen se elige después,** siempre se puede encontrar uno que contenga el intervalo.
- **Con márgenes copiados de otro estudio.** "0.2 desviaciones" no dice nada si nadie explicó por qué 0.2 no importaría.
- **Equivalente no es igual.** Quiere decir "distinto en menos de $\Delta$".
- **Si solo importa un lado** (que lo nuevo no sea peor), se prueba ese lado. Se llama no inferioridad.

## En R
```r
d <- 0.8; ee <- 0.9; m <- 3
d + c(-1, 1) * qnorm(0.95) * ee                   # -0.68 2.28
max(pnorm((d + m) / ee, lower.tail = FALSE), pnorm((d - m) / ee))   # 0.0073
ceiling(2 * 10^2 * (qnorm(0.95) + qnorm(0.90))^2 / 4^2)             # 108
```

## Para el informe
"La diferencia entre los dos modos fue 0.8 puntos (IC 90 %: −0.7 a 2.3). Cae por completo dentro del margen de ±3 puntos fijado antes del estudio, así que se consideran equivalentes."

## Dónde leerlo
<a href="https://lakens.github.io/statistical_inferences/09-equivalencetest.html" target="_blank" rel="noreferrer">Improving Your Statistical Inferences</a>, de Daniël Lakens, capítulo 9, en inglés: pruebas de equivalencia y cómo elegir el margen.
