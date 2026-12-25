---
en: access to justice, dispute resolution, legal needs survey
simbolos: []
alias: [acceso a la justicia, necesidades jurídicas, resolución de conflictos, conflicto con un vecino, denuncia civil, access to justice, legal needs]
preguntas: ["¿Cuánta gente con un problema legal busca ayuda?", "¿Quien no buscó ayuda porque no quiso cuenta?"]
respuesta: "Es la parte de quienes tuvieron un conflicto en dos años y acudieron a alguien para resolverlo. Quien no lo necesitó no cuenta, y quien no pudo, sí."
formula: |
  $$J=\frac{\n{1}{a}}{\n{2}{c}-\n{3}{v}}$$
  1 arriba | acudieron a alguien
  2 abajo | tuvieron un conflicto
  3 abajo | no acudieron porque no hacía falta
  lee | el acceso son los que acudieron, entre los que tuvieron un conflicto menos los que no lo necesitaron.
figura: acceso-justicia
confunde:
  - [soborno, "**\"Solo el 11 % de la gente fue a un juzgado: la justicia no llega.\"** Es falso como conclusión: la mayoría no tuvo ningún conflicto. En la otra ficha se divide entre quienes trataron con un funcionario. Aquí, entre quienes tuvieron un conflicto y necesitaban a alguien."]
---
## La idea
Los juzgados saben cuántos casos reciben. **No saben cuántos problemas nunca llegaron.** Para eso se encuesta, y se pregunta por el problema sin llamarlo legal:

1. **"En los últimos dos años, ¿tuvo un conflicto por...?"** Se lee una lista: la vivienda, un vecino, el trabajo, una deuda, la familia, una compra. Mucha gente no sabe que su problema tiene solución legal, y no lo contaría si le preguntan por "problemas legales".
1. **"¿A quién acudió?"** Cuentan las vías formales, como un juzgado o una conciliación, y las informales, como una autoridad comunal o un líder religioso.
1. **"¿Por qué no acudió a nadie?"** Aquí está lo importante.

**Hay dos clases de "no acudí":**
- **No hizo falta.** Se arregló conversando o no valía la pena.
- **No pudo.** Era caro, quedaba lejos, no sabía a dónde ir o no confiaba.

El indicador de Naciones Unidas saca a los primeros y **deja a los segundos.** Son la falta de acceso.

## Un ejemplo resuelto
Son datos inventados, de 1000 entrevistas:

| | Personas |
|---|--:|
| Tuvieron un conflicto en dos años | 250 |
| Acudieron a alguien | 110 |
| No acudieron: no hizo falta | 40 |
| No acudieron: no pudieron | 100 |

:::anota
$$\frac{\n{1}{110}}{\n{2}{250-40}}=52.4\,\%$$
1 arriba | acudieron
2 abajo | los que necesitaban a alguien
:::
**Casi la mitad de quienes lo necesitaban no llegó a nadie.**

**Sin separar los motivos** daría 44 %, y mezclaría a quien lo arregló con un café con quien no tenía pasaje.

**Acudir no es resolver.** Se pregunta también si el conflicto terminó, cuánto tardó y si le pareció justo.

## Problemas
### Acceso en una región
De 300 personas con un conflicto, 120 acudieron a alguien. De las demás, 60 no lo necesitaron. ¿Cuál es el acceso?
:::respuesta 50
Correcto.
:::
:::si 40
Dejaste dentro a quienes no lo necesitaron.
:::
:::si 66.7
Quitaste también a los que no pudieron. Son justo los que hay que contar.
:::
:::pista
$120/(300-60)$.
:::
:::solución
$$\frac{120}{240}=50\,\%$$
:::
### Personas sin acceso
En una provincia hay 80 000 adultos. El 25 % tuvo un conflicto y, de ellos, el 40 % no pudo acudir a nadie. ¿Cuántos adultos son?
:::respuesta 8000
Correcto.
:::
:::si 32000
Aplicaste el 40 % a todos. Es de los que tuvieron un conflicto.
:::
:::si 20000
Esos son los que tuvieron un conflicto.
:::
:::pista
$80\,000\cdot0.25\cdot0.40$.
:::
:::solución
$$20\,000\cdot0.40=8000$$
:::
### El motivo que se elige
Una mujer no reclamó la pensión de sus hijos. Marca "preferí no hacer problemas" y también "no sabía a dónde ir". ¿Dónde se cuenta?
:::opciones
- Entre quienes no pudieron: marcó al menos una barrera :: Correcto. La regla del indicador saca solo a quien no nombra ninguna.
- Entre quienes no quisieron, porque lo dijo primero :: "No hacer problemas" muchas veces es la manera amable de contar una barrera.
- Fuera de la encuesta, por contradecirse :: No se contradice. Las dos cosas pasan juntas.
:::
:::pista
¿Nombró una barrera?
:::
:::solución
La primera. Por eso se permite marcar varios motivos.
:::

## Cuándo no vale
- **Varios conflictos por persona.** Se elige uno por sorteo. Si se pregunta por el más grave, salen más juzgados y menos arreglos.
- **Conflictos que siguen abiertos.** Quien lo tuvo hace un mes puede acudir después.
- **Violencia.** Tiene otra encuesta y otros cuidados: [[violencia-encuesta|encuestas sobre violencia]].
- **Listas copiadas.** En una comunidad el conflicto puede ser por el agua o los pastos. La lista se arma con entrevistas.

## En R
```r
conflicto <- 250; acudio <- 110; no_hizo_falta <- 40
round(100 * c(acudio / (conflicto - no_hizo_falta), acudio / conflicto), 1)      # 52.4 44.0
80000 * 0.25 * 0.40                                                              # 8000
```

## Para el informe
:::anota
"{1:Una de cada cuatro personas tuvo un conflicto en los últimos dos años}. {2:De quienes necesitaban ayuda, 52 % acudió a alguien}. {3:La barrera más nombrada fue el costo}."
1 arriba | cuántos conflictos hay
2 abajo | el acceso
3 abajo | por dónde empezar
:::

## Dónde leerlo
- <a href="https://www.undp.org/sites/g/files/zskgke326/files/2023-06/en_technical_guidance_-_indicator_16.3.3_-_undp_unodc_oecd.pdf" target="_blank" rel="noreferrer">PNUD, UNODC y OCDE, guía del indicador 16.3.3</a>, abierto, en inglés. El cuestionario corto y la regla para separar los motivos.
