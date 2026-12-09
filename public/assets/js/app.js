(function(){
const d=document.documentElement;
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
/* i18n */
const I18N_EN={"Войти": "Log in", "Попробовать": "Try it", "Лён": "Linen", "Ночь": "Night", "Экран": "Hero", "Базовый": "Basic", "С частицами": "Particles", "Акцент": "Accent", "Цвет": "Color", "Луч": "Beam", "Маркер": "Marker", "Плашка": "Tag", "Солнце": "Sun", "Контур": "Outline", "Росчерк": "Stroke", "Как вам удобнее?": "Which do you prefer?", "Выберите тему. Её можно сменить позже.": "Pick a theme. You can change it later.", "Лён — светлая": "Linen — light", "Ночь — тёмная": "Night — dark", "ИИ-агент для партнёров": "An AI agent for partners", "сетевых компаний.": "of network marketing companies.", "Продаёт": "Sells", "за вас": "for you", "Рэй подключается к вашему боту в соцсетях, отвечает покупателям, подбирает продукты и доводит до заказа.": "Ray connects to your social media bot, answers buyers, recommends products and closes the order.", "Вы просыпаетесь, а заказы уже в CRM.": "You wake up, and the orders are already in your CRM.", "Попробовать Рэя": "Try Ray", "Отвечает, пока вы отдыхаете": "Answers while you rest", "ВКонтакте": "VK", "Один диалог, и заказ": "One chat, and the order is", "готов": "done", "Покупатель написал в 02:47. Рэй разобрался в задаче, снял сомнение и оформил заказ.": "A buyer wrote at 2:47 a.m. Ray figured out what they needed, cleared up their doubt and placed the order.", "Анна узнала об этом утром из сводки. Сложные вопросы Рэй не додумывает, а передаёт ей.": "Lucy found out in the morning summary. Ray never guesses on tricky questions — he hands them to her.", "Смотреть пример": "Watch an example", "Спросить самому": "Ask yourself", "Показать диалог заново": "Replay the chat", "Вы — покупатель. Выбирайте вопросы под чатом, Рэй ответит.": "You're the buyer. Pick questions below the chat and Ray will answer.", "Рэй · помощник Анны": "Ray · Lucy's assistant", "Анна Смирнова": "Lucy Smirnova", "в": "on", "· отвечает сразу": "· replies instantly", "Здравствуйте! Есть что-то для уборки без бытовой химии? Дома маленький ребёнок": "Hi! Do you have anything for cleaning without harsh chemicals? I have a little one at home", "Здравствуйте! Я Рэй, ИИ-помощник Анны.": "Hi! I'm Ray, Lucy's AI assistant.", "Здравствуйте! Это Анна.": "Hi! This is Lucy.", "Да, есть. Подскажите, что важнее: кухня и плита или полы и пыль?": "Yes, we do. What matters more: the kitchen and stove, or floors and dust?", "Здравствуйте! Я Рэй, ИИ-помощник Анны. Да, есть. Подскажите, что важнее: кухня и плита или полы и пыль?": "Hi! I'm Ray, Lucy's AI assistant. Yes, we do. What matters more: the kitchen and stove, or floors and dust?", "Кухня в первую очередь": "The kitchen, first of all", "Тогда подойдёт стартовый набор для кухни: салфетка из микрофибры и концентрат для посуды на растительной основе. Свежий жир салфетка убирает одной водой. Набор стоит 2 980 ₽.": "Then the kitchen starter set is a good fit: a microfiber cloth and a plant-based dish concentrate. The cloth removes fresh grease with just water. The set costs 2 980 ₽.", "А правда отмывает без средств?": "Does it really clean without detergent?", "Свежие и средние загрязнения — да, за счёт микроволокна. Для пригоревшего пригодится концентрат из набора. Оформим?": "Fresh and moderate dirt — yes, thanks to the microfiber. For burnt-on stains, use the concentrate from the set. Shall I place the order?", "Давайте": "Let's do it", "Отлично! Как вас зовут и куда доставить?": "Great! What's your name and where should we deliver?", "Ирина, Казань, пункт выдачи на Баумана": "Irina, Kazan, the Baumana St pickup point", "Готово, Ирина! Заказ оформлен.": "Done, Irina! Your order is placed.", "Готово, Ирина! Заказ оформлен. Анна свяжется с вами утром, чтобы подтвердить. Спасибо!": "Done, Irina! Your order is placed. Lucy will contact you in the morning to confirm. Thank you!", "Анна": "Lucy", "Я": "I", "свяжется с вами утром, чтобы подтвердить. Спасибо!": "will contact you in the morning to confirm. Thank you!", "Новый заказ": "New order", "Клиент": "Customer", "Ирина, Казань": "Irina, Kazan", "Товар": "Product", "Набор для кухни": "Kitchen set", "Набор для дома": "Home set", "Источник": "Source", "Статус": "Status", "Ждёт подтверждения": "Awaiting confirmation", "Передано Анне": "Handed to Lucy", "Вопрос": "Question", "Новый контакт": "New contact", "Тема": "Topic", "Партнёрство": "Partnership", "Ответ утром": "Reply in the morning", "Отвечаю по каталогу и помогаю оформить заказ. Что вас интересует?": "I answer from the catalog and help you place an order. What are you interested in?", "У меня другой вопрос": "I have another question", "Конечно! Выберите, что подсказать.": "Sure! Pick what I can help with.", "Уборка на кухне без химии": "Chemical-free kitchen cleaning", "Есть что-то для кухни без бытовой химии?": "Anything for the kitchen without harsh chemicals?", "Да, стартовый набор для кухни: салфетка из микрофибры и концентрат для посуды на растительной основе. Свежий жир салфетка убирает одной водой. Набор стоит 2 980 ₽.": "Yes, the kitchen starter set: a microfiber cloth and a plant-based dish concentrate. The cloth removes fresh grease with just water. The set costs 2 980 ₽.", "Правда отмывает без средств?": "Really cleans without detergent?", "Подарок до 3 000 ₽": "A gift under 3 000 ₽", "Нужен подарок до 3 000 ₽": "I need a gift under 3 000 ₽", "Есть набор салфеток для всего дома в подарочной коробке за 2 450 ₽: для кухни, стекла и пыли. Его любят дарить тем, кто ценит порядок. Оформить?": "There's a gift-boxed cloth set for the whole home for 2 450 ₽: for the kitchen, glass and dust. People love giving it to anyone who likes things tidy. Shall I order it?", "Как работает доставка?": "How does delivery work?", "Доставляем в пункты выдачи по России, обычно за 2–5 дней. Стоимость зависит от города, точную сумму": "We deliver to pickup points across Russia, usually in 2–5 days. The cost depends on the city;", "Анна подтвердит": "Lucy will confirm", "я подтвержу": "I'll confirm", "при оформлении.": "the exact amount at checkout.", "Как стать партнёром?": "How do I become a partner?", "Хочу стать партнёром. Сколько можно заработать?": "I want to become a partner. How much can I earn?", "Про партнёрство лучше расскажет сама Анна, я уже передал ей ваш вопрос. Она напишет вам утром. А пока могу помочь с выбором продуктов.": "Lucy will tell you about partnership herself — I've already passed your question on to her. She'll message you in the morning. Meanwhile, I can help you choose products.", "Про партнёрство расскажу подробно утром, записала ваш вопрос. А пока могу помочь с выбором продуктов.": "I'll tell you all about partnership in the morning — I've noted your question. Meanwhile, I can help you choose products.", "Оформить заказ": "Place an order", "Давайте оформим": "Let's place the order", "Ирина, Казань, ПВЗ на Баумана": "Irina, Kazan, Baumana St pickup", "Готово, Ирина! Заказ на": "Done, Irina! Your order for", "оформлен.": "is placed.", "↺ Начать заново": "↺ Start over", "Другой вопрос": "Another question", "Рэй в работе за": "Ray goes live in", "10 минут": "10 minutes", "Подключите соцсети": "Connect your socials", "Привяжите бота в Telegram, MAX, ВКонтакте, WhatsApp или Instagram. Пара кликов в кабинете.": "Link a bot on Telegram, MAX, VK, WhatsApp or Instagram. A couple of clicks in your dashboard.", "Выберите компанию": "Choose your company", "Рэй знает каталоги и маркетинг-планы сетевых компаний. Вашей нет в списке? Загрузите каталог, и Рэй выучит его.": "Ray knows the catalogs and compensation plans of network marketing companies. Yours isn't listed? Upload the catalog and Ray will learn it.", "Настройте голос": "Set the voice", "Решите, как Рэй представляется покупателям. Добавьте пару своих фраз, и он подхватит ваш стиль.": "Decide how Ray introduces himself to buyers. Add a few of your own phrases and he'll pick up your style.", "Получайте заказы": "Get orders", "Рэй отвечает, продаёт и сам ведёт CRM. Вам остаётся подтвердить заказ и сказать спасибо.": "Ray answers, sells and keeps the CRM up to date. All you do is confirm the order and say thanks.", "Забирает то, на что раньше": "Takes over what used to", "тратили": "eat up your", "вечера": "evenings", "Закрывает продажу": "Closes the sale", "Отвечает на вопросы, подбирает продукт, работает с сомнениями и оформляет заказ. Днём и ночью.": "Answers questions, recommends products, handles doubts and places the order. Day and night.", "Знает ваши продукты": "Knows your products", "Состав, применение, цены и акции вашей компании. Отвечает по каталогу и ничего не выдумывает.": "Ingredients, usage, prices and promotions of your company. Answers from the catalog and never makes things up.", "Ведёт CRM сам": "Runs the CRM himself", "Каждый покупатель попадает в карточку: что спрашивал, что купил, когда пора предложить повторный заказ.": "Every buyer gets a card: what they asked, what they bought, when it's time to suggest a repeat order.", "Пишет за вас": "Writes for you", "Посты, ответы в комментариях, приглашения в команду. В вашем стиле, а не канцеляритом.": "Posts, comment replies, team invitations. In your voice, not corporate speak.", "Объясняет маркетинг-план": "Explains the compensation plan", "Сколько осталось до квалификации и что для этого сделать. Простыми словами, без таблиц.": "How far you are from the next rank and what to do to get there. In plain words, no spreadsheets.", "Напоминает": "Reminds you", "О повторном заказе клиента, о дне рождения, о том, кому пора написать. Один понятный шаг в день.": "About a customer's repeat order, a birthday, who to message next. One clear step a day.", "Утро начинается со": "Mornings start with a", "сводки": "summary", "Доброй ночи": "Good night", "Доброе утро": "Good morning", "Добрый день": "Good afternoon", "Добрый вечер": "Good evening", "Доброе утро, Анна": "Good morning, Lucy", ", Анна": ", Lucy", "Пример данных": "Sample data", "диалогов провёл Рэй": "chats handled by Ray", "3 новых заказа": "3 new orders", "вопроса ждут вас": "questions await you", "Покупатель": "Buyer", "Соцсеть": "Network", "Сумма": "Amount", "Заказ оформлен": "Order placed", "Денис": "Denis", "Нужен ваш ответ": "Needs your reply", "Ольга": "Olga", "Марат": "Marat", "Думает · напомнить в пт": "Thinking · remind on Fri", "Светлана": "Svetlana", "Повторный заказ": "Repeat order", "Как Рэй представляется": "How Ray introduces himself", "Выбор за вами. Переключите и посмотрите, как изменится диалог выше.": "It's your call. Switch it and see how the chat above changes.", "Как ваш ИИ-помощник": "As your AI assistant", "«Здравствуйте! Я Рэй, ИИ-помощник Анны»": "“Hi! I'm Ray, Lucy's AI assistant”", "От вашего имени": "In your name", "«Здравствуйте! Это Анна»": "“Hi! This is Lucy”", "Для лидеров": "For leaders", "Кто из команды подключил Рэя": "Who on the team has connected Ray", "У кого продажи остановились": "Whose sales have stalled", "Кому нужна помощь прямо сейчас": "Who needs help right now", "честно": "honestly", "Не выдумывает": "Doesn't make things up", "Отвечает только по каталогу и правилам вашей компании.": "Answers only from your company's catalog and rules.", "Не обещает лишнего": "Doesn't overpromise", "Никаких обещаний дохода и лечебного эффекта. Ни вам, ни покупателям.": "No income claims and no health claims. Not to you, not to buyers.", "Не давит": "Doesn't push", "Покупатель думает? Рэй мягко напомнит позже, а не будет писать каждый час.": "Buyer still thinking? Ray will gently follow up later instead of messaging every hour.", "Зовёт вас вовремя": "Calls you in at the right time", "Сложный вопрос Рэй передаёт вам с коротким пересказом диалога.": "Ray hands tricky questions to you with a short recap of the chat.", "Начните": "Start for", "бесплатно": "free", "Месяц": "Monthly", "Год": "Yearly", "Старт": "Start", "/ мес": "/ mo", ", при оплате за год": ", billed yearly", "1 соцсеть на выбор": "1 network of your choice", "До 300 диалогов в месяц": "Up to 300 chats a month", "CRM и утренняя сводка": "CRM and morning summary", "Каталог вашей компании": "Your company's catalog", "Попробовать 7 дней": "Try 7 days free", "Партнёр": "Partner", "Чаще выбирают": "Most popular", "Все 5 соцсетей": "All 5 networks", "До 1 500 диалогов в месяц": "Up to 1 500 chats a month", "Посты и ответы в вашем стиле": "Posts and replies in your voice", "Напоминания покупателям": "Buyer reminders", "Маркетинг-план простыми словами": "Compensation plan in plain words", "Лидер": "Leader", "Всё из тарифа «Партнёр»": "Everything in Partner", "До 5 000 диалогов в месяц": "Up to 5 000 chats a month", "Кабинет команды и сигналы": "Team dashboard and alerts", "Приоритетная поддержка": "Priority support", "Частые": "Common", "вопросы": "questions", "Нужно ли уметь программировать?": "Do I need to know how to code?", "Нет. Соцсети подключаются в кабинете за пару кликов, а Рэй сразу знает каталог вашей компании.": "No. You connect your socials in the dashboard in a couple of clicks, and Ray already knows your company's catalog.", "Подойдёт ли моя компания?": "Will it work for my company?", "Рэй работает с любой сетевой компанией. Если вашей нет в списке, загрузите каталог и условия маркетинг-плана, и Рэй выучит их.": "Ray works with any network marketing company. If yours isn't listed, upload the catalog and the compensation plan terms, and Ray will learn them.", "Покупатели поймут, что им отвечает ИИ?": "Will buyers know they're talking to AI?", "Вы решаете сами: Рэй может представляться вашим ИИ-помощником или писать от вашего имени. Настройка меняется в кабинете в любой момент.": "You decide: Ray can introduce himself as your AI assistant or write in your name. You can change this in the dashboard at any time.", "Что, если Рэй не знает ответа?": "What if Ray doesn't know the answer?", "Он не придумывает. Скажет покупателю, что уточнит, и передаст вопрос вам с коротким пересказом диалога.": "He doesn't make things up. He'll tell the buyer he'll check, and pass the question to you with a short recap of the chat.", "Кто видит моих покупателей?": "Who can see my buyers?", "Только вы. Клиенты в вашей CRM не передаются другим партнёрам, а лидер видит только общие показатели команды.": "Only you. Customers in your CRM are never shared with other partners, and your leader sees only overall team numbers.", "Можно отменить подписку?": "Can I cancel my subscription?", "Да, в любой момент в кабинете. Первые 7 дней бесплатны на любом тарифе.": "Yes, any time in the dashboard. The first 7 days are free on any plan.", "Напишите Рэю": "Message Ray", "сегодня": "today", "Попробуйте, как покупатель и посмотрите, как он будет общаться с вашими клиентами.": "Try it as a buyer and see how he'll talk to your customers.", "Открыть в Telegram": "Open in Telegram", "Открыть в MAX": "Open in MAX", "Или оставьте телефон или ник в Telegram, пришлём ссылку": "Or leave your phone or Telegram username and we'll send you a link", "Отправить": "Send", "Готово! Пришлём ссылку на Рэя в ближайшее время.": "Done! We'll send you a link to Ray shortly.", "Введите телефон или ник в Telegram, чтобы мы могли прислать ссылку.": "Enter your phone or Telegram username so we can send you a link.", "+7 900 000-00-00 или @nick": "+7 900 000-00-00 or @nick", "Назад": "Back", "Вход в": "Log in to", "Войти через VK ID": "Log in with VK ID", "МТС": "MTS", "МТС ID": "MTS ID", "Войти через МТС ID": "Log in with MTS ID", "или по почте": "or with email", "Почта": "Email", "Пароль": "Password", "Забыли пароль?": "Forgot password?", "Нет аккаунта?": "No account?", "Зарегистрироваться": "Sign up", "+ Подключить соцсеть": "+ Connect a network", "Кабинет": "Dashboard", "Сводка": "Summary", "Покупатели": "Buyers", "Заказы": "Orders", "Настройки": "Settings", "Каталог": "Catalog", "Голос Рэя": "Ray's voice", "Команда": "Team", "Кабинет ›": "Dashboard ›", "АС": "LS", "3 соцсети подключены": "3 networks connected", "Заказы за ночь": "Orders overnight", "Выручка за неделю": "Revenue this week", "Диалогов провёл Рэй": "Chats handled by Ray", "Нажимая «Войти», вы принимаете": "By clicking “Log in”, you accept the", "Условия использования": "Terms of Use", "и": "and", "Политику конфиденциальности": "Privacy Policy", "Вход через": "Log in with", "появится при запуске. Это прототип.": "will be available at launch. This is a prototype.", "Ссылку для сброса пароля пришлём на почту. Это прототип.": "We'll email you a password reset link. This is a prototype.", "Регистрация появится при запуске. А пока попробуйте Рэя бесплатно.": "Sign-up will open at launch. Meanwhile, try Ray for free.", "Введите почту, например anna@example.ru": "Enter your email, e.g. lucy@example.com", "Введите пароль": "Enter your password", "Это прототип: вход появится при запуске.": "This is a prototype: log in will be available at launch.", "Скрыть пароль": "Hide password", "Показать пароль": "Show password", "ИИ-агент, который продаёт за партнёров сетевых компаний в соцсетях 24/7.": "An AI agent that sells on social media 24/7 for partners of network marketing companies.", "Продукт": "Product", "Как продаёт": "How it sells", "Возможности": "Features", "Тарифы": "Pricing", "Ресурсы": "Resources", "Частые вопросы": "FAQ", "Документы": "Legal", "Конфиденциальность": "Privacy", "Условия": "Terms", "Безопасность": "Security", "RAIZO — на главную": "RAIZO — home", "Панель для тестов": "Test panel", "Показать выбор темы как при первом открытии": "Show the theme chooser like on first visit", "Режим": "Mode", "Варианты вопросов": "Question options", "Период оплаты": "Billing period", "Вход в RAIZO": "Log in to RAIZO", "Язык": "Language", "RAIZO — наверх": "RAIZO — back to top", "Разделы сайта": "Site sections", "ИИ-агент для продаж": "An AI sales agent", "в соцсетях и мессенджерах.": "for social media and messengers.", "Загрузите каталог": "Upload your catalog", "Товары или услуги, цены и условия: файлом или ссылкой на сайт. Рэй выучит их за пару минут.": "Products or services, prices and terms: as a file or a link to your site. Ray learns them in a couple of minutes.", "Посты, ответы в комментариях, рассылки клиентам. В вашем стиле, а не канцеляритом.": "Posts, comment replies, customer broadcasts. In your voice, not corporate speak.", "Записывает и бронирует": "Books appointments", "Подбирает удобное время, записывает на услугу и сам переносит запись, если планы поменялись.": "Finds a convenient time, books the service and reschedules on its own if plans change.", "Для команды": "For your team", "Какие диалоги ждут сотрудника": "Which chats are waiting for a person", "О чём спрашивают чаще всего": "What buyers ask most often", "Какая соцсеть приносит больше заказов": "Which network brings the most orders", "Никаких выдуманных скидок, гарантий и чудо-эффектов. Ни вам, ни покупателям.": "No made-up discounts, guarantees or miracle results. Not to you, not to buyers.", "Бизнес": "Business", "Всё из тарифа «Бизнес»": "Everything in Business", "Запись и бронирование": "Bookings and appointments", "Подойдёт ли мой бизнес?": "Will it work for my business?", "Да, если вы продаёте в соцсетях или мессенджерах: магазин, салон, онлайн-школа, сетевой бизнес. Загрузите каталог и условия, и Рэй выучит их.": "Yes, if you sell on social media or messengers: a store, a salon, an online school, network marketing. Upload your catalog and terms, and Ray will learn them.", "Только вы и те, кому вы откроете доступ. Мы не передаём ваших клиентов третьим лицам.": "Only you and the people you give access to. We never share your customers with third parties.", "ИИ-агент, который продаёт за вас в соцсетях и мессенджерах 24/7.": "An AI agent that sells for you on social media and messengers 24/7.", "Скидка на большой заказ?": "A discount on a big order?", "Хочу заказать 20 наборов для офиса. Будет скидка?": "I want to order 20 sets for the office. Is there a discount?", "Про оптовые цены лучше расскажет сама Анна, я уже передал ей ваш вопрос. Она напишет вам утром. А пока могу помочь с выбором.": "Lucy will tell you about bulk prices herself — I’ve already passed your question on. She’ll message you in the morning. Meanwhile, I can help you choose.", "Про оптовые цены расскажу подробно утром, записала ваш вопрос. А пока могу помочь с выбором.": "I’ll tell you all about bulk prices in the morning — I’ve noted your question. Meanwhile, I can help you choose.", "Оптовый заказ": "Bulk order", "Отрасли": "Industries", "Подходит вашей": "Fits your", "нише": "niche", "Рэй подстраивается под то, как продают в вашей отрасли: где-то подбирает размер, где-то записывает на время, а где-то вовремя зовёт человека.": "Ray adapts to how your industry sells: sometimes he finds the right size, sometimes he books a time slot, and sometimes he calls in a person at the right moment.", "День начинается со": "Your day starts with a", "Рэй работает круглые сутки и подстраивается под то, как продают в вашей отрасли. Выберите нишу и время, чтобы увидеть его в деле.": "Ray works around the clock and adapts to how your industry sells. Pick a niche and a time of day to see him in action.", "Время дня": "Time of day", "Канал": "Channel", "Повторить": "Replay", "Попробовать для своего бизнеса": "Try it for your business"};
Object.assign(I18N_EN,{"Подключите Рэя":"Connect Ray","и получайте заказы, пока спите":"and get orders while you sleep","Первые 7 дней бесплатно на любом тарифе":"The first 7 days are free on any plan","© 2026 RAIZO. Все права защищены.":"© 2026 RAIZO. All rights reserved."});
let lang=store('raizo-lang')==='en'?'en':'ru';
function L(s){if(lang!=='en'||typeof s!=='string')return s;const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=I18N_EN[m[2].replace(/\s+/g,' ')];return t===undefined?s:m[1]+t+m[3]}
const ORIG=new WeakMap(),ATTRS=['placeholder','aria-label','title'];
function applyStatic(){
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return !p||p.closest('script,style,svg,.hvar,#msgs,#quick,[data-dyn]')?2:1}});
 let n;while(n=w.nextNode()){if(!ORIG.has(n)){if(!/[А-Яа-яЁё]/.test(n.nodeValue))continue;ORIG.set(n,n.nodeValue)}const o=ORIG.get(n);n.nodeValue=lang==='en'?L(o):o}
 document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e=>{if(e.closest('.hvar'))return;let o=ORIG.get(e);if(!o){o={};ATTRS.forEach(a=>{const v=e.getAttribute(a);if(v&&/[А-Яа-яЁё]/.test(v))o[a]=v});ORIG.set(e,o)}for(const a in o)e.setAttribute(a,lang==='en'?L(o[a]):o[a])})}
/* theme */
function curTheme(){return d.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
function markTheme(){const t=curTheme();document.querySelectorAll('.hvar [data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));if(window.__draw&&!motion)window.__draw()}
const saved=store('raizo-site-theme');if(saved==='light'||saved==='dark')d.dataset.theme=saved;
const askEl=document.getElementById('ask');
function setTheme(t){d.dataset.theme=t;store('raizo-site-theme',t);markTheme()}
document.querySelectorAll('.hvar [data-t]').forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
document.querySelectorAll('.ask [data-t]').forEach(b=>b.onclick=()=>{setTheme(b.dataset.t);askEl.hidden=true});
(document.getElementById('reask')||{}).onclick=()=>{try{localStorage.removeItem('raizo-site-theme')}catch(e){}delete d.dataset.theme;markTheme();askEl.hidden=false};
if(!saved)setTimeout(()=>{askEl.hidden=false},900);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',markTheme);
/* header border */
const top=document.getElementById('top');
function sc(){top.classList.toggle('sc',scrollY>24)}addEventListener('scroll',sc,{passive:true});sc();
/* greeting */
function greet(){const h=new Date().getHours(),g=h<5?L('Доброй ночи'):h<12?L('Доброе утро'):h<18?L('Добрый день'):L('Добрый вечер');
document.getElementById('hello').textContent=g+L(', Анна')}greet();
/* first screen: two versions — "spot" (базовый: фон по теме + луч-прожектор) and "orig" (частицы с лучом) */
const heroEl=document.getElementById('hero'),topEl=document.getElementById('top');
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
let heroVisible=true,hDark=false;
function themeNow(){return d.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
/* вариант главного экрана: атрибут data-hv в <html> или ?hero=spot|orig в адресе */
const heroQ=new URLSearchParams(location.search).get('hero');
if(heroQ==='spot'||heroQ==='orig')d.dataset.hv=heroQ;else if(d.dataset.hv!=='orig')d.dataset.hv='spot';
const hv=()=>d.dataset.hv;

/* ---------- базовый: луч-прожектор следует за курсором ---------- */
const spot=(()=>{
 const canvas=document.getElementById('field'),ctx=canvas.getContext('2d');
 let W=0,H=0,t=0,raf=0,lastNow=performance.now();
 const ptr={x:0,y:0,tx:0,ty:0,last:-1e9};
 function resize(){const r=canvas.getBoundingClientRect();W=r.width;H=r.height;const q=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.max(1,Math.round(W*q));canvas.height=Math.max(1,Math.round(H*q));ctx.setTransform(q,0,0,q,0,0);
  if(!ptr.tx&&W){ptr.tx=ptr.x=W*.6;ptr.ty=ptr.y=H*.58}}
 addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();if(!r.height||e.clientY<r.top||e.clientY>r.bottom)return;
  ptr.tx=e.clientX-r.left;ptr.ty=e.clientY-r.top;ptr.last=performance.now();if(!motion)draw()},{passive:true});
 const pal=()=>hDark?{beam:'255,172,40',hot:'255,214,150',blend:'screen',k:1}:{beam:'255,150,0',hot:'255,170,40',blend:'multiply',k:.75};
 function cone(ox,oy,ex,ey,w0,w1,a,rgb,blend,layers){const dx=ex-ox,dy=ey-oy,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  ctx.save();ctx.globalCompositeOperation=blend;
  for(let i=1;i<=layers;i++){const f=i/layers,a0=w0*f,a1=w1*f,g=ctx.createLinearGradient(ox,oy,ex,ey);
   g.addColorStop(0,`rgba(${rgb},${a/layers*1.6})`);g.addColorStop(.6,`rgba(${rgb},${a/layers})`);g.addColorStop(1,`rgba(${rgb},0)`);
   ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(ox+nx*a0,oy+ny*a0);ctx.lineTo(ex+nx*a1,ey+ny*a1);ctx.lineTo(ex-nx*a1,ey-ny*a1);ctx.lineTo(ox-nx*a0,oy-ny*a0);ctx.closePath();ctx.fill()}
  ctx.restore()}
 function glow(x,y,r,rgb,a,blend){ctx.save();ctx.globalCompositeOperation=blend;const g=ctx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.45,`rgba(${rgb},${a*.35})`);g.addColorStop(1,`rgba(${rgb},0)`);ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore()}
 function draw(){if(hv()!=='spot')return;
  if(!heroVisible&&motion){raf=requestAnimationFrame(draw);return}
  const now=performance.now();if(motion)t+=Math.min(.05,(now-lastNow)/1000);lastNow=now;
  if(now-ptr.last>2600){ptr.tx=W*(.62+.2*Math.sin(t*.42));ptr.ty=H*(.5+.18*Math.sin(t*.31+1.2))}
  ptr.x+=(ptr.tx-ptr.x)*(motion?.06:1);ptr.y+=(ptr.ty-ptr.y)*(motion?.06:1);
  ctx.clearRect(0,0,W,H);const c=pal(),ox=W*1.03,oy=-H*.12,x=ptr.x,y=ptr.y;
  if(hDark){const v=ctx.createRadialGradient(x,y,60,x,y,Math.max(W,H)*.8);v.addColorStop(0,'rgba(8,6,4,0)');v.addColorStop(1,'rgba(8,6,4,.45)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
  const dx=x-ox,dy=y-oy,L=Math.hypot(dx,dy)||1;cone(ox,oy,x+dx/L*90,y+dy/L*90,10,150,.5*c.k,c.beam,c.blend,7);
  glow(x,y,260,c.beam,.55*c.k,c.blend);glow(x,y,80,c.hot,.5*c.k,c.blend);
  if(motion)raf=requestAnimationFrame(draw)}
 addEventListener('resize',()=>{if(hv()==='spot'){resize();if(!motion)draw()}});
 return{draw,resize,stop:()=>cancelAnimationFrame(raf),init:()=>{if(!motion)t=8}};
})();

/* ---------- вариант 2: скульптура из частиц с лучом (исходный прототип) ---------- */
const orig=(()=>{
const canvas=document.getElementById('field2');
  const context = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let dpr = 1;
  let time = 0;
  let animationFrame = 0;
  let seed = 72491;
  let particles = [];
  let sprites = [];
  let grainTexture = null;
  let columns = 0;
  let rows = 0;
  let sculptureCount = 0;
  let pressed = false;
  let charge = 0;
  let shock = 0;
  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    velocityX: 0,
    velocityY: 0,
    previousX: 0,
    previousY: 0
  };
  const random = () => {
    seed = seed * 16807 % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const gaussian = () => {
    const a = Math.max(random(), 1e-4);
    const b = random();
    return Math.sqrt(-2 * Math.log(a)) * Math.cos(Math.PI * 2 * b);
  };
  const smooth = (value) => value * value * (3 - 2 * value);
  const makeSprites = () => {
    sprites = Array.from({ length: 9 }, () => {
      const sprite = document.createElement("canvas");
      sprite.width = 72;
      sprite.height = 72;
      const spriteContext = sprite.getContext("2d");
      if (!spriteContext) return sprite;
      for (let i = 0; i < 24; i += 1) {
        const x = 18 + random() * 36;
        const y = 18 + random() * 36;
        const radius = 0.45 + random() * 1.8;
        const sides = 3 + Math.floor(random() * 3);
        spriteContext.fillStyle = `rgba(25,27,25,${0.1 + random() * 0.28})`;
        spriteContext.beginPath();
        for (let side = 0; side < sides; side += 1) {
          const angle = side / sides * Math.PI * 2;
          const rough = radius * (0.65 + random() * 0.55);
          const px = x + Math.cos(angle) * rough;
          const py = y + Math.sin(angle) * rough;
          if (side === 0) spriteContext.moveTo(px, py);
          else spriteContext.lineTo(px, py);
        }
        spriteContext.closePath();
        spriteContext.fill();
      }
      const cloud = spriteContext.createRadialGradient(36, 36, 0, 36, 36, 24);
      cloud.addColorStop(0, "rgba(36,38,34,0.08)");
      cloud.addColorStop(0.48, "rgba(36,38,34,0.028)");
      cloud.addColorStop(1, "rgba(36,38,34,0)");
      spriteContext.fillStyle = cloud;
      spriteContext.fillRect(10, 10, 52, 52);
      return sprite;
    });
  };
  const makeGrain = () => {
    grainTexture = document.createElement("canvas");
    grainTexture.width = 420;
    grainTexture.height = 260;
    const grainContext = grainTexture.getContext("2d");
    if (!grainContext) return;
    const image = grainContext.createImageData(grainTexture.width, grainTexture.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const value = 35 + Math.floor(random() * 170);
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = random() > 0.18 ? 7 + Math.floor(random() * 22) : 0;
    }
    grainContext.putImageData(image, 0, 0);
  };
  const chooseKind = () => {
    const roll = random();
    if (roll < 0.73) return "grain";
    if (roll < 0.975) return "flake";
    return "haze";
  };
  const makeParticle = (index) => {
    const sculpture = index < sculptureCount;
    const column = sculpture ? index % columns : -1;
    const row = sculpture ? Math.floor(index / columns) : -1;
    const kind = chooseKind();
    let ax;
    let ay;
    let az;
    let bx;
    let by;
    let bz;
    if (sculpture) {
      const u = column / Math.max(columns - 1, 1) * 2 - 1;
      const ring = row / rows * Math.PI * 2 + (random() - 0.5) * 0.07;
      const envelope = 0.18 + (1 - u * u) * 0.48;
      const radius = envelope * (0.7 + random() * 0.28);
      const centerY = Math.sin(u * 3.25) * 0.34 + Math.sin(u * 6.5) * 0.07;
      const centerZ = Math.cos(u * 2.2) * 0.38;
      ax = u * 2.34 + Math.cos(ring) * radius * 0.28;
      ay = centerY + Math.sin(ring) * radius;
      az = centerZ + Math.cos(ring) * radius;
      const theta = (u + 1) * Math.PI + row * 0.012;
      const torusRadius = 1.04;
      const tubeRadius = 0.32 + Math.sin(theta * 3 + ring) * 0.06;
      bx = (torusRadius + tubeRadius * Math.cos(ring)) * Math.cos(theta) * 1.22;
      by = tubeRadius * Math.sin(ring) * 1.28;
      bz = (torusRadius + tubeRadius * Math.cos(ring)) * Math.sin(theta) * 0.84;
    } else {
      ax = gaussian() * 1.58;
      ay = gaussian() * 0.72;
      az = gaussian() * 0.62;
      const angle = random() * Math.PI * 2;
      const radius = 1.45 + random() * 0.55;
      bx = Math.cos(angle) * radius + gaussian() * 0.16;
      by = gaussian() * 0.56;
      bz = Math.sin(angle) * radius * 0.72 + gaussian() * 0.16;
    }
    return {
      index,
      column,
      row,
      sculpture,
      ax,
      ay,
      az,
      bx,
      by,
      bz,
      offsetX: 0,
      offsetY: 0,
      offsetZ: 0,
      velocityX: 0,
      velocityY: 0,
      velocityZ: 0,
      size: kind === "haze" ? 10 + random() * 18 : kind === "flake" ? 1.05 + random() * 3.1 : 0.34 + random() * 0.95,
      depth: 0.24 + random() * 0.76,
      phase: random() * Math.PI * 2,
      drift: 0.3 + random() * 1.1,
      angle: random() * Math.PI * 2,
      spin: (random() - 0.5) * 4e-3,
      kind,
      sprite: Math.floor(random() * Math.max(sprites.length, 1))
    };
  };
  const createScene = () => {
    seed = 72491;
    makeSprites();
    makeGrain();
    const compact = width < 720;
    columns = compact ? 52 : 88;
    rows = compact ? 17 : 26;
    sculptureCount = columns * rows;
    const ambientCount = compact ? 250 : 620;
    const total = sculptureCount + ambientCount;
    particles = Array.from({ length: total }, (_, index) => makeParticle(index));
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (pointer.targetX === 0) {
      pointer.targetX = width * 0.74;
      pointer.targetY = height * 0.37;
      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;
      pointer.previousX = pointer.targetX;
      pointer.previousY = pointer.targetY;
    }
    createScene();
  };
  const updatePointer = (event) => {
    const rect = canvas.getBoundingClientRect();
    const nextX = Math.max(0, Math.min(width, event.clientX - rect.left));
    const nextY = Math.max(0, Math.min(height, event.clientY - rect.top));
    pointer.velocityX = nextX - pointer.previousX;
    pointer.velocityY = nextY - pointer.previousY;
    pointer.previousX = nextX;
    pointer.previousY = nextY;
    pointer.targetX = nextX;
    pointer.targetY = nextY;
  };
  const pointerDown = (event) => {
    if (event.button !== 0) return;
    const target = event.target;
    if (target instanceof Element && target.closest("a, button, input, label, .ctrl, .theme")) return;
    const rect = canvas.getBoundingClientRect();
    if (event.clientY < rect.top || event.clientY > rect.bottom) return;
    pressed = true;
  };
  const pointerUp = () => {
    if (!pressed) return;
    pressed = false;
    shock = Math.max(shock, 1);
    for (const particle of particles) {
      if (!particle.sculpture) continue;
      const length = Math.hypot(particle.bx, particle.by, particle.bz) || 1;
      const impulse = 8e-3 + particle.depth * 0.012;
      particle.velocityX += particle.bx / length * impulse;
      particle.velocityY += particle.by / length * impulse;
      particle.velocityZ += particle.bz / length * impulse;
    }
  };
  const distanceToSegment = (x, y, startX, startY, endX, endY) => {
    const dx = endX - startX;
    const dy = endY - startY;
    const lengthSquared = dx * dx + dy * dy || 1;
    const progress = Math.max(
      0,
      Math.min(1, ((x - startX) * dx + (y - startY) * dy) / lengthSquared)
    );
    return Math.hypot(x - (startX + dx * progress), y - (startY + dy * progress));
  };
  const drawParticle = (item, highlight) => {
    const { particle, x, y, z, scale, lightAmount } = item;
    const depthAlpha = Math.max(0.12, Math.min(0.84, 0.33 + z * 0.16));
    const charged = smooth(charge);
    const alpha = highlight ? (0.28 + lightAmount * 0.68 + charged * 0.12) * depthAlpha : depthAlpha * (particle.sculpture ? 0.62 : 0.24);
    const baseColor = z > 0 ? "214,219,211" : "109,117,111";
    const hotColor = charged > 0.54 ? "255,191,112" : "255,111,30";
    const color = highlight ? hotColor : baseColor;
    context.save();
    context.translate(x, y);
    context.rotate(particle.angle);
    if (highlight) context.globalCompositeOperation = "screen";
    if (particle.kind === "haze") {
      const spriteSize = particle.size * scale;
      context.globalAlpha = alpha * (highlight ? 0.2 : 0.055);
      context.drawImage(
        sprites[particle.sprite],
        -spriteSize,
        -spriteSize,
        spriteSize * 2,
        spriteSize * 2
      );
    } else if (particle.kind === "flake") {
      const spriteSize = particle.size * scale;
      context.globalAlpha = alpha * 0.74;
      context.drawImage(
        sprites[particle.sprite],
        -spriteSize,
        -spriteSize,
        spriteSize * 2,
        spriteSize * 2
      );
    } else {
      const radius = particle.size * scale * (highlight ? 1.08 : 1);
      context.fillStyle = `rgba(${color},${alpha})`;
      context.beginPath();
      context.ellipse(0, 0, radius, radius * 0.76, 0, 0, Math.PI * 2);
      context.fill();
      if (highlight && lightAmount > 0.78 && particle.phase > 5.45) {
        context.fillStyle = `rgba(255,238,213,${alpha * 0.65})`;
        context.beginPath();
        context.arc(0, 0, Math.max(0.35, radius * 0.38), 0, Math.PI * 2);
        context.fill();
      }
    }
    context.restore();
  };
  const draw = () => {
    if (hv() !== 'orig') return;
    if (!heroVisible) { if (motion) animationFrame = requestAnimationFrame(draw); return; }
    time += !motion ? 0 : 0.012;
    pointer.x += (pointer.targetX - pointer.x) * 0.072;
    pointer.y += (pointer.targetY - pointer.y) * 0.072;
    pointer.velocityX *= 0.84;
    pointer.velocityY *= 0.84;
    charge += ((pressed ? 1 : 0) - charge) * (pressed ? 0.028 : 0.045);
    shock *= 0.93;
    context.clearRect(0, 0, width, height);
    const compact = width < 720;
    const centerX = compact ? width * 0.61 : width * 0.69;
    const centerY = compact ? height * 0.67 : height * 0.53;
    const sceneScale = Math.min(
      compact ? width * 0.31 : width * 0.19,
      compact ? height * 0.27 : height * 0.355
    );
    const pointerX = pointer.x / Math.max(width, 1) - 0.5;
    const pointerY = pointer.y / Math.max(height, 1) - 0.5;
    const rotationY = -0.24 + Math.sin(time * 0.24) * 0.12 + pointerX * (0.28 + charge * 0.24) + time * charge * 0.1;
    const rotationX = 0.16 + Math.cos(time * 0.19) * 0.055 - pointerY * 0.17;
    const morph = smooth(charge);
    const lightStartX = width * 1.1;
    const lightStartY = -height * 0.22;
    const lightDx = pointer.x - lightStartX;
    const lightDy = pointer.y - lightStartY;
    const lightLength = Math.hypot(lightDx, lightDy) || 1;
    const lightX = lightDx / lightLength;
    const lightY = lightDy / lightLength;
    const lightEndX = pointer.x + lightX * Math.max(width, height) * 0.85;
    const lightEndY = pointer.y + lightY * Math.max(width, height) * 0.85;
    const lightRadius = (compact ? 104 : Math.min(220, width * 0.155)) * (1 + charge * 0.18);
    const backgroundGlow = context.createRadialGradient(
      centerX,
      centerY,
      0,
      centerX,
      centerY,
      sceneScale * 2.75
    );
    backgroundGlow.addColorStop(0, `rgba(255,116,34,${0.045 + charge * 0.05})`);
    backgroundGlow.addColorStop(0.38, "rgba(13,17,15,0.17)");
    backgroundGlow.addColorStop(1, "rgba(13,17,15,0)");
    context.fillStyle = backgroundGlow;
    context.fillRect(0, 0, width, height);
    const projected = [];
    const projectedByIndex = Array(particles.length).fill(null);
    for (const particle of particles) {
      if (!!motion) {
        const recovery = 48e-4 + charge * 15e-4;
        particle.velocityX += -particle.offsetX * recovery;
        particle.velocityY += -particle.offsetY * recovery;
        particle.velocityZ += -particle.offsetZ * recovery;
        particle.velocityX += Math.sin(time * particle.drift + particle.phase) * 55e-5;
        particle.velocityY += Math.cos(time * particle.drift * 0.78 + particle.phase) * 55e-5;
        particle.velocityX *= 0.956;
        particle.velocityY *= 0.956;
        particle.velocityZ *= 0.956;
        particle.offsetX += particle.velocityX;
        particle.offsetY += particle.velocityY;
        particle.offsetZ += particle.velocityZ;
        particle.angle += particle.spin + particle.velocityX * 9e-3;
      }
      const wave = Math.sin(time * (0.82 + charge * 1.4) + particle.phase + particle.ax * 1.7) * (particle.sculpture ? 0.042 + charge * 0.035 : 0.075);
      const shockWave = shock * Math.sin(particle.ax * 4.2 - time * 5.5 + particle.phase) * 0.08;
      const baseX = particle.ax + (particle.bx - particle.ax) * morph;
      const baseY = particle.ay + (particle.by - particle.ay) * morph;
      const baseZ = particle.az + (particle.bz - particle.az) * morph;
      const x = baseX + particle.offsetX + shockWave * baseX;
      const y = baseY + particle.offsetY + wave + shockWave * baseY;
      const z = baseZ + particle.offsetZ + Math.cos(time * 0.63 + particle.phase) * 0.025 + shockWave * baseZ;
      const xY = x * Math.cos(rotationY) + z * Math.sin(rotationY);
      const zY = -x * Math.sin(rotationY) + z * Math.cos(rotationY);
      const yX = y * Math.cos(rotationX) - zY * Math.sin(rotationX);
      const zX = y * Math.sin(rotationX) + zY * Math.cos(rotationX);
      const perspective = 3.85 / (4.7 - zX);
      const screenX = centerX + xY * sceneScale * perspective;
      const screenY = centerY + yX * sceneScale * perspective;
      const projectedScale = perspective * (0.5 + particle.depth * 0.76) * (1 + charge * 0.08);
      const cursorDx = screenX - pointer.targetX;
      const cursorDy = screenY - pointer.targetY;
      const cursorDistance = Math.hypot(cursorDx, cursorDy);
      const disruptionRadius = (compact ? 100 : 150) * (1 + charge * 0.28);
      if (!!motion && cursorDistance < disruptionRadius) {
        const safe = Math.max(cursorDistance, 1);
        const falloff = Math.pow(1 - cursorDistance / disruptionRadius, 2);
        const direction = pressed ? -1 : 1;
        const kick = falloff * (pressed ? 0.012 : 0.027) * (0.65 + particle.depth);
        const normalX = cursorDx / safe;
        const normalY = cursorDy / safe;
        particle.velocityX += normalX * kick * direction - normalY * kick * charge * 0.72 + pointer.velocityX * 3e-4 * falloff;
        particle.velocityY += normalY * kick * direction + normalX * kick * charge * 0.72 + pointer.velocityY * 3e-4 * falloff;
        particle.velocityZ += falloff * (pressed ? 0.018 : 9e-3);
      }
      const lightDistance = distanceToSegment(
        screenX,
        screenY,
        lightStartX,
        lightStartY,
        lightEndX,
        lightEndY
      );
      const lightAmount = Math.max(0, 1 - lightDistance / lightRadius);
      const item = {
        particle,
        x: screenX,
        y: screenY,
        z: zX,
        scale: projectedScale,
        illuminated: lightAmount > 0,
        lightAmount
      };
      projected.push(item);
      projectedByIndex[particle.index] = item;
    }
    context.save();
    context.lineWidth = 0.55;
    context.strokeStyle = `rgba(220,225,217,${0.045 + charge * 0.035})`;
    context.beginPath();
    for (let index = 0; index < sculptureCount; index += 1) {
      const current = projectedByIndex[index];
      if (!current) continue;
      const particle = current.particle;
      if (particle.column < columns - 1 && particle.row % 2 === 0) {
        const next = projectedByIndex[index + 1];
        if (next && Math.hypot(next.x - current.x, next.y - current.y) < 42) {
          context.moveTo(current.x, current.y);
          context.lineTo(next.x, next.y);
        }
      }
      if (particle.row < rows - 1 && particle.column % 5 === 0) {
        const next = projectedByIndex[index + columns];
        if (next && Math.hypot(next.x - current.x, next.y - current.y) < 44) {
          context.moveTo(current.x, current.y);
          context.lineTo(next.x, next.y);
        }
      }
    }
    context.stroke();
    context.restore();
    projected.sort((a, b) => a.z - b.z);
    for (const item of projected) drawParticle(item, false);
    const wideLight = context.createLinearGradient(lightStartX, lightStartY, lightEndX, lightEndY);
    wideLight.addColorStop(0, "rgba(255,111,26,0)");
    wideLight.addColorStop(0.24, `rgba(255,104,18,${0.15 + charge * 0.07})`);
    wideLight.addColorStop(0.58, `rgba(255,144,75,${0.21 + charge * 0.08})`);
    wideLight.addColorStop(0.85, "rgba(255,190,132,0.08)");
    wideLight.addColorStop(1, "rgba(255,111,26,0)");
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = `blur(${compact ? 46 : 76}px)`;
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 2.15;
    context.strokeStyle = wideLight;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = `blur(${compact ? 15 : 25}px)`;
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 0.54;
    context.strokeStyle = `rgba(255,193,137,${0.26 + charge * 0.16})`;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    context.save();
    context.globalCompositeOperation = "screen";
    context.filter = "blur(7px)";
    context.lineCap = "butt";
    context.lineWidth = lightRadius * 0.09;
    context.strokeStyle = `rgba(255,235,211,${0.16 + charge * 0.18})`;
    context.beginPath();
    context.moveTo(lightStartX, lightStartY);
    context.lineTo(lightEndX, lightEndY);
    context.stroke();
    context.restore();
    for (const item of projected) {
      if (item.illuminated) drawParticle(item, true);
    }
    context.save();
    context.globalCompositeOperation = "soft-light";
    context.globalAlpha = 0.32;
    context.imageSmoothingEnabled = false;
    if (grainTexture) context.drawImage(grainTexture, 0, 0, width, height);
    context.restore();
    if (motion) animationFrame = requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", updatePointer);
  window.addEventListener("pointerdown", pointerDown);
  window.addEventListener("pointerup", pointerUp);
  window.addEventListener("pointercancel", pointerUp);

 return{draw,resize,stop:()=>cancelAnimationFrame(animationFrame)};
})();

function syncHero(){hDark=hv()==='orig'||themeNow()==='dark';heroEl.dataset.hdark=topEl.dataset.hdark=hDark?'1':'0';
 document.querySelectorAll('.hvar [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===hv()))}
function draw(){(hv()==='orig'?orig:spot).draw()}
function activate(){syncHero();spot.stop();orig.stop();const e=hv()==='orig'?orig:spot;e.resize();e.draw()}
document.querySelectorAll('.hvar [data-v]').forEach(b=>b.onclick=()=>{d.dataset.hv=b.dataset.v;store('raizo-hv',b.dataset.v);activate()});
new MutationObserver(()=>{syncHero();if(!motion)draw()}).observe(d,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{syncHero();if(!motion)draw()});
function headerState(){topEl.dataset.over=scrollY<24?'1':'0'}
addEventListener('scroll',headerState,{passive:true});headerState();
new IntersectionObserver(es=>{heroVisible=es[0].isIntersecting},{threshold:0}).observe(heroEl);
spot.init();activate();
window.__draw=draw;
markTheme();
/* accent variants (test) */
function setKw(k){d.dataset.kw=k;store('raizo-kw',k);document.querySelectorAll('.hvar [data-kw]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kw===k))}
document.querySelectorAll('.hvar [data-kw]').forEach(b=>b.onclick=()=>{setKw(b.dataset.kw);});
setKw('color');
/* demo chat */
const msgs=document.getElementById('msgs'),crm=document.getElementById('crm'),quick=document.getElementById('quick'),phone=document.querySelector('.phone');
const CHK={'Telegram':'tg','MAX':'max','ВКонтакте':'vk','WhatsApp':'wa','Instagram':'ig'};
let channel='Telegram',voice='ai',run=0,mode='auto',clock=0;
const intro=()=>voice==='ai'?L('Здравствуйте! Я Рэй, ИИ-помощник Анны.'):L('Здравствуйте! Это Анна.');
const who=()=>voice==='ai'?L('Анна'):L('Я');
function script(){return[
 ['b',L('Здравствуйте! Есть что-то для уборки без бытовой химии? Дома маленький ребёнок'),'02:47'],
 ['r',intro()+L(' Да, есть. Подскажите, что важнее: кухня и плита или полы и пыль?'),'02:47'],
 ['b',L('Кухня в первую очередь'),'02:48'],
 ['r',L('Тогда подойдёт стартовый набор для кухни: салфетка из микрофибры и концентрат для посуды на растительной основе. Свежий жир салфетка убирает одной водой. Набор стоит 2 980 ₽.'),'02:48'],
 ['b',L('А правда отмывает без средств?'),'02:50'],
 ['r',L('Свежие и средние загрязнения — да, за счёт микроволокна. Для пригоревшего пригодится концентрат из набора. Оформим?'),'02:50'],
 ['b',L('Давайте'),'02:51'],
 ['r',L('Отлично! Как вас зовут и куда доставить?'),'02:51'],
 ['b',L('Ирина, Казань, пункт выдачи на Баумана'),'02:52'],
 ['r',L('Готово, Ирина! Заказ оформлен. ')+who()+L(' свяжется с вами утром, чтобы подтвердить. Спасибо!'),'02:53']]}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const tm=()=>{const m=47+clock;return '02:'+String(Math.min(m,59)).padStart(2,'0')};
function bubble(w,text,time){const el=document.createElement('div');el.className='m'+(w==='b'?' b':'');el.textContent=text;const s=document.createElement('span');s.className='t';s.textContent=time;el.appendChild(s);msgs.appendChild(el);msgs.scrollTop=msgs.scrollHeight}
async function typing(text,id){const ty=document.createElement('div');ty.className='typing';ty.innerHTML='<i></i><i></i><i></i>';msgs.appendChild(ty);msgs.scrollTop=msgs.scrollHeight;
 await sleep(motion?1300+Math.min(text.length*18,2000):250);ty.remove();return id===run}
function setCrm(o){const f={crmBadge:L('Новый заказ'),crmTime:'02:53',crmSum:'2 980 ₽',crmWho:L('Ирина, Казань'),crmItemL:L('Товар'),crmItem:L('Набор для кухни'),crmState:L('Ждёт подтверждения'),...o};
 for(const k in f)document.getElementById(k).textContent=L(f[k]);document.getElementById('crmSrc').textContent=L(channel)}
async function play(instant){
 const id=++run;msgs.innerHTML='';quick.innerHTML='';crm.classList.remove('on');setCrm({});
 const fast=instant||!motion;
 for(const [w,text,time] of script()){
  if(id!==run)return;
  if(!fast){if(w==='r'){if(!await typing(text,id))return}else{await sleep(1100);if(id!==run)return}}
  bubble(w,text,time)}
 if(id===run)crm.classList.add('on')}

/* «Спросить самому»: покупатель выбирает вопросы, Рэй отвечает по каталогу */
let item={name:L('Набор для кухни'),sum:'2 980 ₽'};
const TREE={
 start:{r:()=>intro()+L(' Отвечаю по каталогу и помогаю оформить заказ. Что вас интересует?'),o:['kitchen','gift','deliv','partner']},
 menu:{b:('У меня другой вопрос'),r:()=>L('Конечно! Выберите, что подсказать.'),o:['kitchen','gift','deliv','partner']},
 kitchen:{l:('Уборка на кухне без химии'),b:('Есть что-то для кухни без бытовой химии?'),r:()=>L('Да, стартовый набор для кухни: салфетка из микрофибры и концентрат для посуды на растительной основе. Свежий жир салфетка убирает одной водой. Набор стоит 2 980 ₽.'),o:['works','order','menu'],set:{name:('Набор для кухни'),sum:'2 980 ₽'}},
 works:{l:('Правда отмывает без средств?'),b:('А правда отмывает без средств?'),r:()=>L('Свежие и средние загрязнения — да, за счёт микроволокна. Для пригоревшего пригодится концентрат из набора. Оформим?'),o:['order','menu']},
 gift:{l:('Подарок до 3 000 ₽'),b:('Нужен подарок до 3 000 ₽'),r:()=>L('Есть набор салфеток для всего дома в подарочной коробке за 2 450 ₽: для кухни, стекла и пыли. Его любят дарить тем, кто ценит порядок. Оформить?'),o:['order','kitchen','menu'],set:{name:('Набор для дома'),sum:'2 450 ₽'}},
 deliv:{l:('Как работает доставка?'),b:('Как работает доставка?'),r:()=>L('Доставляем в пункты выдачи по России, обычно за 2–5 дней. Стоимость зависит от города, точную сумму ')+(voice==='ai'?L('Анна подтвердит'):L('я подтвержу'))+L(' при оформлении.'),o:['kitchen','gift','menu']},
 partner:{l:('Скидка на большой заказ?'),b:('Хочу заказать 20 наборов для офиса. Будет скидка?'),r:()=>voice==='ai'?L('Про оптовые цены лучше расскажет сама Анна, я уже передал ей ваш вопрос. Она напишет вам утром. А пока могу помочь с выбором.'):L('Про оптовые цены расскажу подробно утром, записала ваш вопрос. А пока могу помочь с выбором.'),o:['kitchen','gift'],
  crm:()=>({crmBadge:L('Передано Анне'),crmSum:L('Вопрос'),crmWho:L('Новый контакт'),crmItemL:L('Тема'),crmItem:L('Оптовый заказ'),crmState:L('Ответ утром')})},
 order:{l:('Оформить заказ'),b:('Давайте оформим'),r:()=>L('Отлично! Как вас зовут и куда доставить?'),o:['addr']},
 addr:{l:('Ирина, Казань, ПВЗ на Баумана'),b:('Ирина, Казань, пункт выдачи на Баумана'),r:()=>L('Готово, Ирина! Заказ на ')+item.sum+L(' оформлен. ')+who()+L(' свяжется с вами утром, чтобы подтвердить. Спасибо!'),o:['again'],
  crm:()=>({crmSum:item.sum,crmItem:item.name})},
 again:{l:('↺ Начать заново')}};
function options(keys,id){quick.innerHTML='';(keys||[]).forEach(k=>{const b=document.createElement('button');b.textContent=L(TREE[k].l||'Другой вопрос');b.onclick=()=>step(k,id);quick.appendChild(b)})}
async function step(k,id){
 if(id!==run)return;if(k==='again')return startAsk();
 const n=TREE[k];quick.querySelectorAll('button').forEach(b=>b.disabled=true);
 if(n.b){bubble('b',L(n.b),tm());clock++;await sleep(motion?600:0);if(id!==run)return}
 if(n.set)item={...n.set};
 const text=n.r();if(!await typing(text,id))return;
 bubble('r',text,tm());
 if(n.crm){setCrm({crmTime:tm(),...n.crm()});crm.classList.add('on')}
 options(n.o,id)}
function startAsk(){const id=++run;clock=0;item={name:L('Набор для кухни'),sum:'2 980 ₽'};msgs.innerHTML='';quick.innerHTML='';crm.classList.remove('on');step('start',id)}

function setHeader(){
 document.getElementById('chatName').textContent=voice==='ai'?L('Рэй · помощник Анны'):L('Анна Смирнова');
 document.getElementById('chatSub').textContent=L('в ')+L(channel)+L(' · отвечает сразу');
 document.getElementById('crmSrc').textContent=L(channel);phone.dataset.ch=CHK[channel];
 document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===channel))}
function setMode(m,instant){mode=m;document.querySelectorAll('.modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));
 document.getElementById('replay').hidden=m!=='auto';document.getElementById('askHint').hidden=m!=='ask';
 if(m==='ask')startAsk();else play(instant)}
document.querySelectorAll('.modes button').forEach(b=>b.onclick=()=>{if(b.dataset.m!==mode)setMode(b.dataset.m,false)});
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{channel=b.dataset.c;setHeader()});
document.getElementById('replay').onclick=()=>play(false);
document.querySelectorAll('input[name=voice]').forEach(r=>r.onchange=()=>{voice=r.value;setHeader();mode==='ask'?startAsk():play(true)});
setHeader();
setMode('auto',true);
let started=false;
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!started){started=true;if(motion&&mode==='auto')play(false)}})},{threshold:.35});
io.observe(document.getElementById('demo'));
/* login (route #login) */
const lg=document.getElementById('login'),lgMsg=document.getElementById('lgMsg');
function route(){const on=location.hash==='#login';lg.hidden=!on;document.body.style.overflow=on?'hidden':'';if(on){lgMsg.textContent='';lg.scrollTop=0}}
addEventListener('hashchange',route);route();
document.getElementById('lgBack').onclick=()=>{location.hash='hero'};
document.querySelectorAll('.sso').forEach(b=>b.onclick=()=>{lgMsg.textContent=L('Вход через ')+L(b.dataset.sso)+L(' появится при запуске. Это прототип.')});
document.getElementById('lgEye').onclick=()=>{const p=document.getElementById('lgPass');const sh=p.type==='password';p.type=sh?'text':'password';document.getElementById('lgEye').setAttribute('aria-label',sh?L('Скрыть пароль'):L('Показать пароль'))};
document.getElementById('lgForgot').onclick=e=>{e.preventDefault();lgMsg.textContent=L('Ссылку для сброса пароля пришлём на почту. Это прототип.')};
document.getElementById('lgReg').onclick=e=>{e.preventDefault();lgMsg.textContent=L('Регистрация появится при запуске. А пока попробуйте Рэя бесплатно.')};
document.getElementById('lgForm').addEventListener('submit',e=>{e.preventDefault();const m=document.getElementById('lgMail').value.trim(),p=document.getElementById('lgPass').value;
 lgMsg.textContent=!/^\S+@\S+\.\S+$/.test(m)?L('Введите почту, например anna@example.ru'):!p?L('Введите пароль'):L('Это прототип: вход появится при запуске.')});
/* pricing */
document.querySelectorAll('.per button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.per button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 const y=b.dataset.p==='y';
 document.querySelectorAll('.price').forEach(p=>{const m=+p.dataset.m,v=y?Math.round(m*.8/10)*10:m;p.innerHTML=v.toLocaleString(lang==='en'?'en-US':'ru-RU').replace(/ /g,' ')+' ₽<small>'+L('/ мес')+(y?L(', при оплате за год'):'')+'</small>'})});
/* form */
document.getElementById('lead').addEventListener('submit',e=>{e.preventDefault();const v=document.getElementById('contact').value.trim();
 const good=/^@?[A-Za-z0-9_]{4,}$/.test(v)||v.replace(/\D/g,'').length>=10;
 document.getElementById('ok').hidden=!good;document.getElementById('err').hidden=good});
/* industries */
const T=(ru,en)=>lang==='en'?en:ru;
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P=a=>Array.isArray(a)?T(a[0],a[1]):a;
const ICH={tg:{n:'Telegram',c:'#2AABEE',in:['в','on']},max:{n:'MAX',c:'#7A5CFF',in:['в','on']},vk:{n:['ВКонтакте','VK'],c:'#2787F5',in:['во','on']},wa:{n:'WhatsApp',c:'#25D366',in:['в','on']},ig:{n:'Instagram',c:'#E1306C',in:['в','on']}};
const ICHK=['tg','max','vk','wa','ig'];
const IND=[
 {id:'mlm',n:['Сетевой бизнес','Network marketing'],tag:['Продаёт по каталогу, пока вы спите','Sells from your catalog while you sleep'],hue:'#FFA10A',biz:['Анна Смирнова','Lucy Smith'],ch:'tg',m:[
  {t:'02:47',who:['Ольга','Olivia'],h:['Ночной заказ, пока вы спите','A night order while you sleep'],
   d:['Посреди ночи покупательница пишет {in}. Рэй отвечает по [[каталогу]], оформляет заказ и записывает его в [[таблицу заказов]]. Утром остаётся только отправить посылку.','In the middle of the night a customer writes {in}. Ray answers from the [[catalog]], places the order and logs it in your [[order sheet]]. In the morning, all that’s left is to ship it.'],
   s:[['c','Здравствуйте! Есть концентрат для стирки без запаха?','Hi! Do you have a fragrance-free laundry concentrate?'],
      ['r','Есть: «Чистый лист» без отдушек, 1 290 ₽. По каталогу 1 л хватает на 50 стирок. Оформить?','Yes: “Clean Sheet”, fragrance-free, 1 290 ₽. According to the catalog, 1 L lasts 50 washes. Shall I place the order?'],
      ['c','Да, с доставкой в Казань','Yes, with delivery to Kazan'],
      ['r','Готово! Анна отправит заказ утром.','Done! Lucy will ship it in the morning.'],
      ['w',{t:'rows',title:['Заказ №1048','Order #1048'],rows:[[['Концентрат «Чистый лист»','“Clean Sheet” concentrate'],'1 290 ₽'],[['Доставка','Delivery'],['Казань, пункт выдачи','Kazan, pickup point']]],pill:['Ждёт отправки','Awaiting shipment'],pc:'wait'}]],
   cap:['Заказ уже в таблице, Анна увидит его утром','The order is already in your sheet, Lucy will see it in the morning']},
  {t:'09:00',own:1,who:['Рэй','Ray'],h:['Утренняя сводка к кофе','A morning summary with your coffee'],
   d:['Пока вы спали, Рэй вёл диалоги. Утром он присылает [[сводку]]: что продано, кто ждёт ответа и какие вопросы он не стал решать сам, а оставил вам.','While you slept, Ray handled the chats. In the morning he sends a [[summary]]: what sold, who’s waiting for a reply and which questions he left for you instead of answering himself.'],
   s:[['r','Доброе утро, Анна! Вот что было за ночь:','Good morning, Lucy! Here’s what happened overnight:'],
      ['w',{t:'rows',title:['Сводка за ночь','Overnight summary'],rows:[[['Заказы','Orders'],'3 · 4 680 ₽'],[['Диалоги','Chats'],'12'],[['Ждут вас','Waiting for you'],['2 вопроса','2 questions']]]}],
      ['r','Один покупатель спрашивает про партнёрство. Это ваш вопрос: я ничего не обещал про доход.','One buyer is asking about partnership. That one’s yours: I didn’t promise anything about income.'],
      ['c','Спасибо, напишу ему сама','Thanks, I’ll message him myself']],
   cap:['Сложные вопросы Рэй передаёт вам, а не выдумывает ответ','Ray hands tricky questions to you instead of making up an answer']},
  {t:'19:30',who:['Ольга','Olivia'],h:['Повторный заказ через месяц','A repeat order a month later'],
   d:['Через 30 дней Рэй напоминает покупательнице о концентрате: один раз и без давления. Она заказывает снова, а вы получаете [[повторную продажу]] без ручной переписки.','After 30 days Ray reminds the customer about the concentrate: once, with no pressure. She orders again, and you get a [[repeat sale]] without typing a word.'],
   s:[['s','Через 30 дней','30 days later'],
      ['r','Добрый вечер, Ольга! Месяц назад вы брали «Чистый лист», он как раз должен заканчиваться. Повторить заказ?','Good evening, Olivia! You bought “Clean Sheet” a month ago, so it’s probably running out. Shall I repeat the order?'],
      ['c','Да, вовремя! И добавьте бальзам для рук','Yes, perfect timing! And add a hand balm'],
      ['r','Добавил. Доставка в Казань, как в прошлый раз.','Added. Delivery to Kazan, same as last time.'],
      ['w',{t:'rows',title:['Заказ №1093','Order #1093'],rows:[[['Концентрат','Concentrate'],'1 290 ₽'],[['Бальзам для рук','Hand balm'],'690 ₽'],[['Итого','Total'],'1 980 ₽']]}]],
   cap:['Напоминание приходит один раз, без спама','The reminder comes once, no spam']}]},
 {id:'shop',n:['Интернет-магазины','Online stores'],tag:['Подбирает размер и оформляет заказ','Finds the right size and places the order'],hue:'#E07A4F',biz:['Магазин «Тропа»','Tropa store'],ch:'ig',m:[
  {t:'11:20',who:['Кирилл','Kevin'],h:['Подбор размера в директе','Finding the size in DMs'],
   d:['Покупатель видит кеды {in} и сомневается в размере. Рэй сверяется с [[размерной сеткой]] и [[остатками]] на складе и сразу оформляет заказ в переписке.','A buyer sees sneakers {in} and isn’t sure about the size. Ray checks the [[size chart]] and [[stock]], then places the order right in the chat.'],
   s:[['c','Есть бежевые в 38? Иногда ношу 39','Do you have the beige ones in 38? Sometimes I wear 39'],
      ['r','По таблице магазина модель маломерит, лучше взять 39. Бежевые в 39 есть, последняя пара!','According to the store’s size chart this model runs small, so 39 is better. Beige in 39 is in stock, the last pair!'],
      ['w',{t:'product',name:['Кеды Cloud, бежевые','Cloud sneakers, beige'],price:'5 990 ₽',sizes:['37','38','39','40'],sel:2,off:[0],btn:['Оформить · доставка завтра','Order · delivery tomorrow']}],
      ['c','Беру, оформляйте','I’ll take them, go ahead']],
   cap:['Размер подобран по таблице магазина, а не наугад','The size comes from the store’s chart, not a guess']},
  {t:'16:05',who:['Вера','Vera'],h:['Сомнения из-за цены','Second thoughts about the price'],
   d:['Покупательнице кажется, что дорого. Рэй не выдумывает скидку: он предлагает то, что есть в [[каталоге]], — похожую модель дешевле и [[бесплатную доставку]] от 4 000 ₽.','The buyer thinks it’s too pricey. Ray doesn’t invent a discount: he offers what’s in the [[catalog]] — a similar, cheaper model and [[free delivery]] on orders over 4 000 ₽.'],
   s:[['c','Красивые, но 5 990 дороговато','They’re nice, but 5 990 is a bit much'],
      ['r','Понимаю. Есть похожая модель Lite за 4 490 ₽, и доставка для неё бесплатная.','I get it. There’s a similar Lite model for 4 490 ₽, and delivery is free for it.'],
      ['w',{t:'product',name:['Кеды Lite, бежевые','Lite sneakers, beige'],price:'4 490 ₽',sizes:['37','38','39','40'],sel:1,off:[3],btn:['Бесплатная доставка','Free delivery']}],
      ['c','О, давайте Lite в 38','Oh, Lite in 38 then']],
   cap:['Только реальные условия магазина, никаких выдуманных скидок','Only the store’s real terms, no made-up discounts']},
  {t:'23:40',who:['Артём','Adam'],h:['Вопрос о возврате в полночь','A returns question at midnight'],
   d:['Ночью команда спит, а у покупателя вопрос о [[возврате]]. Рэй отвечает по [[условиям магазина]] и сразу присылает короткую инструкцию.','The team is asleep, but a buyer has a question about [[returns]]. Ray answers from the [[store’s terms]] and sends a short how-to right away.'],
   s:[['c','Если не подойдут, можно вернуть?','If they don’t fit, can I return them?'],
      ['r','Да, в течение 14 дней, если сохранены бирки и коробка. Вот как это сделать:','Yes, within 14 days if the tags and box are intact. Here’s how:'],
      ['w',{t:'check',title:['Возврат в 3 шага','Returns in 3 steps'],items:[['Напишите сюда «возврат»','Write “return” here'],['Сдайте коробку в пункт выдачи','Drop the box at a pickup point'],['Деньги вернутся после проверки','You’ll get a refund after inspection']]}]],
   cap:['Рэй отвечает по вашим условиям, даже ночью','Ray answers by your terms, even at night']}]},
 {id:'edu',n:['Блогеры и онлайн-курсы','Creators and online courses'],tag:['Превращает комментарии в продажи','Turns comments into sales'],hue:'#9B87F5',biz:['Школа Марины Лис','Marina Lis School'],ch:'vk',m:[
  {t:'10:00',who:['Настя','Nora'],h:['Комментарий «хочу» под постом','An “I want it” comment under a post'],
   d:['Под постом {in} пишут «хочу». Рэй за секунды отвечает в [[личные сообщения]], рассказывает о [[тарифах]] и помогает выбрать, пока интерес не остыл.','Someone comments “I want it” under a post {in}. Within seconds Ray replies in [[direct messages]], explains the [[plans]] and helps choose while the interest is still warm.'],
   s:[['s','Комментарий под постом: «хочу!»','Comment under the post: “I want it!”'],
      ['r','Привет! Увидел ваш комментарий. Есть два тарифа: самостоятельный и с куратором. Какой ближе?','Hi! I saw your comment. There are two plans: self-paced and with a mentor. Which suits you?'],
      ['w',{t:'plans',plans:[[['Сам','Self-paced'],'9 900 ₽',0],[['С куратором','With a mentor'],'19 900 ₽',1]],hot:['Выбирают чаще','Most chosen']}],
      ['c','А чем отличается с куратором?','What’s different with a mentor?'],
      ['r','Куратор проверяет домашние задания и отвечает на вопросы в чате курса.','The mentor checks your homework and answers questions in the course chat.']],
   cap:['Ответ в личку приходит за секунды','The DM reply arrives within seconds']},
  {t:'14:30',who:['Илья','Ian'],h:['Сомнения: «нет времени»','Doubts: “I don’t have time”'],
   d:['Человек хочет на курс, но боится не успевать. Рэй отвечает фактами из [[программы]] и предлагает начать с [[бесплатного урока]] вместо давления.','Someone wants the course but worries about time. Ray answers with facts from the [[curriculum]] and suggests starting with a [[free lesson]] instead of pushing.'],
   s:[['c','Хочу, но совсем нет времени','I want to, but I have no time at all'],
      ['r','Уроки по 15 минут, смотреть можно когда удобно, доступ сохраняется на год. Начнём с бесплатного урока?','Lessons are 15 minutes, you can watch whenever you like, and access lasts a year. Want to start with a free lesson?'],
      ['w',{t:'rows',title:['Бесплатный урок','Free lesson'],rows:[[['Длительность','Length'],['15 минут','15 minutes']],[['Формат','Format'],['Видео и задание','Video + task']],[['Доступ','Access'],['Сразу','Right away']]]}],
      ['c','Давайте!','Let’s do it!']],
   cap:['Вместо давления — пробный шаг','A trial step instead of pressure']},
  {t:'21:00',who:['Катя','Kate'],h:['Оплата и доступ к курсу','Payment and course access'],
   d:['Вечером человек готов купить. Рэй присылает [[ссылку на оплату]], а после оплаты сразу открывает [[доступ к курсу]].','In the evening someone is ready to buy. Ray sends a [[payment link]] and opens [[course access]] as soon as the payment goes through.'],
   s:[['c','Беру с куратором. Можно в рассрочку?','I’ll take the mentor plan. Can I pay in installments?'],
      ['r','Да, по условиям школы — 4 платежа без переплаты. Вот ссылка на оплату.','Yes, under the school’s terms: 4 payments with no markup. Here’s the payment link.'],
      ['w',{t:'rows',title:['Оплата','Payment'],rows:[[['Тариф','Plan'],['С куратором','With a mentor']],[['Сумма','Total'],'19 900 ₽'],[['Рассрочка','Installments'],'4 × 4 975 ₽']],pill:['Оплачено','Paid']}],
      ['r','Оплата прошла! Доступ к курсу уже открыт.','Payment received! Your course access is open.']],
   cap:['Доступ открывается сразу, без ручной работы','Access opens instantly, no manual work']}]},
 {id:'beauty',n:['Салоны красоты','Beauty salons'],tag:['Записывает без звонков и переписки','Books clients without calls or back-and-forth'],hue:'#E58FAE',biz:['Студия «Нюанс»','Nuance studio'],ch:'wa',m:[
  {t:'08:15',who:['Света','Sophie'],h:['Запись до открытия','Booking before opening hours'],
   d:['Студия открывается в 10, а клиентка пишет {in} в 8 утра. Рэй видит свободные окна в [[расписании]] мастеров и записывает её без звонков.','The studio opens at 10, but a client writes {in} at 8 AM. Ray sees the free slots in the stylists’ [[schedule]] and books her without a call.'],
   s:[['c','Можно на маникюр в четверг после обеда?','Can I book a manicure on Thursday afternoon?'],
      ['r','Да, к Алине есть окна в 14:00 и 16:30. Записать на 14:00?','Yes, Alina has openings at 2:00 and 4:30 PM. Shall I book 2:00?'],
      ['w',{t:'slots',title:['Четверг · Алина','Thursday · Alina'],slots:[['12:00','12:00 PM',1],['14:00','2:00 PM',0,1],['16:30','4:30 PM'],['18:00','6:00 PM',1]],meta:['Маникюр с покрытием · 2 500 ₽','Gel manicure · 2 500 ₽']}],
      ['c','Да, на 14:00','Yes, 2:00 please']],
   cap:['Запись сразу появляется в расписании студии','The booking shows up in the studio’s schedule right away']},
  {t:'12:00',who:['Света','Sophie'],h:['Напоминание о визите','A visit reminder'],
   d:['За 2 часа до визита Рэй напоминает о записи и уточняет, всё ли в силе. Если клиентка не успевает, он сразу предлагает другое [[время]].','Two hours before the visit Ray sends a reminder and checks that everything’s still on. If the client can’t make it, he offers another [[time]] right away.'],
   s:[['r','Добрый день, Света! Напоминаю: сегодня в 14:00 маникюр у Алины. Всё в силе?','Hi Sophie! A reminder: manicure with Alina today at 2:00 PM. Still on?'],
      ['c','Да, буду!','Yes, I’ll be there!'],
      ['r','Отлично, ждём вас!','Great, see you then!'],
      ['w',{t:'rows',title:['Запись подтверждена','Booking confirmed'],rows:[[['Услуга','Service'],['Маникюр с покрытием','Gel manicure']],[['Мастер','Stylist'],['Алина','Alina']],[['Время','Time'],['Сегодня, 14:00','Today, 2:00 PM']]]}]],
   cap:['Меньше неявок без звонков администратора','Fewer no-shows, no admin calls']},
  {t:'20:45',who:['Марина','Mia'],h:['Перенос записи','Rescheduling'],
   d:['Планы поменялись, и клиентка просит перенести визит. Рэй находит новое время в [[расписании]], переносит запись и освобождает старое окно для других.','Plans changed and the client asks to reschedule. Ray finds a new time in the [[schedule]], moves the booking and frees the old slot for others.'],
   s:[['c','Не успеваю в четверг. Можно на субботу?','I can’t make Thursday. Could we do Saturday?'],
      ['r','Конечно. В субботу у Алины свободно в 11:00 и 15:30. Какое удобнее?','Of course. On Saturday Alina is free at 11:00 AM and 3:30 PM. Which works better?'],
      ['w',{t:'slots',title:['Суббота · Алина','Saturday · Alina'],slots:[['10:00','10:00 AM',1],['11:00','11:00 AM',0,1],['15:30','3:30 PM'],['18:00','6:00 PM',1]],meta:['Запись перенесена с четверга','Moved from Thursday']}],
      ['c','В 11, спасибо!','11, thanks!']],
   cap:['Старое окно сразу освобождается для других','The old slot opens up for others right away']}]},
 {id:'fit',n:['Фитнес и спорт','Fitness and sports'],tag:['Приводит на пробное и продлевает абонементы','Brings people to a trial and renews memberships'],hue:'#6DBE7E',biz:['Клуб «Пульс»','Pulse club'],ch:'tg',m:[
  {t:'07:30',who:['Денис','Dan'],h:['Запись на пробное','Booking a trial class'],
   d:['Утром человек решает начать тренироваться и пишет клубу {in}. Рэй рассказывает о [[бесплатном пробном]] и записывает на ближайшее занятие.','In the morning someone decides to start working out and messages the club {in}. Ray tells them about the [[free trial]] and books the next class.'],
   s:[['c','Хочу попробовать. Есть пробное занятие?','I’d like to try. Is there a trial class?'],
      ['r','Первое занятие бесплатно. Сегодня в 19:00 йога, в 20:00 функциональная. Куда записать?','Your first class is free. Today there’s yoga at 7:00 PM and functional training at 8:00 PM. Which one?'],
      ['w',{t:'slots',title:['Сегодня','Today'],slots:[['19:00 · Йога','7:00 PM · Yoga',0,1],['20:00 · Функционал','8:00 PM · Functional']],meta:['Пробное занятие · бесплатно','Trial class · free']}],
      ['c','На йогу','Yoga, please']],
   cap:['Запись на пробное без звонка администратору','A trial booking with no call to the front desk']},
  {t:'13:10',who:['Денис','Dan'],h:['После пробного занятия','After the trial class'],
   d:['На следующий день Рэй спрашивает, как прошло занятие, и предлагает [[абонемент]] на условиях, которые клуб задал сам.','The next day Ray asks how the class went and offers a [[membership]] on the terms the club set itself.'],
   s:[['r','Как вам вчерашняя йога? Для новичков есть скидка 10% на первый абонемент, она действует неделю.','How was yesterday’s yoga? Newcomers get 10% off their first membership, the offer lasts a week.'],
      ['c','Понравилось! А сколько стоит?','Loved it! How much is it?'],
      ['r','Вот два варианта со скидкой:','Here are two options with the discount:'],
      ['w',{t:'plans',plans:[[['8 занятий','8 classes'],'4 410 ₽',0],[['Безлимит','Unlimited'],'6 210 ₽',1]],hot:['Выбирают чаще','Most chosen']}]],
   cap:['Скидка — только та, что задал клуб','Only the discount the club set']},
  {t:'22:00',who:['Олег','Oscar'],h:['Заморозка абонемента','Freezing a membership'],
   d:['Клиент уезжает в командировку и пишет поздно вечером. Рэй по [[правилам клуба]] замораживает абонемент и говорит, на сколько он продлится.','A member is leaving on a business trip and writes late at night. Ray freezes the membership under the [[club’s rules]] and explains how long it’s extended.'],
   s:[['c','Уезжаю на 10 дней. Можно заморозить абонемент?','I’m away for 10 days. Can I freeze my membership?'],
      ['r','Да, по правилам клуба заморозка до 14 дней бесплатна. Заморозил с завтрашнего дня.','Yes, under the club’s rules a freeze of up to 14 days is free. Done, starting tomorrow.'],
      ['w',{t:'rows',title:['Абонемент заморожен','Membership frozen'],rows:[[['Пауза','Pause'],['10 дней','10 days']],[['Абонемент','Membership'],['Продлён на 10 дней','Extended by 10 days']],[['Стоимость','Cost'],['Бесплатно','Free']]]}]],
   cap:['Правила клуба соблюдаются без администратора','Club rules are applied without the front desk']}]},
 {id:'travel',n:['Туризм','Travel'],tag:['Подбирает тур под бюджет и даты','Finds a trip for the budget and dates'],hue:'#4FA3D1',biz:['Турагентство «Компас»','Compass travel'],ch:'max',m:[
  {t:'01:15',who:['Андрей','Andrew'],h:['Заявка в час ночи','A request at 1 AM'],
   d:['Отпуск выбирают вечером, а пишут ночью. Рэй принимает заявку {in}, уточняет детали и подбирает туры по [[базе агентства]]. Утром [[менеджер]] получает готового клиента.','People plan holidays in the evening and write at night. Ray takes the request {in}, clarifies the details and picks tours from the [[agency’s database]]. In the morning a [[manager]] gets a ready client.'],
   s:[['c','Турция в мае, двое взрослых и ребёнок, до 160 тысяч','Turkey in May, two adults and a child, up to 160k'],
      ['r','Подобрал 3 отеля «всё включено» с детским клубом. Самый популярный — 148 000 ₽ за 7 ночей:','I found 3 all-inclusive hotels with a kids’ club. The most popular is 148 000 ₽ for 7 nights:'],
      ['w',{t:'tour',name:['Турция, Белек','Turkey, Belek'],chips:[['12–19 мая','May 12–19'],['2 взрослых + ребёнок','2 adults + child'],['Всё включено','All inclusive']],price:['от 148 000 ₽','from 148 000 ₽']}]],
   cap:['Утром менеджер получит готовую заявку','In the morning a manager gets a ready request']},
  {t:'09:40',who:['Андрей','Andrew'],h:['Вопрос о документах','A question about documents'],
   d:['Вопросы о документах ответственные. Рэй отвечает по [[памятке агентства]], а всё, в чём не уверен, передаёт [[менеджеру]] вместе с историей диалога.','Document questions matter. Ray answers from the [[agency’s checklist]] and hands anything he’s unsure about to a [[manager]] along with the chat history.'],
   s:[['c','Ребёнку нужен свой загранпаспорт?','Does my child need their own passport?'],
      ['r','По памятке агентства — да. Остальные документы проверит менеджер Ирина, я уже передал ей ваш вопрос.','According to the agency’s checklist, yes. Irene, our manager, will check the rest of the documents — I’ve already passed your question on.'],
      ['w',{t:'check',title:['Что подготовить','What to prepare'],items:[['Загранпаспорта на всех','Passports for everyone'],['Свидетельство о рождении ребёнка','The child’s birth certificate'],['Ирина проверит документы до оплаты','Irene checks the documents before payment']]}]],
   cap:['Если вопрос сложный, Рэй зовёт менеджера','If a question is tricky, Ray calls in a manager']},
  {t:'15:20',who:['Андрей','Andrew'],h:['Бронь и предоплата','Booking and deposit'],
   d:['Клиент выбрал тур. Рэй собирает [[заявку на бронь]], считает предоплату по условиям агентства и передаёт бронь [[менеджеру]] на подтверждение.','The client has picked a tour. Ray puts together the [[booking request]], calculates the deposit under the agency’s terms and passes it to a [[manager]] to confirm.'],
   s:[['c','Берём Белек на 12–19 мая','We’ll take Belek, May 12–19'],
      ['r','Отлично! Отправил заявку менеджеру, он подтвердит бронь в течение часа.','Great! I’ve sent the request to a manager, who’ll confirm the booking within an hour.'],
      ['w',{t:'rows',title:['Заявка на бронь','Booking request'],rows:[[['Тур','Tour'],['Турция, Белек','Turkey, Belek']],[['Даты','Dates'],['12–19 мая','May 12–19']],[['Предоплата 30%','30% deposit'],'44 400 ₽']],pill:['Ждёт менеджера','Waiting for a manager'],pc:'wait'}]],
   cap:['Бронь подтверждает человек, Рэй готовит всё для него','A person confirms the booking, Ray prepares everything']}]},
 {id:'clinic',n:['Клиники и стоматологии','Clinics and dentists'],tag:['Записывает на приём, но не лечит','Books appointments, never gives treatment advice'],hue:'#4DB8A6',biz:['Клиника «Дента Плюс»','Denta Plus clinic'],ch:'tg',m:[
  {t:'08:05',who:['Павел','Paul'],h:['Запись к врачу','Booking a doctor'],
   d:['Пациент пишет с болью и просит совета. Рэй не даёт [[медицинских рекомендаций]]: он сразу предлагает ближайшее время у врача и записывает на приём.','A patient writes in pain and asks for advice. Ray gives no [[medical advice]]: he offers the earliest slot with a doctor and books the appointment.'],
   s:[['c','Болит зуб, что можно выпить?','My tooth hurts, what can I take?'],
      ['r','Советовать лечение я не могу — это сделает врач. Могу записать к стоматологу сегодня на 18:30 или завтра на 10:00.','I can’t advise on treatment — a doctor will. I can book you with a dentist today at 6:30 PM or tomorrow at 10:00 AM.'],
      ['w',{t:'slots',title:['Стоматолог-терапевт','General dentist'],slots:[['Сегодня 18:30','Today 6:30 PM',0,1],['Завтра 10:00','Tomorrow 10:00 AM']],meta:['Первичный осмотр · 1 500 ₽','First check-up · 1 500 ₽']}],
      ['c','Сегодня, пожалуйста','Today, please']],
   cap:['Без медицинских советов: только запись и цены','No medical advice: only bookings and prices']},
  {t:'11:30',who:['Лена','Laura'],h:['Вопрос о ценах','A question about prices'],
   d:['Рэй называет цены строго по [[прайсу клиники]] и предлагает записаться. Если услуги нет в прайсе, вопрос уходит [[администратору]].','Ray quotes prices strictly from the [[clinic’s price list]] and offers to book. If a service isn’t listed, the question goes to the [[front desk]].'],
   s:[['c','Сколько стоит чистка зубов?','How much is a teeth cleaning?'],
      ['r','Профессиональная гигиена — 4 500 ₽. Вот цены из прайса клиники:','Professional cleaning is 4 500 ₽. Here are prices from the clinic’s price list:'],
      ['w',{t:'rows',title:['Прайс клиники','Price list'],rows:[[['Гигиена','Cleaning'],'4 500 ₽'],[['Осмотр стоматолога','Dental check-up'],'1 500 ₽'],[['Отбеливание','Whitening'],'12 000 ₽']]}],
      ['c','Запишите на гигиену','Book me for a cleaning']],
   cap:['Цены только из прайса клиники','Prices only from the clinic’s list']},
  {t:'18:00',who:['Павел','Paul'],h:['Подтверждение приёмов','Confirming appointments'],
   d:['Вечером Рэй напоминает пациентам о завтрашних приёмах и собирает подтверждения. Если кто-то не придёт, окно освобождается для других.','In the evening Ray reminds patients about tomorrow’s appointments and collects confirmations. If someone can’t come, the slot opens up for others.'],
   s:[['r','Добрый вечер, Павел! Напоминаем: завтра в 10:00 приём у стоматолога. Подтвердите, пожалуйста.','Good evening, Paul! A reminder: your dentist appointment is tomorrow at 10:00 AM. Please confirm.'],
      ['c','Подтверждаю','Confirmed'],
      ['r','Спасибо! Ждём вас.','Thank you! See you tomorrow.'],
      ['w',{t:'rows',title:['Приём подтверждён','Appointment confirmed'],rows:[[['Врач','Doctor'],['Стоматолог-терапевт','General dentist']],[['Время','Time'],['Завтра, 10:00','Tomorrow, 10:00 AM']]],pill:['Подтверждено','Confirmed']}]],
   cap:['Администратор не тратит вечер на обзвон','The front desk doesn’t spend the evening on calls']}]}
];
const $i=id=>document.getElementById(id);
const indSec=$i('ind'),indTabs=$i('indTabs'),indRail=$i('indRail'),indH=$i('indH'),indP=$i('indP'),indCard=$i('indCard'),indL1=$i('indL1'),indL2=$i('indL2'),indWin=$i('indWin'),indTip=$i('indTip');
const indRM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let indI=0,indM=0,indCh='',indAuto=!indRM,indVis=false,indStarted=false,indWait=false,indQ=[],indRailKey='';
const iq=(ms,f)=>indQ.push(setTimeout(f,ms));
const istop=()=>{indQ.forEach(clearTimeout);indQ=[]};
function fmtT(t){if(lang!=='en')return t;let[h,m]=t.split(':').map(Number);const ap=h<12?'AM':'PM';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap}
const curCh=()=>ICH[indCh||IND[indI].ch];
function rich(s){const ch=curCh();return esc(s).replace('{in}',T(ch.in[0],ch.in[1])+' <u>'+esc(P(ch.n))+'</u>').replace(/\[\[(.+?)\]\]/g,'<u>$1</u>')}
function indWidget(w){
 if(w.t==='rows')return `<div class="iw"><b class="iw-t">${esc(P(w.title))}</b><dl class="iw-rows">${w.rows.map(([k,v])=>`<div><dt>${esc(P(k))}</dt><dd>${esc(P(v))}</dd></div>`).join('')}</dl>${w.pill?`<span class="iw-pill${w.pc==='wait'?' wait':''}">${esc(P(w.pill))}</span>`:''}</div>`;
 if(w.t==='check')return `<div class="iw"><b class="iw-t">${esc(P(w.title))}</b><ul class="iw-ck">${w.items.map(i=>`<li>${esc(P(i))}</li>`).join('')}</ul></div>`;
 if(w.t==='product')return `<div class="iw iw-prod"><div class="iw-img" aria-hidden="true"><svg viewBox="0 0 120 70"><path d="M8 52c0-8 6-12 14-14l24-6 18-16c4-3 9-3 12 1l8 10c6 6 14 9 22 11 6 1 8 5 8 10v6H8z" fill="currentColor" opacity=".9"/><path d="M8 58h104v5H8z" fill="currentColor" opacity=".45"/></svg></div><div class="iw-body"><b class="iw-t">${esc(P(w.name))}</b><span class="iw-price">${w.price}</span><div class="iw-sz">${w.sizes.map((s,i)=>`<span class="${i===w.sel?'on':''}${w.off.includes(i)?' off':''}">${s}</span>`).join('')}</div></div><div class="iw-btn">${esc(P(w.btn))}</div></div>`;
 if(w.t==='plans')return `<div class="iw"><div class="iw-plans">${w.plans.map(([n,pr,h])=>`<div class="${h?'on':''}">${h?`<i>${esc(P(w.hot))}</i>`:''}<b>${esc(P(n))}</b><span>${pr}</span></div>`).join('')}</div></div>`;
 if(w.t==='slots')return `<div class="iw"><b class="iw-t">${esc(P(w.title))}</b><div class="iw-slots">${w.slots.map(s=>`<span class="${s[3]?'on':''}${s[2]?' off':''}">${esc(T(s[0],s[1]))}</span>`).join('')}</div><small class="iw-meta">${esc(P(w.meta))}</small></div>`;
 if(w.t==='tour')return `<div class="iw iw-tour"><div class="iw-sea" aria-hidden="true"></div><div class="iw-body"><b class="iw-t">${esc(P(w.name))}</b><div class="iw-tags">${w.chips.map(c=>`<span>${esc(P(c))}</span>`).join('')}</div><span class="iw-price">${esc(P(w.price))}</span></div></div>`;
 return ''}
function indSync(){
 const it=IND[indI],x=it.m[indM];
 [...indTabs.children].forEach((b,i)=>{const on=i===indI;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;b.querySelectorAll('.sg i').forEach((s,k)=>s.classList.toggle('on',on&&k<=indM))});
 {const b=indTabs.children[indI];if(b&&indTabs.scrollWidth>indTabs.clientWidth+4)indTabs.scrollTo({left:b.offsetLeft-(indTabs.clientWidth-b.offsetWidth)/2,behavior:indRM?'auto':'smooth'})}
 const key=indI+lang;
 if(key!==indRailKey){indRailKey=key;indRail.innerHTML=it.m.map((m,k)=>{const[h,mi]=m.t.split(':').map(Number);return `<button type="button" class="ind-t" role="tab" style="--p:${((h*60+mi)/1440).toFixed(4)}" aria-label="${esc(fmtT(m.t)+' · '+P(m.h))}"><i class="dt"></i><i class="ds"></i><span>${fmtT(m.t)}</span></button>`}).join('');
  [...indRail.children].forEach((b,k)=>{b.onclick=()=>{indAuto=false;indGo(indI,k)};b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();indAuto=false;indGo(indI,(indM+d+3)%3);indRail.children[indM].focus()}}})}
 [...indRail.children].forEach((b,k)=>{b.setAttribute('aria-selected',k===indM);b.tabIndex=k===indM?0:-1});
 for(const el of [indH,indP]){el.classList.remove('fx');void el.offsetWidth;el.classList.add('fx')}
 indH.textContent=P(x.h);indP.innerHTML=rich(P(x.d));
 indCard.style.setProperty('--h',it.hue);indL1.style.setProperty('--h',IND[(indI+1)%IND.length].hue);indL2.style.setProperty('--h',IND[(indI+2)%IND.length].hue);
 indTip.innerHTML=`<span class="dot"></span>${esc(P(x.cap))}`}
function indPlay(inst){
 istop();
 const it=IND[indI],x=it.m[indM],ch=curCh(),own=!!x.own,who=P(x.who),ray=T('Рэй','Ray');
 indTip.classList.remove('on');
 const side=[[who,own?T('Сводка за ночь','Overnight summary'):T('Отвечает Рэй','Ray is replying'),1],[T('Дмитрий','Daniel'),T('Рэй ответил','Ray replied')],[T('Мария','Maria'),T('Ждёт вас','Waiting for you'),0,1],[T('Игорь','Tom'),T('Рэй ответил','Ray replied')]];
 indWin.className='ix'+(own?' own':'');
 indWin.innerHTML=`<div class="ix-bar"><i></i><i></i><i></i><span class="ix-chn"><b class="cd" style="--c:${ch.c}"></b>${esc(P(it.biz))} · ${esc(P(ch.n))}</span></div><div class="ix-main"><div class="ix-side" aria-hidden="true"><small>${esc(T('Чаты','Chats'))}</small>${side.map(([n,s,on,hot])=>`<div class="ix-row${on?' on':''}"><span class="ix-av" style="--h:${on?(own?'var(--acc)':it.hue):'var(--mute)'}">${esc(n[0])}</span><span><b>${esc(n)}</b><small class="${hot?'hot':''}">${esc(s)}</small></span></div>`).join('')}</div><div class="ix-chat"><div class="ix-head"><span class="ix-av" style="--h:${own?'var(--acc)':it.hue}">${esc(who[0])}</span><span><b>${esc(who)}</b><small><i></i>${esc(own?T('ваш ИИ-агент','your AI agent'):T('Отвечает Рэй','Ray is replying'))}</small></span></div><div class="ix-msgs"></div><div class="ix-comp"><span>${esc(T('Сообщение','Message'))}</span><i></i></div></div></div>`;
 const box=indWin.querySelector('.ix-msgs');
 const add=(cls,html)=>{const d=document.createElement('div');d.className='mm '+cls+(inst?'':' ia');d.innerHTML=html;box.appendChild(d);return d};
 const txt=st=>esc(T(st[1],st[2])),rn=`<span class="mw">${esc(ray)}</span>`;
 const put=st=>st[0]==='r'?add('r',rn+txt(st)):st[0]==='w'?add('w',indWidget(st[1])):st[0]==='s'?add('s',txt(st)):add('c',txt(st));
 if(inst){x.s.forEach(put);indTip.classList.add('on');return}
 let t=450;
 x.s.forEach(st=>{
  if(st[0]==='r'){let ty;iq(t,()=>{ty=add('ty','<i></i><i></i><i></i>')});t+=1000;iq(t,()=>{ty&&ty.remove();put(st)});t+=700}
  else if(st[0]==='w'){t-=200;iq(t,()=>put(st));t+=1000}
  else{iq(t,()=>put(st));t+=st[0]==='s'?600:950}});
 iq(t+150,()=>indTip.classList.add('on'));
 iq(t+4800,indNext)}
function indGo(i,m){indI=i;indM=m;indSync();indPlay(indRM)}
function indNext(){if(!indAuto)return;if(!indVis){indWait=true;return}let i=indI,m=indM+1;if(m>=IND[i].m.length){m=0;i=(i+1)%IND.length}indGo(i,m)}
function indItems(){
 indTabs.innerHTML=IND.map(it=>`<button type="button" class="ind-tab" role="tab" id="indt-${it.id}" aria-controls="indPanel"><b>${esc(P(it.n))}</b><span>${esc(P(it.tag))}</span><i class="sg" aria-hidden="true"><i></i><i></i><i></i></i></button>`).join('');
 [...indTabs.children].forEach((b,i)=>{b.onclick=()=>{indAuto=false;indGo(i,0)};b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();indAuto=false;indGo((indI+d+IND.length)%IND.length,0);indTabs.children[indI].focus()}}});
 indRailKey='';indSync();indPlay(indRM||!indStarted)}
$i('indRe').onclick=()=>{indAuto=false;indPlay(indRM)};
new IntersectionObserver(es=>{indVis=es[0].isIntersecting;if(!indVis)return;if(!indStarted){indStarted=true;if(!indRM)indPlay(false)}else if(indWait){indWait=false;indNext()}},{threshold:.35}).observe(indSec);
indItems();

/* FAQ — механика Sellar: открыт один вопрос, первый открыт сразу; повторный клик закрывает */
const qas=[...document.querySelectorAll('#faq .qa')];
function faqOpen(i){qas.forEach((q,k)=>{const on=k===i;q.classList.toggle('on',on);q.querySelector('.qa-q').setAttribute('aria-expanded',on);q.querySelector('.qa-a').setAttribute('aria-hidden',!on)})}
qas.forEach((q,k)=>{q.querySelector('.qa-q').onclick=()=>faqOpen(q.classList.contains('on')?-1:k)});
faqOpen(0);
/* появление при прокрутке: блоки [data-reveal] и строки заголовков .ml */
d.classList.add('js');
const revealEls=document.querySelectorAll('[data-reveal],.ml');
if(!motion||!('IntersectionObserver' in window))revealEls.forEach(e=>e.classList.add('seen'));
else{const revealIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');revealIO.unobserve(e.target)}}),{threshold:.15,rootMargin:'0px 0px -8% 0px'});revealEls.forEach(e=>revealIO.observe(e))}

/* language switch */
document.querySelectorAll('.ft-lang button,.lg-lang button').forEach(b=>b.onclick=()=>setLang(b.textContent.trim()==='EN'?'en':'ru'));
let langReady=false;
function setLang(l){if(l===lang&&langReady){return}lang=l;store('raizo-lang',l);d.lang=l;
 applyStatic();
 document.querySelectorAll('.ft-lang button,.lg-lang button').forEach(b=>b.setAttribute('aria-pressed',(b.textContent.trim()==='EN')===(l==='en')));
 if(langReady){greet();indItems();setHeader();mode==='ask'?startAsk():play(true);const pb=document.querySelector('.per button[aria-pressed="true"]');if(pb)pb.click();lgMsg.textContent='';dispatchEvent(new Event('resize'))}
 langReady=true}
setLang(lang);
})();
