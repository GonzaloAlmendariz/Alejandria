---
en: payroll records, jobs versus people
simbolos: ["J", "k"]
alias: [Planilla Electrónica, PLAME, T-Registro, empleo formal, puestos de trabajo, SUNAT, MTPE]
preguntas: ["¿Cuántos trabajos formales hay?", "¿Un puesto en planilla es lo mismo que una persona?"]
respuesta: "La Planilla Electrónica cuenta puestos que declaran las empresas formales. Quien tiene dos trabajos aparece dos veces, y quien trabaja sin contrato no aparece."
formula: |
  $$\text{personas}=\frac{\n{1}{J}}{\n{2}{k}}$$
  1 arriba | puestos declarados
  2 abajo | puestos por persona, en promedio
  lee | las personas son los puestos divididos entre los puestos que tiene cada una en promedio.
figura: planilla-puestos
confunde:
  - [epen, "**\"La planilla y la encuesta no coinciden, así que una está mal.\"** Es falso. La planilla cuenta puestos formales. La encuesta cuenta personas, con contrato o sin él."]
---
## La idea
Cada mes las empresas formales declaran a la SUNAT a sus trabajadores y cuánto ganaron. Eso es la **Planilla Electrónica.** El Ministerio de Trabajo publica un boletín mensual con los resultados. En 2024 declararon unas 371 mil empresas privadas.

| | Planilla | Encuesta (EPEN) |
|---|---|---|
| Qué cuenta | puestos de trabajo | personas |
| A quién | solo formales, todos | formales e informales, una muestra |
| Quién responde | la empresa | el hogar |
| Sirve para | ver el empleo formal mes a mes, por sector | saber cuántos son informales, su edad y su hogar |

El Banco Central la considera la mejor fuente del empleo formal. Se mueve menos por azar que la encuesta, **porque no es una muestra.**

Lo que no tiene: a los informales, que en el Perú son la mayoría de quienes trabajan.

## Un ejemplo resuelto
Una región inventada tiene 105 000 puestos declarados. Se sabe que hay 1.05 puestos por persona, por quienes enseñan en dos colegios o hacen dos turnos.
:::anota
$$\frac{\n{1}{105\,000}}{\n{2}{1.05}}=\n{3}{100\,000}$$
1 arriba | puestos en la planilla
2 abajo | cinco de cada cien tienen un segundo puesto
3 abajo | personas con empleo formal
:::
Si ahí trabajan 400 000 personas, **una de cada cuatro es formal.** Ese 400 000 sale de la encuesta. Para la tasa hacen falta las dos fuentes.

## Problemas
### Personas en planilla
Un sector tiene 66 000 puestos y 1.1 puestos por persona. ¿Cuántas personas son?
:::respuesta 60000
Correcto.
:::
:::si 72600
Multiplicaste. Hay menos personas que puestos.
:::
:::pista
¿Hay más puestos o más personas?
:::
:::solución
$66\,000/1.1=60\,000$.
:::
### Sueldo por persona
Una enfermera gana 2500 en una clínica y 1500 en otra. ¿Cuál es el sueldo promedio por puesto que ve la planilla?
:::respuesta 2000
Correcto.
:::
:::si 4000
Es lo que gana la persona. La planilla la ve como dos puestos.
:::
:::pista
¿Cuántas filas ocupa?
:::
:::solución
Son dos puestos: $(2500+1500)/2=2000$. Por persona serían 4000.
:::
### Formalización tras una ley
Después de una ley, los puestos en planilla suben 6 %. ¿Se creó 6 % más de trabajo?
:::opciones
- No se sabe: pudieron declarar a quienes ya trabajaban :: Correcto. La planilla ve la declaración, no el trabajo.
- Sí, la planilla cubre a todos los formales :: A los formales sí. El cambio puede venir de informales que pasaron a declararse.
- No, porque la planilla es una muestra :: No es una muestra. Reúne lo que declaran todas.
:::
:::pista
¿Dónde estaban esas personas antes?
:::
:::solución
La primera. Pasar de informal a formal es bueno, pero no es un empleo nuevo. La encuesta ayuda a separarlo.
:::

## Cuándo no vale
- **Sueldos promedio.** El boletín deja fuera algunos casos, como quien trabajó pocos días. Y pocos sueldos muy altos suben el promedio.
- **Dónde está la empresa.** Un trabajador de una sucursal puede figurar en la sede principal.
- **Sector público y privado.** Son cuadros distintos. Hay que decir cuál se usa.

## Para el informe
:::anota
"Hubo {1:105 mil puestos formales declarados}, no personas. {2:Boletín de la Planilla Electrónica, sector privado}."
1 arriba | la unidad, con su nombre
2 abajo | qué parte del empleo cubre
:::

## Dónde leerlo
- Banco Central de Reserva del Perú, <a href="https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Inflacion/2025/marzo/reporte-de-inflacion-marzo-2025-recuadro-1.pdf" target="_blank" rel="noreferrer">recuadro sobre las fuentes de empleo</a>, marzo de 2025.
- Ministerio de Trabajo, <a href="https://cdn.www.gob.pe/uploads/document/file/9367744/7678279-bol_men_ley_num_dic_2025.pdf" target="_blank" rel="noreferrer">boletín de diciembre de 2025</a>. Trae las definiciones al final.
