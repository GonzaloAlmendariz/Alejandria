---
en: business incentives, but-for share, place-based policies
simbolos: ["C", "n", "q"]
alias: [incentivos a la inversión, zonas económicas especiales, zonas francas, costo por empleo creado, atraer empresas, beneficios para invertir]
preguntas: ["¿Funcionan los incentivos para atraer empresas?", "¿Cuánto cuesta crear un empleo con incentivos?"]
respuesta: "Casi todas las empresas que reciben el incentivo habrían ido igual. En Estados Unidos solo inclinó la decisión de 2 a 25 de cada 100."
formula: |
  $$\text{costo por empleo}=\frac{\n{1}{C}}{\n{2}{n}\cdot\n{3}{q}}$$
  1 arriba | lo que se dejó de cobrar
  2 abajo | empleos de esas empresas
  3 abajo | parte de esos empleos que se debe al incentivo
  lee | el costo por empleo es lo que costó el incentivo, entre los empleos de esas empresas por la parte de ellos que se debe a él.
figura: incentivo-inversion
confunde:
  - [adicionalidad, "**\"Las empresas de la zona dan 5000 empleos: el incentivo creó 5000.\"** Es falso. Muchas iban a instalarse ahí, y otras se mudaron desde la provincia de al lado."]
---
## La idea
Una región ofrece diez años sin impuestos a quien ponga una fábrica. Llegan veinte. **¿Cuántas llegaron por eso?** Una empresa mira puertos, trabajadores, luz y proveedores. El impuesto suele venir después.

Una revisión reunió 34 estimaciones de 30 estudios. El incentivo inclinó la decisión de **entre 2 y 25 de cada 100 empresas** que lo recibieron. Las demás habrían hecho algo parecido. Y advierte que muchos estudios exageran. **Cuenta empresas, no empleos.** Si las que vinieron por el incentivo son más chicas, su parte de los empleos es menor.

Con las **zonas especiales** los resultados son mixtos. De ocho estudios revisados por la Reserva Federal de San Francisco, cinco no hallaron más empleo y tres hallaron bastante. Tres efectos se repiten:

- **Suben los alquileres y el precio del suelo.** Gana el dueño del terreno.
- **Los puestos los toman personas de fuera.**
- **Parte es mudanza.** El empleo que aparece en la zona desaparece cerca.

La infraestructura y las universidades salen algo mejor en la misma revisión.

## Un ejemplo resuelto
Un incentivo inventado cuesta 20 millones de soles. Las empresas que lo usan dan 1000 empleos. De ellos, 100 son de empresas que no habrían venido.
:::anota
$$\frac{\n{1}{20\,000\,000}}{\n{2}{1000}\cdot\n{3}{0.10}}=200\,000$$
1 arriba | impuestos que no se cobraron
2 abajo | todos los empleos
3 abajo | solo estos son por el incentivo
:::
La nota de prensa dirá 20 mil soles por empleo. **Son 200 mil.** Con ese dinero se puede comparar una carretera, un instituto técnico o no hacer nada.

## Problemas
### Costo verdadero
Un beneficio costó 6 millones. Las empresas dan 400 empleos y 20 % de esos empleos es de las que vinieron por el beneficio. ¿Cuántos miles de soles costó cada empleo creado?
:::respuesta 75
Correcto.
:::
:::si 15
Supone que todos los empleos se deben al beneficio.
:::
:::pista
¿Cuántos empleos son por el beneficio?
:::
:::solución
$6000/(400\cdot0.2)=75$ mil soles.
:::
### Parte mínima
Una región acepta pagar hasta 50 mil soles por empleo creado. El incentivo cuesta 10 millones y las empresas dan 800 empleos. ¿Qué porcentaje de ellos tendría que deberse al incentivo?
:::respuesta 25
Correcto.
:::
:::si 200
Son los empleos que harían falta. Falta compararlos con 800.
:::
:::pista
¿Cuántos empleos hacen falta para que cada uno cueste 50 mil?
:::
:::solución
$10\,000/50=200$ empleos. De 800, son 25 %.
:::
### Encuesta a las empresas
El 80 % de las empresas dice que el incentivo fue decisivo. ¿Cuánto vale la respuesta?
:::opciones
- Poco: les conviene decir que sí :: Correcto. Es mejor comparar con lugares o empresas sin incentivo.
- Mucho, ellas saben por qué vinieron :: Lo saben, y también saben que el beneficio puede acabarse.
- Nada, hay que descartarla :: Sirve para ordenar qué más les importa, preguntado sin mencionar el incentivo.
:::
:::pista
¿Qué pasa si responden que no?
:::
:::solución
La primera. Ayuda ver si ya habían comprado el terreno antes de pedir el beneficio.
:::

## Cuándo no vale
- **Fuera de Estados Unidos hay menos evidencia.** El 2 a 25 % orienta y no se copia.
- **Cuando el beneficio se devuelve.** Si la empresa que no cumple devuelve lo recibido, el costo baja.
- **Lo que viene después.** Una primera fábrica puede traer a otras. Es posible y rara vez se comprueba.

## Para el informe
:::anota
"El incentivo costó 20 millones. {1:Si uno de cada diez empleos se debe a él, cada empleo creado costó 200 mil soles}. {2:Si son dos, 100 mil}."
1 arriba | el supuesto va en la misma frase
2 abajo | otro valor, para ver cuánto cambia
:::

## Dónde leerlo
- Bartik, <a href="https://www.upjohn.org/research-highlights/percentages-economic-development-incentives" target="_blank" rel="noreferrer">But-for percentages for economic development incentives</a>, 2018, en inglés. Se leyó en resumen.
- Neumark y Simpson, <a href="https://www.frbsf.org/research-and-insights/publications/economic-letter/2015/03/enterprise-zone-economic-incentive-tax-subsidy-place-based-policies/" target="_blank" rel="noreferrer">Do place-based policies matter?</a>, 2015, en inglés.
