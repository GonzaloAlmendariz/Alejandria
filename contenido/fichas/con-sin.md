---
en: incremental costs and benefits, sunk cost, business as usual
simbolos: ["c", "s"]
alias: [situación con proyecto, situación sin proyecto, costo hundido, sunk cost, beneficio incremental, business as usual, situación optimizada]
preguntas: ["¿Qué beneficios se le pueden contar a un proyecto?", "¿Se cuenta lo que ya se gastó?"]
respuesta: "Solo cuenta lo que cambia por hacer el proyecto: el resultado con él menos el que habría sin él. Lo ya gastado queda fuera, porque se pierde igual."
formula: |
  $$\text{aporte}=\n{1}{c}-\n{2}{s}$$
  1 arriba | lo que pasará con el proyecto
  2 abajo | lo que pasaría sin él, el mismo año
  lee | el aporte es lo que pasa con el proyecto menos lo que pasaría sin él.
figura: con-sin
confunde:
  - [linea-base, "**\"El beneficio es lo que habrá con el proyecto menos lo que hay hoy.\"** Es falso. Sin proyecto las cosas también cambian. Se resta lo que habría ese mismo año sin él."]
  - [contrafactual, "Es la misma idea. Aquí se usa antes de empezar, con una proyección, y allá para medir lo que ya pasó."]
---
## La idea
Un proyecto suele presentarse con todo lo que se logrará. **Una parte se lograría de todos modos.** Otra se lograría con un arreglo barato.

Se comparan dos futuros del mismo año:

- $c$ | **con proyecto** | lo que se espera si se hace |
- $s$ | **sin proyecto** | lo que se espera si no se hace, con las mejoras baratas ya puestas |

**Mejorar primero lo que hay.** A la situación sin proyecto se le agrega lo que se puede lograr con poco dinero: ordenar turnos, reparar un equipo. Si no, el proyecto se lleva el mérito de ese arreglo.

**Lo ya gastado no entra.** Si la obra está a la mitad, ese dinero se perdió tanto si se termina como si no. La decisión compara lo que falta gastar con lo que se ganará al terminar.

**Lo propio sí entra.** Un terreno de la municipalidad no se compra, pero se podría vender o usar en otra cosa. Se cuenta a ese valor.

## Un ejemplo resuelto
Datos inventados. Una posta atiende 8000 consultas al año. Por el crecimiento del distrito, en cinco años serían 9500 sin hacer nada, y 10 000 si además se ordenan los turnos. Con la ampliación serían 16 000.
:::anota
$$\n{1}{16\,000}-\n{2}{10\,000}=\n{3}{6000}$$
1 arriba | con la ampliación, en cinco años
2 abajo | sin ella, con los turnos ordenados
3 arriba | lo que aporta el proyecto
:::
El informe que resta las 8000 de hoy cuenta 8000 consultas, un tercio más de lo que aporta.

## Problemas
### Alumnos que aporta un proyecto
Una escuela tiene 120 alumnos. En cinco años tendría 150 sin el proyecto y 210 con él. ¿Cuántos alumnos aporta el proyecto?
:::respuesta 60
Correcto.
:::
:::si 90
Restaste los alumnos de hoy. Sin proyecto también habría más.
:::
:::si 30
Es lo que crecería la escuela sin el proyecto.
:::
:::pista
Compara dos números del mismo año.
:::
:::solución
$210-150=60$.
:::
### Obra a medio hacer
Se gastaron 3 millones en una obra. Terminarla cuesta 2 millones y dará beneficios de 2.6 millones, en valor de hoy. ¿Cuántos millones se ganan al terminarla, frente a dejarla?
:::respuesta 0.6
Correcto. Conviene terminarla.
:::
:::si -2.4
Restaste también los 3 millones. Ya se gastaron, se termine o no.
:::
:::si 2.6
Falta restar lo que cuesta terminarla.
:::
:::pista
¿Qué gasto se puede evitar todavía?
:::
:::solución
$2.6-2=0.6$. La obra completa fue una mala inversión, con 5 millones para obtener 2.6. Esa es otra pregunta, útil para no repetirla.
:::
### Terreno propio
El local se construirá en un terreno que ya es de la municipalidad. ¿Cómo se trata?
:::opciones
- Se cuenta lo que valdría en su mejor uso alternativo :: Correcto. Usarlo aquí impide venderlo o darle otro uso.
- No se cuenta, porque no se paga nada :: No sale dinero, pero se renuncia a algo que vale.
- Se cuenta lo que costó cuando se compró :: Ese gasto ya se hizo. Importa lo que vale hoy.
:::
:::pista
¿A qué se renuncia al usar el terreno?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la proyección sin proyecto se infla para que parezca un desastre,** el aporte sale enorme. Se muestra de dónde viene.
- **Si el proyecto solo adelanta algo** que se haría dentro de tres años, el beneficio son esos tres años.
- **Si quita clientes o usuarios a otro servicio,** se cuenta solo lo nuevo. Ve [[adicionalidad|adicionalidad]].

## Para el informe
:::anota
"{1:En cinco años el proyecto suma 6000 consultas al año}. {2:Otras 2000 se lograrían sin él}, por crecimiento y mejor orden de turnos."
1 arriba | lo que se le puede atribuir
2 abajo | lo que no
:::

## Dónde leerlo
- Tesoro del Reino Unido, <a href="https://assets.publishing.service.gov.uk/media/6ae0ba897b7111c482d80a3b/The_Green_Book_2026.pdf" target="_blank" rel="noreferrer">The Green Book 2026</a>, en inglés. Explica qué contar frente a seguir igual, y por qué lo ya gastado queda fuera. Se leyeron los capítulos sobre esos temas.
