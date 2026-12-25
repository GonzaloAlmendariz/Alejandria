---
en: cost of employee turnover
simbolos: ["Y", "p", "B"]
alias: [costo de rotación, costo de reemplazar a un trabajador, cost of turnover, costo de una renuncia, cuánto cuesta contratar]
preguntas: ["¿Cuánto cuesta que se vaya un trabajador?", "¿Conviene subir sueldos para que no se vayan?"]
respuesta: "Es lo que se gasta en cubrir el puesto y en esperar que alguien nuevo aprenda. En estudios de Estados Unidos ronda la quinta parte del sueldo anual."
formula: |
  $$\text{costo}=\n{1}{Y}\cdot\n{2}{p}\cdot\n{3}{B}$$
  1 abajo | sueldo de un año
  2 arriba | parte del sueldo que cuesta reemplazar
  3 abajo | personas que se fueron
  lee | el costo es el sueldo anual, por la parte que cuesta reemplazar, por las salidas.
figura: costo-reemplazo
confunde:
  - [rotacion-personal, "Cuenta cuántos se van. Aquí se pone en soles, para compararlo con lo que costaría evitarlo."]
---
## La idea
Una renuncia no aparece en ninguna factura. **Se paga en pedazos:** el aviso, las entrevistas, las semanas con el puesto vacío, quien enseña al nuevo y los errores del comienzo.

$Y$ es el sueldo de un año, con gratificaciones. $p$ es lo que cuesta reemplazar a una persona, como parte de ese sueldo. $B$ son las salidas.

**El $p$ varía muchísimo.** Una revisión juntó unos treinta casos. Iban de 6 % a 213 %, y en los puestos comunes el del medio era 21 %. Solo dos de los once estudios contaron la producción perdida. Lo mejor es sumar los costos propios.

Sirve para decidir. Si evitar salidas cuesta menos que las salidas, conviene.

## Un ejemplo resuelto
Datos inventados. Diez vendedores que ganan 42 000 soles al año renunciaron. Se toma 21 %:
:::anota
$$\n{1}{42\,000}\cdot\n{2}{0.21}\cdot\n{3}{10}=88\,200$$
1 abajo | 3000 al mes, catorce sueldos
2 arriba | dato de otro país
3 abajo | renuncias del año
:::
Son 88 200 soles. Un curso de ingreso que cuesta 20 000 se paga si evita tres renuncias, porque cada una vale 8820.

## Problemas
### Costo de una renuncia
Una persona gana 28 000 soles al año, con todo. Reemplazarla cuesta 20 % de eso. ¿Cuántos soles son?
:::respuesta 5600
Correcto.
:::
:::si 400
Usaste el sueldo de un mes.
:::
:::si 22400
Es lo que queda después de restar 20 %.
:::
:::pista
La quinta parte.
:::
:::solución
$28\,000\cdot0.20=5600$.
:::
### Aumento que se paga solo
Subir el sueldo cuesta 60 000 soles al año en total. Cada renuncia cuesta 7500. ¿Cuántas renuncias debe evitar el aumento para pagarse?
:::respuesta 8
Correcto.
:::
:::si 0.125
Dividiste al revés.
:::
:::pista
Divide el costo del aumento entre el de una renuncia.
:::
:::solución
$60\,000/7500=8$. La pregunta siguiente es si un aumento evita ocho.
:::
### Mejor que nadie se vaya
¿Conviene llevar las renuncias a cero?
:::opciones
- No siempre: evitar las últimas puede costar más de lo que ahorra :: Correcto. Y a veces se va alguien que no encajaba.
- Sí, cada renuncia cuesta dinero :: También cuesta evitarla.
- No, porque la rotación es buena :: No es buena ni mala por sí misma. Se comparan los dos costos.
:::
:::pista
¿Qué habría que pagar para que no se vaya nadie?
:::
:::solución
La primera. Se busca el punto en que evitar una más cuesta lo mismo que la renuncia.
:::

## Cuándo no vale
- **Usar 21 % en el Perú** es tomar un dato de otro país. Sirve para tener una idea, no para un presupuesto.
- **Puestos muy especializados.** En directivos el costo pasó del sueldo completo de un año.
- **Que un aumento evite renuncias hay que probarlo.** Que los mejor pagados se vayan menos no lo demuestra.

## Para el informe
:::anota
"Reemplazar a los diez vendedores costó cerca de 88 000 soles, {1:si cuesta 21 % del sueldo, como en estudios de Estados Unidos}. {2:Falta medir el costo propio}."
1 arriba | el supuesto, a la vista
2 abajo | lo que no se sabe
:::

## Dónde leerlo
- Boushey y Glynn (2012), <a href="https://www.americanprogress.org/article/there-are-significant-business-costs-to-replacing-employees/" target="_blank" rel="noreferrer">There Are Significant Business Costs to Replacing Employees</a>, en inglés. La revisión de casos, con lo que incluye cada uno.
