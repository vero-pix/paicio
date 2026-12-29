# PAICIO — Estado actual

**Producción:** https://paicio.economics.cl ✅

## Fases completadas

| Fase | Feature | Estado |
|------|---------|--------|
| Fase 0 | Score icons accesibles (✓/~/✗) + font bump + "referencia" | ✅ Prod |
| Fase 1 | Intro carrusel 3 pasos + briefing saltable + celda compacta | ✅ Prod |
| Fase 2 | GameProgress simplificado + jerarquía HyperInflation + advisor toast + badge usos | ✅ Prod |
| Fase 3 | Badge "En construcción" Chile/El Norte + orden de líneas | ✅ Prod |
| Fase 4.1 | SequenceChoice con feedback causal por paso | ✅ Prod |
| Fase 4.2 | ConceptCheck (MCQ post-game) | ✅ Prod |
| Fase 4.3 | EducationalTooltip auto-show primera vez | ✅ Prod |
| Fase 4.4 | CausalChain (animación imprimir→inflación→protesta) | ✅ Prod |
| Fase 6 | Reputación cross-episodio (barra + %) | ✅ Prod |
| Fase 7.1 | Delta indicators (+N/-N) en reputación | ✅ Prod |
| Fase 7.2 | Logros (5 logros con toast notification) | ✅ Prod |
| Fase 8 (v0.41.1) | Auditoría UX: desenlace usa el resultado real y las dimensiones de cada episodio; Ep13 ganable; Ep9 rebalanceado; medidores reales en Ep11/Ep12; estrellas y progreso en el mapa; tooltips ya NO se auto-abren (reemplaza Fase 4.3); objetivo visible en partida | ✅ Prod |
| Fase 9 | Seguridad del buzón (clave solo por header, comparación en tiempo constante, errores sin detalle interno, lista blanca de episodio) + dependencias sin alertas | ✅ Prod |

## Archivos nuevos
- `src/components/ConceptCheck.jsx`
- `src/components/CausalChain.jsx`
- `src/components/AchievementToast.jsx`
- `src/hooks/useAchievements.js`

## Notas
- `HyperInflation.jsx` (Fase 2) y `CausalChain.jsx` (Fase 4.4) quedaron sin uso desde que Ep1 pasó a `pressYourLuck`; siguen en el repo como código muerto.

## Pendiente (de la auditoría del 29-12-2026)
- Conceptos educativos faltantes en `concepts.js` y ConceptCheck para los episodios que no lo tienen.
- Ep8 (alfileres) no se puede perder; Ep9 se gana repitiendo una acción.
- Retratos propios para Ep6, Ep7, Ep13, Ep14.
- Pruebas automáticas (no hay), code-splitting y peso del audio.
