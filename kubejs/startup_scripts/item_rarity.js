// 아이템 정의
ItemEvents.modification(event => {
  event.modify('kubejs:transcendent_engineering_part', item => {
    item.rarity = 'Cosmic'
  })
  event.modify('kubejs:rap_ball_oil', item => {
    item.rarity = 'Rare'
  })
  event.modify('kubejs:rap_ball_dt', item => {
    item.rarity = 'Epic'
  })
  event.modify('kubejs:rap_ball_es', item => {
    item.rarity = 'Uncommon'
  })
});