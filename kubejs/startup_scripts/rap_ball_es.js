// 아이템 정의
StartupEvents.registry('item', event => {
  event.create('rap_ball_es')
    .tooltip(Text.translatable('item.kubejs.rap_ball_es.tooltip'))
    .maxStackSize(64)
});