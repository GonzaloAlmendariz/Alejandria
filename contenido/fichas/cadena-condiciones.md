---
en: conjunction of conditions, implementation chain
simbolos: ["p", "n"]
alias: [probabilidad conjunta, pasos encadenados, supuestos de un plan, implementación, aprobaciones, conjunción]
preguntas: ["Cada paso es muy probable. ¿Por qué el plan falla?", "¿Qué tan probable es que se cumplan todas las condiciones?"]
respuesta: "Las probabilidades de cada paso se multiplican. Siete pasos con 90 % cada uno se cumplen todos menos de la mitad de las veces."
formula: |
  $$\text{todo sale}=\n{1}{p}^{\n{2}{n}}$$
  1 abajo | probabilidad de cada paso
  2 arriba | pasos que deben cumplirse
  lee | la probabilidad de que todo salga es la de un paso multiplicada por sí misma tantas veces como pasos haya.
figura: cadena-condiciones
confunde:
  - [independencia, "**\"Cada paso tiene 90 %, así que el plan tiene 90 %.\"** Es falso. Ese es cada paso por separado. Para que el plan salga tienen que cumplirse todos."]
---
## La idea
Un programa de becas necesita que se apruebe la norma, que llegue el dinero, que se firme el convenio, que se contrate al equipo, que los colegios avisen, que las familias postulen y que el banco pague. Cada paso parece casi seguro.

**Se le dice a la autoridad "todo está encaminado", y es cierto paso por paso.** El conjunto es otra cosa.

Para que el plan funcione se multiplican las probabilidades. Cada una es menor que uno, así que **cada condición extra baja el resultado.** Con pasos distintos se multiplica la de cada uno.

Pressman y Wildavsky lo usaron en un libro clásico sobre un programa de empleo en Oakland, para mostrar que cumplir lo prometido es más raro de lo que se cree. Un crítico, Alexander, respondió algo importante: **las probabilidades de esa cuenta no salían de datos.** Sirve para ver cuánto pesa cada condición, no para dar una cifra exacta.

## Un ejemplo resuelto
Siete pasos con 90 % cada uno:
:::anota
$$\n{1}{0.9}^{\n{2}{7}}\approx\n{3}{0.48}$$
1 abajo | muy probable cada uno
2 arriba | son siete
3 abajo | menos de la mitad de las veces
:::
**¿Dónde conviene trabajar?** Hay dos salidas:

- **Quitar un paso.** Con seis, sube a 0.53. Si el convenio no hace falta, sobra.
- **Asegurar el más débil.** Si uno está en 50 %, el plan entero no puede pasar de 50 %, por bien que vaya lo demás.

## Problemas
### Tres condiciones
Un proyecto necesita el permiso (0.9), el terreno (0.8) y el financiamiento (0.5). ¿Qué porcentaje de las veces se cumplen los tres?
:::respuesta 36
Correcto.
:::
:::si 50
Es el paso más débil. Los otros dos también pueden fallar.
:::
:::si 72
Falta multiplicar por el financiamiento.
:::
:::pista
Multiplica los tres.
:::
:::solución
$0.9\cdot0.8\cdot0.5=0.36$.
:::
### Un proveedor de respaldo
Un proveedor cumple 70 % de las veces. Se contrata otro igual y basta con que cumpla uno. ¿Qué porcentaje de las veces habrá entrega?
:::respuesta 91
Correcto.
:::
:::si 49
Es que cumplan los dos. Aquí basta con uno.
:::
:::si 140
Sumaste. Un porcentaje de las veces no pasa de 100.
:::
:::pista
¿Cuándo no hay entrega?
:::
:::solución
Fallan los dos $0.3\cdot0.3=0.09$ de las veces. Hay entrega en 91 %.
:::
### Pasos que van juntos
Cinco pasos dependen de la misma ministra. Si ella apoya, salen todos. Si no, ninguno. Cada uno tiene 80 %. ¿Qué probabilidad tiene el plan?
:::opciones
- 80 % :: Correcto. Es una sola condición contada cinco veces.
- 33 % :: Eso sale de multiplicar, y vale solo si los pasos fallan por razones distintas.
- 100 % :: La ministra puede no apoyar.
:::
:::pista
¿Cuántas cosas distintas pueden fallar?
:::
:::solución
La primera. Cuando los pasos fallan por la misma causa, no se multiplican. Hay que preguntar qué los une.
:::

## Cuándo no vale
- **Si los pasos no son independientes.** Un aliado fuerte sube todos a la vez, y un cambio de gobierno los baja todos.
- **Si se puede volver a intentar.** Un permiso negado se corrige y se presenta otra vez. La cuenta supone un solo intento.
- **Si las probabilidades son a ojo.** Entonces el orden de los pasos dice más que el resultado final.

## Para el informe
:::anota
"Cada condición es probable. {1:Que se cumplan las siete, en cambio, ocurriría cerca de la mitad de las veces}. {2:Se propone quitar el convenio y asegurar el pago}."
1 arriba | el conjunto, no cada paso
2 abajo | qué se hace con el dato
:::

## Dónde leerlo
- Alexander, <a href="https://cambridge.org/core/journals/journal-of-public-policy/article/abs/improbable-implementation-the-pressmanwildavsky-paradox-revisited/285FFE77B62DBE174EFDF725A9719AE6" target="_blank" rel="noreferrer">Improbable Implementation</a>, en inglés. Se leyó el resumen. El libro de Pressman y Wildavsky, *Implementation* (1973), no se leyó.
