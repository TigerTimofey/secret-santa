// Translations: ru (default), et, en.
const I18N = {
  ru: {
    infoBudget: 'Бюджет', infoWhen: 'Когда дарим', infoWhere: 'Где',
    wishFrom: '{name} пишет своему Санте:',
    noWish: 'Пока без пожеланий',
    myWishTitle: 'Твоё пожелание своему Санте',
    myWishHint: 'Анонимно. Увидит только тот, кто дарит подарок тебе.',
    wishPlaceholder: 'Например: люблю чай, только не свечи',
    wishSave: 'Сохранить', wishSaved: 'Сохранено',
    giftReady: 'Я уже купил(а) подарок',
    readyProgress: 'Подарки готовы: {n} из {total}',
    allReady: 'Все подарки готовы!',
    revealTitle: 'Кто чей Санта', revealGives: 'дарит',
    revealNext: 'Дальше', revealPrev: 'Назад', revealAll: 'Показать всех', revealHint: 'Пробел или стрелка — следующий',
    exclusionsTitle: 'Не дарят друг другу',
    exclusionsHint: 'По паре на строку, например супруги: Мама + Папа',
    exclusionsPlaceholder: 'Мама + Папа',
    settingsTitle: 'Бюджет и праздник',
    settingsHint: 'Видно всем на главной странице. Пары при этом не меняются.',
    budgetLabel: 'Бюджет', budgetPlaceholder: 'до 30 €',
    dateLabel: 'Дата и время', placeLabel: 'Место', placePlaceholder: 'у бабушки',
    settingsSave: 'Сохранить', settingsSaved: 'Сохранено',
    revealCardTitle: 'Раскрытие на празднике',
    revealCardHint: 'После раскрытия на главной странице все увидят, кто чей Санта. Удобно вывести на телевизор.',
    revealBtn: 'Раскрыть всем', hideBtn: 'Скрыть снова', revealedNow: 'Сейчас раскрыто',
    confirmReveal: 'Раскрыть, кто чей Санта? Это увидят все на сайте.',
    readyPill: 'подарок готов',
    'err.bad_exclusion': 'В исключениях есть имя, которого нет в списке участников',
    'err.impossible': 'С такими исключениями пары составить нельзя',
    'err.not_yours': 'Нет доступа к этому имени',
    tapGift: 'Нажми на подарок',
    quips: [
      '{name} уже ждёт. А подарок где?',
      'Подумай, о чём {name} мечтает весь год',
      'Держи лицо — {name} может что-то заподозрить',
      'Дней до Нового года: {days}. {name} считает каждый',
      'Упаковка — половина успеха. Вторая половина — не забыть подарок дома',
      'Чек сохрани. На всякий случай',
      'Если {name} спросит — ты ничего не знаешь',
      'Санта уже записал: {name} — на тебе',
      'Магазины закрываются, а {name} всё ещё без подарка',
      'Подумай, чего {name} давно хочет',
      'Эльфы шепчут: начни сегодня, а не 31 декабря',
      'Ты справишься. Наверное.',
    ],
    countdownTitle: 'До Нового года осталось',
    cdDays: 'дней', cdHours: 'часов', cdMinutes: 'минут', cdSeconds: 'секунд',
    happyNY: 'С Новым годом!',
    progress: 'Уже вытянули: {n} из {total}',
    allDrawn: 'Все вытянули! Осталось купить подарки',
    year: 'Новый год {y}',
    footer: 'С наступающим!',
    'index.title': 'Тайный Санта',
    'index.lead': 'Узнай, кому ты даришь подарок в этом году',
    loading: 'Достаём игрушки с антресолей…',
    emptyTitle: 'Жеребьёвка ещё не началась',
    emptyText: 'Организатор пока не добавил участников. Загляни чуть позже!',
    whoTitle: 'Кто ты?',
    whoHint: 'Найди своё имя в списке',
    alreadyDrawn: 'уже участвует',
    hello: 'Привет, {name}!',
    drawHint: 'Нажми на кнопку — и судьба выберет, кого ты порадуешь подарком',
    drawBtn: 'Кому я дарю подарок?',
    notMe: 'Это не я — выбрать другое имя',
    resultLabel: '{name}, ты даришь подарок',
    secret: 'Тссс… это секрет. Никому не рассказывай!',

    'admin.title': 'Тайный Санта — организатор',
    'admin.eyebrow': 'Для организатора',
    'admin.h1': 'Мастерская',
    'admin.lead': 'Список участников и ход жеребьёвки',
    signIn: 'Вход',
    signInHint: 'Введите пароль организатора',
    password: 'Пароль',
    signInBtn: 'Войти',
    participants: 'Участники',
    participantsHint: 'По одному имени на строку. На эстонском и английском имена пишутся латиницей автоматически. Своё написание можно задать так: Женя | Zhenja | Zhenya (рус | эст | англ). Сохранение заново перемешивает пары и сбрасывает все результаты.',
    namesPlaceholder: 'Мама\nПапа\nБабушка\nДедушка',
    save: 'Сохранить и перемешать',
    whoDrawn: 'Кто уже вытянул',
    whoDrawnHint: 'Кто кому дарит, здесь не видно — чтобы сюрприз остался и для вас. «Сбросить» освобождает имя, если человек сменил телефон.',
    copy: 'Скопировать ссылку для семьи',
    copied: 'Скопировано',
    linkPrompt: 'Ссылка для семьи:',
    reshuffle: 'Перемешать заново',
    signOut: 'Выйти',
    drawn: 'вытянул(а)',
    waiting: 'ждём',
    reset: 'Сбросить',
    confirmRelease: 'Освободить имя «{name}»? Человек сможет снова открыть свой результат (пара не меняется).',
    confirmSaveDrawn: 'Кто-то уже вытянул результат. Сохранение перемешает все пары заново. Продолжить?',
    saved: 'Готово! Пары перемешаны',
    confirmReshuffle: 'Перемешать все пары заново? Все уже вытянутые результаты сбросятся.',
    reshuffled: 'Пары перемешаны заново',

    'err.generic': 'Что-то пошло не так',
    'err.no_admin_password': 'Задайте ADMIN_PASSWORD в настройках Vercel',
    'err.wrong_password': 'Неверный пароль',
    'err.min_participants': 'Нужно минимум 3 участника',
    'err.add_names_first': 'Сначала добавьте имена',
    'err.bad_request': 'Некорректный запрос',
    'err.not_started': 'Жеребьёвка ещё не началась',
    'err.restarted': 'Жеребьёвку перезапустили — обновите страницу',
    'err.unknown_name': 'Такого имени нет в списке',
    'err.taken': 'Это имя уже участвовало в жеребьёвке на другом устройстве',
    'err.db_not_connected': 'База данных не подключена',
  },

  et: {
    infoBudget: 'Eelarve', infoWhen: 'Millal kingime', infoWhere: 'Kus',
    wishFrom: '{name} kirjutab oma jõuluvanale:',
    noWish: 'Soove veel pole',
    myWishTitle: 'Sinu soov oma jõuluvanale',
    myWishHint: 'Anonüümne. Näeb ainult see, kes sulle kingituse teeb.',
    wishPlaceholder: 'Näiteks: armastan teed, ainult mitte küünlaid',
    wishSave: 'Salvesta', wishSaved: 'Salvestatud',
    giftReady: 'Olen kingituse juba ostnud',
    readyProgress: 'Kingid valmis: {n} / {total}',
    allReady: 'Kõik kingid on valmis!',
    revealTitle: 'Kes on kelle jõuluvana', revealGives: 'kingib',
    revealNext: 'Edasi', revealPrev: 'Tagasi', revealAll: 'Näita kõiki', revealHint: 'Tühik või nool — järgmine',
    exclusionsTitle: 'Ei kingi teineteisele',
    exclusionsHint: 'Üks paar rea kohta, näiteks abikaasad: Ema + Isa',
    exclusionsPlaceholder: 'Ema + Isa',
    settingsTitle: 'Eelarve ja pidu',
    settingsHint: 'Kõigile nähtav avalehel. Paarid seejuures ei muutu.',
    budgetLabel: 'Eelarve', budgetPlaceholder: 'kuni 30 €',
    dateLabel: 'Kuupäev ja kellaaeg', placeLabel: 'Koht', placePlaceholder: 'vanaema juures',
    settingsSave: 'Salvesta', settingsSaved: 'Salvestatud',
    revealCardTitle: 'Avalikustamine peol',
    revealCardHint: 'Pärast avalikustamist näevad kõik avalehel, kes on kelle jõuluvana. Mugav näidata teleris.',
    revealBtn: 'Avalikusta kõigile', hideBtn: 'Peida uuesti', revealedNow: 'Praegu avalikustatud',
    confirmReveal: 'Kas avalikustada, kes on kelle jõuluvana? Seda näevad kõik.',
    readyPill: 'kingitus valmis',
    'err.bad_exclusion': 'Eranditest leiti nimi, mida osalejate seas pole',
    'err.impossible': 'Selliste eranditega ei saa paare moodustada',
    'err.not_yours': 'Sellele nimele pole ligipääsu',
    tapGift: 'Vajuta kingitusele',
    quips: [
      '{name} juba ootab. Aga kus kingitus on?',
      'Mõtle, millest {name} terve aasta unistab',
      'Hoia näoilme — {name} võib midagi kahtlustada',
      'Uue aastani on {days} päeva. {name} loeb neist igaüht',
      'Pakend on pool edust. Teine pool on kingitust mitte koju unustada',
      'Hoia tšekk alles. Igaks juhuks',
      'Kui {name} küsib — sa ei tea midagi',
      'Jõuluvana pani kirja: {name} on sinu hooles',
      'Poed sulguvad, aga {name} on ikka veel kingituseta',
      'Mõtle, mida {name} juba ammu tahab',
      'Päkapikud sosistavad: alusta täna, mitte 31. detsembril',
      'Sa saad hakkama. Vist.',
    ],
    countdownTitle: 'Uue aastani on jäänud',
    cdDays: 'päeva', cdHours: 'tundi', cdMinutes: 'minutit', cdSeconds: 'sekundit',
    happyNY: 'Head uut aastat!',
    progress: 'Juba loosinud: {n} / {total}',
    allDrawn: 'Kõik on loosinud! Jääb vaid kingid osta',
    year: 'Uusaasta {y}',
    footer: 'Head uut aastat!',
    'index.title': 'Salajane jõuluvana',
    'index.lead': 'Saa teada, kellele sa sel aastal kingituse teed',
    loading: 'Võtame jõuluehteid kapist välja…',
    emptyTitle: 'Loosimine pole veel alanud',
    emptyText: 'Korraldaja pole veel osalejaid lisanud. Vaata veidi hiljem uuesti!',
    whoTitle: 'Kes sa oled?',
    whoHint: 'Leia oma nimi nimekirjast',
    alreadyDrawn: 'juba loosinud',
    hello: 'Tere, {name}!',
    drawHint: 'Vajuta nuppu ja saatus valib, keda sa kingitusega rõõmustad',
    drawBtn: 'Kellele ma kingituse teen?',
    notMe: 'See pole mina — vali teine nimi',
    resultLabel: '{name}, sa teed kingituse',
    secret: 'Tssss… see on saladus. Ära räägi kellelegi!',

    'admin.title': 'Salajane jõuluvana — korraldaja',
    'admin.eyebrow': 'Korraldajale',
    'admin.h1': 'Töökoda',
    'admin.lead': 'Osalejad ja loosimise käik',
    signIn: 'Sisselogimine',
    signInHint: 'Sisesta korraldaja parool',
    password: 'Parool',
    signInBtn: 'Logi sisse',
    participants: 'Osalejad',
    participantsHint: 'Üks nimi rea kohta. Eesti ja inglise keeles kirjutatakse nimed automaatselt ladina tähtedega. Oma kirjapildi saab määrata nii: Женя | Zhenja | Zhenya (vene | eesti | inglise). Salvestamine segab kõik paarid uuesti ja tühistab kõik tulemused.',
    namesPlaceholder: 'Ema\nIsa\nVanaema\nVanaisa',
    save: 'Salvesta ja sega',
    whoDrawn: 'Kes on juba loosinud',
    whoDrawnHint: 'Siin pole näha, kes kellele kingib — nii jääb üllatus ka sinule. „Lähtesta“ vabastab nime, kui keegi vahetas telefoni.',
    copy: 'Kopeeri link perele',
    copied: 'Kopeeritud',
    linkPrompt: 'Link perele:',
    reshuffle: 'Sega uuesti',
    signOut: 'Logi välja',
    drawn: 'loosinud',
    waiting: 'ootame',
    reset: 'Lähtesta',
    confirmRelease: 'Vabastada nimi „{name}“? Inimene saab oma tulemuse uuesti avada (paar ei muutu).',
    confirmSaveDrawn: 'Keegi on juba loosinud. Salvestamine segab kõik paarid uuesti. Kas jätkata?',
    saved: 'Valmis! Paarid on segatud',
    confirmReshuffle: 'Kas segada kõik paarid uuesti? Kõik senised tulemused tühistatakse.',
    reshuffled: 'Paarid on uuesti segatud',

    'err.generic': 'Midagi läks valesti',
    'err.no_admin_password': 'Määra ADMIN_PASSWORD Verceli seadetes',
    'err.wrong_password': 'Vale parool',
    'err.min_participants': 'Vaja on vähemalt 3 osalejat',
    'err.add_names_first': 'Lisa kõigepealt nimed',
    'err.bad_request': 'Vigane päring',
    'err.not_started': 'Loosimine pole veel alanud',
    'err.restarted': 'Loosimine algas uuesti — laadi leht uuesti',
    'err.unknown_name': 'Sellist nime pole nimekirjas',
    'err.taken': 'Selle nimega on juba teises seadmes loositud',
    'err.db_not_connected': 'Andmebaas pole ühendatud',
  },

  en: {
    infoBudget: 'Budget', infoWhen: 'Gift exchange', infoWhere: 'Where',
    wishFrom: '{name} writes to their Santa:',
    noWish: 'No wishes yet',
    myWishTitle: 'Your wish for your Santa',
    myWishHint: 'Anonymous. Only the person giving you a gift will see it.',
    wishPlaceholder: 'For example: I love tea, just no candles',
    wishSave: 'Save', wishSaved: 'Saved',
    giftReady: 'I’ve already bought the gift',
    readyProgress: 'Gifts ready: {n} of {total}',
    allReady: 'All gifts are ready!',
    revealTitle: 'Who was whose Santa', revealGives: 'gives to',
    revealNext: 'Next', revealPrev: 'Back', revealAll: 'Show all', revealHint: 'Space or arrow — next',
    exclusionsTitle: 'Don’t draw each other',
    exclusionsHint: 'One pair per line, e.g. couples: Mom + Dad',
    exclusionsPlaceholder: 'Mom + Dad',
    settingsTitle: 'Budget and party',
    settingsHint: 'Shown to everyone on the main page. Pairs don’t change.',
    budgetLabel: 'Budget', budgetPlaceholder: 'up to €30',
    dateLabel: 'Date and time', placeLabel: 'Place', placePlaceholder: 'at Grandma’s',
    settingsSave: 'Save', settingsSaved: 'Saved',
    revealCardTitle: 'Reveal at the party',
    revealCardHint: 'After the reveal, everyone sees on the main page who was whose Santa. Handy on a TV.',
    revealBtn: 'Reveal to everyone', hideBtn: 'Hide again', revealedNow: 'Revealed now',
    confirmReveal: 'Reveal who was whose Santa? Everyone on the site will see it.',
    readyPill: 'gift ready',
    'err.bad_exclusion': 'An exclusion uses a name that is not in the list',
    'err.impossible': 'Pairs can’t be made with these exclusions',
    'err.not_yours': 'No access to this name',
    tapGift: 'Tap the gift',
    quips: [
      '{name} is already waiting. So where’s the gift?',
      'Think about what {name} has been dreaming of all year',
      'Keep a straight face — {name} might suspect something',
      '{days} days until New Year. {name} is counting every one',
      'Wrapping is half the battle. The other half is not leaving the gift at home',
      'Keep the receipt. Just in case',
      'If {name} asks — you know nothing',
      'Santa has noted it: {name} is on you',
      'The shops are closing, and {name} still has no gift',
      'Think about what {name} has wanted for ages',
      'The elves whisper: start today, not on December 31st',
      'You’ve got this. Probably.',
    ],
    countdownTitle: 'Time left until New Year',
    cdDays: 'days', cdHours: 'hours', cdMinutes: 'minutes', cdSeconds: 'seconds',
    happyNY: 'Happy New Year!',
    progress: 'Already drawn: {n} of {total}',
    allDrawn: 'Everyone has drawn! Time to buy the gifts',
    year: 'New Year {y}',
    footer: 'Happy New Year!',
    'index.title': 'Secret Santa',
    'index.lead': 'Find out who you’re giving a gift to this year',
    loading: 'Unpacking the ornaments…',
    emptyTitle: 'The draw hasn’t started yet',
    emptyText: 'The organizer hasn’t added participants yet. Check back a bit later!',
    whoTitle: 'Who are you?',
    whoHint: 'Find your name on the list',
    alreadyDrawn: 'already drawn',
    hello: 'Hi, {name}!',
    drawHint: 'Press the button and fate will choose who gets your gift',
    drawBtn: 'Who do I give a gift to?',
    notMe: 'That’s not me — pick another name',
    resultLabel: '{name}, you’re giving a gift to',
    secret: 'Shhh… it’s a secret. Don’t tell anyone!',

    'admin.title': 'Secret Santa — Organizer',
    'admin.eyebrow': 'For the organizer',
    'admin.h1': 'Workshop',
    'admin.lead': 'Participants and draw progress',
    signIn: 'Sign in',
    signInHint: 'Enter the organizer password',
    password: 'Password',
    signInBtn: 'Sign in',
    participants: 'Participants',
    participantsHint: 'One name per line. In Estonian and English, names are written in Latin letters automatically. To set your own spelling: Женя | Zhenja | Zhenya (Russian | Estonian | English). Saving reshuffles all pairs and clears all results.',
    namesPlaceholder: 'Mom\nDad\nGrandma\nGrandpa',
    save: 'Save & shuffle',
    whoDrawn: 'Who has drawn',
    whoDrawnHint: 'Who gives to whom is hidden here, so the surprise stays a surprise for you too. “Reset” frees a name if someone switched phones.',
    copy: 'Copy link for the family',
    copied: 'Copied',
    linkPrompt: 'Link for the family:',
    reshuffle: 'Reshuffle',
    signOut: 'Sign out',
    drawn: 'drawn',
    waiting: 'waiting',
    reset: 'Reset',
    confirmRelease: 'Free the name “{name}”? They will be able to open their result again (the pair stays the same).',
    confirmSaveDrawn: 'Someone has already drawn. Saving will reshuffle all pairs. Continue?',
    saved: 'Done! Pairs shuffled',
    confirmReshuffle: 'Reshuffle all pairs? All existing results will be cleared.',
    reshuffled: 'Pairs reshuffled',

    'err.generic': 'Something went wrong',
    'err.no_admin_password': 'Set ADMIN_PASSWORD in Vercel settings',
    'err.wrong_password': 'Wrong password',
    'err.min_participants': 'At least 3 participants needed',
    'err.add_names_first': 'Add names first',
    'err.bad_request': 'Invalid request',
    'err.not_started': 'The draw hasn’t started yet',
    'err.restarted': 'The draw was restarted — please reload the page',
    'err.unknown_name': 'This name is not on the list',
    'err.taken': 'This name has already drawn on another device',
    'err.db_not_connected': 'Database not connected',
  },
};

// The New Year we count down to; during Jan 1–7 it is the one just celebrated.
const NOW = new Date();
const NY_YEAR = NOW.getMonth() === 0 && NOW.getDate() <= 7 ? NOW.getFullYear() : NOW.getFullYear() + 1;

// ---- participant names in the page language ----
const CYR = /[а-яё]/i;
const TO_ET = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'jo', ж: 'zh', з: 'z', и: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'ju', я: 'ja' };
const TO_EN = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' };
// ET uses English-style sh/zh/ch but Estonian j: Natasha, Sonja, Zhenja
// Latin → Cyrillic, longest match first (covers both English and Estonian spellings)
const TO_RU = [
  ['shch', 'щ'], ['štš', 'щ'], ['zh', 'ж'], ['kh', 'х'], ['ts', 'ц'], ['ch', 'ч'], ['tš', 'ч'], ['sh', 'ш'],
  ['yu', 'ю'], ['ju', 'ю'], ['ya', 'я'], ['ja', 'я'], ['yo', 'ё'], ['jo', 'ё'], ['ye', 'е'], ['ph', 'ф'],
  ['ž', 'ж'], ['š', 'ш'], ['õ', 'ы'], ['ä', 'э'], ['ö', 'ё'], ['ü', 'ю'],
  ['a', 'а'], ['b', 'б'], ['c', 'к'], ['d', 'д'], ['e', 'е'], ['f', 'ф'], ['g', 'г'], ['h', 'х'], ['i', 'и'], ['j', 'й'],
  ['k', 'к'], ['l', 'л'], ['m', 'м'], ['n', 'н'], ['o', 'о'], ['p', 'п'], ['q', 'к'], ['r', 'р'], ['s', 'с'], ['t', 'т'],
  ['u', 'у'], ['v', 'в'], ['w', 'в'], ['x', 'кс'], ['y', 'ы'], ['z', 'з'],
];
const VOWEL_RU = /[аеёиоуыэюя]/;
const isUpper = (c) => c !== c.toLowerCase();
const capFirst = (x) => x.charAt(0).toUpperCase() + x.slice(1);

function cyrToLatin(name, table) {
  let out = '';
  for (const ch of name) {
    const low = ch.toLowerCase();
    if (!(low in table)) { out += ch; continue; }
    const m = table[low];
    out += isUpper(ch) ? capFirst(m) : m;
  }
  return out;
}

function latinToCyr(name) {
  let out = '';
  let i = 0;
  while (i < name.length) {
    const rest = name.slice(i).toLowerCase();
    const hit = TO_RU.find(([lat]) => rest.startsWith(lat));
    if (!hit) { out += name[i]; i++; continue; }
    let [lat, cyr] = hit;
    const prev = out.slice(-1).toLowerCase();
    const atWordEnd = !/[a-zà-ž]/i.test(name[i + lat.length] || '');
    // "y"/"i" after a vowel at the end of a word is "й": Sergey, Andrei, Nikolai
    if ((lat === 'y' || lat === 'i') && VOWEL_RU.test(prev) && atWordEnd) cyr = 'й';
    // "-ia" at the end of a word is "-ия": Yulia, Maria
    else if (lat === 'a' && prev === 'и' && atWordEnd) cyr = 'я';
    else if (lat === 'y' && VOWEL_RU.test(prev)) cyr = 'й';
    out += isUpper(name[i]) ? capFirst(cyr) : cyr;
    i += lat.length;
  }
  return out;
}

/** Manual spellings from the organizer: { "Женя": { ru, et, en } } */
let NAME_LABELS = {};
function setNameLabels(labels) { NAME_LABELS = labels || {}; }

/** A participant's name as shown in the current language. */
function displayName(name) {
  const manual = NAME_LABELS[name] && NAME_LABELS[name][lang];
  if (manual) return manual;
  const cyr = CYR.test(name);
  if (lang === 'ru') return cyr ? name : latinToCyr(name);
  if (!cyr) return name;
  return cyrToLatin(name, lang === 'et' ? TO_ET : TO_EN);
}

const LANGS = [['ru', 'RU'], ['et', 'ET'], ['en', 'EN']];
const LANG_KEY = 'secret-santa:lang';
let lang = 'ru';
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (I18N[saved]) lang = saved;
} catch {}
// ?lang=et in the link wins and is remembered
const fromUrl = new URLSearchParams(location.search).get('lang');
if (I18N[fromUrl]) {
  lang = fromUrl;
  try { localStorage.setItem(LANG_KEY, lang); } catch {}
}

function t(key, vars = {}) {
  const s = I18N[lang][key] ?? I18N.ru[key] ?? key;
  if (typeof s !== 'string') return s;
  const all = { y: NY_YEAR, ...vars };
  return s.replace(/\{(\w+)\}/g, (_, k) => all[k] ?? '');
}

/** Text for an API error: translated by its code, or a generic message. */
function errText(e) {
  return e && e.code && I18N[lang]['err.'+ e.code] ? t('err.'+ e.code) : t('err.generic');
}

function applyI18n() {
  document.documentElement.lang = lang;
  if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  document.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = NY_YEAR));
  document.querySelectorAll('[data-i18n-label]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
  document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
}

function setLang(l) {
  if (!I18N[l] || l === lang) return;
  lang = l;
  try { localStorage.setItem(LANG_KEY, l); } catch {}
  applyI18n();
  window.dispatchEvent(new Event('langchange'));
}

document.querySelectorAll('.lang').forEach((box) => {
  for (const [code, label] of LANGS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.lang = code;
    b.textContent = label;
    b.onclick = () => setLang(code);
    box.appendChild(b);
  }
});
applyI18n();
