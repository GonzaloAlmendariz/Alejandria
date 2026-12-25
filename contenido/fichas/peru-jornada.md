---
en: what works, full-day schooling
simbolos: ["d", "c"]
alias: [jornada escolar completa, JEC, más horas de clase, horario extendido, longer school day, full-day school]
preguntas: ["¿Sirvió la Jornada Escolar Completa?", "¿Más horas de clase suben las notas?"]
respuesta: "La Jornada Escolar Completa subió matemática unas 0.19 desviaciones en un año. Funcionó, y también fue cara: el dato útil es la mejora por cada 100 dólares."
formula: |
  $$\text{mejora por cada 100}=100\cdot\frac{\n{1}{d}}{\n{2}{c}}$$
  1 arriba | mejora en desviaciones estándar
  2 abajo | costo por estudiante
  lee | la mejora que se compra con cada 100 es cien por la mejora, dividido entre el costo por estudiante.
figura: peru-jornada
confunde:
  - [funciona-aprendizaje, "**\"Si las notas subieron, el programa conviene.\"** Es falso. Falta el costo. Otro programa puede subir menos y rendir más por cada sol. Esa ficha los compara."]
  - [filtraciones, "Explica el método: el corte de ocho secciones no obligaba, solo aumentaba la participación."]
---
## La idea
En 2015, mil colegios secundarios del Perú pasaron de 35 a 45 horas de clase por semana. Con las horas llegaron docentes acompañados, psicólogos, personal de apoyo y computadoras.

**Cómo se midió.** Los colegios con ocho secciones o más podían entrar y los de siete casi nunca entraban. A cada lado del corte los colegios se parecen. Comparar los de siete con los de ocho es casi un sorteo.

| Resultado, después de un año | Cambio |
|:--|--:|
| Matemática | 0.19 desviaciones |
| Lectura | 0.10, menos firme |
| Costo por estudiante | 571 dólares |

**No fueron solo las horas.** Los autores calculan que las horas de más explican unos dos tercios de la mejora en matemática, y avisan que ese reparto depende de supuestos fuertes.

**El mismo estudio cambió de cifra.** La primera versión, de 2021, decía 0.24 en matemática. La que se revisó para una revista dice 0.19, con otras decisiones al calcular. Cita siempre la versión y la fecha.

En la cuenta, $d$ es la mejora y $c$ el costo por estudiante.

## Un ejemplo resuelto
Con las cifras del estudio: 0.185 desviaciones por 571 dólares.
:::anota
$$100\cdot\frac{\n{1}{0.185}}{\n{2}{571}}=\n{3}{0.032}$$
1 arriba | mejora en matemática
2 abajo | dólares por estudiante
3 arriba | desviaciones por cada 100 dólares
:::
Otro programa, inventado, sube 0.08 y cuesta 60 dólares. Rinde 0.133 por cada 100 dólares, cuatro veces más.

**Eso no decide solo.** El programa barato quizá no pueda subir más de 0.08 aunque se le ponga más dinero. Y la jornada completa trajo otras mejoras: más confianza en sí mismos, más inglés y más ganas de ir a la universidad.

## Problemas
### Mejora por cada 100 soles
Un taller cuesta 250 soles por estudiante y sube la nota 0.10 desviaciones. ¿Cuántas desviaciones compra cada 100 soles?
:::respuesta 0.04
Correcto.
:::
:::si 0.025
Multiplicaste la mejora por el costo.
:::
:::si 0.10
Es la mejora por los 250 soles completos.
:::
:::pista
0.10 entre 250, por 100.
:::
:::solución
$100\cdot0.10/250=0.04$.
:::
### Presupuesto para una región
Una región tiene 12 000 estudiantes y un programa cuesta 400 soles por cada uno al año. ¿Cuántos **millones** de soles necesita?
:::respuesta 4.8
Correcto.
:::
:::si 4800000
Está en soles. Se pide en millones.
:::
:::si 0.03
Dividiste estudiantes entre costo.
:::
:::pista
Multiplica y pasa a millones.
:::
:::solución
$12\,000\cdot400=4\,800\,000$ soles, 4.8 millones.
:::
### Qué se puede decir
El estudio comparó colegios que tenían entre siete y ocho secciones, casi todos urbanos. Un cliente quiere llevar el programa a escuelas rurales con dos secciones. ¿Qué le dices?
:::opciones
- Que el estudio no habla de esas escuelas y conviene probar antes en unas pocas :: Correcto. El resultado vale para colegios cerca del corte.
- Que subirán 0.19 desviaciones :: Es lo que pasó en colegios urbanos de siete u ocho secciones.
- Que no servirá :: Tampoco se sabe. No se midió ahí.
:::
:::pista
¿A qué colegios se parecen los que se compararon?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Lejos de ocho secciones,** el estudio no dice cuánto cambia.
- **Más allá del primer año,** tampoco. Se midió una vez.
- **Si se agregan horas sin docentes ni apoyo,** es otro programa.

## Para el informe
:::anota
"En colegios cercanos al corte, {1:matemática subió 0.19 desviaciones en un año}, con un costo de {2:571 dólares por estudiante}. {3:No hay medición en escuelas rurales pequeñas}."
1 arriba | cuánto y en qué plazo
2 abajo | el costo va junto
3 abajo | dónde no se sabe
:::

## Dónde leerlo
- Agüero, Favara, Porter y Sánchez, <a href="https://eprints.lancs.ac.uk/235474/1/manuscript_with_tables_10Jan2026_JHR_Resubmission.pdf" target="_blank" rel="noreferrer">manuscrito de enero de 2026</a>, en inglés. Se leyó salvo el tramo final.
- Los mismos autores, <a href="https://docs.iza.org/dp14240.pdf" target="_blank" rel="noreferrer">versión de 2021</a>, en inglés.
