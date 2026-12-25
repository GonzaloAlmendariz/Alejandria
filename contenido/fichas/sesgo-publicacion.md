---
en: publication bias, funnel plot
simbolos: []
alias: [sesgo de publicación, publication bias, gráfico de embudo, funnel plot, file drawer, cajón de archivos, selección por significancia]
preguntas: ["Todos los estudios que encontré dan bien, ¿les creo?", "¿Cómo reviso si faltan estudios sin efecto?"]
respuesta: "Aparece cuando los estudios sin resultado llamativo no se publican. El promedio de los publicados exagera el efecto."
figura: sesgo-publicacion
confunde:
  - [poder, "**\"Si cada estudio está bien hecho, el promedio de los publicados es correcto.\"** Es falso. Cada uno puede estar bien y el conjunto, mal elegido. En la otra ficha se ve por qué un estudio chico que resulta significativo exagera; aquí, qué le hace eso a un metaanálisis."]
  - [no-responde, "Es el mismo problema con estudios en lugar de personas: los que faltan son distintos de los que están."]
---
## La idea
Cien equipos evalúan programas parecidos. Los que encuentran un efecto grande lo publican. Los que no encuentran nada guardan el informe, porque la revista lo rechazó o el financiador perdió interés. Quien busca evidencia un año después ve solo los primeros y concluye que el programa funciona muy bien.

Eso es el **sesgo de publicación** (*publication bias*). No hace falta que nadie mienta.

**Afecta más a los estudios chicos.** Un estudio con error estándar de 4 puntos solo es significativo si encuentra casi 8 o más. Uno con error estándar de 0.5 lo es desde 1. Si el efecto real es 2, el estudio grande se publica con un resultado cercano a 2, y el chico, solo cuando se equivocó por mucho.

### El gráfico de embudo
Se dibuja un punto por estudio: el efecto en el eje horizontal y el error estándar en el vertical, con los más precisos arriba.

- **Si no falta nada,** los precisos se juntan alrededor del efecto y los chicos se abren hacia los dos lados. Tiene forma de embudo invertido.
- **Si faltan estudios,** la esquina de los estudios chicos sin efecto queda vacía. El embudo se ve torcido.

Un embudo torcido también aparece si los programas chicos de verdad funcionan mejor, por ejemplo porque se aplican con más cuidado.

## Un ejemplo resuelto
Seis informes de un programa. Datos inventados.

| Estudio | Efecto | Error estándar | ¿Publicado? |
|---|---|---|---|
| 1 | 2 | 0.5 | Sí |
| 2 | 3 | 1 | Sí |
| 3 | 9 | 4 | Sí |
| 4 | 8 | 4 | Sí |
| 5 | 1 | 4 | No |
| 6 | −2 | 4 | No |

- **Promedio simple de los publicados:** $(2+3+9+8)/4=5.5$.
- **Promedio simple de los seis:** $21/6=3.5$.
- **Promedio ponderado de los publicados:** 2.35. De los seis, 2.29.

El promedio ponderado casi no cambia aquí, porque los estudios que faltan pesan poco. Protege cuando hay estudios grandes. Si todos son chicos, no protege.

### Qué se puede hacer
1. **Buscar lo no publicado:** registros de estudios, tesis, informes de ministerios, y preguntar a los autores.
1. **Comparar con el registro previo:** qué estudios se anunciaron y nunca aparecieron.
1. **Mirar por separado los estudios grandes.** Si su promedio es mucho menor que el del total, hay que creerles a ellos.
1. **Dibujar el embudo** y hacer una prueba de asimetría, si hay al menos diez estudios.

## Problemas
### Efecto mínimo para publicarse
Una revista solo acepta resultados con $p<0.05$. Un estudio tiene error estándar de 3 puntos. ¿Desde qué efecto se publicaría? Usa 1.96.
:::respuesta 5.88
Correcto. Si el efecto real es 2, lo que se publique lo triplicará.
:::
:::si 3
Ese es un error estándar. El corte está a 1.96.
:::
:::si 1.96
Ese es el corte en errores estándar. Falta multiplicarlo por 3.
:::
:::pista
$1.96\cdot3$.
:::
:::solución
$1.96\cdot3=5.88$ puntos.
:::
### Promedio con los que faltan
Los tres estudios publicados, de igual tamaño, dan 6, 7 y 8. Se consiguen otros tres del mismo tamaño, sin publicar, que dan 0, 1 y 2. ¿Cuál es el promedio de los seis?
:::respuesta 4
Correcto. El de los publicados era 7.
:::
:::si 7
Ese es el de los publicados.
:::
:::si 1
Ese es el de los que no se publicaron.
:::
:::pista
Suma los seis y divide entre 6.
:::
:::solución
$(6+7+8+0+1+2)/6=24/6=4$.
:::
### Señal en el embudo
En un gráfico de embudo, los estudios grandes rondan un efecto de 1 y los chicos, uno de 8. No hay chicos con efecto cercano a cero. ¿Qué lectura es más prudente?
:::opciones
- Pueden faltar estudios chicos sin efecto, y el de 1 es más creíble :: Correcto. Se dice también la otra posibilidad: que los programas chicos funcionen mejor.
- El programa funciona mejor en grupos chicos :: Es posible. El hueco en el embudo hace sospechar primero de los estudios que no se publicaron.
- El promedio de todos, 4.5, es la mejor respuesta :: Promedia lo que se encontró sin preguntar qué falta.
:::
:::pista
¿Dónde está el espacio vacío?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con menos de diez estudios** el embudo casi no se puede leer: cualquier forma sale por azar.
- **Las correcciones automáticas,** como rellenar los estudios que faltarían, suponen cómo se eligió qué publicar. Se usan para ver cuánto cambia el resultado, no como resultado final.
- **Dentro de un estudio pasa lo mismo.** Si se midieron diez resultados y se informan los dos que salieron bien, el sesgo está ahí. Por eso sirve un [[plan-analisis|plan de análisis previo]].
- **Mirar el embudo a ojo engaña.** La asimetría se puede medir, si hay al menos diez estudios: [[prueba-egger]].

## En R
```r
set.seed(6)
ee <- runif(2000, 0.5, 5); y <- rnorm(2000, 2, ee)       # efecto real: 2
sale <- y / ee > 1.96                                     # solo se publica lo significativo y positivo
c(todos = mean(y), publicados = mean(y[sale]))
c(ponderado = weighted.mean(y[sale], 1 / ee[sale]^2), precisos = mean(y[sale & ee < 0.7]))
```

## Para el informe
:::anota
"Se encontraron 14 evaluaciones, {1:11 publicadas y 3 obtenidas directamente de los autores}. Los cuatro estudios más grandes dan un efecto menor que el resto, {2:lo que sugiere que faltan resultados nulos}."
1 arriba | dice que se buscó más allá de las revistas
2 abajo | sugiere, porque puede haber otra razón
:::

## Dónde leerlo
- Gelman y Carlin, 2014, <a href="https://sites.stat.columbia.edu/gelman/research/published/PPS551642_REV2.pdf" target="_blank" rel="noreferrer">Beyond power calculations</a>, en inglés. Calcula cuánto exagera un resultado significativo según el poder del estudio.
- El manual Cochrane trata este sesgo en su capítulo 13, que no se leyó para esta ficha.
