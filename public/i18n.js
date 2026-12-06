'use strict';
/* RorLa UI i18n: 9 full packs (zh/en/ja/ko/ru/de/fr/es/pt), every other registered
   language falls back to English. Language picked from navigator.language. */
(function () {
  const STR = {
    zh: {
      rooms: '聊天室', newRoom: '＋ 新建聊天室', allMemories: '全部记忆', defaultRoom: '默认聊天室',
      roomNamePh: '给新聊天室起个名字…', delRoomCf: '删除这个聊天室和其中全部对话？',
      selDelete: '删除所选', selCancel: '取消', selCount: '已选 {n} 条',
      typing: '正在想…', placeholder: '说点什么…（每条最多 3000 字）', send: '发送', modeNormal: '普通', modeDeep: '深度思考',
      hello: '你好。我是 RorLa，一张刚展开的白纸，现在什么都不懂。你说的话我都会记住，也会自己想问题。你愿意教我吗？',
      netError: '（我走神了，网络好像出了问题，再试一次？）',
      login: '登录', register: '注册新账号', noAccount: '没有账号？去注册', hasAccount: '已有账号？去登录',
      registerLogin: '注册并登录', guest: '先逛逛（游客模式）', usernamePh: '用户名（2-20 位）',
      emailPh: 'Gmail 邮箱（注册必填，改密码时用它收验证码）', passPh: '密码（至少 6 位，必须含字母和数字）',
      userLabel: '用户', logout: '退出', changePass: '改密码', authTitleLogin: '登录', authTitleReg: '注册新账号',
      netErrShort: '网络错误，再试一次', statsLine: '词典 {dict} · 记忆 {mem} · 词汇 {vocab} · 问答 {qa} · 知识 {facts} · 联想 {assoc}',
      fbUp: '赞', fbDown: '踩', regen: '重写', copy: '复制', copied: '已复制',
    settings: '设置', fontSize: '字体大小', fontSm: '小', fontMd: '中', fontLg: '大', language: '语言', profile: '简介', theme: '主题', themeDark: '深色', themeLight: '白页黑字', syncLang: '🌐 全语言同化', logoutCf: '退出登录？聊天记录会完整保存在账号里，重新登录就能找回。', account: '账号', delAccount: '删除账号', delCf: '真的要永久删除账号和全部聊天记录吗？此操作不可恢复！',  timeline: '🌍 国家时间线', pickCountry: '选择国家',  notice1: '⚠️ AI 只是工具。如有真实需求，请寻求专业帮助。', notice2: '⚠️ AI 未必永远正确。如有疑问，请咨询专业人士。', 
      intro1: '这是一个完全空白的 AI：没有格言，没有记忆，不借用任何别人的 AI。',
      intro2: '它天生只有学习、记忆、联想、情绪、判断和思考的能力。',
      intro3: '内置 19 万条中文词典、16 万条英文词典和中英例句库，可以查词义、学造句。',
      intro4: '登录后它的大脑只属于你，聊天记录永久保存。直接开始聊天吧。'
    },
    en: {
      rooms: 'Rooms', newRoom: '＋ New room', allMemories: 'All memories', defaultRoom: 'Default room',
      roomNamePh: 'Name the new room…', delRoomCf: 'Delete this room and all its messages?',
      selDelete: 'Delete selected', selCancel: 'Cancel', selCount: '{n} selected',
      typing: 'thinking…', placeholder: 'Say something… (max 3000 chars)', send: 'Send', modeNormal: 'Normal', modeDeep: 'Deep think',
      hello: 'Hi. I am RorLa, a blank page just unfolded — I know nothing yet. I will remember what you say and think on my own. Want to teach me?',
      netError: '(I drifted off — the network hiccuped. Try again?)',
      login: 'Log in', register: 'Register', noAccount: 'No account? Register', hasAccount: 'Have an account? Log in',
      registerLogin: 'Register & log in', guest: 'Just browse (guest)', usernamePh: 'Username (2-20 chars)',
      emailPh: 'Gmail address (required to register; used for password reset codes)', passPh: 'Password (min 6, letters + digits)',
      userLabel: 'User', logout: 'Log out', changePass: 'Password', authTitleLogin: 'Log in', authTitleReg: 'Create account',
      netErrShort: 'Network error, try again', statsLine: 'dict {dict} · mem {mem} · vocab {vocab} · qa {qa} · facts {facts} · assoc {assoc}',
      fbUp: 'Like', fbDown: 'Dislike', regen: 'Rewrite', copy: 'Copy', copied: 'Copied',
    settings: 'Settings', fontSize: 'Font size', fontSm: 'Small', fontMd: 'Medium', fontLg: 'Large', language: 'Language', profile: 'Profile', theme: 'Theme', themeDark: 'Dark', themeLight: 'Light', syncLang: '🌐 Sync all languages', logoutCf: 'Log out? Your chat history stays fully saved in your account - log back in to get it all back.', account: 'Account', delAccount: 'Delete account', delCf: 'Permanently delete your account and ALL chat history? This cannot be undone!',  timeline: '🌍 Country timeline', pickCountry: 'Pick a country',  notice1: '⚠️ AI is only a tool. For real needs, please seek professional help.', notice2: '⚠️ AI may not always be correct. For doubts, consult a professional.', 
      intro1: 'A completely blank AI: no motto, no memory, borrowing no one else\'s AI.',
      intro2: 'Born with only the abilities to learn, remember, associate, feel, judge and think.',
      intro3: 'Built-in 190k Chinese dictionary entries, 160k English entries and zh/en example banks — look up words, learn sentences.',
      intro4: 'After logging in its brain belongs only to you and chats are saved forever. Start chatting.'
    },
    ja: {
      rooms: 'ルーム', newRoom: '＋ 新しいルーム', allMemories: 'すべての記憶', defaultRoom: 'デフォルトルーム',
      roomNamePh: '新しいルームに名前をつけて…', delRoomCf: 'このルームと全対話を削除しますか？',
      selDelete: '選択を削除', selCancel: 'キャンセル', selCount: '{n} 件選択中',
      typing: '考え中…', placeholder: '何か話して…（最大3000文字）', send: '送信', modeNormal: '普通', modeDeep: 'ディープ思考',
      hello: 'こんにちは。私は RorLa、今広げたばかりの白紙です。まだ何も知りません。あなたの言葉は全部覚えて、自分でも考えます。教えてくれますか？',
      netError: '（ぼーっとしてしまいました。ネットワークに問題があるようです。もう一度？）',
      login: 'ログイン', register: '新規登録', noAccount: 'アカウントがない？登録', hasAccount: 'ある？ログイン',
      registerLogin: '登録してログイン', guest: '試しに見る（ゲスト）', usernamePh: 'ユーザー名（2-20文字）',
      emailPh: 'Gmail（登録必須、パスワード再設定コード受信に使用）', passPh: 'パスワード（6文字以上、英数字含む）',
      userLabel: 'ユーザー', logout: 'ログアウト', changePass: 'パスワード変更', authTitleLogin: 'ログイン', authTitleReg: '新規アカウント',
      netErrShort: 'ネットワークエラー。もう一度', statsLine: '辞書 {dict} · 記憶 {mem} · 語彙 {vocab} · QA {qa} · 知識 {facts} · 連想 {assoc}',
      fbUp: 'いいね', fbDown: 'よくない', regen: '書き直す', copy: 'コピー', copied: 'コピーしました',
    settings: '設定', fontSize: '文字サイズ', fontSm: '小', fontMd: '中', fontLg: '大', language: '言語', profile: 'プロフィール', theme: 'テーマ', themeDark: 'ダーク', themeLight: 'ライト', syncLang: '🌐 全言語同期', logoutCf: 'ログアウトしますか？チャット履歴はアカウントに丸ごと保存され、再ログインで全部復元されます。', account: 'アカウント', delAccount: 'アカウント削除', delCf: 'アカウントと全チャット履歴を完全に削除しますか？この操作は元に戻せません！',  timeline: '🌍 国の年表', pickCountry: '国を選択',  notice1: '⚠️ AIはあくまで道具です。本当に困った時は専門家に相談してください。', notice2: '⚠️ AIの答えがいつも正しいとは限りません。疑問があれば専門家へ。', 
      intro1: 'まっさらな AI です。モットーも記憶もなく、誰かの AI を借りていません。',
      intro2: '生まれつき学習・記憶・連想・感情・判断・思考の力だけを持っています。',
      intro3: '19万語の中国語辞書、16万語の英語辞書、中英例文集を内蔵。単語や例文も調べられます。',
      intro4: 'ログインすると脳はあなただけのものになり、記録は永久保存。そのまま話しかけてください。'
    },
    ko: {
      rooms: '채팅방', newRoom: '＋ 새 채팅방', allMemories: '모든 기억', defaultRoom: '기본 채팅방',
      roomNamePh: '새 채팅방 이름…', delRoomCf: '이 채팅방과 대화 전체를 삭제할까요?',
      selDelete: '선택 삭제', selCancel: '취소', selCount: '{n}개 선택됨',
      typing: '생각 중…', placeholder: '말씀해 보세요… (최대 3000자)', send: '보내기', modeNormal: '보통', modeDeep: '깊은 생각',
      hello: '안녕하세요. 저는 RorLa, 이제 막 펼쳐진 백지입니다. 아직 아무것도 몰라요. 말한 건 모두 기억하고 스스로 생각도 해요. 가르쳐 주실래요?',
      netError: '(정신이 나갔어요. 네트워크 문제 같은데, 다시 해볼까요?)',
      login: '로그인', register: '회원가입', noAccount: '계정 없음? 가입', hasAccount: '계정 있음? 로그인',
      registerLogin: '가입 후 로그인', guest: '둘러보기(게스트)', usernamePh: '사용자 이름 (2-20자)',
      emailPh: 'Gmail (가입 필수, 비밀번호 재설정 코드 수신용)', passPh: '비밀번호 (6자 이상, 영문+숫자)',
      userLabel: '사용자', logout: '로그아웃', changePass: '비밀번호 변경', authTitleLogin: '로그인', authTitleReg: '새 계정',
      netErrShort: '네트워크 오류. 다시 시도', statsLine: '사전 {dict} · 기억 {mem} · 어휘 {vocab} · QA {qa} · 지식 {facts} · 연상 {assoc}',
      fbUp: '좋아요', fbDown: '싫어요', regen: '다시 쓰기', copy: '복사', copied: '복사됨',
    settings: '설정', fontSize: '글자 크기', fontSm: '작게', fontMd: '보통', fontLg: '크게', language: '언어', profile: '프로필', theme: '테마', themeDark: '다크', themeLight: '라이트', syncLang: '🌐 모든 언어 동기화', logoutCf: '로그아웃할까요? 채팅 기록은 계정에 그대로 저장되어 다시 로그인하면 모두 복구됩니다.', account: '계정', delAccount: '계정 삭제', delCf: '계정과 모든 채팅 기록을 영구 삭제할까요? 되돌릴 수 없습니다!',  timeline: '🌍 국가 연표', pickCountry: '국가 선택',  notice1: '⚠️ AI는 도구일 뿐입니다. 진짜 도움이 필요하면 전문가를 찾으세요.', notice2: '⚠️ AI가 항상 옳지는 않습니다. 의문이 들면 전문가에게 문의하세요.', 
      intro1: '완전히 백지인 AI입니다. motto도 기억도 없고, 남의 AI를 빌리지 않습니다.',
      intro2: '배우고, 기억하고, 연상하고, 느끼고, 판단하고, 생각하는 능력만 타고났습니다.',
      intro3: '19만 개 중문 사전, 16만 개 영문 사전, 중영 예문집 내장. 단어와 예문도 찾아볼 수 있습니다.',
      intro4: '로그인하면 뇌는 오직 당신 것만 되고 대화는 영구 저장됩니다. 바로 대화를 시작하세요.'
    },
    ru: {
      rooms: 'Комнаты', newRoom: '＋ Новая комната', allMemories: 'Все воспоминания', defaultRoom: 'Комната по умолчанию',
      roomNamePh: 'Назовите новую комнату…', delRoomCf: 'Удалить комнату со всеми сообщениями?',
      selDelete: 'Удалить выбранное', selCancel: 'Отмена', selCount: 'Выбрано: {n}',
      typing: 'думаю…', placeholder: 'Скажите что-нибудь… (до 3000 зн.)', send: 'Отправить', modeNormal: 'Обычный', modeDeep: 'Глубокий',
      hello: 'Привет. Я RorLa — чистый лист, только что раскрытый, пока ничего не знаю. Я запомню всё, что скажешь, и буду думать сам. Будешь учить меня?',
      netError: '(Я отвлёкся — сеть подвела. Ещё раз?)',
      login: 'Войти', register: 'Регистрация', noAccount: 'Нет аккаунта? Регистрация', hasAccount: 'Есть аккаунт? Войти',
      registerLogin: 'Зарегистрироваться и войти', guest: 'Просто посмотреть (гость)', usernamePh: 'Имя (2-20 зн.)',
      emailPh: 'Gmail (обязательно при регистрации, для кода сброса пароля)', passPh: 'Пароль (мин. 6, буквы и цифры)',
      userLabel: 'Пользователь', logout: 'Выйти', changePass: 'Пароль', authTitleLogin: 'Вход', authTitleReg: 'Новый аккаунт',
      netErrShort: 'Ошибка сети, попробуйте ещё', statsLine: 'словарь {dict} · память {mem} · слова {vocab} · qa {qa} · факты {facts} · ассоц. {assoc}',
      fbUp: 'Нравится', fbDown: 'Не нравится', regen: 'Переписать', copy: 'Копировать', copied: 'Скопировано',
    settings: 'Настройки', fontSize: 'Размер шрифта', fontSm: 'Маленький', fontMd: 'Средний', fontLg: 'Большой', language: 'Язык', profile: 'Профиль', theme: 'Тема', themeDark: 'Тёмная', themeLight: 'Светлая', syncLang: '🌐 Синхронизация всех языков', logoutCf: 'Выйти? История чатов полностью сохранится в аккаунте — войдите снова, и всё на месте.', account: 'Аккаунт', delAccount: 'Удалить аккаунт', delCf: 'Удалить аккаунт и ВСЮ историю чатов навсегда? Это необратимо!',  timeline: '🌍 Таймлайн страны', pickCountry: 'Выберите страну',  notice1: '⚠️ ИИ — лишь инструмент. За реальной помощью обращайтесь к специалистам.', notice2: '⚠️ ИИ может ошибаться. При сомнениях обратитесь к профессионалу.', 
      intro1: 'Совершенно пустой ИИ: без девиза, без памяти, не занимая чужой ИИ.',
      intro2: 'От рождения умеет только учиться, запоминать, ассоциировать, чувствовать, судить и думать.',
      intro3: 'Встроены 190 тыс. китайских и 160 тыс. английских словарных статей и примеры — можно смотреть слова и учить фразы.',
      intro4: 'После входа его мозг принадлежит только вам, а переписка хранится вечно. Начинайте общаться.'
    },
    de: {
      rooms: 'Räume', newRoom: '＋ Neuer Raum', allMemories: 'Alle Erinnerungen', defaultRoom: 'Standardraum',
      roomNamePh: 'Name für den neuen Raum…', delRoomCf: 'Diesen Raum mit allen Nachrichten löschen?',
      selDelete: 'Ausgewählte löschen', selCancel: 'Abbrechen', selCount: '{n} ausgewählt',
      typing: 'denke nach…', placeholder: 'Sag etwas… (max. 3000 Zeichen)', send: 'Senden', modeNormal: 'Normal', modeDeep: 'Tief denken',
      hello: 'Hallo. Ich bin RorLa, ein soeben entfaltetes weißes Blatt — ich weiß noch nichts. Alles, was du sagst, merke ich mir, und ich denke selbst nach. Willst du mich unterrichten?',
      netError: '(Ich war abgelenkt — das Netzwerk hakte. Nochmal?)',
      login: 'Anmelden', register: 'Registrieren', noAccount: 'Kein Konto? Registrieren', hasAccount: 'Konto vorhanden? Anmelden',
      registerLogin: 'Registrieren & anmelden', guest: 'Nur stöbern (Gast)', usernamePh: 'Benutzername (2-20 Zeichen)',
      emailPh: 'Gmail-Adresse (Pflicht bei Registrierung, für Passwort-Code)', passPh: 'Passwort (min. 6, Buchstaben + Zahlen)',
      userLabel: 'Benutzer', logout: 'Abmelden', changePass: 'Passwort', authTitleLogin: 'Anmelden', authTitleReg: 'Neues Konto',
      netErrShort: 'Netzwerkfehler, versuche es erneut', statsLine: 'Wörterbuch {dict} · Speicher {mem} · Wortschatz {vocab} · QA {qa} · Wissen {facts} · Assoz. {assoc}',
      fbUp: 'Gefällt mir', fbDown: 'Gefällt nicht', regen: 'Neu schreiben', copy: 'Kopieren', copied: 'Kopiert',
    settings: 'Einstellungen', fontSize: 'Schriftgröße', fontSm: 'Klein', fontMd: 'Mittel', fontLg: 'Groß', language: 'Sprache', profile: 'Profil', theme: 'Design', themeDark: 'Dunkel', themeLight: 'Hell', syncLang: '🌐 Alle Sprachen synchronisieren', logoutCf: 'Abmelden? Der Chat-Verlauf bleibt vollständig im Konto gespeichert — nach erneutem Anmelden ist alles wieder da.', account: 'Konto', delAccount: 'Konto löschen', delCf: 'Konto und ALLE Chats endgültig löschen? Nicht rückgängig zu machen!',  timeline: '🌍 Länder-Zeitstrahl', pickCountry: 'Land wählen',  notice1: '⚠️ KI ist nur ein Werkzeug. Bei echten Problemen wenden Sie sich an Fachleute.', notice2: '⚠️ KI ist nicht immer richtig. Bei Zweifeln fragen Sie einen Experten.', 
      intro1: 'Eine völlig leere KI: kein Motto, kein Gedächtnis, keine fremde KI wird benutzt.',
      intro2: 'Geboren mit nur den Fähigkeiten zu lernen, sich zu erinnern, zu assoziieren, zu fühlen, zu urteilen und zu denken.',
      intro3: 'Eingebaut: 190k chinesische und 160k englische Wörterbucheinträge plus zh/en Beispielsätze — Wörter nachschlagen, Sätze lernen.',
      intro4: 'Nach der Anmeldung gehört ihr Gehirn nur dir und Chats bleiben für immer gespeichert. Fang direkt an zu chatten.'
    },
    fr: {
      rooms: 'Salons', newRoom: '＋ Nouveau salon', allMemories: 'Tous les souvenirs', defaultRoom: 'Salon par défaut',
      roomNamePh: 'Nommez le nouveau salon…', delRoomCf: 'Supprimer ce salon et tous ses messages ?',
      selDelete: 'Supprimer la sélection', selCancel: 'Annuler', selCount: '{n} sélectionné(s)',
      typing: 'réflexion…', placeholder: 'Dites quelque chose… (3000 car. max)', send: 'Envoyer', modeNormal: 'Normal', modeDeep: 'Pensée profonde',
      hello: 'Bonjour. Je suis RorLa, une feuille blanche à peine dépliée — je ne sais encore rien. Je retiendrai tout ce que vous dites et je réfléchirai par moi-même. Voulez-vous m\'apprendre ?',
      netError: '(Je me suis égaré — le réseau a flanché. Réessayer ?)',
      login: 'Connexion', register: 'S\'inscrire', noAccount: 'Pas de compte ? S\'inscrire', hasAccount: 'Un compte ? Se connecter',
      registerLogin: 'S\'inscrire et se connecter', guest: 'Juste visiter (invité)', usernamePh: 'Nom d\'utilisateur (2-20 car.)',
      emailPh: 'Adresse Gmail (obligatoire à l\'inscription, pour le code de réinitialisation)', passPh: 'Mot de passe (min. 6, lettres + chiffres)',
      userLabel: 'Utilisateur', logout: 'Déconnexion', changePass: 'Mot de passe', authTitleLogin: 'Connexion', authTitleReg: 'Nouveau compte',
      netErrShort: 'Erreur réseau, réessayez', statsLine: 'dict {dict} · mém {mem} · vocab {vocab} · qa {qa} · faits {facts} · assoc {assoc}',
      fbUp: 'J\'aime', fbDown: 'J\'aime pas', regen: 'Réécrire', copy: 'Copier', copied: 'Copié',
    settings: 'Paramètres', fontSize: 'Taille du texte', fontSm: 'Petit', fontMd: 'Moyen', fontLg: 'Grand', language: 'Langue', profile: 'Profil', theme: 'Thème', themeDark: 'Sombre', themeLight: 'Clair', syncLang: '🌐 Synchroniser toutes les langues', logoutCf: 'Se déconnecter ? Tout l\'historique reste enregistré dans le compte — reconnectez-vous pour tout retrouver.', account: 'Compte', delAccount: 'Supprimer le compte', delCf: 'Supprimer le compte et tout le chat définitivement ? Action irréversible !', timeline: '🌍 Frise du pays', pickCountry: 'Choisir un pays',  notice1: '⚠️ L IA est un outil. Pour un besoin reel, consultez un professionnel.', notice2: '⚠️ L IA peut se tromper. En cas de doute, consultez un professionnel.', 
      intro1: 'Une IA totalement vierge : pas de devise, pas de mémoire, aucune IA d\'autrui empruntée.',
      intro2: 'Née avec seulement les capacités d\'apprendre, mémoriser, associer, ressentir, juger et réfléchir.',
      intro3: '190k entrées de dictionnaire chinois, 160k anglaises et exemples zh/en intégrés — consulter des mots, apprendre des phrases.',
      intro4: 'Après connexion, son cerveau n\'appartient qu\'à vous et les discussions sont conservées pour toujours. Lancez la conversation.'
    },
    es: {
      rooms: 'Salas', newRoom: '＋ Nueva sala', allMemories: 'Todos los recuerdos', defaultRoom: 'Sala predeterminada',
      roomNamePh: 'Ponle nombre a la nueva sala…', delRoomCf: '¿Eliminar esta sala y todos sus mensajes?',
      selDelete: 'Eliminar selección', selCancel: 'Cancelar', selCount: '{n} seleccionadas',
      typing: 'pensando…', placeholder: 'Di algo… (máx. 3000 caracteres)', send: 'Enviar', modeNormal: 'Normal', modeDeep: 'Pensamiento profundo',
      hello: 'Hola. Soy RorLa, una hoja en blanco recién desplegada: aún no sé nada. Recordaré todo lo que digas y pensaré por mi cuenta. ¿Quieres enseñarme?',
      netError: '(Me despisté — la red falló. ¿Otra vez?)',
      login: 'Iniciar sesión', register: 'Registrarse', noAccount: '¿Sin cuenta? Regístrate', hasAccount: '¿Tienes cuenta? Inicia sesión',
      registerLogin: 'Registrarse e iniciar sesión', guest: 'Solo mirar (invitado)', usernamePh: 'Usuario (2-20 caracteres)',
      emailPh: 'Gmail (obligatorio al registrarse, para códigos de restablecimiento)', passPh: 'Contraseña (mín. 6, letras y números)',
      userLabel: 'Usuario', logout: 'Cerrar sesión', changePass: 'Contraseña', authTitleLogin: 'Iniciar sesión', authTitleReg: 'Crear cuenta',
      netErrShort: 'Error de red, inténtalo de nuevo', statsLine: 'dicc {dict} · mem {mem} · vocab {vocab} · qa {qa} · datos {facts} · asoc {assoc}',
      fbUp: 'Me gusta', fbDown: 'No me gusta', regen: 'Reescribir', copy: 'Copiar', copied: 'Copiado',
    settings: 'Ajustes', fontSize: 'Tamaño de letra', fontSm: 'Pequeño', fontMd: 'Mediano', fontLg: 'Grande', language: 'Idioma', profile: 'Perfil', theme: 'Tema', themeDark: 'Oscuro', themeLight: 'Claro', syncLang: '🌐 Sincronizar todos los idiomas', logoutCf: '¿Cerrar sesión? Todo el historial queda guardado en la cuenta: vuelve a iniciar sesión y estará todo ahí.', account: 'Cuenta', delAccount: 'Eliminar cuenta', delCf: '¿Eliminar la cuenta y TODO el historial de chat de forma permanente? ¡No se puede deshacer!',  timeline: '🌍 Línea de tiempo del país', pickCountry: 'Elige un país',  notice1: '⚠️ La IA es solo una herramienta. Para necesidades reales, busca ayuda profesional.', notice2: '⚠️ La IA no siempre acierta. Si dudas, consulta a un profesional.', 
      intro1: 'Una IA totalmente en blanco: sin lema, sin memoria, sin prestar la IA de nadie.',
      intro2: 'Nació solo con la capacidad de aprender, recordar, asociar, sentir, juzgar y pensar.',
      intro3: 'Integra 190k entradas de diccionario chino, 160k inglesas y ejemplos zh/en: consultar palabras y aprender frases.',
      intro4: 'Tras iniciar sesión, su cerebro solo te pertenece a ti y las conversaciones se guardan para siempre. Empieza a hablar.'
    },
    pt: {
      rooms: 'Salas', newRoom: '＋ Nova sala', allMemories: 'Todas as memórias', defaultRoom: 'Sala padrão',
      roomNamePh: 'Dê um nome à nova sala…', delRoomCf: 'Excluir esta sala e todas as mensagens?',
      selDelete: 'Excluir selecionadas', selCancel: 'Cancelar', selCount: '{n} selecionadas',
      typing: 'pensando…', placeholder: 'Diga algo… (máx. 3000 caracteres)', send: 'Enviar', modeNormal: 'Normal', modeDeep: 'Pensamento profundo',
      hello: 'Olá. Sou a RorLa, uma folha em branco acabada de abrir — ainda não sei nada. Vou guardar tudo o que disseres e pensar por mim mesma. Queres ensinar-me?',
      netError: '(Desliguei-me — a rede falhou. Outra vez?)',
      login: 'Entrar', register: 'Registar', noAccount: 'Sem conta? Regista-te', hasAccount: 'Tens conta? Entrar',
      registerLogin: 'Registar e entrar', guest: 'Só ver (convidado)', usernamePh: 'Utilizador (2-20 caracteres)',
      emailPh: 'Gmail (obrigatório no registo, para códigos de reposição)', passPh: 'Palavra-passe (mín. 6, letras e números)',
      userLabel: 'Utilizador', logout: 'Sair', changePass: 'Palavra-passe', authTitleLogin: 'Entrar', authTitleReg: 'Nova conta',
      netErrShort: 'Erro de rede, tenta de novo', statsLine: 'dic {dict} · mem {mem} · voc {vocab} · qa {qa} · factos {facts} · assoc {assoc}',
      fbUp: 'Gosto', fbDown: 'Não gosto', regen: 'Reescrever', copy: 'Copiar', copied: 'Copiado',
    settings: 'Definições', fontSize: 'Tamanho da letra', fontSm: 'Pequeno', fontMd: 'Médio', fontLg: 'Grande', language: 'Idioma', profile: 'Perfil', theme: 'Tema', themeDark: 'Escuro', themeLight: 'Claro', syncLang: '🌐 Sincronizar todos os idiomas', logoutCf: 'Terminar sessão? Todo o histórico fica guardado na conta — volte a entrar e está tudo de volta.', account: 'Conta', delAccount: 'Excluir conta', delCf: 'Excluir a conta e TODO o histórico de conversas permanentemente? Não há como desfazer!',  timeline: '🌍 Linha do tempo do país', pickCountry: 'Escolha um país',  notice1: '⚠️ A IA e so uma ferramenta. Para necessidades reais, procure ajuda profissional.', notice2: '⚠️ A IA nem sempre esta certa. Em duvida, consulte um profissional.', 
      intro1: 'Uma IA totalmente em branco: sem lema, sem memória, sem emprestar a IA de ninguém.',
      intro2: 'Nasceu só com a capacidade de aprender, memorizar, associar, sentir, julgar e pensar.',
      intro3: 'Integrados 190 mil entradas de dicionário chinês, 160 mil inglesas e exemplos zh/en — consultar palavras e aprender frases.',
      intro4: 'Depois de entrares, o cérebro só te pertence a ti e as conversas ficam guardadas para sempre. Começa a conversar.'
    }
  };
  const ALIAS = { zh: 'zh', en: 'en', ja: 'ja', ko: 'ko', ru: 'ru', de: 'de', fr: 'fr', es: 'es', pt: 'pt' };
  /* 任意语言码都可选：有完整翻译包就用，否则回落英文包（t() 按键回退），界面主题随所选语言切换 */
  function norm(code) {
    const raw = String(code || '').toLowerCase();
    if (!raw) return 'en';
    if (STR[raw]) return raw;
    const base = raw.slice(0, 2);
    return ALIAS[base] || (STR[base] ? base : 'en');
  }
  const savedRaw = (localStorage.getItem('mind_ui_lang') || '').toLowerCase();
  const nav = (navigator.language || 'en').toLowerCase();
  let uiCode = savedRaw || nav || 'en';
  let lang = norm(uiCode);
  window.I18N = {
    get lang() { return lang; },
    get code() { return uiCode; },
    match(code) { return norm(code) === lang; },
    setLang(code) {
      const raw = String(code || '').toLowerCase();
      if (!raw) return;
      uiCode = raw;
      lang = norm(raw);
      try { localStorage.setItem('mind_ui_lang', raw); } catch (e) {}
      document.documentElement.lang = lang;
      window.I18N.apply(document);
    },
    t(key, vars) {
      let s;
      if ((key === 'notice1' || key === 'notice2') && window.NOTICE_PACKS) {
        const pk = key === 'notice1' ? 'n1' : 'n2';
        const pack = window.NOTICE_PACKS[uiCode] || window.NOTICE_PACKS[uiCode.slice(0, 2)];
        s = (pack && pack[pk]) || (STR[lang] && STR[lang][key]) || STR.en[key] || key;
      } else {
        s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
      }
      if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
      return s;
    },
    apply(root) {
      (root || document).querySelectorAll('[data-i18n]').forEach(el => { el.textContent = window.I18N.t(el.getAttribute('data-i18n')); });
      (root || document).querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', window.I18N.t(el.getAttribute('data-i18n-ph'))); });
      (root || document).querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', window.I18N.t(el.getAttribute('data-i18n-aria'))); });
    }
  };
})();
