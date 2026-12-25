---
en: what works, water treatment
simbolos: ["r", "OR"]
alias: [qué funciona en agua, agua segura, cloro en el agua, tratamiento del agua, agua y mortalidad infantil, water treatment, chlorination, safe water]
preguntas: ["¿Tratar el agua salva vidas?", "¿Cuánto cuesta el cloro frente a otros programas de salud?"]
respuesta: "Tratar el agua con cloro baja la muerte de niños pequeños cerca de un cuarto, según quince experimentos juntos. Es barato, y depende de que la gente lo use."
formula: |
  $$\text{evitadas}\approx n\,\n{1}{r}\,(1-\n{2}{\text{OR}})$$
  1 arriba | parte que muere sin el programa
  2 abajo | cuánto queda del riesgo
  lee | las muertes evitadas son los niños, por el riesgo que tenían, por la parte del riesgo que se quita.
figura: funciona-agua
confunde:
  - [metaanalisis, "Esa explica cómo se juntan varios estudios en un número. Aquí se ve para qué sirve: ninguno de los quince alcanzaba solo."]
  - [funciona-prevencion, "**\"Si el cloro es tan bueno, la gente lo comprará.\"** Es falso. Basta un precio pequeño para que muchos lo dejen. La otra ficha compara cobrar y regalar."]
---
## La idea
En muchas comunidades el agua llega y no se puede beber. Tratarla con cloro cuesta centavos. Durante años se supo que bajaba la diarrea. Si salvaba vidas era una duda, porque ningún estudio era bastante grande para verlo.

**Juntar resolvió la duda.** Un equipo pidió los datos de muertes a 52 experimentos sobre agua. Quince los tenían y servían. Por separado casi ninguno mostraba nada. Juntos, los niños menores de 5 años tenían un 30 % menos de riesgo de morir, con un rango de 7 % a 51 %.

**En un lugar nuevo se espera algo menos.** La predicción para otro programa es un 25 %, con un rango que va desde bajar 71 % hasta subir 50 %. El promedio es claro. Lo que pasará en un sitio en particular, no.

**El uso decide.** En esos estudios la trataba entre el 27 % y el 87 % de la gente. Ayuda poner el cloro donde se recoge el agua, para que se eche en el momento.

**El costo.** Un dispensador junto al pozo en Kenia costaría unos 39 dólares por cada año de vida sana ganado. Pocos programas de salud son tan baratos.

Para saber cuánto significa se usan $n$, los niños; $r$, la parte que muere sin el programa; y $\text{OR}$, la [[momios-riesgo|razón de momios]], que aquí dice cuánto queda del riesgo.

## Un ejemplo resuelto
Una provincia tiene 20 000 niños pequeños. Sin programa mueren 30 de cada 1000 antes de los 5 años. Cifras inventadas, con el 0.75 que se espera en un lugar nuevo:
:::anota
$$\n{1}{20\,000}\cdot\n{2}{0.03}\cdot(1-\n{3}{0.75})=150$$
1 arriba | niños
2 abajo | riesgo de hoy
3 arriba | queda tres cuartas partes
:::
**150 muertes evitadas** de 600. La cuenta exacta con momios da 147. Con riesgos pequeños las dos casi coinciden.

**Donde mueren menos, se evitan menos.** Con un riesgo de 10 por 1000 y el mismo 0.75 son 50. El porcentaje es igual y el resultado, tres veces menor. Por eso se empieza por donde el agua es peor.

## Problemas
### Muertes que se evitan
Un distrito tiene 5000 niños. Sin programa mueren 40 de cada 1000. Con cloro queda 0.7 del riesgo. ¿Cuántas muertes se evitan?
:::respuesta 60
Correcto.
:::
:::si 140
Son las muertes que quedarían. Se piden las que se evitan.
:::
:::si 1500
Falta el riesgo: no todos los niños iban a morir.
:::
:::pista
Mueren 200. Se evita el 30 %.
:::
:::solución
$5000\cdot0.04\cdot0.3=60$.
:::
### Si solo lo usa la mitad
En los estudios lo usaba el 70 %, y evitó 60 muertes. Aquí lo usará el 35 %. Si el efecto baja en la misma proporción, ¿cuántas se evitan?
:::respuesta 30
Correcto.
:::
:::si 21
Multiplicaste por 0.35. El 60 ya venía con un uso de 70 %.
:::
:::si 42
Multiplicaste por 0.70, el uso de los estudios.
:::
:::pista
¿Qué parte del uso de los estudios habrá aquí?
:::
:::solución
$60\cdot0.35/0.70=30$.
:::
### Un estudio que no encontró nada
Un estudio con 800 niños no vio diferencia en las muertes. Un asesor propone descartar el cloro. ¿Qué respondes?
:::opciones
- Que con 800 niños no se podía ver, y que quince estudios juntos sí la ven :: Correcto. Morirían unos 24 en un grupo grande, y una diferencia de seis se confunde con el azar.
- Que tiene razón, porque es un experimento :: Un experimento chico deja mucha duda.
- Que ese estudio está mal hecho :: Puede estar bien hecho y ser pequeño.
:::
:::pista
¿Cuántas muertes se esperan entre 800 niños?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Solo cloro da un rango más ancho:** de bajar 62 % a subir 3 %. Hay menos estudios.
- **Donde el agua ya es segura** no hay riesgo que quitar.
- **El cloro no quita metales.** Con arsénico o plomo hace falta otra solución.
- **Los estudios se hicieron en países con más muertes de niños.** Trae el riesgo de tu lugar, no el de ellos.

## Para el informe
:::anota
"Quince experimentos juntos indican que {1:tratar el agua baja cerca de un cuarto la muerte de niños pequeños}. En la provincia, {2:serían unas 150 vidas}, {3:si la gente lo usa como en esos estudios}."
1 arriba | qué se sabe y de dónde
2 abajo | lo que significa aquí
3 abajo | la condición que hay que cuidar
:::

## Dónde leerlo
- Kremer y otros, <a href="https://www.nber.org/system/files/working_papers/w30835/w30835.pdf" target="_blank" rel="noreferrer">Water treatment and child mortality</a>, en inglés. Junta los quince experimentos y calcula los costos.
