// 아이템 정의
StartupEvents.registry('item', event => {
  event.create('rap_ball_dt')
    .tooltip(Text.translatable('item.kubejs.rap_ball_dt.tooltip'))
    .maxStackSize(64)
});