# Glosario de Alejandría

Una palabra para cada cosa. La primera columna es la que usa la app. La tercera se menciona una vez y se deja como alias en el buscador. Los motivos están en [lenguaje-academico.md](lenguaje-academico.md).

**De dónde sale cada equivalencia.** [ISI] es el [glosario del Instituto Internacional de Estadística](https://isi-web.org/glossary), [INEI] la [ficha técnica de la ENAHO 2024](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf), [CEPAL] sus [recomendaciones de 2024 sobre calidad de encuestas de hogares](https://repositorio.cepal.org/server/api/core/bitstreams/f04569e6-4f38-42e7-a32b-e0b298e0ab9c/content) y [BID] su [glosario de evaluación de impacto](https://www.iadb.org/es/quienes-somos/midiendo-resultados/evaluacion-de-proyectos/evaluacion-de-impacto/glosario) o [*La evaluación de impacto en la práctica*](https://publications.iadb.org/publications/spanish/document/La-evaluaci%C3%B3n-de-impacto-en-la-pr%C3%A1ctica-Segunda-edici%C3%B3n.pdf). Sin marca, es la elección que propongo según lo que ya usa la app. Las definiciones son propias.

## Población y muestra
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| población | population | universo | Todos sobre los que quieres hablar |
| marco muestral | sampling frame | marco [ISI], marco de muestreo [CEPAL] | La lista de la que sorteas |
| parámetro | parameter | valor real | Un número de toda la población. Fijo, casi siempre desconocido |
| estadístico | statistic | | Un número calculado con la muestra |
| estimador | estimator | | La regla con que calculas |
| estimación | estimate | | Lo que esa regla dio esta vez |
| unidad de muestreo | sampling unit | | Lo que entra al sorteo: un hogar, una manzana |
| muestra aleatoria simple | simple random sample | muestreo aleatorio simple, MAS [ISI] | Todos los grupos de $n$ tienen la misma probabilidad |
| con reemplazo, sin reemplazo | with, without replacement | con o sin reposición [ISI] | Si quien salió puede volver a salir o no |
| corrección por población finita | finite population correction | fpc, factor de corrección [ISI], corrección por finitud [CEPAL] | $1-n/N$ |

## Cuánto varía
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| desviación estándar | standard deviation | desviación típica [ISI] | Cuánto se diferencian los datos entre sí |
| distribución muestral | sampling distribution | distribución del muestreo [ISI] | Los valores que da el estimador en todas las muestras posibles. La montaña |
| error estándar | standard error | error típico [ISI] | La desviación estándar de un estimador |
| sesgo | bias | | Lo que el estimador se aparta del valor real, en promedio |
| insesgado | unbiased | | Con sesgo cero. No quiere decir que acierte cada vez |
| error cuadrático medio | mean squared error | ECM, MSE | Varianza más sesgo al cuadrado |
| margen de error | margin of error | | Con 95 % de confianza, unas dos veces el error estándar |
| intervalo de confianza | confidence interval | | Rango hecho con un método que acierta, por ejemplo, 95 de cada 100 veces |
| coeficiente de variación | coefficient of variation | error relativo, CV | El error estándar dividido entre la estimación |

## Diseño de encuestas
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| probabilidad de inclusión | inclusion probability | probabilidad de selección [INEI] | La de que una unidad salga en la muestra |
| peso | sampling weight | factor de expansión [INEI], ponderador | A cuántos representa cada entrevistado |
| encuesta | survey | estudio | El estudio completo. "Cien encuestas" son cien estudios repetidos |
| entrevista | interview | caso, cuestionario | Lo que responde una persona. Para contar respuestas, "400 entrevistas" |
| estrato | stratum | | Grupo del que siempre sacas gente |
| conglomerado | cluster | | Grupo que se sortea entero o por partes |
| unidad primaria de muestreo | primary sampling unit | UPM [INEI], PSU | Lo primero que se sorteó |
| unidad secundaria de muestreo | secondary sampling unit | USM [INEI], SSU | Lo que se sortea dentro de cada UPM |
| muestreo en dos etapas | two-stage sampling | bietápico [INEI] | Primero grupos, después personas |
| proporcional al tamaño | probability proportional to size | PPS | El grupo más grande tiene más probabilidad |
| correlación intraclase | intraclass correlation | ICC, intraconglomerado [BID] | Cuánto se parecen dos del mismo grupo |
| efecto de diseño | design effect | deff, efecto del diseño [CEPAL] | Cuántas veces cambia la varianza frente a una muestra simple |
| muestra compleja | complex survey sample | | Con estratos, conglomerados o pesos |
| falta de respuesta | nonresponse | no respuesta | Salió sorteado y no contestó |
| cobertura | coverage | | Qué parte de la población está en el marco |
| dominio | domain | subgrupo | Un grupo para el que quieres un resultado propio |

**El EDIS de la ENDES es el deft,** o sea la raíz del deff. La ficha de efecto de diseño ya lo explica.

## Pruebas
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| hipótesis nula | null hypothesis | $H_0$ | Lo que supones para ponerlo a prueba, casi siempre "no hay efecto" |
| valor p | p-value | | Probabilidad de algo así o más extremo, si la hipótesis nula fuera cierta |
| nivel de significancia | significance level | $\alpha$ | El corte que eliges antes de mirar |
| falsa alarma | type I error | error tipo I [BID], falso positivo | Anunciar un efecto que no existe |
| efecto perdido | type II error | error tipo II [BID], falso negativo | No anunciar uno que sí existe |
| poder | power | potencia [BID] | Probabilidad de detectar un efecto que existe |
| efecto mínimo detectable | minimum detectable effect | EMD [BID], MDE | El más chico que verías casi siempre |
| verosimilitud | likelihood | | Qué tan bien explica cada valor los datos que ya tienes |

## Evaluación de impacto
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| contrafactual | counterfactual | | Lo que habría pasado sin el programa |
| programa | treatment | tratamiento [BID], intervención | Lo que se evalúa |
| grupo de control | control group | grupo de comparación [BID] | "Control" si hubo sorteo; "comparación" si no |
| sortear el programa | random assignment | asignación aleatoria [BID] | Decide quién lo recibe |
| sortear la muestra | random sampling | muestreo aleatorio [BID] | Decide a quién estudias |
| sesgo de selección | selection bias | autoselección | Los grupos ya eran distintos. En encuestas: parte de la población no podía salir |
| efecto de ofrecer | intention to treat | intención de tratar, ITT [BID] | En todos los que tuvieron la oferta |
| efecto en los cumplidores | local average treatment effect | efecto promedio local, LATE [BID] | Solo en quienes participan porque se les ofreció |
| derrames | spillovers | desbordamiento [BID], externalidades | El programa también cambia a quien no lo recibió |
| casos perdidos | attrition | desgaste [BID], atrición | Estaban al inicio y no al final |
| emparejar | matching | pareamiento [BID], emparejamiento | Comparar a quienes se parecen en lo medido |
| diferencias en diferencias | difference in differences | doble resta, DiD | El cambio de unos menos el cambio de otros |
| regresión discontinua | regression discontinuity | RD, RDD | Comparar a quienes quedaron apenas a cada lado de un corte |
| validez externa | external validity | | Si el resultado serviría en otro lugar |

## Regresión y matrices
| En la app | En inglés | También se dice | En una frase |
|:--|:--|:--|:--|
| variable de control | control variable, covariate | covariable, regresor | Lo que mantienes igual al comparar |
| intercepto | intercept | ordenada en el origen, constante | La altura de la recta en $x=0$ |
| residuo | residual | | Lo que la recta no explicó de un caso, con tus datos |
| término de error | error term | $\varepsilon$ | Lo mismo en el modelo. No se ve |
| heterocedasticidad | heteroskedasticity | | No todos se dispersan igual alrededor de la recta |
| error robusto | robust standard error | error de sándwich | Error estándar que admite esa dispersión desigual |
| error agrupado | cluster-robust standard error | error por conglomerado | Admite además que los del mismo grupo se parezcan |
| valor propio | eigenvalue | valor característico [ISI], autovalor | Cuánto se estira una dirección que no gira |
| vector propio | eigenvector | autovector | Esa dirección |

## Letras que cambian de sentido
| Letra | Primero | Después |
|:-:|:--|:--|
| $S$, $s$, $\mathcal S$ | $S$ y $s$, desviaciones estándar | $\mathcal S$, la muestra. En `inclusion`, $s$ es una muestra posible |
| $Z_i$ | 1 si salió en la muestra | 1 si le tocó la oferta |
| $p$ | una proporción | el valor p; la parte que recibió |
| $\pi$ | probabilidad de inclusión | primera etapa en variables instrumentales |
| $\rho$ | correlación intraclase | forma reducida en variables instrumentales |
| $\beta$ | pendiente en una regresión | probabilidad de un efecto perdido |
| $\theta$ | el valor real | el ángulo entre dos flechas |

## Cómo se leen
$\mu$ "mu", $\sigma$ "sigma", $\theta$ "zeta" ("theta" en inglés), $\pi$ "pi", $\rho$ "ro", $\varphi$ "fi", $\hat\theta$ "zeta con sombrero", $\bar y$ "y barra", $\sum$ "suma", $E(\bar y)$ "esperanza de y barra".
