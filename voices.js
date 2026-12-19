// Original campus parody. Tap the lecturer to cycle through signature lines.
for(const t of [RU,EN]){
  const ru=t===RU
  t.voices=[
    {poke:[t.signature[0],t.hello[0],...(ru?['Ананас тоже уберите.','Я же вижу, кто пишет. Шрифт другой.']:['Take that pineapple away too.','Different font. I know who wrote that.'])],
     item:ru?['Миниатюрный учебник?','Кофе можно. Яблочки нельзя.','И где вы её нашли?','Ну раз деканат просит…']:['Tiny textbook?','Coffee yes. Apples no.','Where did you find that?','If the dean insists…']},
    {poke:[t.hello[1],t.signature[1],...(ru?['Я вообще ничего не нажимал.','Руки видите? А пароль нет.']:['I didn’t click anything.','Hands visible. Password hidden.'])],
     trick:ru?['У меня права администратора.','У меня ещё и ручка есть.']:['I’m the admin.','I have a pen too.'],
     ouch:ru?['А у меня на паре работало.','Всё. Ухожу в офлайн.','Меня заблокировали?!','Бэкап был на той же флешке.','Сервер прилёг.','Кто выдернул кабель?','Доступ запрещён. Даже мне.']:['It worked in class!','Going offline.','Am I locked out?!','The backup was on that same drive.','Server down.','Who pulled the cable?','Access denied. Even to me.'],
     item:ru?['Утечка данных!','Двухфакторный эспрессо.','Ручка с правами админа?','Доступ восстановлен.']:['Data leak!','Two-factor espresso.','An admin pen?','Access restored.']},
    {poke:[...t.oral,ru?'А если одно дерево в деканате?':'What about a tree in the dean’s office?'],
     trick:ru?['Сверимся с первоисточником.','Сейчас впишем вас в историю.']:['Let’s consult the source.','Time to make history.'],
     item:ru?['Это уже исторический документ.','За традиции!','Красным отмечаем границы.','Легенда возвращается.']:['A historical document!','To tradition!','Mark the borders in red.','The legend returns.']},
    {poke:[t.hello[3],...(ru?['В МФТИ уже решили.','Вакансия ещё открыта. Пока.','Докажите, что вы здесь.']:['MIPT solved it already.','The position is still open. For now.','Prove you’re here.'])],
     trick:ru?['Сверим с решением МФТИ.','Умножим на два. Без округления.']:['Let’s check MIPT’s solution.','Times two. No rounding.'],
     ouch:ru?['Вы это сами решили?','У вас есть резюме?','А вы точно из МИРЭА?','Неплохо. Но мел вы сломали.','Я такого не задавал!','Собеседование продолжается.','Так, отмените тот звонок.']:['You solved it yourself?','Have a CV?','You’re from MIREA, right?','Good. But you broke the chalk.','I never assigned this!','Interview still in progress.','Cancel that call.'],
     item:ru?['Это у вас резюме?','На работе кофе бесплатный.','А вот это уже конкуренция.','Второй тур собеседования.']:['Your CV?','Coffee is free at work.','Now we have competition.','Second interview.']}
  ]
}
