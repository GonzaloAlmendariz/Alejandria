---
en: what works, microcredit and graduation programs
simbolos: []
alias: [qué funciona contra la pobreza, microcrédito, microfinanzas, programa de graduación, Haku Wiñay, Noa Jayatai, activos productivos, inclusión productiva, graduation program, microcredit, ultra pobres]
preguntas: ["¿El microcrédito saca de la pobreza?", "¿Qué programa sí mejora los ingresos de los más pobres?", "¿Por qué casi nunca se ve el efecto de un crédito?"]
respuesta: "El microcrédito ayuda un poco y a algunos. Un paquete de activos, dinero, capacitación y visitas durante dos años mejora más, y cuesta mucho más."
formula: |
  $$\text{efecto en quien toma}=\frac{\n{1}{\text{efecto en todos}}}{\n{2}{\pi_1-\pi_0}}$$
  1 arriba | la diferencia entre los dos grupos
  2 abajo | lo que subió el uso del crédito
  lee | la diferencia entre los grupos, dividida entre lo que subió la proporción que toma crédito.
figura: funciona-credito
confunde:
  - [ofrecido, "Es la misma división. Aquí se ve lo que le hace al tamaño de la muestra cuando casi nadie acepta."]
  - [efecto-cuantiles, "**\"Los que tomaron crédito tienen negocios más grandes: el crédito los hizo crecer.\"** Es falso. Quien pide un préstamo ya tenía un negocio o planes de crecer. Hay que comparar lugares donde se ofreció con lugares donde no."]
---
## La idea
Durante años se dijo que un préstamo pequeño sacaba a una familia de la pobreza. Seis evaluaciones por sorteo, en Bosnia, Etiopía, la India, México, Mongolia y Marruecos, encontraron otra cosa. Hubo algo más de actividad en los negocios. **En ninguna se vio subir el ingreso total ni el consumo del hogar.** Los autores resumen: efectos algo positivos, que no transforman la vida.

Un análisis que juntó siete estudios agrega un detalle útil: quienes **no tenían un negocio antes** casi no ganaron nada. Quienes ya lo tenían ganaron más en promedio, con mucha diferencia entre lugares.

- $\pi_1,\;\pi_0$ | **La proporción que toma crédito** donde se ofrece y donde no. |
- $n$ | **La muestra que bastaría** si todos lo tomaran en un grupo y nadie en el otro. |

**Por qué cuesta tanto verlo.** En la India, México y Marruecos el uso subió entre 9 y 12 puntos. El efecto en quien toma crédito se reparte entre todos, y la muestra necesaria crece con el cuadrado:
:::anota
$$\text{muestra}=\frac{\n{1}{n}}{(\n{2}{\pi_1-\pi_0})^2}$$
1 arriba | con uso completo
2 abajo | con 0.1, se multiplica por 100
:::

## Un ejemplo resuelto
En los barrios donde se ofreció crédito lo toma el 25 %. En los demás, el 15 %, con otras entidades. La ganancia mensual es 8 soles mayor en los primeros. Cifras inventadas.
:::anota
$$\frac{\n{1}{8}}{\n{2}{0.25-0.15}}=\n{3}{80}$$
1 arriba | soles, en el promedio de todos
2 abajo | uno de cada diez lo tomó por la oferta
3 arriba | soles por quien lo tomó
:::

### El programa de graduación
Combina seis cosas durante unos dos años: un activo, como animales; dinero para comer mientras tanto; capacitación; visitas; una forma de ahorrar, y salud. Se probó en seis países con 10 495 hogares. Un año después de terminar, el consumo por persona seguía 0.12 desviaciones más alto y los activos, 0.25.

**En el Perú** el activo fueron cuyes y el resultado, más débil que en los demás. El beneficio estimado fue 1.46 veces el costo. Cuando el futuro se descontó al 10 % bajó a 0.69: **la conclusión dependía de la [[valor-presente|tasa de descuento]]**.

**Haku Wiñay** lleva una idea parecida a las comunidades de la sierra. Un informe posterior da un ingreso mayor en más de 30 %, casi 1400 soles al año. En los hogares de ingreso alto dentro de esas comunidades la mejora fue de 2400 soles. En los de ingreso bajo, de 150, y no se distingue de cero.

## Problemas
### El efecto en quien toma crédito
Donde se ofreció, el 30 % toma crédito. Donde no, el 10 %. El ingreso mensual promedio es 12 soles más alto en el primer grupo. ¿Cuántos soles ganó quien tomó crédito gracias a la oferta?
:::respuesta 60
Correcto.
:::
:::si 40
Dividiste entre 0.30. Un 10 % lo habría tomado igual en otra parte.
:::
:::si 120
Dividiste entre 0.10, el uso donde no se ofreció.
:::
:::si 2.4
Multiplicaste. Hay que dividir.
:::
:::pista
¿Cuánto subió la proporción que toma crédito?
:::
:::solución
$12/(0.30-0.10)=60$.
:::
### La muestra que se necesita
Si todos aceptaran, bastarían 500 hogares. La oferta sube el uso en 25 puntos. ¿Cuántos hogares hacen falta?
:::respuesta 8000
Correcto: 16 veces más.
:::
:::si 2000
Dividiste entre 0.25 una vez. Va al cuadrado.
:::
:::si 125
Multiplicaste. Con menos gente que acepta hace falta más muestra.
:::
:::pista
$500/0.25^2$.
:::
:::solución
$500/0.0625=8000$.
:::
### A quién le sirve
Una ONG quiere dar préstamos a hogares muy pobres que nunca tuvieron un negocio. ¿Qué le recomiendas?
:::opciones
- Probar primero un paquete con activo, acompañamiento y dinero para comer :: Correcto. En hogares sin negocio previo el crédito casi no movió la ganancia. El paquete cuesta más, y tiene mejor respaldo en los más pobres.
- Dar préstamos más grandes :: Un préstamo mayor es también una deuda mayor para quien no tiene cómo invertirla.
- Dar los préstamos, porque algo ayudan :: En este grupo no se vio ganancia, y una deuda tiene riesgo.
:::
:::pista
¿Quiénes ganaron con el crédito?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Que no se vea un efecto no prueba que sea cero.** Con tan poca gente que acepta, varios de estos estudios no podían descartar ganancias o pérdidas de tamaño regular. Ve [[no-es-no|resultados no significativos]].
- **El crédito puede servir para otra cosa:** pasar un mes malo o comprar algo grande, aunque no suba el ingreso.
- **La división supone que la oferta solo influye por el crédito.** Si también cambió los precios del barrio, no vale.
- **El promedio esconde a quienes perdieron.**

## Para el informe
:::anota
"Ofrecer el crédito subió la ganancia 8 soles al mes en el promedio del barrio, {1:80 soles entre quienes lo tomaron por la oferta}. {2:El ingreso total del hogar no cambió de forma distinguible}. La evidencia de otros países {3:coincide: ayuda a algunos negocios y no reduce la pobreza por sí sola}."
1 arriba | el efecto en quien lo tomó
2 abajo | lo que no se vio
3 abajo | si es lo usual
:::

## Dónde leerlo
- Banerjee, Karlan y Zinman, 2015, <a href="https://economics.mit.edu/sites/default/files/publications/Six%20Randomized%20Evaluations%20of%20Microcredit.pdf" target="_blank" rel="noreferrer">Six Randomized Evaluations of Microcredit</a>, en inglés.
- Meager, 2019, <a href="https://eprints.lse.ac.uk/88190/1/app.20170299.pdf" target="_blank" rel="noreferrer">Understanding the Average Impact of Microcredit Expansions</a>, en inglés. Junta siete estudios con un modelo bayesiano.
- Banerjee y otros, 2015, <a href="https://economics.mit.edu/sites/default/files/2022-08/science.1260799.pdf" target="_blank" rel="noreferrer">el programa de graduación en seis países</a>, en inglés.
- Rimisp, 2020, <a href="https://rimisp.org/wp-content/uploads/2020/11/SRU-Libro-4-Peru-V4-PXP-comprimido.pdf" target="_blank" rel="noreferrer">Sinergias rurales en el Perú</a>. De ahí salen las cifras de Haku Wiñay, que no se comprobaron en el informe original.
