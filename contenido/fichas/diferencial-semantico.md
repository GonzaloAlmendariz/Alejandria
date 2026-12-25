---
en: semantic differential
simbolos: []
alias: [diferencial semántico, pares de adjetivos, adjetivos opuestos, imagen de una marca, imagen institucional, osgood, semantic differential]
preguntas: ["¿Cómo mido la imagen de una institución?", "¿Cómo comparo dos marcas con adjetivos?"]
respuesta: "Es una pregunta con pares de adjetivos opuestos, como injusto y justo. La persona marca un punto entre los dos, y el promedio de cada par dibuja un perfil."
formula: |
  $$E=\frac{\n{1}{\sum a}}{\n{2}{p}}$$
  1 arriba | notas de los pares, de −3 a 3
  2 abajo | cuántos pares miden lo mismo
  lee | la evaluación es la suma de las notas entre el número de pares.
figura: diferencial-semantico
confunde:
  - [escalas, "**\"Es una escala de acuerdo con otras palabras.\"** Es falso. En la otra ficha se está de acuerdo o no con una frase, y muchos dicen que sí a todo. Aquí hay dos adjetivos y no hay una frase que aprobar."]
---
## La idea
"¿Qué imagen tiene del municipio?" recibe un "regular". **Con pares de adjetivos se ve de qué está hecho ese regular:** puede ser honesto y lento, o rápido y poco claro.

Se muestran dos adjetivos opuestos y siete puntos entre ellos. La persona marca uno. Los puntos valen de −3 a 3, con 0 en el medio.

Osgood encontró que los adjetivos se juntan en tres grupos, para casi cualquier tema:
- **Evaluación:** malo o bueno, injusto o justo.
- **Fuerza:** débil o fuerte, chico o grande.
- **Actividad:** lento o rápido, pasivo o activo.

**Cómo se arma:**
1. Los adjetivos salen de entrevistas, en las palabras de la gente.
1. Se comprueba que los dos sean opuestos de verdad.
1. La mitad de los pares lleva lo positivo a la izquierda. Así se nota a quien marca toda una columna.
1. Al analizar se dan vuelta esos pares, para que lo alto siempre sea lo mismo.

## Un ejemplo resuelto
Son datos inventados. Notas promedio, de −3 a 3:

| Par | Municipio | Empresa de agua |
|---|--:|--:|
| Malo, bueno | 1.2 | 0.4 |
| Injusto, justo | 0.6 | −0.8 |
| Inútil, útil | 1.8 | 2.2 |
| Lento, rápido | −1.5 | 0.9 |

Los tres primeros miden evaluación:
:::anota
$$\frac{\n{1}{1.2+0.6+1.8}}{\n{2}{3}}=1.2$$
1 arriba | el municipio
2 abajo | tres pares
:::
La empresa saca 0.6. **El promedio deja al municipio adelante, y el perfil dice qué hacer:** al municipio, apurarse. A la empresa, explicar sus cobros.

## Problemas
### Nota de evaluación
Una marca recibe 2, 1, −1 y 2 en cuatro pares que miden evaluación. ¿Cuál es su promedio?
:::respuesta 1
Correcto.
:::
:::si 1.5
Sumaste el −1 como si fuera positivo.
:::
:::si 4
Falta dividir entre los cuatro pares.
:::
:::pista
$(2+1-1+2)/4$.
:::
:::solución
$$\frac44=1$$
:::
### Par al revés
Los puntos van de 1 a 7, de izquierda a derecha. En un par, "honesto" está a la izquierda y "deshonesto" a la derecha. Alguien marca 2. ¿Cuánto vale al darlo vuelta, para que 7 sea lo más honesto?
:::respuesta 6
Correcto. Se resta de 8.
:::
:::si 2
Así quedaría como poco honesto, y marcó casi en el extremo honesto.
:::
:::si 5
Restaste de 7. Con puntos de 1 a 7 se resta de 8.
:::
:::pista
El 1 tiene que volverse 7.
:::
:::solución
$$8-2=6$$
:::
### Adjetivos que no se oponen
Un cuestionario usa el par "barato, de calidad". Un producto barato y bueno recibe marcas en el medio. ¿Qué pasó?
:::opciones
- No son opuestos: hacen falta dos pares, "barato, caro" y "de mala calidad, de buena calidad" :: Correcto. El medio juntaba a quien ve las dos cosas y a quien no ve ninguna.
- La gente no tiene opinión :: Puede tener una muy clara, y no hay dónde marcarla.
- Faltan puntos en la escala :: Con once puntos seguiría sin haber lugar para "las dos cosas".
:::
:::pista
¿Puede algo ser las dos cosas a la vez?
:::
:::solución
La primera. En la prueba piloto se pregunta por qué marcaron el medio.
:::

## Cuándo no vale
- **Traducciones.** El opuesto de una palabra cambia entre lenguas y entre regiones.
- **Muchos pares.** Con más de diez, la gente marca sin leer.
- **El medio dice dos cosas:** ni uno ni otro, o no sé. Se agrega "no conozco" aparte.
- **Temas delicados.** También aquí se contesta lo que queda bien.

## En R
```r
notas <- cbind(municipio = c(1.2, 0.6, 1.8), empresa = c(0.4, -0.8, 2.2))
round(colMeans(notas), 1)          # 1.2 0.6
8 - c(1, 2, 7)                     # 7 6 1
```

## Para el informe
:::anota
"El municipio se ve {1:útil (1.8) y lento (−1.5), en una escala de −3 a 3}. {2:Se usaron nueve pares sacados de entrevistas}. {3:Contestó 'no conozco' el 8 %, que no entra en los promedios}."
1 arriba | los pares que destacan, con la escala
2 abajo | de dónde salieron
3 abajo | quién quedó fuera
:::

## Dónde leerlo
- <a href="https://www.simplypsychology.org/semantic-differential.html" target="_blank" rel="noreferrer">Simply Psychology, diferencial semántico</a>, abierto, en inglés. Los tres grupos de adjetivos y cómo se construye.
