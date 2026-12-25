---
en: surveillance pyramid
simbolos: []
alias: [vigilancia epidemiológica, vigilancia, subregistro, subnotificación, underreporting, casos notificados, notificación de casos, vigilancia pasiva, vigilancia activa, vigilancia centinela, pirámide de vigilancia]
preguntas: ["Los casos subieron 50 %. ¿Hay más enfermos o más pruebas?", "¿Cuántos casos hay por cada uno registrado?"]
respuesta: "Un caso se registra solo si la persona consulta, le hacen la prueba, sale positiva y alguien la notifica. Un cambio en cualquier paso mueve la cifra."
confunde:
  - [captura, "Allí se estima cuántos faltan cruzando dos listas. Aquí, multiplicando lo que se pierde en cada paso."]
  - [exceso-muertes, "Es otra manera de ver lo que el registro no cuenta."]
---
## La idea
Entre estar enfermo y aparecer en la estadística hay una fila de pasos. Los casos registrados son los enfermos multiplicados por lo que pasa cada uno.
:::anota
$$\text{registrados}=\text{enfermos}\times\n{1}{\text{consulta}}\times\n{2}{\text{prueba}}\times\n{3}{\text{positiva}}\times\n{4}{\text{notifica}}$$
1 arriba | va al médico
2 abajo | se la hacen
3 arriba | la detecta
4 abajo | se informa
:::

**La cifra sirve para comparar en el tiempo** si esos porcentajes no cambian. Si cambian, los casos suben o bajan sin que la enfermedad lo haga.

**Tres maneras de vigilar:**

| Tipo | Cómo funciona | Lo que cuesta |
|:--|:--|:--|
| Pasiva | Los centros de salud informan por su cuenta | Barata, y faltan muchos casos |
| Activa | El equipo llama o visita para preguntar | Cara, se usa en un brote |
| Centinela | Pocos centros elegidos informan todo y siempre | Constante, y no representa a toda la población |

**Es igual con los delitos, las quejas o los accidentes de trabajo.** Entre lo que ocurre y lo que se denuncia hay pasos, y cada uno puede cambiar.

## Un ejemplo resuelto
Datos inventados: 1000 enfermos en un mes.

| Paso | Lo pasa | Quedan |
|:--|--:|--:|
| Consulta | 40 % | 400 |
| Le hacen la prueba | 50 % | 200 |
| Sale positiva | 90 % | 180 |
| Se notifica | 80 % | 144 |

:::anota
$$\frac{1000}{\n{1}{144}}=\n{2}{6.9}$$
1 abajo | los registrados
2 arriba | enfermos por cada registrado
:::

**Al mes siguiente llegan más pruebas** y se la hacen al 75 % de quienes consultan. Se registran 216 casos, 50 % más, con los mismos 1000 enfermos.

Para distinguirlo se mira el porcentaje de pruebas positivas, las hospitalizaciones o las muertes. Si nada de eso se movió, lo que subió fue la búsqueda.

## Problemas
### Enfermos detrás del registro
Se notificaron 250 casos. Consulta la mitad de los enfermos, se le hace la prueba al 40 % de quienes consultan, la prueba detecta a todos y todo se notifica. ¿Cuántos enfermos hubo?
:::respuesta 1250 1 enfermos
Correcto.
:::
:::si 500
Falta el paso de la prueba.
:::
:::si 278
Los porcentajes se multiplican, no se suman.
:::
:::pista
De cada 100 enfermos, consultan 50 y tienen prueba 20.
:::
:::solución
$250/(0.5\cdot0.4)=250/0.2=1250$. Cinco enfermos por cada caso registrado.
:::
### Alertas que son brotes
Un sistema dio 60 alertas en un año. Hubo 12 brotes y detectó 9. ¿Qué porcentaje de las alertas era un brote?
:::respuesta 15 0.1 %
Correcto.
:::
:::si 75
Esa es la parte de los brotes que detectó: 9 de 12.
:::
:::pista
La base son las alertas.
:::
:::solución
$9/60=15$ %. Detecta el 75 % de los brotes y 51 alertas fueron falsas. Si se vuelve más sensible, tendrá más falsas alarmas.
:::
### Aumento de denuncias
Las denuncias por violencia subieron 40 % el año en que se abrieron 30 comisarías especializadas. ¿Qué se puede afirmar?
:::opciones
- Que se denuncia más. Para saber si hay más violencia hace falta otra fuente :: Correcto. Una encuesta a hogares pregunta también a quienes no denunciaron.
- Que la violencia subió 40 % :: Supone que la parte que denuncia no cambió, justo cuando se hizo más fácil denunciar.
- Que las comisarías aumentaron la violencia :: Confunde lo que se registra con lo que ocurre.
:::
:::pista
¿Qué paso de la fila cambió?
:::
:::solución
Las comisarías cambian el paso de denunciar. Puede ser una buena señal: [[victimizacion]].
:::

## Cuándo no vale
- **Los porcentajes de cada paso casi nunca se conocen bien.** Salen de estudios pequeños. El multiplicador se da con un rango.
- **Los pasos no son iguales para todos.** En zonas lejanas se consulta menos. El mapa de casos registrados puede ser un mapa de hospitales.
- **Quien consulta está más grave,** así que el registro también exagera la gravedad: [[letalidad]].
- **Los últimos días están incompletos.** Una notificación tarda.

## En R
```r
pasos <- c(consulta = .40, prueba = .50, positiva = .90, notifica = .80)
1000 * cumprod(pasos)               # 400, 200, 180, 144
1 / prod(pasos)                     # 6.94 enfermos por registrado
pasos["prueba"] <- .75; 1000 * prod(pasos)      # 216
```

## Para el informe
"Se registraron 216 casos, 50 % más que el mes anterior. En ese mes también aumentaron las pruebas, y el porcentaje de positivas y las hospitalizaciones no cambiaron."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson5/section4.html" target="_blank" rel="noreferrer">lección 5 del curso de los CDC</a> compara la vigilancia pasiva, la activa y la centinela. En inglés.
