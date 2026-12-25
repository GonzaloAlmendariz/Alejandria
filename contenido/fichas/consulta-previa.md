---
en: prior consultation, free prior and informed consultation
simbolos: []
alias: [consulta previa, ley 29785, convenio 169, pueblos indígenas, consulta a pueblos originarios, acta de consulta, plan de consulta, prior consultation]
preguntas: ["¿Una encuesta reemplaza la consulta previa?", "¿Cuánto dura una consulta previa en el Perú?"]
respuesta: "Es el derecho de los pueblos indígenas a dialogar con el Estado antes de una medida que los afecte. Se hace con sus representantes, y ninguna encuesta la reemplaza."
formula: |
  $$\n{1}{60}+\n{2}{30}+\n{3}{30}\le120$$
  1 arriba | información, 60 días como máximo
  2 abajo | evaluación interna
  3 arriba | diálogo
  lee | los días de información, evaluación interna y diálogo tienen que entrar en ciento veinte.
figura: consulta-previa
confunde:
  - [encuesta-deliberativa, "**\"El 82 % de la comunidad está a favor, así que ya se consultó.\"** Es falso. Una encuesta suma opiniones de personas. La consulta es un diálogo entre un pueblo, con sus autoridades, y el Estado."]
---
## La idea
Una consultora trabaja en un proyecto que toca tierras de una comunidad indígena. Va a aplicar una encuesta. **Alguien puede llamarla "consulta", y no lo es.** Confundirlas trae un problema legal, y sobre todo un problema con la comunidad.

En el Perú la consulta previa está en la Ley 29785, de 2011, y su reglamento, el Decreto Supremo 001-2012-MC. Desarrollan el Convenio 169 de la OIT.

**La hace el Estado,** la entidad que va a aprobar la medida. No la hace la empresa ni la consultora. **Participan los pueblos,** por medio de sus organizaciones y con sus reglas. Tiene siete etapas:

1. Identificar la medida que se consulta.
1. Identificar a los pueblos.
1. **Publicidad:** se entregan la medida y el plan de consulta.
1. **Información:** de 30 a 60 días.
1. **Evaluación interna** del pueblo: hasta 30 días.
1. **Diálogo:** hasta 30 días, que se pueden ampliar si las dos partes acuerdan.
1. **Decisión** de la entidad, con sus razones.

De la publicidad al acta hay un máximo de 120 días calendario.

**Qué pasa al final.** Si hay acuerdo, obliga a los dos. Si no lo hay, la entidad puede aprobar la medida y tiene que garantizar los derechos colectivos del pueblo. El desacuerdo queda escrito en el acta.

**Lo que sí hace una encuesta:** describir hogares, ingresos o usos del agua, como información para el diálogo. Se pide permiso a la autoridad de la comunidad y se devuelven los resultados.

## Un ejemplo resuelto
Es un calendario inventado. La entidad planea 10 días de publicidad, 60 de información, 30 de evaluación interna y 30 de diálogo:
:::anota
$$\n{1}{10}+60+30+30=\n{2}{130}$$
1 abajo | la publicidad también cuenta
2 abajo | pasa de 120
:::
**No entra.** La información puede bajar a 50 días, que sigue entre 30 y 60. Queda en 120, justo.

**En la práctica se deja aire.** Hay lluvias, asambleas que se postergan y materiales que se traducen. Un calendario al límite termina cortando la evaluación interna, que es la parte que le toca al pueblo.

## Problemas
### Días que quedan
Una consulta usó 10 días en publicidad, 45 en información y 30 en evaluación interna. ¿Cuántos días quedan, como máximo, para el diálogo sin pasar de 120 en total?
:::respuesta 30
Correcto. Quedarían 35, y el diálogo tiene su propio tope de 30.
:::
:::si 35
Eso falta para 120. El diálogo solo, sin una ampliación acordada, tiene 30 como máximo.
:::
:::si 45
Olvidaste contar la publicidad, y además el diálogo tiene su tope.
:::
:::pista
Hay dos límites: el total y el de la etapa.
:::
:::solución
$120-85=35$. El tope de la etapa es 30, así que manda ese.
:::
### Encuesta en la comunidad
Una empresa contrata una encuesta. El 82 % de los hogares de una comunidad nativa dice estar a favor del proyecto. La empresa pide que el informe diga "la comunidad fue consultada". ¿Qué se responde?
:::opciones
- Que se describe lo que respondieron los hogares y no se usa la palabra "consultada" :: Correcto. La consulta la hace el Estado con las organizaciones del pueblo.
- Que se puede decir, porque 82 % es una mayoría clara :: El porcentaje no cambia quién convoca ni con quién se dialoga.
- Que falta llegar a 100 % :: Tampoco con 100 %. No es un asunto de cuántos.
:::
:::pista
¿Quién hace la consulta y con quién?
:::
:::solución
La primera. El informe explica qué fue la encuesta, quién la pagó y qué permiso dio la comunidad.
:::
### Sin acuerdo
Termina el diálogo sin acuerdo. ¿Qué puede hacer la entidad, según la norma?
:::opciones
- Aprobar la medida, explicar por qué y garantizar los derechos colectivos :: Correcto. El desacuerdo queda en el acta.
- Nada: sin acuerdo el proyecto se cancela :: La norma peruana no lo dice así. Busca el acuerdo y deja la decisión en la entidad.
- Someterlo a una votación de la comunidad :: La consulta es un diálogo. No termina en una votación organizada por el Estado.
:::
:::pista
¿Quién decide en la última etapa?
:::
:::solución
La primera. Hay casos, como el traslado de un pueblo, en que otras normas piden su consentimiento. Eso lo revisa un abogado.
:::

## Cuándo no vale
- **Como asesoría legal.** Esto resume la ley y su reglamento de 2012. Antes de usarlo se revisa si cambiaron y qué dicen los tribunales.
- **Población no indígena.** Tiene otras formas de participar, como los talleres de un estudio ambiental.
- **Saber qué opina cada persona.** La posición del pueblo sale de su evaluación interna, y dentro puede haber desacuerdos. Una encuesta los muestra, y conviene cuidar qué se publica.

## En R
```r
etapas <- c(publicidad = 10, informacion = 60, evaluacion = 30, dialogo = 30)
sum(etapas) <= 120                    # FALSE
etapas["informacion"] <- 50
sum(etapas) <= 120                    # TRUE
min(120 - (10 + 45 + 30), 30)         # 30
```

## Para el informe
:::anota
"{1:Se encuestó a 120 hogares con permiso de la asamblea comunal}. {2:La encuesta no forma parte ni reemplaza la consulta previa}, {3:que corresponde a la entidad del Estado}."
1 arriba | qué se hizo y con qué permiso
2 abajo | dicho con todas sus letras
3 abajo | a quién le toca
:::

## Dónde leerlo
- <a href="https://www.congreso.gob.pe/Docs/DGP/DIDP/files/ds_001-2012-mc.pdf" target="_blank" rel="noreferrer">Decreto Supremo 001-2012-MC</a>, abierto. Los plazos están en los artículos 17 a 24.
- <a href="https://centroderecursos.cultura.pe/sites/default/files/rb/pdf/21_CARTILLA%20EL%20PROCESO%20DE%20CONSULTA%20PREVIA.pdf" target="_blank" rel="noreferrer">Ministerio de Cultura, cartilla del proceso</a>, abierta. Las siete etapas en lenguaje sencillo.
