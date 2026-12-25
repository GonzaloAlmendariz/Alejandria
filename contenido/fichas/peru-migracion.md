---
en: what works, immigration and local workers
simbolos: ["k", "e"]
alias: [migrantes venezolanos, éxodo venezolano, refugiados, efecto en trabajadores locales, immigration and wages, duplicar]
preguntas: ["¿La migración venezolana quitó empleo a peruanos?", "¿Qué significa un efecto por cada vez que algo se duplica?"]
respuesta: "En promedio, los peruanos no perdieron empleo ni ingreso donde llegaron más venezolanos. Otro estudio, solo de la capital, halló pérdidas en mujeres jóvenes con pocos estudios."
formula: |
  $$\text{cambio}=\n{1}{k}\cdot\n{2}{e}$$
  1 arriba | veces que se duplicó
  2 abajo | efecto de cada duplicación
  lee | el cambio es el número de veces que algo se duplicó, por el efecto de cada duplicación.
figura: peru-migracion
confunde:
  - [exposicion-choque, "**\"Donde hay más migrantes hay más empleo, así que ellos lo crean.\"** Es falso como prueba. También van a donde ya hay trabajo. Esa ficha explica cómo se separan las dos cosas."]
  - [log, "De ahí sale contar duplicaciones en lugar de puntos."]
---
## La idea
Entre 2016 y 2020 llegaron al Perú más de medio millón de personas de Venezuela. **La pregunta que se repite es si quitaron trabajo.** Dos estudios peruanos la responden, y no dicen lo mismo.

**El primero mira todas las provincias, de 2007 a 2020.** Cada vez que la parte de venezolanos se duplicó:

- el empleo de los peruanos subió 0.6 %;
- el ingreso del hogar subió 2.2 %;
- el gasto subió 1.4 %.

**El segundo mira solo Lima y Callao, de 2016 a 2018,** y a personas con empleador. En mujeres de 14 a 24 años sin secundaria completa, el ingreso por hora del empleo principal bajó cerca de 15 %. Su ingreso total por hora no cambió con claridad. Es un grupo chico: 2.9 % de los trabajadores del estudio, sumando a las demás más afectadas.

**Los dos pueden tener razón.** Un promedio que sube deja sitio para un grupo que pierde.

**"Cada vez que se duplica" no es "cada punto más".** Pasar de 1 a 2 % es una duplicación, igual que pasar de 4 a 8 %. En la cuenta, $k$ es cuántas veces se duplicó y $e$ el efecto de cada una.

## Un ejemplo resuelto
La parte de migrantes en una provincia pasa de 1 a 4 %. Son dos duplicaciones: de 1 a 2 y de 2 a 4. Con el efecto hallado en el ingreso, 2.2 %:
:::anota
$$\n{1}{2}\cdot\n{2}{2.2}=\n{3}{4.4}$$
1 arriba | duplicaciones
2 abajo | por ciento cada una
3 arriba | por ciento de ingreso del hogar
:::
Serían 4.4 % más, en promedio. Esa provincia es inventada.

Si después pasa de 4 a 5 %, el cambio es menor que una duplicación entera, aunque parezca otro paso grande. **Antes de usar un efecto así, mira de cuánto a cuánto.**

## Problemas
### Duplicaciones
La parte de migrantes en una provincia pasa de 0.5 a 4 %. ¿Cuántas veces se duplicó?
:::respuesta 3
Correcto: de 0.5 a 1, a 2 y a 4.
:::
:::si 8
Es cuántas veces más grande es.
:::
:::si 3.5
Son los puntos que subió.
:::
:::pista
0.5, 1, 2, 4.
:::
:::solución
$4/0.5=8$ y $8=2^3$.
:::
### Efecto en el gasto
Cada duplicación sube el gasto del hogar 1.4 %. La parte de migrantes pasa de 2 a 8 %. ¿Cuánto por ciento sube el gasto, sumando los dos efectos?
:::respuesta 2.8
Correcto.
:::
:::si 8.4
Multiplicaste por los 6 puntos de aumento.
:::
:::si 5.6
Multiplicaste por 4. De 2 a 8 hay dos duplicaciones.
:::
:::pista
De 2 a 4 y de 4 a 8.
:::
:::solución
$2\cdot1.4=2.8$.
:::
### Dos estudios que no coinciden
Un estudio halla que el ingreso de los trabajadores locales sube con la migración y otro, que baja. ¿Qué haces primero?
:::opciones
- Ver a quién mide cada uno, dónde y en qué años :: Correcto. A menudo responden preguntas distintas.
- Promediar los dos :: Antes hay que saber si miden lo mismo.
- Quedarte con el más reciente :: La fecha no dice cuál responde tu pregunta.
:::
:::pista
¿Miden a las mismas personas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **De 0 a algo no hay duplicación que contar.** La cuenta pide partir de una cifra mayor que cero.
- **Con muchas duplicaciones,** nadie garantiza que cada una rinda igual.
- **Un promedio de provincia** no dice qué pasó con quienes compiten por el mismo puesto.

## Para el informe
:::anota
"En promedio, {1:no se ve una pérdida de empleo de peruanos}. {2:Otro estudio sí halla menos ingresos en un grupo}. {3:Recomendamos mirar por oficio y ciudad}."
1 arriba | el resultado general
2 abajo | lo que no coincide
3 abajo | qué hacer con eso
:::

## Dónde leerlo
- Groeger, León-Ciliotta y Stillman, <a href="https://ddd.uab.cat/pub/artpub/2024/285132/wordev_a2024v174iENG.pdf" target="_blank" rel="noreferrer">Immigration, labor markets and discrimination</a>, en inglés, World Development, 2024.
- Asencios y Castellares, <a href="https://www.bcrp.gob.pe/docs/Publicaciones/Documentos-de-Trabajo/2020/documento-de-trabajo-002-2020-esp.pdf" target="_blank" rel="noreferrer">documento de trabajo del BCRP, 2020</a>, en español.
