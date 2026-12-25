---
en: two-part model, hurdle model, zero-inflated
simbolos: []
alias: [exceso de ceros, muchos ceros, modelo de dos partes, two-part model, modelo hurdle, hurdle, zero inflated, inflado de ceros, gasto con ceros, semicontinua, tobit]
preguntas: ["La mitad de los hogares gastó cero. ¿Qué modelo uso?", "¿Puedo quitar los ceros y analizar el resto?"]
respuesta: "Un gasto con muchos ceros junta dos preguntas: quién gasta y cuánto gasta quien gasta. Se estiman por separado y se multiplican."
formula: |
  $$\n{1}{0.40}\cdot\n{2}{80}=\n{3}{32}$$
  1 arriba | parte de los hogares que gasta algo
  2 abajo | gasto promedio de los que gastan
  3 arriba | gasto promedio de todos
  lee | cero punto cuarenta por ochenta da treinta y dos soles.
figura: muchos-ceros
confunde:
  - [faltantes, "**\"Los ceros son datos perdidos.\"** Un cero es una respuesta: ese hogar no gastó. Un dato perdido es no saber."]
  - [binomial-negativa, "Ahí los conteos varían más de lo esperado. Puede haber muchos ceros solo por eso, sin necesidad de dos partes."]
---
## La idea
En gasto en medicinas, horas de voluntariado o visitas a un museo, mucha gente responde cero. Ni la recta ni el logaritmo funcionan: la recta predice gastos negativos y el logaritmo de cero no existe.

**Se separan las dos preguntas:**
:::anota
$$\text{promedio de todos}=\n{1}{P(\text{gasta})}\cdot\n{2}{\text{promedio de los que gastan}}$$
1 abajo | primera parte: una logística
2 arriba | segunda parte: solo con los que gastaron
:::

Cada parte tiene su modelo y sus coeficientes. Un programa puede mover una, la otra o las dos, incluso en sentidos contrarios.

**La trampa es analizar solo a los que gastaron.** Aunque el programa se sortee, los que gastan con programa y los que gastan sin él ya no son grupos comparables. El programa cambió quién está en cada uno.

**Dos nombres parecidos, para conteos.** En el modelo con valla, todos los ceros salen de la primera parte. En el de ceros inflados hay dos clases de cero: quien nunca iría al museo y quien va a veces y este mes no fue. Se elige pensando si existen esas dos clases de personas.

## Un ejemplo resuelto
Un seguro se sorteó entre 1000 hogares. Se mide el gasto mensual en medicinas, en soles. Datos inventados.

| | Hogares que gastan | Promedio de los que gastan | Promedio de todos |
|:--|--:|--:|--:|
| Sin seguro | 40 % | 80 | 32 |
| Con seguro | 50 % | 72 | **36** |

- **Quién gasta:** 10 puntos más de hogares compran medicinas.
- **Cuánto:** entre los que compran, 8 soles menos.
- **En total:** 4 soles más por hogar.

Quien solo mire a los compradores dirá que el seguro **bajó** el gasto. El gasto total **subió**. Los hogares nuevos compran, pero montos chicos, y bajan el promedio de su grupo.

:::anota
$$\n{1}{0.50\cdot72}-\n{2}{0.40\cdot80}=\n{3}{4}$$
1 arriba | con seguro: 36
2 abajo | sin seguro: 32
3 arriba | efecto en el gasto de todos
:::

## Problemas
### Promedio de todos
El 25 % de los jóvenes hizo voluntariado, y ellos dedicaron en promedio 6 horas al mes. ¿Cuántas horas son en promedio entre todos los jóvenes?
:::respuesta 1.5 0.01
Correcto.
:::
:::si 6
Ese es el promedio de los que participaron.
:::
:::si 24
Dividiste entre 0.25. El promedio de todos tiene que ser menor que 6.
:::
:::pista
$0.25\cdot6$.
:::
:::solución
$0.25\cdot6+0.75\cdot0=1.5$ horas.
:::
### Efecto en el total
Sin campaña, compra el 20 % y gasta 50 soles en promedio. Con campaña, compra el 30 % y gasta 40. ¿Cuántos soles más se gastan por persona, contando a todas?
:::respuesta 2 soles
Correcto.
:::
:::si 10
Es la diferencia entre los que compran, sin su signo. Falta contar a los que no compran.
:::
:::si 12
Ese es el gasto con campaña. Falta restar el de sin campaña.
:::
:::pista
$0.30\cdot40-0.20\cdot50$.
:::
:::solución
$12-10=2$ soles más por persona.
:::
### Quitar los ceros
Un analista propone quitar a los hogares con gasto cero "porque distorsionan el promedio". ¿Qué cambia?
:::opciones
- La pregunta: ya no habla de todos los hogares :: Correcto. Pasa a describir a quienes gastan, y ese grupo puede cambiar con el programa.
- Nada, los ceros no aportan información :: Dicen algo importante: cuántos hogares no gastaron.
- El promedio sale más exacto :: Sale más alto, que no es lo mismo.
:::
:::pista
¿Qué pasó con el seguro al mirar solo a los compradores?
:::
:::solución
Los ceros se quedan. Si se quiere describir a los que gastan, se dice así y se pone al lado qué porcentaje son.
:::

## Cuándo no vale
- **Si el cero es "no quiso decir",** no es un cero. Se trata como dato perdido.
- **Si solo se pide el promedio de cada grupo,** no hace falta ningún modelo: el promedio simple, con sus ceros, ya está bien.
- **La segunda parte no es causal,** ni con sorteo. El total sí lo es.
- **Las dos partes pueden ir juntas.** Quien tiene más probabilidad de gastar suele gastar más. El error del total se calcula repitiendo la muestra completa, no cada parte por su lado.
- **Si el número tapa un valor que sigue más allá,** como el puntaje máximo, está [[valor-tope]].

## En R
```r
p <- c(0.40, 0.50); m <- c(80, 72)
p * m; diff(p * m)                                   # 32, 36 y 4
# con una base que tiene gasto y seguro:
# parte1 <- glm(gasto > 0 ~ seguro, binomial, base)
# parte2 <- glm(gasto ~ seguro, Gamma("log"), subset(base, gasto > 0))
# promedio <- predict(parte1, base, "response") * predict(parte2, base, "response")
# para conteos: pscl::hurdle() y pscl::zeroinfl()
```

## Para el informe
"Con el seguro, el gasto promedio en medicinas subió 4 soles por hogar. Más hogares compraron, 50 % frente a 40 %, y los que compraron gastaron algo menos."

## Dónde leerlo
- La Universidad de Virginia tiene <a href="https://library.virginia.edu/node/2291" target="_blank" rel="noreferrer">una guía con código en R</a> del modelo con valla para conteos.
- Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6056585" target="_blank" rel="noreferrer">artículo abierto</a> compara los modelos de una y de dos partes para gasto en salud. Los dos en inglés.
