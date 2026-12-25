---
en: worked case, pay gap analysis
simbolos: []
alias: [caso resuelto de brecha salarial, diagnóstico de igualdad salarial, brecha de género en una empresa, pay gap audit, igual trabajo igual salario]
preguntas: ["¿Cuánto de la diferencia de sueldos es por el puesto?", "¿Me muestras un diagnóstico de brecha salarial completo?"]
respuesta: "En una empresa los hombres ganan 400 soles más. De ellos, 300 vienen de que ocupan más jefaturas y 100, de ganar más en el mismo puesto."
confunde:
  - [oaxaca, "Hace esta cuenta con una regresión, para muchas características a la vez."]
  - [brecha-grupos, "Mide brechas en una encuesta de hogares, con su margen. Aquí están todos los empleados de una empresa."]
---
## La idea
**El pedido.** Una empresa quiere saber si paga distinto a hombres y mujeres. Recursos Humanos dice que no: "a igual puesto, igual sueldo". El sindicato dice que la diferencia es de 17 %.

**Los dos pueden estar cerca de la verdad.** Hablan de cosas distintas: la diferencia total y la que hay dentro de cada puesto.

| Paso | Ficha |
|:--|:--|
| Diferencia total, con la misma jornada | [[kitagawa]] |
| Sueldos dentro de cada puesto | [[tabla-cruzada]] |
| Parte por puesto y parte por pago | [[kitagawa]] |
| Lo que la cuenta no puede decir | [[malos]] |

Con todos los empleados en la planilla no hay margen de muestreo. Lo que hay son puestos con poca gente, donde una sola persona mueve el promedio.

## Un ejemplo resuelto
Sueldo mensual por jornada completa, en datos inventados:

| Puesto | Hombres | Su sueldo | Mujeres | Su sueldo |
|:--|--:|--:|--:|--:|
| Jefatura | 40 % | 3300 | 20 % | 3000 |
| Operación | 60 % | 1800 | 80 % | 1750 |
| Total | 100 % | **2400** | 100 % | **2000** |

**1. La diferencia total.** Son 400 soles, el 17 % del sueldo de los hombres.

**2. Parte por el puesto.** ¿Cuánto ganarían las mujeres si se les pagara como a los hombres en cada puesto? $0.2\cdot3300+0.8\cdot1800=2100$.
:::anota
$$400=\n{1}{(2400-2100)}+\n{2}{(2100-2000)}=300+100$$
1 abajo | ocupan menos jefaturas
2 abajo | ganan menos en el mismo puesto
:::

**3. Con la otra referencia,** el pago de las mujeres, salen 250 y 150. Se informan las dos.

**4. La respuesta.** No es cierto que a igual puesto se gane igual: en jefatura la diferencia es de 300 soles y en operación, de 50. Y la mayor parte de la brecha viene de quién llega a jefatura. **Eso no la justifica.** Dice dónde buscar: contratación y ascensos.

**5. Lo que sigue.** En jefatura se revisa caso por caso, con antigüedad y nivel. Son pocas personas y un promedio no alcanza.

## Problemas
### Promedio con otra mezcla
Las mujeres son 30 % en ventas y 70 % en soporte. Los hombres ganan 4000 en ventas y 2000 en soporte. ¿Cuánto ganarían ellas, en promedio, con el pago de los hombres?
:::respuesta 2600 0 soles
Correcto.
:::
:::si 3000
Promediaste los dos sueldos sin usar cuántas hay en cada área.
:::
:::si 3400
Usaste los porcentajes al revés.
:::
:::pista
$0.3\cdot4000+0.7\cdot2000$.
:::
:::solución
$1200+1400=2600$.
:::
### Parte por el pago
Los hombres ganan 2800 en promedio y las mujeres, 2300. Con el pago de los hombres en cada puesto, ellas ganarían 2500. ¿Cuántos soles de la brecha vienen de ganar menos en el mismo puesto?
:::respuesta 200 0 soles
Correcto.
:::
:::si 300
Esa es la parte por ocupar otros puestos.
:::
:::si 500
Esa es toda la brecha.
:::
:::pista
Compara lo que ganan con lo que ganarían en esos mismos puestos.
:::
:::solución
$2500-2300=200$. Los otros 300 vienen de los puestos.
:::
### Lectura del resultado
"El 75 % de la brecha está explicada por el puesto, así que casi no hay discriminación." ¿Qué falta?
:::opciones
- Ver por qué ellas ocupan menos jefaturas :: Correcto. Si el problema está en los ascensos, aparece como "explicado".
- Agregar más características hasta explicarla toda :: Explicar más no responde si el acceso a los puestos es parejo.
- Nada, es lo que dice la cuenta :: La cuenta reparte la brecha. No dice por qué existe.
:::
:::pista
¿Quién decide quién llega a jefatura?
:::
:::solución
"Explicada" quiere decir contada por el puesto. Es una palabra que confunde, y conviene no usarla en el informe.
:::

## Cuándo no vale
- **Si las jornadas son distintas,** se compara por hora o por jornada completa. El sueldo mensual mezcla pago y horas.
- **Los bonos se miran aparte.** Muchas veces la diferencia está ahí y no en el sueldo base.
- **Con puestos muy detallados** casi no quedan hombres y mujeres que comparar en cada uno.
- **La ley de cada país define** qué es igual trabajo. Esta cuenta es descriptiva y no la reemplaza.
- **Los datos son personales.** En puestos con pocas personas, la tabla permite saber cuánto gana alguien: [[publicable]].

## En R
```r
h <- c(.4, .6); m <- c(.2, .8); sh <- c(3300, 1800); sm <- c(3000, 1750)
c(total = sum(h * sh) - sum(m * sm), puesto = sum((h - m) * sh), pago = sum(m * (sh - sm)))   # 400 300 100
c(puesto = sum((h - m) * sm), pago = sum(h * (sh - sm)))                                    # 250 150
```

## Para el informe
"Los hombres ganan en promedio 400 soles más. Entre 250 y 300 corresponden a que ocupan más jefaturas y entre 100 y 150, a que ganan más en el mismo puesto. La diferencia es mayor en jefatura: 300 soles."

## Dónde leerlo
El reparto de la diferencia está en [[kitagawa]] y su versión con regresión, en [[oaxaca]], con sus fuentes. Los datos de este caso son inventados.
