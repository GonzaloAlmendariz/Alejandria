---
en: forecast uncertainty, prediction intervals, fan chart, scenarios
simbolos: []
alias: [incertidumbre de un pronóstico, abanico de pronóstico, escenarios, fan chart, pronóstico del total anual]
preguntas: ["¿Cómo presento un pronóstico sin prometer de más?", "¿Cuál es el margen del total del año?"]
respuesta: "Un pronóstico se da con su rango. Al sumar meses, los márgenes no se suman: si los errores son independientes se compensan en parte, y si van juntos no."
formula: |
  $$s_{\text{total}}=\n{1}{s\,\sqrt m}\quad\text{hasta}\quad\n{2}{s\,m}$$
  1 abajo | meses que fallan cada uno por su lado
  2 abajo | todos fallan hacia el mismo lado
  lee | la desviación del total va de s por raíz de m, si los errores son independientes, a s por m, si van juntos.
figura: abanico
confunde:
  - [prediccion, "Ahí un rango es para una persona. Aquí para un mes futuro, y se ensancha con la distancia."]
---
## La idea
**De dónde viene la duda:**
1. Lo que va a pasar y nadie sabe: el error de cada mes.
1. Los números del modelo, que se estimaron.
1. El modelo mismo, que se eligió.
1. Que el futuro se parezca al pasado.

Los programas cuentan bien la primera y casi nunca las demás. Por eso un intervalo "de 95 %" suele acertar menos. **Se comprueba:** con pronósticos hechos en el pasado se cuenta cuántas veces el dato cayó dentro.

**Rangos de 80 %.** Para decidir suelen servir más que los de 95 %. Se usa 1.28 en lugar de 1.96. Dibujar varios, del más oscuro al más claro, forma el abanico.

**El total del año.** Presupuestar doce meses necesita el margen de la suma. Sumar los doce márgenes supone que todos fallan hacia el mismo lado. Si fallan cada uno por su lado, se suman las varianzas. Lo real está entre los dos, y se calcula simulando muchos años posibles y sumando cada uno.

**Un escenario no es un pronóstico.** "Si el precio sube 10 %, la demanda sería de 900" no dice qué tan probable es. Se rotula como escenario y se escribe su condición.

## Un ejemplo resuelto
Una botica espera vender 100 cajas al mes, y cada mes falla con una desviación de 15. ¿Cuánto comprar para el año?
- **Independientes:** el total es 1200, con desviación $15\sqrt{12}=52$. El 80 % de las veces estará entre 1133 y 1267.
- **Todos los meses van juntos,** por ejemplo si abre otra botica al frente: $15\cdot12=180$. El rango es de 970 a 1430.

La relación entre los errores cambia el rango más de tres veces. Es lo que hay que averiguar antes de firmar la compra.

## Problemas
### Margen del total de un año
Cuatro trimestres se pronostican con desviación 10 cada uno, y sus errores son independientes. ¿Cuál es el margen al 95 % del total anual?
:::respuesta 39.2
Correcto.
:::
:::si 78.4
Sumaste los cuatro márgenes. Eso supone que los cuatro fallan hacia el mismo lado.
:::
:::si 19.6
Ese es el de un trimestre.
:::
:::pista
La varianza del total es $4\cdot100$.
:::
:::solución
$1.96\cdot\sqrt{400}=39.2$.
:::
### Margen de un rango de 80 %
La desviación del pronóstico es 25. ¿Cuánto se suma y se resta para un rango de 80 %?
:::respuesta 32
Correcto.
:::
:::si 49
Ese es el margen de 95 %.
:::
:::pista
Se usa 1.28.
:::
:::solución
$1.28\cdot25=32$. Una de cada diez veces quedará por encima y una de cada diez, por debajo.
:::
### Intervalos que aciertan poco
Se revisan 40 pronósticos pasados con intervalos de 95 %. El dato cayó dentro en 28. ¿Qué se hace?
:::opciones
- Se ensanchan, y se informa que acertaban 70 % :: Correcto. Lo esperado eran 38 de 40. El modelo no conoce toda su duda.
- Nada, 28 es la mayoría :: Prometía fallar una de cada 20 veces y falló una de cada tres.
- Se cambian por intervalos de 70 % con los mismos números :: Sería honesto con el pasado, pero lo útil es un rango que cumpla el nivel pedido.
:::
:::pista
¿Cuántos debían caer dentro?
:::
:::solución
Una salida simple es usar los errores pasados: el rango que habría contenido al 95 % de ellos.
:::

## Cuándo no vale
- **Si se pronosticó un logaritmo.** Al volver a las unidades, el centro es la mediana y no el promedio. Para sumar regiones hace falta el promedio: [[lognormal|distribución lognormal]].
- **Con conteos chicos,** un rango simétrico puede bajar de cero. Se simula o se usa un modelo de conteos.
- **Los rangos de cada región no se suman** para dar el del país, por la misma razón que los meses.
- **Un rango muy ancho también es un resultado.** Dice que esa decisión no puede depender del pronóstico.

## En R
```r
round(c(independientes = 15 * sqrt(12), juntos = 15 * 12))               # 52 180
round(1200 + qnorm(c(.1, .9)) * 15 * sqrt(12)); round(1200 + qnorm(c(.1, .9)) * 180)  # 1133 1267; 969 1431
set.seed(1); anios <- replicate(20000, { comun <- rnorm(1, 0, 10); sum(100 + comun + rnorm(12, 0, sqrt(125))) })
round(sd(anios))                                                         # 126: algo común y algo propio
```

## Para el informe
"Se esperan 1200 cajas en el año, con un rango de 80 % de 1040 a 1360. El rango supone que nada cambia en la zona. Si abre otra botica, el escenario es de 800 a 900."

## Dónde leerlo
<a href="https://otexts.com/fpp2/toolbox.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 3</a>, de Hyndman y Athanasopoulos, en inglés: de dónde sale un intervalo de pronóstico y qué cambia al deshacer un logaritmo.
