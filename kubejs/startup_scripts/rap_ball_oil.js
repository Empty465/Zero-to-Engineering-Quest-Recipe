// 아이템 정의
StartupEvents.registry('item', event => {
  event.create('rap_ball_oil')
    .tooltip(Text.translatable('item.kubejs.rap_ball_oil.tooltip'))
    .maxStackSize(64)
});