---
en: prosecutor's fallacy, base rate neglect
simbolos: []
alias: [falacia del fiscal, prosecutor's fallacy, tasa base, base rate, falacia de la tasa base, probabilidad invertida, confundir la condición, evidencia estadística en un juicio]
preguntas: ["La probabilidad de que coincida por azar es 1 en 10 000. ¿Es culpable?", "Nuestra alerta falla solo 2 % de las veces. ¿Por qué casi todas son falsas?"]
respuesta: "Que algo sea raro entre inocentes no hace raro que un señalado sea inocente. Depende de entre cuántas personas se buscó y de cuántos culpables había."
formula: |
  $$\frac{\n{1}{1}}{1+\n{2}{50}}=\n{3}{2\,\%}$$
  1 arriba | quien lo hizo
  2 abajo | personas que coinciden por azar en la ciudad
  3 arriba | probabilidad de que el señalado lo hizo
  lee | uno entre cincuenta y uno, dos por ciento.
figura: probabilidad-al-reves
confunde:
  - [condicional, "Ahí está la regla de Bayes. Aquí, el error de leerla al revés y cómo se nota."]
  - [valor-p, "Es la misma confusión: el valor p no es la probabilidad de que no haya efecto."]
---
## La idea
En una ciudad de 500 000 habitantes hay un robo. Una cámara muestra un rasgo que tiene **1 de cada 10 000** personas. Se busca en un registro y aparece alguien con ese rasgo. El fiscal dice: "la probabilidad de que sea inocente es de 1 en 10 000".

Hay dos preguntas distintas:

| Pregunta | Respuesta |
|:--|:--|
| Si es inocente, ¿qué tan probable es que tenga el rasgo? | 1 en 10 000 |
| Si tiene el rasgo, ¿qué tan probable es que sea inocente? | **50 de 51** |

En la ciudad hay unas 50 personas con ese rasgo que no hicieron nada, más la que sí. Si no hay otra prueba contra el señalado, es una de esas 51.

**Lo que falta es la tasa base:** cuántas personas podrían haber sido señaladas. Cuanta más gente se revisa, más coincidencias inocentes salen.

**No se arregla con un rasgo más raro si se busca en más gente.** Uno entre un millón, buscado en un país de 30 millones, señala a 30 personas.

## Un ejemplo resuelto
Una consultora revisa a 1000 entrevistadores con una alerta de fraude. La alerta marca a todos los que inventan, y por error al 2 % de los honestos. Inventan 10 de los 1000. Son datos inventados.

| | Marcados | No marcados |
|:--|--:|--:|
| Inventan, 10 | 10 | 0 |
| Honestos, 990 | 20 | 970 |

:::anota
$$\frac{\n{1}{20}}{\n{2}{20+10}}=67\,\%$$
1 arriba | honestos marcados: 2 % de 990, redondeado
2 abajo | todos los marcados
:::

**"La alerta falla solo 2 %" y "2 de cada 3 marcados son honestos" son ciertas a la vez.** Despedir a los marcados echaría a 20 personas honestas. La alerta sirve para decidir a quién volver a visitar.

**Una segunda prueba cambia todo.** Si se supervisa a los 30 marcados con otra prueba que también falla 2 %, quedan 10 que inventan y ninguno o un honesto.

## Problemas
### Una ciudad más chica
Un rasgo lo tiene 1 de cada 5000 personas. En la ciudad hay 200 000 habitantes, además del culpable, que tiene el rasgo. Sin otra prueba, ¿qué probabilidad hay de que una persona con el rasgo sea la culpable, en porcentaje?
:::respuesta 2.4 0.1 %
Correcto.
:::
:::si 99.98
Esa es la probabilidad de que un inocente no tenga el rasgo. Es la otra pregunta.
:::
:::si 0.02
Ese es el porcentaje de la gente que tiene el rasgo.
:::
:::pista
¿Cuántos inocentes tienen el rasgo? $200\,000/5000$.
:::
:::solución
Hay 40 inocentes con el rasgo y un culpable: $1/41=2.4\,\%$.
:::
### Marcados honestos
Una prueba marca a todos los que mienten y al 5 % de quienes dicen la verdad. Miente el 5 % de 2000 postulantes. Entre los marcados, ¿qué porcentaje dice la verdad?
:::respuesta 48.7 0.6 %
Correcto.
:::
:::si 5
Ese es el error entre quienes dicen la verdad. Se pregunta entre los marcados.
:::
:::si 95
Esa es la parte de los postulantes que dice la verdad, antes de la prueba.
:::
:::pista
Mienten 100. De los otros 1900, la prueba marca a 95.
:::
:::solución
$95/(95+100)=48.7\,\%$. Casi la mitad de los marcados es inocente.
:::
### Cómo se redacta
¿Qué frase del perito es correcta?
:::opciones
- "Si no fuera él, habría 1 en 10 000 de encontrar esta coincidencia" :: Correcto. Dice la condición en el orden en que se calculó.
- "Hay 1 en 10 000 de que no sea él" :: Da vuelta la condición. Faltaría saber cuánta gente se consideró y qué otras pruebas hay.
- "Es él con 99.99 % de seguridad" :: Es la misma vuelta, escrita como certeza.
:::
:::pista
¿Qué va después del "si"?
:::
:::solución
La cifra se calculó suponiendo que no es él. La frase tiene que empezar por ahí. Mejor todavía: "en una ciudad como esta, unas 50 personas coincidirían".
:::

## Cuándo no vale
- **Si ya había otras razones para sospechar,** la persona no es una entre 51. La coincidencia se suma a lo demás y puede ser decisiva.
- **Si el señalado no salió de una búsqueda** sino de una sola comparación, hay muchas menos oportunidades de error.
- **También existe el error contrario:** decir "hay 50 personas así, por tanto la prueba no vale nada". Bajó de 500 000 sospechosos a 51.
- **Con frases y sin porcentajes,** el mismo error está en [[si-entonces]].

## En R
```r
500000 / 10000                                       # 50 coincidencias inocentes
round(1 / (1 + c(50, 40)), 3)                        # 0.020 y 0.024
honestos <- 0.02 * 990; honestos / (honestos + 10)   # 0.66
0.05 * 1900 / (0.05 * 1900 + 100)                    # 0.487
```

## Para el informe
"La alerta marcó a 30 entrevistadores. Se espera que unos 20 no hayan inventado nada, así que se usó solo para decidir a quién supervisar de nuevo."

## Dónde leerlo
El <a href="https://www.cebm.ox.ac.uk/news/views/the-prosecutors-fallacy" target="_blank" rel="noreferrer">Centro de Medicina Basada en Evidencia</a> de Oxford la explica con pruebas médicas y muestra cómo cambia con la tasa base. En inglés.
