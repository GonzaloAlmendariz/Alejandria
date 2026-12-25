---
en: fieldwork schedule and budget
simbolos: []
alias: [presupuesto de campo, cronograma de campo, días de campo, rendimiento, costo por entrevista, logística, planificación de campo, carga de trabajo]
preguntas: ["¿Cuánta gente se contrata para el campo?", "¿Cuántos días de campo son?", "¿Cuánto cuesta una encuesta?"]
respuesta: "Es la cuenta que convierte entrevistas en días, equipos y dinero. Parte del rendimiento: cuántas entrevistas completas logra una persona por día."
formula: |
  $$\text{días}=\frac{\n{1}{n}}{\n{2}{G}\cdot\n{3}{q}\cdot\n{4}{h}}$$
  1 arriba | entrevistas que hay que terminar
  2 abajo | equipos
  3 arriba | encuestadores en cada equipo
  4 abajo | entrevistas completas de cada uno por día
  lee | las entrevistas divididas entre las que se logran en un día con toda la gente.
figura: presupuesto
confunde:
  - [optimo-manzana, "**\"Si duplico los equipos, cuesta lo mismo y termina en la mitad.\"** Es falso. El trabajo de entrevistar cuesta igual, pero hay que capacitar y supervisar al doble de gente. La ficha del óptimo reparte entre manzanas y entrevistas; esta pone los días y el dinero."]
---
## La idea
El dato que manda es el **rendimiento**: entrevistas **completas** por persona y por día. No es la jornada dividida entre la duración. Un día de 8 horas con entrevistas de 40 minutos da para 12 en el papel y para 3 a 5 en la calle: hay traslado, puertas que no abren y visitas que se repiten. Se mide en la [[prueba-piloto|prueba piloto]].

**El dinero se arma con tres partes:**

| Parte | Con qué crece | Ejemplos |
|:--|:--|:--|
| Fija | Con nada | Diseño, programación, informe |
| Por equipo | Con la gente | Capacitación, tabletas |
| Por día de equipo | Con los días y los equipos | Pagos, movilidad, viáticos |

Lo que más se olvida: el listado de viviendas, las revisitas, los permisos, los días de lluvia o feriado, y los reemplazos de personal que renuncia. En los ejemplos que reúne Naciones Unidas, el personal se lleva cerca de dos tercios del dinero, el transporte de 15 a 20 % y el campo entero, de 70 a 90 %. Recomienda guardar de 5 a 10 % para imprevistos.

## Un ejemplo resuelto
Son 1200 entrevistas en 100 manzanas. Hay 5 equipos de 4 encuestadores y un supervisor. Cada encuestador logra 4 al día.
:::anota
$$\frac{1200}{5\cdot4\cdot4}=\n{1}{15}\text{ días},\qquad\text{con 10 \% más}\;\to\;\n{2}{17}$$
1 abajo | si nada falla
2 abajo | se redondea hacia arriba
:::

| Concepto | Cuenta | Soles |
|:--|:--|:--|
| Encuestadores, 120 por día | $5\cdot4\cdot17\cdot120$ | 40 800 |
| Supervisores, 180 por día | $5\cdot17\cdot180$ | 15 300 |
| Movilidad, 250 por equipo y día | $5\cdot17\cdot250$ | 21 250 |
| Capacitación, 25 personas y 3 días a 100 | $25\cdot3\cdot100$ | 7 500 |
| Listado, 90 por manzana | $100\cdot90$ | 9 000 |
| Parte fija | | 20 000 |
| **Total** | | **113 850** |

Son 95 soles por entrevista. Con 8 % para imprevistos, 122 958. **Los precios son inventados**: lo que sirve es la forma de la cuenta.

**Con 10 equipos** el campo dura 9 días. Los pagos casi no cambian, la capacitación sube a 15 000 y hay el doble de supervisores que coordinar.

## Problemas
### Días de campo
Son 900 entrevistas, con 3 equipos de 3 encuestadores. Cada uno logra 5 por día. ¿Cuántos días hacen falta, sin contar imprevistos?
:::respuesta 20 días
Correcto.
:::
:::si 60
Contaste un solo equipo. Son tres trabajando a la vez.
:::
:::si 180
Contaste a una sola persona. Son nueve.
:::
:::pista
¿Cuántas entrevistas hacen entre todos en un día?
:::
:::solución
$$\frac{900}{3\cdot3\cdot5}=\frac{900}{45}=20$$
:::
### Entrega antes de tiempo
El cliente pide terminar el campo en la mitad de los días, con la misma muestra. ¿Qué conviene decirle?
:::opciones
- Que se puede con el doble de equipos, con más costo de capacitación y supervisión :: Correcto. También baja el tiempo para volver a las casas donde no abrieron.
- Que cada encuestador haga el doble por día :: El rendimiento ya cuenta el traslado y las puertas cerradas. Pedir el doble empuja a apurar o a inventar.
- Que se haga una sola visita por casa :: Ahorra días y se pierde a quien trabaja fuera. Cambia los resultados.
:::
:::pista
¿Qué opción no toca la calidad?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El rendimiento no es igual en todas partes.** Un centro poblado a cuatro horas de camino puede dar una entrevista por día. Se calcula por zona.
- **El primer y el último día rinden menos.** Al final quedan las casas más difíciles.
- **Pagar solo por entrevista** acelera el campo y anima a elegir a los fáciles o a [[inventadas|inventar]]. Un pago por día con metas razonables cuida más la calidad.
- **El campo es solo una parte.** El plazo de todo el estudio sale de la [[ruta-critica|ruta crítica]], y el precio incluye también los [[costo-encargo|días de analistas y la oficina]].
- **El equipo se mueve junto.** Si la manzana pide 12 entrevistas y el equipo hace 16 al día, parte del día se pierde o se pasa a otra manzana.
- **El total suele quedarse corto.** Cuánto agregar se ve en [[casos-parecidos]], y qué probabilidad hay de pasarse, en [[simulacion-montecarlo]].

## En R
```r
n <- 1200; G <- 5; q <- 4; h <- 4
dias <- ceiling(1.10 * n / (G * q * h))                          # 17
campo <- G * dias * (q * 120 + 180 + 250)
total <- campo + G * (q + 1) * 3 * 100 + 100 * 90 + 20000
c(dias = dias, total = total, por_entrevista = total / n)        # 17 113850 94.9
```

## Para el informe
:::anota
"El campo duró {1:17 días, con 5 equipos de 4 encuestadores y un supervisor}. Cada encuestador completó {2:4 entrevistas por día en promedio}."
1 arriba | deja ver cuánta supervisión hubo
2 abajo | un número muy alto llama la atención
:::

## Dónde leerlo
- @lohr(5.4) usa los costos para decidir cuántos conglomerados tomar.
- <a href="https://unstats.un.org/unsd/HHsurveys/pdf/Chapter_14.pdf" target="_blank" rel="noreferrer">Naciones Unidas, encuestas de hogares, capítulo 14</a>, abierto y en inglés, ordena los costos por actividad.
