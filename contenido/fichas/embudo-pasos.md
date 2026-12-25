---
en: conversion funnel, completion rate
simbolos: []
alias: [embudo, embudo de conversión, abandono de un formulario, pasos de un trámite en línea, tasa de finalización, dónde se va la gente, funnel, drop-off]
preguntas: ["¿En qué paso se va la gente?", "¿Qué parte termina el trámite en línea?"]
respuesta: "Cuenta cuántas personas pasan de un paso al siguiente. La parte que termina es el producto de todos los pasos, y nunca pasa del peor de ellos."
formula: |
  $$\text{terminan}=\n{1}{r_1}\cdot\n{2}{r_2}\cdots r_k$$
  1 abajo | parte que pasa el primer paso
  2 arriba | de esas, las que pasan el segundo
  lee | lo que queda después de cada paso, multiplicado.
figura: embudo-pasos
confunde:
  - [cuello-botella, "**\"Se corrige el paso con peor porcentaje y ya.\"** Es falso si casi nadie llega a él o si es fácil arreglar otro. La otra ficha busca qué paso limita la cantidad que se atiende. Aquí nadie espera: la gente se va."]
---
## La idea
Un trámite en línea tiene pasos: datos, documentos, pago, confirmación. El sistema guarda quién llegó a cada uno. **Con eso se ve dónde se va la gente, sin preguntarle nada.**

**Hay dos porcentajes y se confunden:**
- **De paso a paso.** De los que llegaron aquí, cuántos siguieron.
- **Desde el inicio.** De todos los que empezaron, cuántos quedan.

**Contar bien es lo difícil.** El manual de servicios digitales del Reino Unido pide:
- Contar como terminado cuando la persona llega a la pantalla de confirmación, aunque después se le niegue lo que pidió.
- Dejar fuera a los empleados que prueban y a los robots.
- No contar como abandono a quien no cumplía los requisitos y se le avisó.
- Si se puede guardar y seguir otro día, unir las dos visitas.

**El embudo dice dónde y no por qué.** Para saberlo se mira a cinco personas hacer ese paso: [[usuarios-prueba|prueba con usuarios]].

## Un ejemplo resuelto
Son datos inventados. Mil personas empiezan una licencia en línea:

| Paso | Llegan | Pasan | De paso a paso |
|:--|--:|--:|--:|
| Datos | 1000 | 800 | 80 % |
| Documentos | 800 | 400 | 50 % |
| Pago | 400 | 360 | 90 % |

:::anota
$$\n{1}{0.8\cdot0.5\cdot0.9}=\n{2}{36\,\%}$$
1 abajo | se multiplican
2 arriba | terminan
:::
**En documentos se van 400 personas.** Si ese paso subiera de 50 a 60 %, terminarían 432: 72 licencias más. Llevar el pago de 90 a 100 % daría 40.

## Problemas
### Parte que termina
En un trámite de tres pasos sigue el 90, el 60 y el 80 %. ¿Qué porcentaje de los que empiezan termina?
:::respuesta 43.2 0.1
Correcto.
:::
:::si 76.7
Promediaste. En cada paso queda una parte de los anteriores.
:::
:::si 60
Ese es el peor paso. Los otros también quitan gente.
:::
:::pista
$0.9\cdot0.6\cdot0.8$.
:::
:::solución
$$0.9\cdot0.6\cdot0.8=43.2\,\%$$
:::
### Mejora de un paso
Empiezan 2000 personas. Los pasos dejan seguir al 70, al 50 y al 80 %. Si el segundo sube a 65 %, ¿cuántas personas más terminan?
:::respuesta 168
Correcto.
:::
:::si 300
Tomaste 15 % de las 2000. A ese paso llegan 1400, y después se pierde otra parte.
:::
:::si 728
Esas son todas las que terminarían. Se pide la diferencia.
:::
:::pista
Antes terminaban 560.
:::
:::solución
$$2000\cdot0.7\cdot0.65\cdot0.8-560=728-560=168$$
:::
### Abandono en los requisitos
En el primer paso se va el 45 %. Ahí la página muestra los requisitos por primera vez. ¿Qué se propone?
:::opciones
- Mostrar los requisitos antes de empezar, y contar aparte a quien no los cumple :: Correcto. Parte de ese 45 % no abandonó: se enteró de que no podía.
- Quitar los requisitos de la página :: Se irían más adelante, después de perder más tiempo.
- Mandarles un correo para que vuelvan :: Quien no cumple los requisitos no tiene a qué volver.
:::
:::pista
¿Todos los que se fueron querían y podían seguir?
:::
:::solución
La primera. Con eso baja el abandono y mejora la cuenta.
:::

## Cuándo no vale
- **La gente no va en línea recta.** Si puede saltar pasos o volver, se cuenta a cada persona una vez por paso.
- **Una persona con tres aparatos.** Cuenta como tres y hace crecer el abandono.
- **Comparar meses con distinto público.** Una campaña trae curiosos que se van en el primer paso.
- **Los que nunca entraron.** Quien no tiene internet no aparece en ningún paso.

## En R
```r
llegan <- c(1000, 800, 400, 360)
100 * llegan[-1] / llegan[-4]; 100 * llegan[4] / llegan[1]      # 80 50 90, 36
round(2000 * 0.7 * (0.65 - 0.5) * 0.8)                          # 168
```

## Para el informe
:::anota
"{1:Terminó el 36 % de quienes empezaron}. {2:La mayor pérdida está en la carga de documentos: 400 de cada 1000}. {3:Se excluyó a quienes no cumplían los requisitos}."
1 arriba | desde el inicio
2 abajo | dónde, en personas
3 abajo | a quién no se contó
:::

## Dónde leerlo
- <a href="https://www.gov.uk/service-manual/measurement/completion-rate" target="_blank" rel="noreferrer">Manual de servicios del Reino Unido, tasa de finalización</a>, abierto. Qué cuenta como empezar y como terminar.
