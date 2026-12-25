---
en: employee turnover rate, attrition
simbolos: ["B", "N"]
alias: [rotación de personal, employee turnover, attrition, tasa de rotación, renuncias, permanencia del personal]
preguntas: ["¿Cuánta gente se me va al año?", "¿Mi rotación de personal es alta?"]
respuesta: "Es la cantidad de personas que se fueron en un año entre las que hubo en promedio. Dice cuánto se renueva el personal, no por qué se va."
formula: |
  $$\text{rotación}=\frac{\n{1}{B}}{\n{2}{N}}$$
  1 arriba | personas que se fueron en el año
  2 abajo | personal promedio del año
  lee | la rotación es el número de salidas entre el personal promedio.
figura: rotacion-personal
confunde:
  - [retencion-clientes, "Sigue a un mismo grupo de clientes mes a mes. La rotación mezcla a quienes entraron ayer con los de diez años."]
---
## La idea
En una empresa de 120 personas se fueron 24. ¿Es mucho? **Depende de cuántas había y de quiénes eran.** La rotación responde lo primero.

$B$ son las salidas del año. $N$ es el personal promedio, porque la planilla cambia de tamaño: se suman las cantidades de cada mes y se divide entre doce.

**El total esconde tres preguntas:**

- ¿Se van por decisión propia o se terminó su contrato?
- ¿Se van los nuevos o los antiguos? Perder a diez personas en su primer mes es un problema de selección. Perder a diez con cinco años es otro.
- ¿Rotan todos los puestos o siempre los mismos?

## Un ejemplo resuelto
Datos inventados. En el año se fueron 24 personas y la planilla promedio fue de 120:
:::anota
$$\frac{\n{1}{24}}{\n{2}{120}}=0.20$$
1 arriba | salidas de enero a diciembre
2 abajo | promedio de los doce meses
:::
Rota 20 %. Al separar, 18 de las 24 llevaban menos de seis meses en ventas. En el resto de la empresa se fueron 6 de 100. **No hay un problema de rotación en la empresa. Lo hay en el ingreso a ventas.**

## Problemas
### Planilla que se achica
Una empresa empezó el año con 100 personas y terminó con 80, bajando de a pocos. Se fueron 18 por decisión propia. ¿Cuál fue la rotación voluntaria, en porcentaje?
:::respuesta 20
Correcto.
:::
:::si 18
Dividiste entre las del inicio. En el año hubo menos en promedio.
:::
:::si 22.5
Dividiste entre las del final.
:::
:::pista
El promedio entre 100 y 80.
:::
:::solución
$18/90=20\,\%$.
:::
### De un trimestre a un año
En tres meses se fueron 3 de 60 personas. Si sigue así, ¿cuál será la rotación del año, en porcentaje?
:::respuesta 20
Correcto.
:::
:::si 5
Es la de tres meses. Para compararla con otras hay que llevarla a un año.
:::
:::si 15
Multiplicaste por tres. Un año tiene cuatro trimestres.
:::
:::pista
¿Cuántos trimestres hay en un año?
:::
:::solución
$3/60=5\,\%$ por trimestre, y cuatro trimestres dan 20 %.
:::
### Dos empresas con 20 %
En una empresa se fueron 20 personas de puestos distintos. En otra, dos puestos se cubrieron diez veces cada uno. Las dos tienen 100 personas. ¿Conviene hacer lo mismo?
:::opciones
- No, en la segunda hay que mirar esos dos puestos :: Correcto. El 98 % de los puestos no tuvo ningún cambio.
- Sí, tienen la misma rotación :: El número es el mismo y el problema no.
- No, la segunda está mejor :: Cubrir un puesto diez veces en un año es una alarma.
:::
:::pista
¿Cuántos puestos cambiaron de persona en cada una?
:::
:::solución
La primera. Por eso se informa también cuántos puestos rotaron.
:::

## Cuándo no vale
- **Con poca gente.** En un equipo de cinco, una salida es 20 %. No indica nada por sí sola.
- **Contratos con fecha de término.** Una encuestadora contrata por campo. Esas salidas estaban previstas y van aparte.
- **Comparar rubros.** Un centro de llamadas y un ministerio tienen rotaciones muy distintas. La referencia útil es la propia, año tras año.

## Para el informe
:::anota
"Se fue {1:24 de 120 personas, 20 % en el año}. {2:Dieciocho llevaban menos de seis meses en ventas}."
1 arriba | cantidad, base y plazo
2 abajo | dónde está el problema
:::

## Dónde leerlo
- Boushey y Glynn (2012), <a href="https://www.americanprogress.org/article/there-are-significant-business-costs-to-replacing-employees/" target="_blank" rel="noreferrer">costo de reemplazar trabajadores</a>, en inglés. Por qué importa medirla.
