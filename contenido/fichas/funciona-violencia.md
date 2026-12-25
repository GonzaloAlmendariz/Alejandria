---
en: what works to prevent intimate partner violence, relative risk reduction
simbolos: [RR]
alias: [qué funciona contra la violencia, violencia de pareja, violencia de género, violencia contra la mujer, reducción relativa, riesgo relativo, SASA, intimate partner violence, IPV, relative risk]
preguntas: ["¿Qué programas reducen la violencia de pareja?", "El informe dice que bajó 52 %, ¿le creo?", "¿Dar dinero a las mujeres aumenta la violencia?"]
respuesta: "Ayudan las transferencias, los grupos que trabajan las normas de género y la movilización del barrio. Los resultados varían y a veces empeoran, por eso se vigila a cada participante."
formula: |
  $$\text{reducción}=1-\frac{\n{1}{p_1}}{\n{2}{p_0}}$$
  1 arriba | la proporción que la sufre, con programa
  2 abajo | la proporción sin programa
  lee | uno menos el cociente entre la proporción con programa y la proporción sin él.
figura: funciona-violencia
confunde:
  - [presentar-efecto, "**\"Bajó 25 %\" y \"bajó 4 puntos\" se contradicen.** Es falso. Pasar de 16 a 12 % es las dos cosas. Se dan siempre las dos proporciones."]
  - [sensible, "Allí se ve cómo preguntar algo que cuesta contar. Aquí, qué cambia cuando un programa busca reducirlo."]
---
## La idea
Cerca de una de cada tres mujeres en el mundo ha sufrido violencia física o sexual de su pareja. Cuando un programa busca reducirla, el resultado se suele dar como **riesgo relativo** (*relative risk*):

- $p_1,\;p_0$ | **La proporción de mujeres que sufrió violencia el último año,** con programa y sin él. |
- $\text{RR}$ | **El riesgo relativo:** $p_1/p_0$. Con 1 no hay diferencia. Menos de 1 es menos violencia. |

**Lo que se ha visto:**

| Tipo de programa | Resultados |
|:--|:--|
| **Transferencias, crédito, empleo** para mujeres | De 22 estudios, bajó en 9, subió en 2, no cambió en 7 y dependió de la mujer en 4 |
| **Económico más trabajo sobre normas de género** | Bajó en Burkina Faso, Sudáfrica y Tanzania. En estudios de siete países, el Perú incluido, la parte de género no agregó una mejora |
| **Grupos con hombres y mujeres** sobre la relación | Entre lo más prometedor, con diferencias según quién responde |
| **Movilización del barrio** | Prometedora, con pocas evaluaciones rigurosas |
| **Solo campañas** de información | Más conocimiento. Poca evidencia de menos violencia |

**Por qué puede ir en los dos sentidos.** Más dinero alivia tensiones y le da a la mujer más poder para irse. También puede provocar a una pareja que siente que pierde el control. En México, una transferencia chica se asoció a menos violencia y una grande, a más agresión de algunos esposos.

## Un ejemplo resuelto
SASA! trabajó casi tres años con vecinos, policías y centros de salud en cuatro comunidades de Kampala, y otras cuatro esperaron. El riesgo relativo de violencia física en el último año fue de 0.48.
:::anota
$$1-\n{1}{0.48}=\n{2}{0.52}$$
1 arriba | con programa, menos de la mitad
2 abajo | "52 % menos violencia"
:::
Ese 52 % se citó mucho. Su intervalo va **de 0.16 a 1.39**: el resultado es compatible con 84 % menos y con 39 % más. Con ocho comunidades no se puede precisar mejor, aunque se haya encuestado a más de mil mujeres. Lo que sí resultó claro es que menos mujeres aceptaban la violencia.

## Problemas
### La reducción
En los barrios con programa, el 12 % de las mujeres sufrió violencia en el último año. En los demás, el 16 %. ¿En qué porcentaje la redujo el programa?
:::respuesta 25 %
Correcto. Son también 4 puntos menos.
:::
:::si 4
Son los puntos. Se pide la reducción en porcentaje: 4 de 16.
:::
:::si 75
Es el riesgo relativo. La reducción es lo que falta para 100.
:::
:::si 33.33
Dividiste entre 12. Se divide entre la proporción sin programa.
:::
:::pista
¿Qué parte de 16 son 4?
:::
:::solución
$1-12/16=0.25$.
:::
### Subieron las denuncias
Tras un año de campaña, las denuncias por violencia en la comisaría subieron 40 %. ¿Qué se puede decir?
:::opciones
- Que hoy se denuncia más, sin saber si hay más o menos violencia :: Correcto. Una campaña que funciona puede subir las denuncias. Para medir la violencia hace falta una encuesta confidencial en los dos grupos.
- Que la campaña empeoró la situación :: Puede ser justo lo contrario: que más mujeres se animen a denunciar.
- Que la campaña funcionó :: Tampoco se sabe. Pudo subir por otras razones.
:::
:::pista
¿Qué dos cosas pueden hacer que suba una denuncia?
:::
:::solución
La primera.
:::
### Leer el intervalo
Un estudio con seis distritos da un riesgo relativo de 0.7, con intervalo de 0.4 a 1.2. ¿Cómo se escribe?
:::opciones
- "Se estimó 30 % menos violencia; los datos no permiten descartar que no haya cambiado" :: Correcto. Da la estimación y lo que no se sabe.
- "El programa redujo la violencia en 30 %" :: El intervalo incluye el 1, que es ningún cambio.
- "El programa no redujo la violencia" :: Tampoco se demostró. El intervalo llega hasta 60 % menos.
:::
:::pista
¿Está el 1 dentro del intervalo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La violencia se conoce por lo que la mujer cuenta.** Si el programa cambia la confianza para contar, cambia el dato sin que cambie lo ocurrido.
- **Preguntar puede poner en peligro.** Se entrevista a solas, a una mujer por hogar, con gente entrenada y con adónde derivar. Ve [[etica-evaluacion|ética de una evaluación]].
- **Un promedio de cero puede esconder daño.** Si a unas les va mejor y a otras peor, hay que saberlo pronto.
- **Pocas comunidades dan intervalos muy anchos,** por más mujeres que se encueste: ve [[agrupados|errores por conglomerado]].

## Para el informe
:::anota
"En los barrios con programa, {1:12 de cada 100 mujeres sufrieron violencia en el último año; en los demás, 16}. Es {2:una reducción de 25 %}. {3:Dos participantes contaron que la situación empeoró} y fueron derivadas el mismo día."
1 arriba | las dos proporciones
2 abajo | después, el porcentaje
3 abajo | los daños también se informan
:::

## Dónde leerlo
- J-PAL, 2022, <a href="https://www.povertyactionlab.org/es/print/pdf/node/7801727?lang=en" target="_blank" rel="noreferrer">programas económicos y violencia de pareja</a>, en inglés. Es la revisión de los 22 estudios.
- Abramsky y otros, 2014, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4243194" target="_blank" rel="noreferrer">evaluación de SASA!</a>, en inglés.
- What Works to Prevent Violence, <a href="https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/337615/evidence-review-interventions-F.pdf" target="_blank" rel="noreferrer">Interventions to prevent violence against women and girls</a>, en inglés. Se leyó en parte, y es de hace más de diez años.
