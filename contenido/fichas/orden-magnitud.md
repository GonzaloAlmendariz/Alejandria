---
en: Fermi estimation, sanity check
simbolos: []
alias: [estimación de Fermi, Fermi, orden de magnitud, sanity check, cálculo rápido, comprobar una cifra del periódico, cálculo aproximado, cuenta de servilleta]
preguntas: ["¿Tiene sentido esta cifra?", "¿Cómo estimo algo sin datos?"]
respuesta: "Una cifra enorme se vuelve juzgable cuando se divide por persona y por día. Y casi cualquier cantidad se puede estimar multiplicando tres o cuatro cosas que sí conoces."
formula: |
  $$\frac{\n{1}{9\,000\,000\,000}}{\n{2}{30\,000\,000}\cdot365}=\n{3}{0.82}$$
  1 arriba | kilos de pan al año, según la noticia
  2 abajo | habitantes
  3 arriba | kilos por persona, cada día
  lee | nueve mil millones entre treinta millones por trescientos sesenta y cinco, cero punto ochenta y dos.
confunde:
  - [punto-equilibrio, "Busca el valor que cambia una decisión. Aquí solo se quiere saber si una cifra es creíble."]
  - [cuentas-imposibles, "Prueba que una cifra no puede existir. Aquí se muestra que es muy poco probable."]
---
## La idea
Nadie sabe si 9 millones de toneladas es mucho. Todos saben si 800 gramos de pan al día es mucho. **Casi toda revisión consiste en llevar la cifra a una escala que se conoce:** por persona, por día, por hogar, por entrevistadora.

**Para estimar algo que no se sabe,** se parte en pedazos que sí:
1. Se escribe la cantidad como una multiplicación de tres o cuatro cosas.
1. Se pone a cada una un valor redondo, sin buscarlo.
1. Se multiplica.
1. Se da con un rango: "entre 300 y 3000".

**No se busca acertar, se busca saber cuántos ceros tiene.** Con eso alcanza para rechazar un presupuesto mal hecho, encontrar un error de unidades o notar que se confundieron miles con millones.

**Los errores se compensan en parte.** Si un pedazo quedó alto y otro bajo, el producto se corrige solo. Por eso conviene partir en varios pedazos y no adivinar de golpe.

## Un ejemplo resuelto
**Una noticia.** "En el país se botan 9 millones de toneladas de pan al año". El país tiene 30 millones de habitantes. Es un ejemplo inventado.

:::anota
$$\frac{\n{1}{9\,000\,000\;\text{t}}}{30\,000\,000}=\n{2}{300\;\text{kg}}$$
1 arriba | cada tonelada tiene 1000 kilos
2 arriba | por persona, en un año
:::

Son 0.82 kilos al día, solo de lo que se bota. Cada persona tiraría unos 25 panes diarios. La cifra tiene un error de unidades o cuenta otra cosa.

**Una estimación.** ¿Cuántas panaderías hay en una ciudad de un millón de personas? Dos panes por persona son 2 millones al día. Una panadería hace unos 2000. Salen 1000 panaderías. Pueden ser 400 o 2500. No son 50 ni 20 000, y con eso ya se puede pensar en una muestra.

## Problemas
### Un programa por hogar
Un programa informa que repartió 60 millones de soles en un año entre 2 millones de hogares. ¿Cuántos soles recibió cada hogar al mes, en promedio?
:::respuesta 2.5 0.02
Correcto.
:::
:::si 30
Eso es al año. Falta dividir entre 12.
:::
:::si 5
Ese es el total mensual en millones de soles, no lo de cada hogar.
:::
:::pista
Primero por hogar, después por mes.
:::
:::solución
$60/2=30$ soles al año, 2.50 al mes. Una cifra de 60 millones suena grande y no paga dos pasajes.
:::
### Días de campo
Hay que hacer 1200 entrevistas con 10 entrevistadoras, y cada una completa 8 al día. ¿Cuántos días de campo son?
:::respuesta 15
Correcto.
:::
:::si 150
Esos son los días de trabajo de una sola persona.
:::
:::si 120
Esas son las entrevistas por entrevistadora. Falta dividir entre 8.
:::
:::pista
Entre todas hacen 80 al día.
:::
:::solución
$1200/80=15$ días. Si el cronograma dice 5, faltan entrevistadoras o sobra optimismo.
:::
### Una denuncia cada tres minutos
Un diario dice: "Hay una denuncia cada 3 minutos, más de 2 millones al año". ¿Es coherente?
:::opciones
- No, cada 3 minutos son unas 175 000 al año :: Correcto. Una de las dos cifras tiene un error de diez veces o más.
- Sí, 3 minutos es muy seguido :: Se siente así. Hay que hacer la cuenta.
- No se puede saber sin los datos oficiales :: Las dos cifras están en la misma frase y se contradicen.
:::
:::pista
¿Cuántas veces entran 3 minutos en una hora? ¿Y en un año?
:::
:::solución
Son 20 por hora, 480 al día y 175 200 al año. Para llegar a 2 millones haría falta una cada 16 segundos.
:::

## Cuándo no vale
- **Para una decisión que depende de un 10 %,** no alcanza. Se necesita el dato.
- **Si los pedazos se equivocan hacia el mismo lado,** como cuando todos son optimistas, los errores no se compensan.
- **Una cifra creíble puede ser falsa.** La prueba descarta absurdos, no confirma.
- **Cuidado con el promedio** si casi todo se concentra en unos pocos: el gasto por habitante no describe a nadie.

## En R
```r
9e6 * 1000 / 30e6 / 365                              # 0.82 kilos al día
1e6 * 2 / 2000                                       # 1000 panaderías
365 * 24 * 60 / 3                                    # 175200 denuncias
365 * 24 * 3600 / 2e6                                # una cada 15.8 segundos
```

## Para el informe
"Los 60 millones de soles equivalen a 2.50 soles al mes por hogar. Con ese monto no se esperaba un cambio en el consumo."

## Dónde leerlo
El curso <a href="https://sensibility.berkeley.edu/index.php/8.2_Fermi_Problems" target="_blank" rel="noreferrer">Sense and Sensibility and Science</a>, de Berkeley, enseña a partir una cantidad en pedazos y a poner un rango. En inglés.
