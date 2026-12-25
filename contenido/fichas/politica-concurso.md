---
en: what works, business plan competitions
simbolos: ["C", "k"]
alias: [concurso de planes de negocio, capital semilla, business plan competition, YouWiN, fondos para emprendedores, startup]
preguntas: ["¿Sirve dar dinero a emprendedores?", "¿Cuánto cuesta crear un puesto de trabajo?"]
respuesta: "En Nigeria, dar unos 50 mil dólares a ganadores sorteados de un concurso creó empresas que duraron y contrataron. Cada puesto costó unos 8500 dólares."
formula: |
  $$\text{costo por puesto}=\frac{\n{1}{C}}{\n{2}{k}}$$
  1 arriba | premio de cada ganador
  2 abajo | puestos de más que creó
  lee | el costo por puesto es el premio, dividido entre los puestos que no habrían existido sin él.
figura: politica-concurso
confunde:
  - [funciona-formalizar, "Cuenta lo que pasa al sacar un RUC. Un papel no crea puestos. Aquí se entrega capital."]
  - [funciona-credito, "Son montos chicos que hay que devolver, y casi no crean empleo. Este fue un premio grande, sin devolución."]
---
## La idea
Casi 24 mil personas presentaron un plan de negocio en Nigeria. Tras una capacitación de cuatro días quedaron 1841 semifinalistas parecidos. **Entre ellos se sorteó a 729 ganadores,** y eso permite medir.

A los tres años, frente a quienes no ganaron:

| | Negocio nuevo | Negocio que ya existía |
|---|---|---|
| Tener una empresa en marcha | +37 puntos | +20 puntos |
| Tener 10 o más trabajadores | +23 puntos | +21 puntos |
| Ganancias | +23 % | +25 % |

**Llama la atención el tamaño de las empresas.** Los programas chicos suelen crear negocios de una sola persona. Aquí se dieron unos 50 mil dólares a cada uno, que ningún banco les prestaba.

$k$ son los puestos **de más,** los que no tendrían los semifinalistas que no ganaron.

## Un ejemplo resuelto
El estudio calcula unos 8500 dólares por puesto. Con premios de 50 mil, eso son cerca de seis puestos de más por ganador:
:::anota
$$\frac{\n{1}{50\,000}}{\n{2}{5.9}}\approx8500$$
1 arriba | dólares por ganador
2 abajo | puestos que no habría sin el premio
:::
Un informe apurado contaría todos los trabajadores de los ganadores. Si cada uno tiene 9 y los que perdieron tienen 3, **los puestos creados son 6, no 9.**

## Problemas
### Costo por puesto
Un fondo da 40 mil soles por ganador. A los dos años, los ganadores tienen 5 trabajadores en promedio y los que perdieron el sorteo, 3. ¿Cuántos soles cuesta cada puesto de más?
:::respuesta 20000
Correcto.
:::
:::si 8000
Dividiste entre todos los trabajadores. Tres existirían igual.
:::
:::pista
¿Cuántos puestos hay de más?
:::
:::solución
$40\,000/(5-3)=20\,000$.
:::
### Solo los que siguen
De 100 ganadores siguen 80 empresas, con 5 trabajadores cada una. De 100 perdedores siguen 40, con 5 cada una. ¿Cuántos puestos de más hay por ganador?
:::respuesta 2
Correcto.
:::
:::si 0
Comparaste solo empresas vivas. El premio también hizo que vivieran más.
:::
:::pista
Cuenta los trabajadores entre los cien de cada grupo.
:::
:::solución
$80\cdot5/100=4$ y $40\cdot5/100=2$. La diferencia es 2.
:::
### Comparar con los descartados
Un fondo peruano compara a sus ganadores con quienes sacaron mala nota en el concurso. ¿Qué problema hay?
:::opciones
- Los descartados tenían peores planes desde el inicio :: Correcto. Ganarían menos aunque recibieran el dinero.
- Ninguno, todos postularon :: Postular no los hace parecidos: el jurado los separó.
- Que son pocos :: Aunque fueran miles, serían distintos.
:::
:::pista
¿Por qué perdieron?
:::
:::solución
La primera. Sirve comparar a los que quedaron apenas a un lado y otro del corte, o sortear entre los empatados.
:::

## Cuándo no vale
- **Si les quitan clientes a otros.** Un puesto en la tienda premiada puede ser uno menos en la de enfrente.
- **Si el monto es chico.** El resultado es de premios de unos 50 mil dólares.
- **Quien llega a semifinalista.** Pasaron dos filtros y una capacitación. No es cualquier emprendedor.

## Para el informe
:::anota
"Cada puesto costó {1:20 mil soles, contando solo los que no habría sin el fondo}. {2:No se midió si otras empresas de la zona perdieron clientes}."
1 arriba | puestos de más, no todos
2 abajo | lo que falta saber
:::

## Dónde leerlo
- McKenzie (2017), <a href="https://blogs.worldbank.org/en/impactevaluations/what-happens-when-you-give-50000-aspiring-nigerian-entrepreneur" target="_blank" rel="noreferrer">qué pasa al dar 50 mil dólares a un emprendedor</a>, en inglés. Se leyó el resumen del propio autor.
