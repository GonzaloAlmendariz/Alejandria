---
en: what works, migrant regularization
simbolos: ["a", "p"]
alias: [regularización de migrantes, permiso de trabajo, PEP Colombia, migrantes venezolanos, regularization, papeles]
preguntas: ["¿Qué pasa si se da papeles a los migrantes?", "¿Cómo se evalúa un permiso si no todos lo sacan?"]
respuesta: "En Colombia, los venezolanos que pudieron sacar un permiso ganaban y consumían más dos años después. Se comparó a quienes llegaron justo antes y justo después de una fecha."
formula: |
  $$\text{efecto}=\frac{\n{1}{a}}{\n{2}{p}}$$
  1 arriba | salto del consumo en la fecha de corte
  2 abajo | salto en la parte que tiene permiso
  lee | el efecto es el salto en el resultado, dividido entre el salto en la parte que tiene permiso.
figura: politica-permiso
confunde:
  - [rd, "Es el método que se usa aquí. Cuando pasar el corte no obliga a recibir el programa, el salto se divide entre cuánto cambia la participación."]
  - [peru-migracion, "Mide qué les pasa a los trabajadores del lugar. Aquí, qué les pasa a los migrantes."]
---
## La idea
En 2018 Colombia hizo un registro de venezolanos sin documentos y lo cerró el 8 de junio. Después, por sorpresa, ofreció a los registrados un permiso para trabajar, atenderse y abrir una cuenta. **Quien llegó el 9 de junio quedó fuera.**

Quienes llegaron unos días antes y unos días después son muy parecidos. Esa fecha hace de sorteo. Dos años después, los autores compararon a unas 2200 familias. Con permiso:

| | Cambio |
|---|---|
| Consumo por persona | +60 % |
| Ingreso | +31 % |
| Empleo formal | unos +10 puntos, solo en parte de los análisis |

**No todos los que podían sacaron el permiso.** El salto que se ve en la fecha es de todos los que llegaron antes, con permiso o sin él. Para saber qué logra el permiso se divide entre $p$, lo que sube la parte que lo tiene.

## Un ejemplo resuelto
Cifras inventadas. En la fecha de corte el consumo salta 24 %. La parte con permiso salta de 5 a 65 %:
:::anota
$$\frac{\n{1}{24}}{\n{2}{0.65-0.05}}=40$$
1 arriba | salto de todos los que llegaron a tiempo
2 abajo | solo 60 de cada 100 cambian de situación
:::
**El permiso sube el consumo 40 % en quien lo saca por haber llegado a tiempo.** El 24 % también sirve: es lo que consigue abrir el registro, con quienes no hacen el trámite incluidos.

## Problemas
### Efecto del permiso
El ingreso salta 15 % en el corte. La parte con permiso pasa de 0 a 50 %. ¿Cuánto sube el ingreso por el permiso, en porcentaje?
:::respuesta 30
Correcto.
:::
:::si 7.5
Multiplicaste. El salto ya está diluido por quienes no lo sacaron.
:::
:::pista
Divide entre la parte que cambió.
:::
:::solución
$15/0.50=30$.
:::
### Efecto de abrir el registro
El permiso sube el ingreso 30 % a quien lo saca. En otra región solo lo sacaría 40 % de los que pueden. ¿Cuánto subiría en promedio el ingreso de quienes pueden, en porcentaje?
:::respuesta 12
Correcto.
:::
:::si 75
Dividiste. Ahora se va del efecto en quien lo saca al promedio de todos.
:::
:::pista
¿A cuántos les cambia?
:::
:::solución
$30\cdot0.40=12$.
:::
### Comparar con y sin permiso
Un informe compara a migrantes con permiso y sin él, en la calle. Los primeros ganan el doble. ¿Qué se dice?
:::opciones
- Que quien saca papeles también es distinto en lo demás :: Correcto. Suele llevar más tiempo, tener familia y saber hacer trámites.
- Que el permiso duplica el ingreso :: Mezcla el permiso con quién lo consigue.
- Que el dato es falso :: Puede ser exacto. Lo que falla es la causa.
:::
:::pista
¿En qué más se diferencian?
:::
:::solución
La primera. Por eso se buscó una fecha que nadie conocía de antemano.
:::

## Cuándo no vale
- **Pocas familias cerca de la fecha.** El 60 % tiene un margen ancho. Es más seguro decir que subió bastante.
- **Se midió en pandemia y por teléfono.** Contestó quien tenía línea y ganas.
- **No dice qué pasó con los demás trabajadores.** Es otra pregunta y otro estudio.

## Para el informe
:::anota
"Entre quienes llegaron {1:apenas antes y apenas después del cierre del registro}, el permiso subió el consumo. {2:La cifra, 60 %, sale de pocas familias y tiene un margen ancho}."
1 arriba | por qué son comparables
2 abajo | cuánto confiar en el número
:::

## Dónde leerlo
- Ibáñez, Moya, Ortega, Rovira y Urbina, <a href="https://docs.iza.org/dp15049.pdf" target="_blank" rel="noreferrer">Life Out of the Shadows</a>, en inglés. Se leyó la versión de trabajo de 2022, casi completa.
