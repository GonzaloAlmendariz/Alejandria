---
en: birth registration coverage and bias
simbolos: ["c", "a", "b"]
alias: [CNV, certificado de nacido vivo, bajo peso al nacer, cesáreas, prematuros, partos en casa]
preguntas: ["¿Dónde hay datos de peso al nacer por distrito?", "¿Qué bebés no están en el registro?"]
respuesta: "El certificado de nacido vivo trae peso, semanas y tipo de parto de cada bebé registrado. Faltan sobre todo los que nacen lejos de un hospital, y son distintos."
formula: |
  $$\text{todos}=\n{1}{c}\cdot\n{2}{a}+(1-c)\cdot\n{3}{b}$$
  1 abajo | parte de los nacimientos que se registra
  2 arriba | porcentaje entre los registrados
  3 abajo | porcentaje entre los que faltan
  lee | el porcentaje de todos es el de los registrados por su parte, más el de los que faltan por la suya.
figura: nacimientos-registrados
confunde:
  - [muertes-registradas, "**\"Son 400 mil nacimientos, con tantos datos no hay error.\"** Es falso. Con muchos datos el azar casi desaparece. El sesgo de los que faltan se queda igual."]
---
## La idea
Cuando un bebé nace en un establecimiento de salud, quien atiende el parto lo registra por internet. El **certificado de nacido vivo** trae peso, semanas de embarazo, si fue cesárea, edad y estudios de la madre y dónde vive. Es una base enorme y permite mirar un distrito.

**¿Quién falta?** En 2015 el sistema tenía 417 414 nacimientos, el 72.2 % de los que calculaba el INEI. No faltaban parejo:

- En Callao, Tumbes, Arequipa e Ica llegaba a más del 90 %.
- En Cajamarca, Huancavelica, Puno y Amazonas, a menos del 60 %.

Son justamente las regiones con más partos en casa. Por eso el promedio del registro describe a los que nacen cerca de un hospital. La cobertura ha cambiado desde entonces: **hay que buscar la del año que se usa.**

## Un ejemplo resuelto
En una región el 70 % de los nacimientos se registra, y 6 % de esos bebés nace con bajo peso. Entre los que faltan, supongamos 12 %. Las cifras son inventadas.
:::anota
$$\n{1}{0.7\cdot6}+\n{2}{0.3\cdot12}=\n{3}{7.8}$$
1 arriba | los registrados
2 abajo | los que faltan, un supuesto
3 arriba | por ciento de todos
:::
El informe diría 6 % y sería 7.8. **El 12 no sale del registro.** Se toma de una encuesta como la [[endes|ENDES]], que visita casas, o se prueban varios valores.

## Problemas
### Cesáreas de una región
Se registra el 80 % de los partos y 35 % de ellos son cesáreas. Los que faltan son partos en casa, sin cesáreas. ¿Qué porcentaje de todos los partos es cesárea?
:::respuesta 28
Correcto.
:::
:::si 35
Es el porcentaje entre los registrados. Faltan los partos en casa.
:::
:::pista
¿Cuántas cesáreas aportan los que faltan?
:::
:::solución
$0.8\cdot35+0.2\cdot0=28$.
:::
### Nacimientos que faltan
El registro tiene 5400 nacimientos y cubre el 90 %. ¿Cuántos faltan?
:::respuesta 600
Correcto.
:::
:::si 540
Calculaste el 10 % de los registrados. Es el 10 % de todos.
:::
:::pista
Primero, ¿cuántos hubo en total?
:::
:::solución
$5400/0.9=6000$. Faltan 600.
:::
### Bajo peso que sube
En una provincia el bajo peso sube de 5 a 7 % en cuatro años. En ese tiempo la cobertura pasó de 55 a 90 %. ¿Qué pudo pasar?
:::opciones
- Entraron al registro bebés que antes no estaban :: Correcto. Si los nuevos son de zonas más pobres, el porcentaje sube solo.
- Las madres comen peor :: Es posible, pero cambió quién está en la base.
- El registro empeoró :: Al contrario: ahora está casi todo.
:::
:::pista
¿Los bebés de los dos años son de los mismos lugares?
:::
:::solución
La primera. Se compara dentro de los distritos que ya tenían buena cobertura desde el inicio.
:::

## Cuándo no vale
- **La cifra de cobertura depende de otra estimación.** El INEI calcula cuántos nacen. Si ese cálculo es alto, la cobertura sale baja.
- **Peso anotado a ojo.** Muchos pesos exactos en 3000 o 2500 son señal de redondeo.
- **Datos de personas.** La base pública no trae nombres. Cruzarla con otras para identificar a alguien no está permitido.

## Para el informe
:::anota
"El bajo peso fue de 6 % {1:entre los nacimientos registrados}, que son {2:cerca del 70 % de los de la región}."
1 arriba | de quién habla la cifra
2 abajo | cuántos quedan fuera
:::

## Dónde leerlo
- Ministerio de Salud, <a href="https://www.minsa.gob.pe/Recursos/OGTI/CNV/Boletin_CNV_16.pdf" target="_blank" rel="noreferrer">boletín del certificado de nacido vivo</a>, con cifras de 2015.
