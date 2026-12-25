---
en: worked case, satisfaction target
simbolos: []
alias: [caso resuelto de satisfacción, cumplimiento de una meta con una encuesta, meta de satisfacción, comparar una encuesta con una meta]
preguntas: ["La meta era 80 % y salió 76 %. ¿No se cumplió?", "¿Me muestras una encuesta de satisfacción analizada completa?"]
respuesta: "La encuesta da 76 % y la meta era 80 %. Con las agencias visitadas, el margen llega a 84 %, así que no se sabe si la meta falló."
figura: caso-satisfaccion
confunde:
  - [fijar-meta, "Allí se decide la meta. Aquí ya existe y se compara con una muestra."]
  - [error-estandar, "**\"Con 300 entrevistas, el margen es de casi 5 puntos.\"** Vale para una muestra de personas elegidas por separado. Aquí se eligieron agencias."]
---
## La idea
**El pedido.** Un banco se puso como meta 80 % de clientes satisfechos. Encuestó a 300, salió 76 %, y pregunta si castiga el bono de las agencias.

Hay dos preguntas distintas. **¿La cifra es menor que la meta?** Sí. **¿La satisfacción de todos los clientes es menor que la meta?** Depende del margen, y el margen depende de cómo se eligió la muestra.

| Paso | Ficha |
|:--|:--|
| Ver cómo se eligió a la gente | [[conglomerados]] |
| Calcular el porcentaje y su error con las agencias | [[ultimo]] |
| Comparar el intervalo con la meta, no solo la cifra | [[intervalo]] |
| Decir qué haría falta para decidir | [[cuanta-gente]] |

## Un ejemplo resuelto
Se sortearon 12 de las 120 agencias, las más grandes con más probabilidad, y 25 clientes en cada una. Con ese sorteo todos los clientes pesan lo mismo. Satisfechos en cada agencia, de 25, con datos inventados:

| 22 | 19 | 15 | 23 | 18 | 20 | 14 | 19 | 24 | 16 | 20 | 18 |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|

**1. El porcentaje.** Suman 228 de 300: 76 %.

**2. El error.** Las agencias van de 56 a 96 %. La desviación entre los doce porcentajes es 12.3 puntos.
:::anota
$$\text{error}=\frac{\n{1}{12.3}}{\n{2}{\sqrt{12}}}=3.6\qquad 76\pm\n{3}{2.2}\cdot3.6=68\text{ a }84$$
1 arriba | lo que varían las agencias
2 abajo | las agencias visitadas
3 abajo | la t con 11 grados de libertad
:::

**3. La meta.** El 80 está dentro del intervalo. La encuesta es compatible con cumplir la meta y también con quedar en 68 %.

**4. Si se hubiera olvidado el sorteo de agencias,** el intervalo sería de 71 a 81. El margen correcto es casi el doble que ese.

**5. Qué hacer con el bono.** Con estos datos no se decide. Lo que sí se ve es que las agencias son muy distintas: eso vale más que el promedio. Para tener un margen de 4 puntos harían falta unas 38 agencias.

## Problemas
### Margen con más agencias
Los porcentajes de 25 agencias varían con una desviación de 10 puntos. ¿Cuál es el error estándar del promedio?
:::respuesta 2 0 puntos
Correcto.
:::
:::si 0.4
Dividiste entre 25. Va su raíz.
:::
:::si 10
Esa es la desviación de una agencia.
:::
:::pista
$10/\sqrt{25}$.
:::
:::solución
$10/5=2$ puntos, con un margen de 4.
:::
### Agencias necesarias
La desviación entre agencias es de 12 puntos. ¿Cuántas agencias hacen falta para un margen de 4 puntos, usando 2 errores estándar?
:::respuesta 36 0 agencias
Correcto.
:::
:::si 9
Usaste el margen como si fuera el error estándar. El error debe ser 2.
:::
:::si 6
Falta elevar al cuadrado.
:::
:::pista
El error estándar tiene que ser 2, y es $12/\sqrt{m}$.
:::
:::solución
$(12/2)^2=36$. Agregar clientes en las mismas agencias ayudaría poco.
:::
### Una agencia con 56 %
La agencia 7 tuvo 14 satisfechos de 25. ¿Qué se dice de ella?
:::opciones
- Que con 25 clientes su cifra puede ir de cerca de 37 a 75 %, y conviene mirarla :: Correcto. Es una señal para investigar, no una calificación.
- Que incumple la meta :: Con 25 clientes el margen es muy ancho.
- Nada, porque la encuesta no es por agencia :: No alcanza para calificarla. Sí alcanza para ir a ver qué pasa.
:::
:::pista
¿Cuál es el margen con 25 personas?
:::
:::solución
Entre doce agencias, alguna siempre queda última: [[distritos-chicos]] y [[regresion-media]].
:::

## Cuándo no vale
- **Si se encuestó a todos los clientes,** no hay margen de muestreo. Queda el de quienes no respondieron.
- **Si las agencias se sortearon sin mirar su tamaño,** los clientes no pesan igual y hacen falta pesos: [[peso]].
- **No cumplir no se demuestra con un intervalo que toca la meta.** Tampoco cumplir. Se dice que no alcanza para saberlo.
- **Si la meta se fijó con otra encuesta,** esa cifra también tenía margen.

## En R
```r
s <- c(22,19,15,23,18,20,14,19,24,16,20,18) / 25
m <- mean(s); e <- sd(s) / sqrt(12)
100 * c(m, e, m + c(-1, 1) * qt(0.975, 11) * e)        # 76.0 3.6 68.2 83.8
100 * (m + c(-1, 1) * 1.96 * sqrt(m * (1 - m) / 300))  # 71.2 80.8, sin las agencias
```

## Para el informe
"El 76 % de los clientes está satisfecho (IC 95 %: 68 a 84). El resultado no permite afirmar que la satisfacción esté por debajo de la meta de 80 %. Entre agencias va de 56 a 96 %."

## Dónde leerlo
El cálculo con agencias está en [[ultimo]] y el efecto de elegir a la gente por grupos, en [[deff]]. Los datos de este caso son inventados.
