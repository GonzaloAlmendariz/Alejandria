---
en: how research affects policy
simbolos: ["N", "s", "m"]
alias: [taller de evidencia, sesión con autoridades, difusión de resultados, uso de la evidencia, evidence briefing, research uptake]
preguntas: ["¿Sirve presentarle evidencia a un alcalde?", "¿Cuántos adoptan una idea después de un taller?"]
respuesta: "Una sesión corta con autoridades cambió decisiones en Brasil: quienes asistieron adoptaron la medida 10 puntos más. Asistieron cuatro de cada diez invitados."
formula: |
  $$\text{adopciones de más}=\n{1}{N}\cdot\n{2}{s}\cdot\n{3}{m}$$
  1 arriba | a cuántos se invita
  2 abajo | qué parte asiste
  3 arriba | cuánto sube la adopción
  lee | las adopciones de más son los invitados, por la parte que asiste, por lo que sube la adopción en quien asiste.
figura: taller-evidencia
confunde:
  - [usuarios-estudio, "Esa ficha identifica quién va a usar un estudio propio. Esta trata de llevar lo que ya se sabe a quien podría aplicarlo."]
  - [funciona-impuestos, "**\"A las autoridades no les interesa la evidencia.\"** Es falso, al menos donde se probó. La otra ficha cuenta si las cartas sirven. Esta, qué pasó al contárselo a los alcaldes."]
---
## La idea
Una consultora termina un estudio útil para cien municipalidades. ¿Vale la pena ir a contárselo, o decidirán igual que antes?

En Brasil se hizo la prueba con autoridades de **2150 municipios**, en dos partes.

**¿Les interesa?** A 764 líderes les dieron boletos para un sorteo y les ofrecieron cambiarlos por conocer el resultado de un estudio. Entregaron en promedio 45 de los 100. Pagaban más por los estudios con muestras grandes.

**¿Cambia lo que hacen?** De 1818 alcaldes, invitaron por sorteo a 881 a una sesión de 45 minutos sobre algo barato y probado: enviar cartas a los contribuyentes. Asistió el 38 %. Más de un año después, los municipios que asistieron usaban las cartas **10 puntos más, un tercio más** que los otros.

**Por qué funcionó, y no siempre pasa:**

- La medida era barata y se podía aplicar al mes siguiente.
- El alcalde podía decidirla solo.
- Se les contó una cosa, no diez.
- Había estudios grandes detrás.

En la cuenta, $N$ son los invitados, $s$ la parte que asiste y $m$ lo que sube la adopción.

## Un ejemplo resuelto
La consultora invita a 100 municipalidades. Supone lo mismo que en Brasil:
:::anota
$$\n{1}{100}\cdot\n{2}{0.38}\cdot\n{3}{0.10}=3.8$$
1 arriba | invitadas
2 abajo | asisten 38
3 arriba | 10 puntos más de adopción
:::
**Cuatro municipalidades más** aplican la medida. Si el ciclo de sesiones cuesta 19 000 soles, son 5000 por cada una. Si con las cartas cada municipalidad recauda 30 000 soles más, vale la pena.

La parte más débil es la asistencia. Si se consigue que vayan 60, con la misma sesión serían 6.

## Problemas
### Adopciones de más
Se invita a 250 directores. Asiste el 40 %. En quien asiste, la adopción sube 12 puntos. ¿Cuántas escuelas más la adoptan?
:::respuesta 12
Correcto.
:::
:::si 30
Contaste como si todos los invitados hubieran ido.
:::
:::si 100
Son los que asisten. No todos cambian.
:::
:::pista
$250\cdot0.40\cdot0.12$.
:::
:::solución
$250\cdot0.40=100$ y $100\cdot0.12=12$.
:::
### Efecto en los que asisten
Se sortean las invitaciones. Entre los invitados adopta el 24 % y entre los no invitados, el 20 %. Asistió la mitad de los invitados. ¿En cuántos puntos subió la adopción en quienes asistieron?
:::respuesta 8 0.1 puntos
Correcto. Los 4 puntos son de todos los invitados, y la mitad no fue.
:::
:::si 4
Es el efecto de invitar.
:::
:::si 2
Multiplicaste por 0.5. Se divide.
:::
:::pista
4 puntos entre la parte que asistió.
:::
:::solución
$(24-20)/0.50=8$.
:::
### Qué llevar a la sesión
Tienes 45 minutos con diez alcaldes. ¿Qué llevas?
:::opciones
- Una medida que puedan aplicar con su presupuesto, lo que logró y una carta modelo :: Correcto. Se parece a lo que funcionó en Brasil.
- Las veinte recomendaciones del informe :: Nadie sale con veinte tareas.
- La metodología, para que confíen :: Quieren saber qué tan grande fue el estudio. El detalle va en un anexo.
:::
:::pista
¿Qué podría hacer un alcalde el lunes siguiente?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con medidas caras o que dependen de otros,** una sesión no basta. En Brasil era una carta.
- **La asistencia de otro país no es la tuya.** Averigua cuántos fueron a la última convocatoria.
- **Adoptar no es hacerlo bien.** Falta mirar si se aplica como se probó: ve [[fidelidad|evaluación de la implementación]].

## Para el informe
:::anota
"Proponemos {1:diez sesiones de 45 minutos con 100 alcaldes}. Con la asistencia y el efecto vistos en Brasil, {2:cuatro municipalidades más aplicarían la medida}, a {3:5000 soles cada una}."
1 arriba | una sola medida por sesión
2 abajo | lo que se puede esperar
3 abajo | para comparar con lo que rinde
:::

## Dónde leerlo
- Hjort, Moreira, Rao y Santini, 2021, <a href="https://business.columbia.edu/sites/default/files-efs/pubfiles/28400/How_Research_Affects_Policy.pdf" target="_blank" rel="noreferrer">How Research Affects Policy: Experimental Evidence from 2,150 Brazilian Municipalities</a>, en inglés.
