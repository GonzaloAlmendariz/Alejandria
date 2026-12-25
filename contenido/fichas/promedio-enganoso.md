---
en: flaw of averages, Jensen's inequality
simbolos: []
alias: [flaw of averages, falacia del promedio, demanda promedio, capacidad, plan con promedios, camino crítico optimista]
preguntas: ["Usé la demanda promedio, ¿por qué vendo menos?", "¿Por qué los planes con promedios se quedan cortos?"]
respuesta: "Si hay un tope, una división o tareas que deben terminar juntas, calcular con el promedio da mal. Se calcula cada caso y se promedia al final."
formula: |
  $$\frac{\n{1}{50}+100+\n{2}{100}}{3}=\n{3}{83.3}$$
  1 abajo | mes flojo: se vende todo lo pedido
  2 arriba | mes fuerte: pedían 150 y solo hay 100
  3 abajo | y no 100
  lee | cincuenta más cien más cien, entre tres, da ochenta y tres punto tres.
figura: promedio-enganoso
confunde:
  - [centro, "Ahí el promedio describe mal a la gente porque hay valores extremos. Aquí el promedio está bien calculado y el error viene de usarlo como dato de otra cuenta."]
  - [log, "El promedio de los logaritmos no es el logaritmo del promedio. Es el mismo problema con otra función."]
---
## La idea
Un taller vende en promedio 100 sillas al mes y prepara 100. ¿Cuántas vende?

En un mes flojo le piden 50 y vende 50. En uno regular, 100. En uno fuerte le piden 150 y solo tiene 100. Los meses fuertes no compensan a los flojos, porque hay un **tope**.

Sam Savage lo llama el defecto de los promedios: un plan hecho para el caso promedio se equivoca casi siempre, y casi siempre hacia el mismo lado. Pasa cuando el resultado no sube en línea recta:
- **Un tope:** camas, cupos, inventario, horas del equipo.
- **Una división:** la velocidad promedio no da el tiempo promedio.
- **Varias cosas que deben terminar juntas:** el proyecto acaba con la más lenta.

## Un ejemplo resuelto
Las tres demandas son igual de probables. Cada silla deja 20 soles.
:::anota
$$20\times\n{1}{83.3}=1667\qquad20\times\n{2}{100}=2000$$
1 abajo | calculando cada mes
2 abajo | calculando con el promedio
:::

El plan promete 2000 y el taller gana 1667 en promedio, sin que nadie haya trabajado mal.

**Con tareas en paralelo es peor.** Cinco regiones terminan su campo a tiempo con probabilidad de 50 % cada una. El informe necesita las cinco: $0.5^5=3\,\%$.

## Problemas
### Atenciones con tope
Una posta atiende hasta 40 personas al día. La mitad de los días llegan 20 y la otra mitad, 60. ¿Cuántas atiende en promedio?
:::respuesta 30 0.1
Correcto.
:::
:::si 40
Usaste la llegada promedio, 40, que justo cabe. Los días de 60, 20 personas se van sin atención.
:::
:::pista
Calcula cada tipo de día por separado.
:::
:::solución
$(20+40)/2=30$. Y en promedio 10 personas al día quedan sin atender, en un lugar que en el papel alcanza.
:::
### Tiempo de dos equipos
Dos equipos tienen 100 entrevistas cada uno. El primero hace 10 por día y el segundo, 5. ¿Cuántos días tardan en promedio?
:::respuesta 15 0.1
Correcto.
:::
:::si 13.3
Dividiste 100 entre la velocidad promedio, 7.5. Los tiempos se promedian después de calcularlos.
:::
:::pista
Uno tarda 10 días.
:::
:::solución
$(10+20)/2=15$. Y el campo termina el día 20, cuando acaba el segundo.
:::
### Fecha de entrega
Un estudio espera cuatro bases de cuatro proveedores. Cada uno dice que "en promedio" entrega el día 30. ¿Qué fecha se promete para tenerlas todas?
:::opciones
- Una posterior al 30: basta que uno se atrase :: Correcto. Si cada uno cumple la mitad de las veces, las cuatro están el día 30 en 1 de cada 16.
- El 30, porque unos se adelantan y otros se atrasan :: Quien se adelanta no hace llegar antes a los otros.
- El 30 más un día :: Puede ser. Hay que mirar cuánto suele atrasarse cada uno.
:::
:::pista
¿Qué proveedor decide la fecha?
:::
:::solución
Se simula la fecha del último, o se pide a cada uno la fecha que cumple 9 de cada 10 veces.
:::

## Cuándo no vale
- **Si el resultado sube en línea recta,** el promedio sí sirve: el costo promedio de 1000 formularios es 1000 por el costo promedio.
- **Si dos datos van juntos,** multiplicar sus promedios también falla: [[simulacion-montecarlo]].
- **Con poca variación** el error es chico y no vale la pena complicarse.
- **La demostración,** y hacia qué lado sale el error, está en [[jensen]].

## En R
```r
d <- c(50, 100, 150); c(mean(pmin(d, 100)), min(mean(d), 100))           # 83.3 y 100
c(mean(100 / c(10, 5)), 100 / mean(c(10, 5)), .5^5)                      # 15, 13.3 y 0.031
```

## Para el informe
"La demanda promedio cabe en la capacidad actual. Aun así, 1 de cada 3 meses la supera, y se pierde el 17 % de las ventas posibles."

## Dónde leerlo
Sam Savage, <a href="https://online210.psych.wisc.edu/wp-content/uploads/PSY-210_Unit_Materials/PSY-210_Unit05_Materials/Savage_HBR_2002.pdf" target="_blank" rel="noreferrer">The Flaw of Averages</a>, dos páginas en inglés, con el caso de un medicamento que se vence.
