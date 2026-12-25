---
en: post hoc power, observed power
simbolos: []
alias: [poder observado, poder post hoc, post hoc power, observed power, poder retrospectivo, poder después del estudio]
preguntas: ["El revisor me pide el poder de un estudio que ya terminó. ¿Lo calculo?", "No salió significativo. ¿Fue por falta de poder?"]
respuesta: "El poder calculado con el efecto que salió repite el valor p con otro nombre. Después del estudio se informa el intervalo, que dice qué efectos quedan en pie."
formula: |
  $$p=0.05\;\longrightarrow\;\text{poder observado}=\n{1}{50\,\%}$$
  1 abajo | siempre, en cualquier estudio
  lee | un valor p de cero punto cero cinco da siempre un poder observado de cincuenta por ciento.
figura: poder-observado
confunde:
  - [poder, "El poder se calcula antes, con el efecto que importaría. El observado usa el efecto que salió, que es justo lo incierto."]
  - [equivalencia, "Si se quiere afirmar que no hay efecto, existe una prueba para eso. El poder observado no lo demuestra."]
---
## La idea
Un estudio no encontró diferencia significativa. Alguien pide "calcular el poder" con el efecto que salió, para saber si faltó muestra. **Esa cuenta no agrega nada:** sale directo del valor p.

| Valor p | 0.50 | 0.20 | 0.05 | 0.01 |
|:--|--:|--:|--:|--:|
| Poder observado | 10 % | 25 % | 50 % | 73 % |

Todo resultado no significativo tiene poder observado menor de 50 %. Decir "no fue significativo porque el poder era bajo" es decir dos veces lo mismo.

:::anota
$$\text{observado}:\;\n{1}{\frac{\hat\tau}{\text{error}}}\qquad\text{planeado}:\;\n{2}{\frac{\tau_{\text{importa}}}{\text{error}}}$$
1 abajo | el mismo número del valor p
2 abajo | lo que cambiaría una decisión
:::

**Lo que sí sirve** después del estudio son dos cosas: el intervalo, y el poder que tenía para un efecto elegido por su importancia, no por haber salido.

## Un ejemplo resuelto
Un programa subió 3 puntos la asistencia, con un error estándar de 2. El valor p es 0.13.

| Cuenta | Resultado | Qué dice |
|:--|--:|:--|
| Poder observado, con 3 puntos | 32 % | Lo mismo que $p=0.13$ |
| Poder para 5 puntos, que era lo que importaba | 71 % | El estudio era razonable, no perfecto |
| Intervalo de 95 % | -0.9 a 6.9 | Pudo no servir o subir casi 7 |

:::anota
$$3\pm1.96\cdot\n{1}{2}=\n{2}{-0.9\text{ a }6.9}$$
1 abajo | el error estándar
2 abajo | incluye el cero y también los 5 puntos
:::

La frase correcta es la del intervalo: no se puede descartar que no haya efecto, ni que haya uno importante.

## Problemas
### Justo en el límite
Un estudio da un valor p de exactamente 0.05. ¿Cuál es su poder observado?
:::respuesta 50 0.5 %
Correcto.
:::
:::si 80
Ese es el poder con que se suele planear. El observado sale del resultado.
:::
:::si 5
Ese es el nivel de la prueba.
:::
:::pista
Si el efecto real fuera el que salió, ¿con qué frecuencia otro estudio quedaría por encima del límite?
:::
:::solución
El efecto está justo en el límite. Al repetir, la mitad de las veces cae arriba y la otra mitad, abajo.
:::
### Poder para lo que importaba
El error estándar fue 2 puntos. El efecto que habría cambiado la decisión era 6. ¿Qué poder tenía el estudio para verlo? Es la probabilidad de que una campana quede por encima de $1.96-6/2$.
:::respuesta 85 0.5 %
Correcto.
:::
:::si 14.9
Esa es la probabilidad de no verlo.
:::
:::pista
La probabilidad de quedar por encima de $-1.04$.
:::
:::solución
$1.96-3=-1.04$, y por encima queda 85 %. El estudio era bueno para esa pregunta, haya salido lo que haya salido.
:::
### Respuesta al revisor
Un revisor escribe: "Incluya el poder post hoc". ¿Qué se responde?
:::opciones
- Se agrega el intervalo y el cálculo hecho antes del estudio, y se explica por qué el otro no informa :: Correcto. Responde a su duda: qué efectos se pudieron ver.
- Se calcula con el efecto encontrado :: Es una transformación del valor p que ya está en la tabla.
- Se dice que el poder no importa :: Importa mucho, antes del estudio y para el efecto relevante.
:::
:::pista
¿Qué quiere saber en el fondo el revisor?
:::
:::solución
Quiere saber si un efecto importante pudo pasar inadvertido. Eso lo contesta el extremo del intervalo.
:::

## Cuándo no vale
- **Si no se hizo un cálculo antes,** todavía se puede calcular el poder para un efecto importante, usando el error estándar que salió. Se elige sin mirar el resultado.
- **Para planear otro estudio** sirve el error estándar de este. Su efecto no: suele estar [[efecto-inflado|inflado]] si se eligió por salir significativo.

## En R
```r
p <- c(0.50, 0.20, 0.05, 0.01); z <- qnorm(1 - p / 2)
round(100 * (pnorm(z - 1.96) + pnorm(-z - 1.96)))         # 10 25 50 73
round(100 * pnorm(c(3, 5, 6) / 2 - 1.96))                 # 32 71 85
```

## Para el informe
"La asistencia subió 3 puntos (intervalo de 95 %: -0.9 a 6.9). El estudio se planeó para detectar 5 puntos con 71 % de poder. No se puede descartar un efecto de ese tamaño ni que no haya ninguno."

## Dónde leerlo
La biblioteca de la universidad de Virginia muestra <a href="https://library.virginia.edu/data/articles/post-hoc-power-calculations-are-not-useful" target="_blank" rel="noreferrer">con simulaciones que el poder observado es el valor p disfrazado</a>. En inglés.
