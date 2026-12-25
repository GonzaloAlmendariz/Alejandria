---
en: voting rules, plurality, runoff, Borda count
simbolos: []
alias: [conteo de borda, método de borda, segunda vuelta, mayoría simple, pluralidad, sistema de votación, priorizar por votos, borda count, runoff]
preguntas: ["¿Cómo elige un comité entre tres proyectos?", "¿Por qué otra regla da otro ganador?"]
respuesta: "Es la manera de contar los votos de un grupo. Con las mismas preferencias, el más votado, la segunda vuelta y los puntos pueden dar tres ganadores distintos."
formula: |
  $$B=2\,\n{1}{p}+\n{2}{s}$$
  1 abajo | veces que salió primera
  2 arriba | veces que salió segunda
  lee | con tres opciones, los puntos son dos por cada primer lugar y uno por cada segundo.
figura: reglas-votacion
confunde:
  - [votante-mediano, "**\"Si gana en votos, es lo que quiere el grupo.\"** Es falso: puede ganar la que 60 de cada 100 ponen al final. En la otra ficha se vota de a dos y hay una respuesta clara. Aquí hay tres o más a la vez."]
---
## La idea
Un comité elige entre tres obras: losa, posta y agua. Cada persona ordena las tres. **Falta decidir cómo se cuentan,** y esa decisión puede elegir la obra.

- **Más votos.** Cada persona marca una y gana la que junta más. Es rápida. Puede ganar una que la mayoría detesta, si las demás se reparten los votos.
- **Segunda vuelta.** Pasan las dos primeras y se vota otra vez. Evita lo anterior. Elimina temprano a la que es segunda para todos.
- **Puntos, o conteo de Borda.** Dos puntos a la primera, uno a la segunda y cero a la última. Premia a la que cae bien a muchos. Se puede manipular: alguien pone al final a la rival fuerte aunque no sea la que menos quiere.
- **De a dos.** Se compara cada par. Si una les gana a todas, es difícil discutirla. A veces ninguna lo logra.

**Ninguna regla es perfecta.** Un resultado de Kenneth Arrow dice que, con tres o más opciones, ninguna manera de ordenar cumple a la vez unas pocas condiciones razonables. Por eso lo importante es otra cosa: **la regla se escribe antes de votar.**

## Un ejemplo resuelto
Son datos inventados. Cien personas ordenan las tres obras:

| Personas | Primera | Segunda | Tercera |
|--:|---|---|---|
| 40 | Losa | Agua | Posta |
| 35 | Posta | Agua | Losa |
| 25 | Agua | Posta | Losa |

- **Más votos:** losa, con 40.
- **Segunda vuelta:** pasan losa y posta. Las 25 del agua se van con la posta, que gana 60 a 40.
- **Puntos:** gana el agua.

:::anota
$$B=2\cdot\n{1}{25}+\n{2}{75}=125$$
1 abajo | la pusieron primera
2 arriba | segunda para $40+35$
:::
La posta suma $2\cdot35+25=95$ y la losa, $2\cdot40=80$.

**Tres reglas, tres ganadores, y nadie cambió de opinión.** De a dos, el agua le gana a la losa 60 a 40 y a la posta 65 a 35. Es la que menos gente rechaza.

## Problemas
### Puntos de una opción
Hay tres proyectos y se dan 2, 1 y 0 puntos. Uno salió primero en 30 papeletas y segundo en 45. ¿Cuántos puntos tiene?
:::respuesta 105
Correcto.
:::
:::si 75
Contaste cada aparición con un punto. El primer lugar vale dos.
:::
:::si 120
Diste dos puntos al segundo lugar y uno al primero.
:::
:::pista
$2\cdot30+45$.
:::
:::solución
$$60+45=105$$
:::
### Segunda vuelta
Votan 100 personas. A 45 les gusta A, luego B y al final C. A 30, C, luego B y al final A. A 25, B, luego C y al final A. Pasan las dos con más primeros lugares. ¿Cuántos votos saca C en la segunda vuelta?
:::respuesta 55
Correcto. C le gana a A, que había llegado primera.
:::
:::si 30
Esos son sus votos en la primera vuelta. Falta sumar a quienes votaron por B.
:::
:::si 45
Esos son los de A.
:::
:::pista
Pasan A y C. ¿A quién prefieren los 25 de B?
:::
:::solución
$$30+25=55$$
:::
### Cambio de regla
Se anunció que ganaba el proyecto más votado. Al ver los resultados, alguien propone usar puntos "porque es más justo". Con puntos gana otro. ¿Qué se hace?
:::opciones
- Se respeta la regla anunciada, y la otra se propone para la próxima vez :: Correcto. Elegir la regla con los votos a la vista es elegir al ganador.
- Se usan puntos, porque recogen más información :: Puede ser una regla mejor. Quien votó lo hizo con la otra, y quizás habría votado distinto.
- Se promedian los dos resultados :: Un promedio de dos reglas es una tercera regla, elegida también después de ver los votos.
:::
:::pista
¿Quién sabe ya qué proyecto gana con cada regla?
:::
:::solución
La primera. En el acta van la regla, la fecha en que se fijó y los votos completos.
:::

## Cuándo no vale
- **Una encuesta.** Aquí votan todos los que deciden. Si es una muestra, la diferencia entre dos opciones lleva su [[diferencia-opciones|margen]].
- **Preferencias muy intensas.** Ordenar no dice cuánto se quiere cada cosa. Para eso está el [[puntos-intensidad|reparto de puntos]].
- **Muchas opciones.** Con diez, casi nadie ordena bien las del medio. Se pide solo las tres primeras.
- **Opciones casi iguales.** Dos proyectos parecidos se quitan votos entre sí. Se juntan antes.

## En R
```r
votos <- c(40, 35, 25)
puntos <- rbind(losa = c(2, 0, 0), posta = c(0, 2, 1), agua = c(1, 1, 2))
drop(puntos %*% votos)                  # losa 80, posta 95, agua 125
c(posta = 35 + 25, losa = 40)           # segunda vuelta: 60 40
```

## Para el informe
:::anota
"El comité ordenó las tres obras. {1:La regla, acordada antes de votar, fue el conteo por puntos}. {2:Ganó el agua, con 125 de 200 posibles}. {3:Con más votos habría ganado la losa}."
1 arriba | la regla y cuándo se fijó
2 abajo | sobre el máximo
3 abajo | se dice si otra regla cambia el resultado
:::

## Dónde leerlo
- <a href="https://plato.stanford.edu/ENTRIES/voting-methods/" target="_blank" rel="noreferrer">Enciclopedia de Filosofía de Stanford, métodos de votación</a>, abierto, en inglés. Un ejemplo de 21 votantes con un ganador distinto según la regla, y el resultado de Arrow.
