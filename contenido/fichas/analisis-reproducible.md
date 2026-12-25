---
en: reproducible analysis, reproducibility
simbolos: []
alias: [reproducibilidad, trabajo reproducible, orden de carpetas, base cruda, datos crudos, control de versiones, git, script de limpieza, semilla de números al azar, repetir un análisis]
preguntas: ["¿Cómo vuelvo a sacar el mismo número dentro de un año?", "¿Cómo ordeno los archivos de un estudio?"]
respuesta: "Es ir de la base original a cada cifra del informe con un solo código, sin pasos a mano. Si llega una corrección, se corre otra vez."
confunde:
  - [plan-analisis, "El plan dice qué se va a calcular antes de ver los datos. Esto permite que otro repita lo que se calculó."]
---
## La idea
El cliente pregunta de dónde salió el 43 %. Hay dos situaciones. En una, se abre un código y se señala la línea. En la otra, alguien trata de recordar qué filtro puso en una hoja de cálculo hace ocho meses.

**Seis costumbres alcanzan:**
1. **La base original no se toca.** Se guarda como llegó, sin permiso de escritura. La limpieza crea un archivo nuevo.
1. **Toda corrección va en el código,** con su motivo: `edad[id == "0417"] <- 43  # audio, minuto 3`.
1. **Un solo archivo corre todo,** de la base original a las tablas del informe, en orden.
1. **Las entradas y las salidas van en carpetas distintas.** Lo de salidas se puede borrar y volver a crear.
1. **Lo que usa azar lleva semilla,** para que salga igual cada vez.
1. **Las versiones las lleva un programa** como Git, y no el nombre del archivo.

```
estudio/
  1_original/     base tal como llegó, con una nota de su origen
  2_codigo/       01_limpia.R  02_une.R  03_tablas.R  todo.R
  3_limpia/       se crea sola
  4_salidas/      tablas y gráficos, se crean solos
  LEEME.md        qué es cada cosa y cómo se corre
```

**La prueba** es borrar las carpetas 3 y 4 y correr `todo.R`. Si las cifras vuelven iguales, se puede entregar.

## Un ejemplo resuelto
Faltan dos días para la entrega y el campo avisa que 14 entrevistas de un encuestador se anulan.

| | A mano | Con código |
|:--|:--|:--|
| Quitar las 14 | Buscarlas en la hoja | Una línea con sus códigos |
| Rehacer los pesos | De nuevo, a mano | Se corre |
| Actualizar 60 tablas | Copiar y pegar | Se corre |
| Saber qué cambió | Comparar a ojo | El programa muestra las diferencias |

A mano, el riesgo es que 57 tablas queden actualizadas y 3 no. Nadie sabrá cuáles.

## Problemas
### Corrección a un dato
Al revisar un audio se descubre que una edad estaba mal. ¿Dónde se corrige?
:::opciones
- En el código de limpieza, con el código de la persona y el motivo :: Correcto. Queda escrito qué se cambió y por qué, y vale cada vez que se corre.
- En la base original, para no olvidarlo :: Se pierde el valor que había y nadie sabrá que se cambió.
- En la base limpia :: La próxima vez que corra el código, el cambio desaparece.
:::
:::pista
¿Cuál de los tres archivos nunca se vuelve a crear ni se toca?
:::
:::solución
Si hay muchas correcciones, van en una tabla con cuatro columnas: caso, variable, valor nuevo y motivo. El código la lee.
:::
### Cifras que cambian al correr
Cada vez que se corre el análisis, el margen cambia un poco: 3.1, 3.2, 3.1. La base es la misma. ¿Qué pasa?
:::opciones
- Algún paso usa azar y no tiene semilla :: Correcto. Remuestrear o imputar sortea números. Con una semilla fija sale siempre igual.
- La base está dañada :: Entonces cambiaría otra cosa o daría error.
- El programa redondea distinto cada vez :: El redondeo no cambia de una vez a otra.
:::
:::pista
¿Hay algún sorteo en el camino?
:::
:::solución
Se escribe `set.seed(2026)` al comienzo. Si con otra semilla el resultado cambia mucho, el problema es otro: hacen falta más repeticiones.
:::
### Nombre del archivo
Una carpeta tiene `base_final.xlsx`, `base_final2.xlsx` y `base_final_corregida_OK.xlsx`. ¿Cuál es el arreglo que dura?
:::opciones
- Una sola base limpia, creada por el código, y las versiones en Git :: Correcto. Siempre hay una sola, y se puede volver a cualquier momento anterior.
- Poner la fecha en cada nombre :: Ayuda a saber el orden. No dice qué cambió ni cuál usa el informe.
- Borrar las viejas :: Quizá una de ellas es la que usó el informe ya entregado.
:::
:::pista
¿Qué pasa la próxima vez que haya un cambio?
:::
:::solución
Si el equipo no usa Git, sirve la fecha más una nota de cambios en `LEEME.md`. Es menos seguro y mucho mejor que "final".
:::

## Cuándo no vale
- **Reproducible no es correcto.** El mismo código da el mismo error todas las veces. Hace falta que otra persona lo lea.
- **Los paquetes cambian.** El código de hoy puede dar otra cosa en tres años. Se anota la versión de cada uno, o se congelan con `renv`.
- **Git no es para bases con datos personales.** Ahí va el código. La base se guarda en un lugar con permisos: [[anonimizar]].
- **Para mirar algo una vez,** una hoja de cálculo está bien. Si el número va al informe, pasa al código.
- **El último paso,** que las cifras lleguen solas al documento, está en [[informe-r]].

## En R
```r
set.seed(2026); a <- mean(sample(1:100, 30)); set.seed(2026); b <- mean(sample(1:100, 30)); a == b    # TRUE
d <- data.frame(id = c("0416", "0417"), edad = c(51, 34)); original <- d
arreglos <- data.frame(id = "0417", edad = 43, motivo = "audio, minuto 3")
d$edad[match(arreglos$id, d$id)] <- arreglos$edad; cbind(antes = original$edad, ahora = d$edad)
```
`sessionInfo()` muestra las versiones de R y de los paquetes: conviene guardarla con las salidas.

## Para el informe
"Todas las cifras salen de un código que parte de la base original. Se entrega con la base limpia, el diccionario y la lista de las 23 correcciones, cada una con su motivo."

## Dónde leerlo
<a href="https://web.stanford.edu/~gentzkow/research/CodeAndData.xhtml" target="_blank" rel="noreferrer">Code and Data for the Social Sciences</a>, de Gentzkow y Shapiro, en inglés: automatizar, ordenar carpetas y llevar versiones, contado con sus propios errores. También <a href="https://worldbank.github.io/dime-data-handbook/processing.html" target="_blank" rel="noreferrer">Development Research in Practice</a>, del Banco Mundial.
