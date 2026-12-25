---
en: attendance estimation, crowd counting
simbolos: []
alias: [asistentes a un evento, conteo de personas, conteo de multitudes, aforo de una marcha, crowd counting, attendance estimation, método de jacobs]
preguntas: ["¿Cuánta gente fue a la feria?", "¿Cómo cuento los asistentes si no hay entradas?"]
respuesta: "Se cuenta a la gente presente a una hora y se pregunta, a una muestra que sale, si estaba a esa hora. Con las dos cosas se estima cuántos pasaron."
formula: |
  $$\text{asistentes}=\frac{\n{1}{\text{presentes a las 3}}}{\n{2}{\text{parte que estaba a las 3}}}$$
  1 arriba | una foto, contada por sectores
  2 abajo | según la encuesta a la salida
  lee | la gente que había a una hora, dividida entre la parte de los asistentes que estaba a esa hora.
figura: conteo-asistentes
confunde:
  - [puntos, "**\"La foto del momento más lleno dice cuánta gente fue.\"** Es falso: muchos ya se habían ido o no habían llegado. En la otra ficha se encuesta a quien pasa por un lugar. Aquí se quiere saber cuántos pasaron."]
---
## La idea
Una feria sin entradas. El organizador dice 20 000 y la policía, 5000. **Pueden estar contando cosas distintas:** los que pasaron en todo el día y los que había a las tres.

**Primero, los presentes.** Se parte el lugar en sectores, se cuenta la gente en algunos y se multiplica por el área. Se toma una foto desde arriba si se puede:

$$\text{presentes}=\text{personas por metro cuadrado}\cdot\text{metros cuadrados}$$

**Después, los que pasaron.** A la salida se detiene a una de cada tantas personas y se le pregunta a qué hora llegó. Así se sabe qué parte estaba a las tres.

**Un caso real.** En un festival de Vancouver se contó tres veces en un día: 2442, 3252 y 2448 personas. Con 95 entrevistas sobre horas de llegada y salida, se estimaron **9093 asistentes**, con un error estándar de 877. Casi tres veces lo que mostraba el momento más lleno.

## Un ejemplo resuelto
Son datos inventados. A las tres se cuentan 2400 personas. De los que salen a lo largo del día, el 40 % estaba a las tres:
:::anota
$$\frac{2400}{\n{1}{0.40}}=6000$$
1 abajo | los demás ya se fueron o llegaron después
:::
**Pasaron cerca de 6000 personas.** Ni 20 000 ni 5000.

**El 40 % también tiene error.** Con 200 entrevistas su margen es de 7 puntos. Con 33 % serían 7270 y con 47 %, 5100. Contar en dos o tres momentos y promediar baja ese error.

## Problemas
### Asistentes a una campaña de salud
A las 11 de la mañana había 1200 personas. De los que salieron en el día, el 30 % estaba a esa hora. ¿Cuántas personas asistieron?
:::respuesta 4000
Correcto.
:::
:::si 360
Multiplicaste. Los que había a las 11 son solo una parte, así que el total es mayor.
:::
:::si 1560
Le sumaste el 30 % a los presentes. El 30 % es de todos los asistentes.
:::
:::pista
1200 es el 30 % de un número.
:::
:::solución
$$\frac{1200}{0.30}=4000$$
:::
### Gente en una plaza
Una plaza tiene 5000 metros cuadrados libres. En los sectores contados hay 1.5 personas por metro cuadrado. ¿Cuántas personas hay?
:::respuesta 7500
Correcto.
:::
:::si 3333
Dividiste. Cada metro tiene más de una persona.
:::
:::si 5000
Es una persona por metro. Hay una y media.
:::
:::pista
Cada 2 metros cuadrados hay 3 personas.
:::
:::solución
$$5000\cdot1.5=7500$$
:::
### Lugar de las entrevistas
Para saber a qué hora llegó la gente, el equipo entrevista a quienes están sentados comiendo. ¿Qué pasa?
:::opciones
- Salen más los que se quedan mucho rato, y el total queda bajo :: Correcto. Quien se queda seis horas tiene más oportunidad de ser entrevistado que quien pasa quince minutos. Se entrevista a la salida, o se corrige por el tiempo.
- Nada, es gente del evento :: Es una parte especial de la gente.
- El total queda alto :: Los que se quedan mucho suelen haber estado a las tres. Eso sube la parte y baja el total.
:::
:::pista
¿Quién tiene más oportunidad de estar sentado cuando pasa el equipo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La gente entra y sale varias veces.** Se cuentan visitas. Se pregunta si es la primera vez del día.
- **Hay una sola puerta.** Se cuenta en la puerta, en tramos de tiempo sorteados, y se multiplica.
- **Una marcha que avanza.** Se cuenta desde uno o dos puntos fijos cuánta gente pasa por minuto.
- **Se cuenta solo el sector lleno.** Cerca del escenario hay cuatro por metro y atrás, uno. Los sectores se sortean.

## En R
```r
c(ejemplo = 2400 / .40, salud = 1200 / .30, plaza = 5000 * 1.5)     # 6000 4000 7500
e <- 1.96 * sqrt(.4 * .6 / 200)
round(c(margen = e, 2400 / (.4 + c(e, -e))), 2)                     # 0.07 5132.80 7223.08
```

## Para el informe
:::anota
"A las 3 p. m. había {1:2400 personas, contadas en 12 sectores sorteados}. {2:Según 200 entrevistas a la salida, el 40 % estaba a esa hora}. {3:Se estiman 6000 asistentes, entre 5100 y 7200}."
1 arriba | la foto
2 abajo | la parte que se ve en ella
3 abajo | con su rango
:::

## Dónde leerlo
- <a href="https://ww2.amstat.org/meetings/proceedings/2018/data/assets/pdf/867150.pdf" target="_blank" rel="noreferrer">Schwarz (2018)</a>, abierto y en inglés. El festival de Vancouver y qué cambia si se entrevista en la salida o en el recorrido.
