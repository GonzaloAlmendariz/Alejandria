---
en: risk pooling, contingency
simbolos: ["z", "σ", "n"]
alias: [contingencia, fondo común, reserva de presupuesto, risk pooling, diversificación, imprevistos]
preguntas: ["¿Cada proyecto guarda su reserva o se hace una sola?", "¿Cuánto se ahorra al juntar los imprevistos?"]
respuesta: "Una reserva común alcanza con menos dinero, porque no todos los proyectos se pasan a la vez. Si los golpea la misma causa, casi no hay ahorro."
formula: |
  $$\text{reserva}=\n{1}{z}\cdot\n{2}{\sigma}\cdot\n{3}{\sqrt{n}}$$
  1 abajo | seguridad pedida: 0.84 para 8 de cada 10
  2 arriba | desviación del costo de cada proyecto
  3 abajo | raíz del número de proyectos
  lee | la reserva común crece con la raíz del número de proyectos. Las reservas separadas crecen con el número entero.
figura: reserva-conjunta
confunde:
  - [presupuesto-limitado, "**\"Si cada proyecto necesita 1.7 de reserva, los nueve necesitan nueve veces eso.\"** Es falso. Sería así si los nueve se pasaran juntos."]
---
## La idea
Una gerencia tiene nueve proyectos. Cada jefe guarda dinero para imprevistos, lo suficiente para que le alcance 8 de cada 10 veces. **La suma de esas nueve reservas es mucho más de lo que hace falta.**

La razón es que unos se pasan y otros gastan menos. Con un fondo común, lo que le sobra a uno cubre a otro.

- $\sigma$ es cuánto varía el costo de un proyecto alrededor de lo previsto.
- $z$ sale de la curva normal. Para que alcance 8 de cada 10 veces es 0.84.
- $n$ es el número de proyectos.

**Todo depende de que los problemas sean distintos.** Una huelga, el dólar o la lluvia golpean a los nueve el mismo mes. Entonces nadie tiene sobrantes para prestar.

## Un ejemplo resuelto
Nueve proyectos, cada uno con una desviación de 2 millones, cifras inventadas:

- **Reservas separadas:** $9\cdot0.84\cdot2=15.12$ millones.
- **Reserva común:**

:::anota
$$\n{1}{0.84}\cdot2\cdot\n{2}{\sqrt{9}}=\n{3}{5.04}$$
1 arriba | alcanza 8 de cada 10 veces
2 abajo | tres, en lugar de nueve
3 arriba | millones, la tercera parte
:::
**Se liberan 10 millones** con la misma seguridad para el conjunto.

Ahora supongamos que los costos tienen una correlación de 0.3, porque comparten proveedor. La desviación conjunta pasa de $2\sqrt{9}=6$ a $2\sqrt{9+72\cdot0.3}\approx11.1$ y la reserva sube a unos **9.3 millones.** Sigue siendo menos que 15, pero el ahorro se redujo a la mitad.

## Problemas
### Dieciséis obras
Son 16 obras sin relación entre sí, con una desviación de 50 mil soles cada una. ¿Cuántos miles de soles necesita el fondo común para alcanzar 8 de cada 10 veces?
:::respuesta 168
Correcto.
:::
:::si 672
Sumaste las 16 reservas. En común se usa la raíz de 16.
:::
:::si 42
Es la reserva de una sola obra.
:::
:::pista
¿Cuál es la raíz de 16?
:::
:::solución
$0.84\cdot50\cdot4=168$.
:::
### Todas con el mismo golpe
Cuatro obras tienen una desviación de 10 cada una y el precio del acero mueve a todas por igual. ¿Cuánto necesita el fondo?
:::respuesta 33.6
Correcto.
:::
:::si 16.8
Usaste la raíz. Aquí las cuatro se pasan juntas y no se compensan.
:::
:::pista
Si todas suben a la vez, ¿alguna le presta a otra?
:::
:::solución
Se suman enteras: $0.84\cdot10\cdot4=33.6$.
:::
### Quién guarda el fondo
Se crea un fondo común y cada jefe puede tomar dinero sin explicar. ¿Qué pasará?
:::opciones
- Se acabará pronto, y no por imprevistos :: Correcto. La cuenta supone que se usa solo cuando algo salió mal.
- Nada, la cuenta ya cubre eso :: La cuenta mira la variación de los costos, no la tentación de gastar.
- Sobrará dinero :: Sobraría si todos pidieran solo lo necesario.
:::
:::pista
¿Qué cuida cada jefe cuando el dinero es de todos?
:::
:::solución
La primera. El fondo común necesita una regla escrita: quién lo pide, con qué sustento y quién lo aprueba.
:::

## Cuándo no vale
- **Con pocos proyectos muy distintos.** Uno enorme decide el resultado y los pequeños no lo compensan.
- **Si los costos se pasan casi siempre.** Eso no es variación, es un cálculo optimista. Se corrige antes: ve [[casos-parecidos|estimación con casos parecidos]].
- **Si los sobrecostos tienen cola larga.** Un proyecto que se triplica no cabe en la curva normal.

## Para el informe
:::anota
"Un fondo común de {1:5 millones da la misma seguridad que 15 repartidos}. {2:Si los proyectos comparten proveedor}, hacen falta unos 9."
1 arriba | con qué se compara
2 abajo | el supuesto que más importa
:::

## Dónde leerlo
- La regla es la de la varianza de una suma, que está en [[var-combinacion]]. Los números de esta ficha se calcularon aquí.
- Departamento de Transporte del Reino Unido, <a href="https://assets.publishing.service.gov.uk/media/6093d448e90e0726f52fc54c/updating-the-evidence-behind-the-optimism-bias-uplifts-for-transport-appraisals.pdf" target="_blank" rel="noreferrer">evidencia sobre sobrecostos</a>, en inglés. Sirve para ver cuánto se pasan de verdad las obras: a 8 de cada 10 carreteras les alcanzó con 64 % más de lo previsto en una etapa temprana.
