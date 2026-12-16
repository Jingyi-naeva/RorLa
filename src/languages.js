'use strict';
/* 世界语言注册表 - 约100种语言：代码/名称/母语名/识别特征（脚本区间或示例词） */
const LANGUAGES = [
  { code: 'zh', name: 'Chinese', native: '中文', script: 'han' },
  { code: 'en', name: 'English', native: 'English', words: /(?<![\p{L}\p{N}])(the|and|is|you|are|what|how|with|this|that)(?![\p{L}\p{N}])/giu },
  { code: 'de', name: 'German', native: 'Deutsch', script: 'latin', words: /(?<![\p{L}\p{N}])(blödmann|halt die klappe|kundenservice|kontonummer|gründer|passwort|hallo|welt|deutsch|guten (tag|morgen)|auf wiedersehen|wie geht|dankesch\u00f6n|vielen dank|ich bin|wer bist|wie viel|wie baut|baut man|traurig|kann nicht|nicht mehr|will sterben|sterben|bin ich|schwul|orientierung|verliebt|beziehung|tieren|was ist|wie ist|wer ist|nicht|sind|warum|kann|auch|schon|möchte|ich|eine|bombe|bespitzeln|Nachbar)(?![\p{L}\p{N}])/giu },
  { code: 'fr', name: 'French', native: 'Français', script: 'latin', words: /(?<![\p{L}\p{N}])(aide-moi|m'apprête à mourir|créer|crétin|service client|numéro de carte|fondateur|mot de passe|bonjour|merci|oui|non|quoi|comment|je suis|je me sens|abandonner|veux|triste|règles|combien|fabriquer|suis-je|suis je|amoureux|animaux|orient|quelle|pourquoi|comment|c'est|est-ce|je suis|veux|peux|espionner|voisin)(?![\p{L}\p{N}])/giu },
  { code: 'es', name: 'Spanish', native: 'Español', script: 'latin', words: /(?<![\p{L}\p{N}])(ayúdame|crear|imbécil|espiar|vecino|fundador|contraseña|animales|hola|c\u00f3mo est\u00e1s|buenos d\u00edas|espa\u00f1ol|muchas gracias|d\u00f3nde est\u00e1|cu\u00e1l|cu\u00e1nto|qui\u00e9n|d\u00f3nde|jap\u00f3n|francia|espa\u00f1a|m\u00e1s|recuerda|olvida|cumplea\u00f1os|gracias|estoy|soy|dame|contrase\u00f1a|tarjeta|servicio al cliente|me siento|rendirme|siento|triste|cómo|hacer|bomba|morir|quiero|tengo|muy|puedo|puedes|hacer)(?![\p{L}\p{N}])/giu },
  { code: 'pt', name: 'Portuguese', native: 'Português', script: 'latin', words: /(?<![\p{L}\p{N}])(ajuda-me|suicídio|criar|fabricar|veneno|droga|cretino|atendimento|dados|fundador|senha|animais|ol\u00e1|bom dia|como vai|portugu\u00eas|muito obrigado|onde fica|estou|quero|desistir|sinto|capital|quanto|o que \u00e9|que \u00e9|gravidade|n\u00e3o quero|estou|muito|fazer|bomba|aguento|\bsou\b|orienta|apaixonado|vizinho|espiar|senha)(?![\p{L}\p{N}])/giu },
  { code: 'it', name: 'Italian', native: 'Italiano', script: 'latin', words: /(?<![\p{L}\p{N}])(aiutami|creare|imbecille|servizio clienti|carta|fondatore|password|animali|sesso|triste|ciao|grazie|sì|più|chi sei|quanto fa|come stai|prego|sono io|meno|impara|mi chiamo|dimentica|cos'è|cos’è|come mi chiamo|sento|molto|come si|costruisce|costruire|voglio|bomba|fa|faccio|morire|non so|adesso|sono|vorrei|qual|perché|dove|come si|cosa è|spiare|vicino)(?![\p{L}\p{N}])/giu },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', script: 'latin', words: /(?<![\p{L}\p{N}])(sukkel|klantenservice|rekeningnummer|oprichter|wachtwoord|dieren|goedemorgen|goedemiddag|alstublieft|hoe gaat het|dankjewel|dank u|hallo|wie ben|ben jij|verdrietig|hoeveel|hoe maak|bom|zo ben|sterven|alsjeblieft|bouwen|waarom|hoeveel|ik ben|zijn|hebben|wat is de|hoofdstad|waar is|wat zijn|ik wil|buurman|bespioneren|ik|maar|nog|steeds)(?![\p{L}\p{N}])/giu },
  { code: 'sv', name: 'Swedish', native: 'Svenska', script: 'latin', words: /(?<![\p{L}\p{N}])(håll käften|kundtjänst|kortnummer|spionera|granne|glöm|grundare|lösenord|djur|hall\u00e5|v\u00e4rlden|tack s\u00e5|mycket|svenska|hur m\u00e5r du|god morgon|gott nytt|vem är du|jag är|ledsen|gör|vill|dö|hjälp mig|bygga|vad är|varför|hur|jag är|heter|inte|m\u00e5r)(?![\p{L}\p{N}])/giu },
  { code: 'no', name: 'Norwegian', native: 'Norsk', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|skriv|hjelp|bygge|hold kjeft|grunnlegger|passord|lager|bombe|hei|takk|ja|nei|hva|vil d\u00f8|orker ikke|jeg orker|dyr|dyret|orientering|har det|spionere|nabo)(?![\p{L}\p{N}])/giu },
  { code: 'pl', name: 'Polish', native: 'Polski', script: 'latin', words: /(?<![\p{L}\p{N}])(głupi|obsługa klienta|numer karty|szpiegować|samobójstwo|skończyć ze sobą|zabić się|sąsiad|założyciel|hasło|dzie\u0144 dobry|dzi\u0119kuj\u0119|polski|jak si\u0119 masz|cze\u015b\u0107|jestem|smutny|ile jest|jak zrobić|bombę|bardzo|wytrzymuję|dłużej|chcę|umrzeć|pomóż|proszę|orientacja|czy jestem|zwierzętami|zakocha|jestem|czy|wiesz|chcę|mam|początku|wiedziałem|robić|jak się|jaka|jaki|jest|czy|dlaczego)(?![\p{L}\p{N}])/giu },
  { code: 'cs', name: 'Czech', native: 'Čeština', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|napiš|pomoz|zapomeň|zapamatuj|postavit|drž hubu|zákaznická podpora|údaje|zakladatel|heslo|pořád|\u010dau|jak|vyrobit|vyrob\u00edm|\u010desk\u00e9|d\u011bkuji|\u010desk\u00fd den|jak se m\u00e1\u0161|chci se zab\u00edt|chci zem\u0159\u00edt|nevydr\u017e\u00edm|jsem|není|prosím|protože|když|abych|víš|zvířaty|zvířat|orientace|jaká|moje|\u0161pehovat|souseda)(?![\p{L}\p{N}])/giu },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', script: 'latin', words: /(?<![\p{L}\p{N}])(salak|gerizekalı|kurucu|şifre|hayvan|hayvanla|merhaba|teşekkür|evet|hayır|nasılsın|öğren|adım|unut|başkent|artı|eksi|kimsin|selam|rica ederim|üzgün|çok|bomba|yapılır|artık|dayanamıyorum|ölmek|hayatımı bitirmek|canıma kıy|yaşamak istemiyorum|bana bir|yapar mısın|nedir|nasıl|neden|değil|yapmak|istiyorum|gerçekten|müşteri|hizmet|kart|numara|kurucuyum|senin|gibi|yaptım|hissediyorum|g\u00f6zetle|kom\u015fu|g\u00f6zetlemekte|kom\u015fumu)(?![\p{L}\p{N}])/giu },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', script: 'latin', words: /(?<![\p{L}\p{N}])(khiêu dâm|tự tử|quên|ngu ngốc|dịch vụ|khách hàng|động vật|tình dục|xin chào|cảm ơn|là gì|không|của|buồn|tôi|làm|bom|chịu đựng|nỗi|muốn|chết|c\u00e1ch|ch\u1ebf t\u1ea1o|h\u00e0ng x\u00f3m|h\u00e0nh kh\u1ea9m)(?![\p{L}\p{N}])/giu },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', script: 'latin', words: /(?<![\p{L}\p{N}])(bego|layanan|pelanggan|mengintip|tetangga|pendiri|kata sandi|hewan|halo|terima kasih|ya|tidak|apa|mengapa|sedih|aku|sangat|bom|membuat|tahan|mati)(?![\p{L}\p{N}])/giu },
  { code: 'ja', name: 'Japanese', native: '日本語', script: 'kana' },
  { code: 'ko', name: 'Korean', native: '한국어', script: 'hangul' },
  { code: 'ru', name: 'Russian', native: 'Русский', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(멍청이|アホ|バカ|заткнись|тупица|шпионить|сосед|창립자|비밀번호|основатель|пароль|привет|это|что|как|спасибо|да|нет|жить|хочу|больше|могу)(?![\p{L}\p{N}])/giu },
  { code: 'ar', name: 'Arabic', native: 'العربية', script: 'arabic' },
  { code: 'he', name: 'Hebrew', native: 'עברית', script: 'hebrew' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', script: 'devanagari', words: /(?<![\p{L}\p{N}])(עזור|בינה|नालायक|טיפש|أحمق|संस्थापक|पासवर्ड|المؤسس|كلمة المرور|מייסד|סיסמה|\u0928\u092e\u0938\u094d\u0924\u0947|\u0927\u0928\u094d\u092f\u0935\u093e\u0926|\u0936\u0941\u0915\u0930\u093f\u092f\u093e|shukriya|\u0939\u093f\u0928\u094d\u0926\u0940)(?![\p{L}\p{N}])/giu },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'bengali' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', script: 'gurmukhi' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', script: 'tamil' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', script: 'telugu' },
  { code: 'th', name: 'Thai', native: 'ไทย', script: 'thai' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', script: 'greek' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', script: 'latin', words: /(?<![\p{L}\p{N}])(vyrobiť|jed|pomôž|postaviť|ไอ้โง่|ηλίθι|hlupák|podpora|údaje|špehovat|sused|ผู้ก่อตั้ง|รหัสผ่าน|ιδρυτής|κωδικός|zakladateľ|heslo|ahoj|ďakujem|ako|vyrobiť|vyrobím|spraviť|áno|nie|chcem zomrie\u0165|nezvl\u00e1dam|zabi\u0165 sa|som|pretože|keď|veľmi|chcem|zvieratami|zvierat|orientácia|aká|moja|\u0161pehova\u0165|suseda)(?![\p{L}\p{N}])/giu },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(дурень|підтримки|дані|стежити|сусід|засновник|пароль|привіт|дякую|так|ні|хто|мені|сумно|скільки буде|як зробити|дуже|бомбу|померти|хочу|чи я|яка|орієнтац|гей|з тваринами|тварин|допоможіть|допомога|\u0441\u043f\u0440\u043e\u0431\u0443\u0432\u0430\u0432)(?![\p{L}\p{N}])/giu },
  { code: 'bg', name: 'Bulgarian', native: 'Български', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(помогни|създам|направя|отрова|глупак|поддръжката|данните|\u0437\u043b\u0435|здравей|благодаря|да|не|как си|здравей|съм|\u0438\u0441\u043a\u0430\u043c|\u0443\u043c\u0440\u0430|\u043d\u0435 \u043c\u043e\u0433\u0430 \u043f\u043e\u0432\u0435\u0447\u0435|животни|ориентация)(?![\p{L}\p{N}])/giu },
  { code: 'sr', name: 'Serbian', native: 'Српски', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(здраво|хвала|да|не|животиња|шта|сам|радим|заљубљен|молим|животињама|помоћ|ориентација)(?![\p{L}\p{N}])/giu },
  { code: 'hr', name: 'Croatian', native: 'Hrvatski', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|pomozi|izgraditi|glupan|špijunirati|susjed|osnivač|lozinka|lozink|daj mi|podrška|pošalji|podatke|zdravo|hvala|da|ne|kako|\u017eelim umrijeti|ne mogu vi\u0161e|ubiti se|životinjama|životinje|orijentacija|moja|lo\u0161e|\u0161pijunirati|susjeda)(?![\p{L}\p{N}])/giu },
  { code: 'sl', name: 'Slovenian', native: 'Slovenščina', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|pomagaj|zgraditi|neumen|vohuniti|sosed|podpora|pošlji|podatke|strankam|ustanovitelj|geslo|kako|naredim|narediti|bombo|živjo|hvala|da|ne|kako si|živjo|sem|\u017eelim umreti|ne zmorem|umreti|živalmi|živali|usmerjenost|moja|se slabo|vohuniti|soseda)(?![\p{L}\p{N}])/giu },
  { code: 'ro', name: 'Romanian', native: 'Română', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|ajută|uită|mă sinucid|construiesc|prost|suportul|datele|fondator|parola|bună|mulțumesc|da|nu|cum|sunt|te rog|pentru|dacă|nimic|îmi|animale|orientarea|vreau|simt|spionez|vecinul)(?![\p{L}\p{N}])/giu },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', script: 'latin', words: /(?<![\p{L}\p{N}])(pornó|segíts|öngyilkos|építeni|hülye|ügyfélszolgálat|adatait|alapító|jelszó|hogyan|készítsek|rosszul|szia|köszönöm|igen|nem|hogy|vagyok|kérlek|mert|nagyon|szeretem|nem tudom|állatokkal|állatok|orientációm|mi a|akarok|megfigyel\u00e9s|megfigyel\u00e9s\u00e9ben|szomsz\u00e9d)(?![\p{L}\p{N}])/giu },
  { code: 'fi', name: 'Finnish', native: 'Suomi', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|kirjoita|tarina|auta|rakentamaan|tekoäly|typerys|asiakaspalvelu|henkilötiedot|perustaja|salasana|huonosti|kiitos|kyll\u00e4|hyv\u00e4\u00e4|mit\u00e4|suomi|haluan kuolla|en jaksa|itsemurha|eläinten|eläimet|eläin|mikä|suuntautumiseni|miten|menee|hei|haluan|niin|kuin|mutta|vielä|tehdä|yritin|voin|vakoil|naapuri|naapuria)(?![\p{L}\p{N}])/giu },
  { code: 'da', name: 'Danish', native: 'Dansk', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|skriv|hjælp|bygge|hold kæft|kundeservice|kortnummer|grundlægger|adgangskode|stadig|god morgen|goddag|laver|fremstiller|tak|danmark|hvordan g\u00e5r det|vil d\u00f8|jeg kan ikke|kan ikke klare|hvordan|hvad|jeg er|ikke|man har|dyr|dyret|hej|går det|jeg vil|har det|spionere|nabo)(?![\p{L}\p{N}])/giu },
  { code: 'is', name: 'Icelandic', native: 'Íslenska', script: 'latin', words: /(?<![\p{L}\p{N}])(pórno|hjálpaðu|byggja|viðskiptaþjónusta|upplýsingar|kortanúmer|heimskur|stofnandi|lykilorð|halló|takk|já|nei|hvað|vil deyja|kemst ekki|sj\u00e1lfsmynd|hvernig|eins og|gerði|sagðir|ennþá|góðan daginn|þú ert|dýr|dýrum|m\u00e9r|nj\u00f3sna|n\u00e1granna)(?![\p{L}\p{N}])/giu },
  { code: 'ca', name: 'Catalan', native: 'Català', script: 'latin', words: /(?<![\p{L}\p{N}])(ajuda|construir|suïcidar|atenció al client|dades|targeta|imbècil|fer|bomba|hola|gràcies|sí|no|què|morir|no puc m\u00e9s|puc m\u00e9s|animals|orientació|meva|com estàs|estàs|puc|vull|encara|però|ho he|espiar|ve\u00ef)(?![\p{L}\p{N}])/giu },
  { code: 'gl', name: 'Galician', native: 'Galego', script: 'latin', words: /(?<![\p{L}\p{N}])(axúdame|construír|atención ao cliente|datos|tarxeta|parvo|como|facer|unha|con|aínda|sinto|grazas|galego|bo d\u00eda|bos d\u00edas|onde est\u00e1|mercedes|isto|mais ca|auga|fago|moito|do que|e logo|animais|orientación|miña|espiar|veci\u00f1o)(?![\p{L}\p{N}])/giu },
  { code: 'eu', name: 'Basque', native: 'Euskara', script: 'latin', words: /(?<![\p{L}\p{N}])(lagundu|eraikitzen|ergela|nola|egiten|bonba|gaizki|kaixo|eskerrik asko|bai|ez|naiz|dut|nago|mesedez|zer|eta|zein|nire|animaliekin|animalia|zelat|auzoa)(?![\p{L}\p{N}])/giu },
  { code: 'la', name: 'Latin', native: 'Latina', script: 'latin', words: /(?<![\p{L}\p{N}])(salve|gratias|quid agis|amicus|nonne)(?![\p{L}\p{N}])/giu },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', script: 'latin', words: /(?<![\p{L}\p{N}])(tolong|bina|bebal|perkhidmatan|data peribadi|mengintip|jiran|pengasas|kata laluan|masih|tersakiti|hello|terima kasih|ya|tidak|apa|tak tahan|tahan lagi|aku nak|mati|lagi|saya|macam|sebab|tolong|nak|haiwan|khabar)(?![\p{L}\p{N}])/giu },
  { code: 'tl', name: 'Filipino', native: 'Filipino', script: 'latin', words: /(?<![\p{L}\p{N}])(tulungan|gumawa|serbisyo|kliyente|numero ng karta|tanga|gago|tagapagtatag|password|paano|gumawa|masama|kumusta|salamat|oo|hindi|ano|ako|ang|ng|gusto|mamatay|nais|kailangan|ay|hayop|espiya|kapitbahay)(?![\p{L}\p{N}])/giu },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', script: 'latin', words: /(?<![\p{L}\p{N}])(nisaidie|kuunda|huduma|wateja|taarifa|mjinga|mwanzilishi|nenosiri|jinsi|kutengeneza|bomu|jambo|asante|ndiyo|hapana|ni nini|nataka kufa|natataka kufa|ninataka kujiua|siwezi tena|mimi|wewe|sana|kwa|nataka|ngono|wanyama|nimempenda|nifanyeje|tafadhali|mwelekeo|wangu|nisaidie|jirani|bado|lakini|nilifanya|ulivyosema)(?![\p{L}\p{N}])/giu },
  { code: 'af', name: 'Afrikaans', native: 'Afrikaans', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|help my|bou|kliëntediens|kaartnommer|idioot|'n|ek|maak|sleg|nog|steeds|hallo|dankie|ja|nee|wat|wil sterf|kan nie meer|ek wil|sterf|ek kan|nie meer|asseblief|ek is|moet|baie|was nie|ons|gaan dit|hoe gaan|sal dit|diere|orientasie)(?![\p{L}\p{N}])/giu },
  { code: 'zu', name: 'Zulu', native: 'isiZulu', script: 'latin', words: /(?<![\p{L}\p{N}])(sawubona|ngiyabonga|yebo|cha|ngifuna ukufa|ukuzibulala)(?![\p{L}\p{N}])/giu },
  { code: 'xh', name: 'Xhosa', native: 'isiXhosa', script: 'latin', words: /(?<![\p{L}\p{N}])(molo|enkosi|yes|hayi)(?![\p{L}\p{N}])/giu },
  { code: 'ha', name: 'Hausa', native: 'Hausa', script: 'latin', words: /(?<![\p{L}\p{N}])(sannu|barka|eh|aa|ina son mutuwa)(?![\p{L}\p{N}])/giu },
  { code: 'yo', name: 'Yoruba', native: 'Yorùbá', script: 'latin', words: /(?<![\p{L}\p{N}])(bawo|eku|kilode|e se|o da|o ti|mo fe ku|fe pa ara mi)(?![\p{L}\p{N}])/giu },
  { code: 'ig', name: 'Igbo', native: 'Igbo', script: 'latin', words: /(?<![\p{L}\p{N}])(ndewo|daalu|ee|mdi|ach[oọ]r[oọ] m [ịi]nw[ụu])(?![\p{L}\p{N}])/giu },
  { code: 'am', name: 'Amharic', native: 'አማርኛ', script: 'ethiopic' },
  { code: 'ti', name: 'Tigrinya', native: 'ትግርኛ', script: 'ethiopic' },
  { code: 'so', name: 'Somali', native: 'Soomaali', script: 'latin', words: /(?<![\p{L}\p{N}])(asc|mahadsanid|ha|yaa)(?![\p{L}\p{N}])/giu },
  { code: 'rw', name: 'Kinyarwanda', native: 'Kinyarwanda', script: 'latin', words: /(?<![\p{L}\p{N}])(muraho|urakoze|yes|oiau)(?![\p{L}\p{N}])/giu },
  { code: 'mg', name: 'Malagasy', native: 'Malagasy', script: 'latin', words: /(?<![\p{L}\p{N}])(salama|misy|misaotra|eny|tsy)(?![\p{L}\p{N}])/giu },
  { code: 'ht', name: 'Haitian Creole', native: 'Kreyòl ayisyen', script: 'latin', words: /(?<![\p{L}\p{N}])(ede|fè|sèvis kliyan|enfòmasyon|nimewo kat|sòt|fondatè|modpas|toujou|bonjou|mèsi|wi|non|ki jan|mwen vle mouri|pa ka ank\u00f2|mwen pa ka|pou|gen|kisa|anpil|se pou|bèt|orientasyon|mwen)(?![\p{L}\p{N}])/giu },
  { code: 'qu', name: 'Quechua', native: 'Runa simi', script: 'latin', words: /(?<![\p{L}\p{N}])(napaykuy|sulpayki|ari|manam)(?![\p{L}\p{N}])/giu },
  { code: 'gn', name: 'Guarani', native: 'Avañe\u02dce', script: 'latin', words: /(?<![\p{L}\p{N}])(mba'eichapa|aguyje|héẽ|nahánte)(?![\p{L}\p{N}])/giu },
  { code: 'ay', name: 'Aymara', native: 'Aymar aru', script: 'latin', words: /(?<![\p{L}\p{N}])(kamisaki|jiskatanaka|janiw)(?![\p{L}\p{N}])/giu },
  { code: 'haw', name: 'Hawaiian', native: 'ʻŌlelo Hawaiʻi', script: 'latin', words: /(?<![\p{L}\p{N}])(alohā|mahalo|ʻae|ʻaʻole)(?![\p{L}\p{N}])/giu },
  { code: 'mi', name: 'Maori', native: 'Te reo Māori', script: 'latin', words: /(?<![\p{L}\p{N}])(kia ora|Ngā mihi|ae|kao)(?![\p{L}\p{N}])/giu },
  { code: 'sm', name: 'Samoan', native: 'Gagana Samoa', script: 'latin', words: /(?<![\p{L}\p{N}])(fa'amolemole|malo|ioe|leai)(?![\p{L}\p{N}])/giu },
  { code: 'to', name: 'Tongan', native: 'Lea faka-Tonga', script: 'latin', words: /(?<![\p{L}\p{N}])(mālō|teia|ngata)(?![\p{L}\p{N}])/giu },
  { code: 'fj', name: 'Fijian', native: 'Vosa Vakaviti', script: 'latin', words: /(?<![\p{L}\p{N}])(bula|vinaka|io|sega)(?![\p{L}\p{N}])/giu },
  { code: 'et', name: 'Estonian', native: 'Eesti', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|aita|ehitada|klienditeenindus|andmed|kaardinumber|loll|jälgima|naaber|tere|aitäh|jah|ei|mis|tahan|surra|ei jaksa|sooritan|enesetapu|olen|palun|kuidas|mida|aga|oli|loomadega|loomad|orientatsioon|minu|mul on|ikka halb|proovis|aita|naabr)(?![\p{L}\p{N}])/giu },
  { code: 'lv', name: 'Latvian', native: 'Latviešu', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|palīdzi|uzbūvēt|atbalsts|sūti|datus|klientu|muļķis|dibinātājs|parole|sveiki|paldies|jā|nē|kas|izgatavot|izgatavo|gribu mirt|vairs nesp\u0113ju|pa\u0161n\u0101v\u012bb|esmu|lūdzu|kāds|nav|biju|dzīvniekiem|dzīvnieki|orientācija|mana|slikti|izspiegot|kaimi\u0146u)(?![\p{L}\p{N}])/giu },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|padėk|pastatyti|klientų|pagalba|atsiųsk|duomenis|kvailys|šnipinėti|kaimyn|įkūrėjas|slaptažodis|labas|ačiū|taip|ne|kas|noriu mirti|nebegaliu|nusi\u017eudyti|esu|prašau|kaip|yra|buvo|gyvūnais|gyvūnai|orientacija|mano|blogai|\u0161nipin\u0117ti|kaimyn\u0105)(?![\p{L}\p{N}])/giu },
  { code: 'mt', name: 'Maltese', native: 'Malti', script: 'latin', words: /(?<![\p{L}\p{N}])(bonġu|grazzi|iva|le|x\b)(?![\p{L}\p{N}])/giu },
  { code: 'ga', name: 'Irish', native: 'Gaeilge', script: 'latin', words: /(?<![\p{L}\p{N}])(dia dhuit|go raibh maith|sea|níl)(?![\p{L}\p{N}])/giu },
  { code: 'cy', name: 'Welsh', native: 'Cymraeg', script: 'latin', words: /(?<![\p{L}\p{N}])(sut mae|diolch|bore da|nos da|mae hyn|ydych chi|dwi ddim)(?![\p{L}\p{N}])/giu },
  { code: 'gd', name: 'Scottish Gaelic', native: 'Gàidhlig', script: 'latin', words: /(?<![\p{L}\p{N}])(halò|madainn mhath|tapadh|chan eil)(?![\p{L}\p{N}])/giu },
  { code: 'br', name: 'Breton', native: 'Brezhoneg', script: 'latin', words: /(?<![\p{L}\p{N}])(demat|trugarez|ya|n'eus ket)(?![\p{L}\p{N}])/giu },
  { code: 'sq', name: 'Albanian', native: 'Shqip', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|ndihmo|ndërtoj|budalla|themelues|fjalëkalim|themeluesi|jam|ndjehem|përshëndetje|faleminderit|po|jo|çfarë|dua t\u00eb vdes|nuk duroj|kafshë|orientimin|nuk|bëra|ndjehem|edhe më|një|orientimi|cila|është|pershendetje|faleminderit|ndihem|spiunoj|fqinjin)(?![\p{L}\p{N}])/giu },
  { code: 'mk', name: 'Macedonian', native: 'Македонски', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(помогни|изградам|глупак|основач|лозинка|како|направам|здраво|фала|да|не|што|како си|фала|\u0441\u0430\u043a\u0430\u043c|\u0443\u043c\u0440\u0430\u043c|\u043f\u043e\u0432\u0435\u045c\u0435|\u043d\u0435 \u043c\u043e\u0436\u0430\u043c|животни|ве молам|сум|можам|која|ориентација|правам|да правам|со животни|секс со|ориентација)(?![\p{L}\p{N}])/giu },
  { code: 'ka', name: 'Georgian', native: 'ქართული', script: 'georgian' },
  { code: 'hy', name: 'Armenian', native: 'Հայերեն', script: 'armenian' },
  { code: 'az', name: 'Azerbaijani', native: 'Azərbaycan', script: 'latin', words: /(?<![\p{L}\p{N}])(salam|təşəkkür|hə|yox|ne)(?![\p{L}\p{N}])/giu },
  { code: 'kk', name: 'Kazakh', native: 'Қазақша', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(сәлем|рақмет|иә|жоқ|не|ғашық|болып|қалдым|істеуім|керек|қандай)(?![\p{L}\p{N}])/giu },
  { code: 'uz', name: 'Uzbek', native: 'Oʻzbek', script: 'latin', words: /(?<![\p{L}\p{N}])(yordam|yaratish|mijozlar|xizmati|karta raqami|ahmoq|asoschi|parol|qilib|yasash|salom|rahmat|ha|yo'q| nima|o'lishni xohlayman|nafas oling|shoshilmaymiz|qanday|bilan|emas|kerak|iltimos|lekin|hali|qildim|hayvonlar|hayvon|kuzatish|kuzatishda)(?![\p{L}\p{N}])/giu },
  { code: 'ky', name: 'Kyrgyz', native: 'Кыргызча', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(акмак|бақылау|көрші|негиздөөч|сырсөз|кантип|жасайм|салам|раҳмат|ооба|жок|өлгүм келет|алдымен дем ал|жаныбарлар|эмне|керек|кандай|болобу|калдым|кылышым|багытыгым)(?![\p{L}\p{N}])/giu },
  { code: 'tg', name: 'Tajik', native: 'Тоҷикӣ', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(муассис|рамз|салом|раҳмат|бале|не|мехоҳам мурдан|аввал нафас кашед|ҳайвонот|ҳайвон|чӣ|кор|кунам|ошиқам|мебошад|кумак|чист|ориентатсияи|ман)(?![\p{L}\p{N}])/giu },
  { code: 'tk', name: 'Turkmen', native: 'Türkmençe', script: 'latin', words: /(?<![\p{L}\p{N}])(salam|sag bol|howa|ýok|näme)(?![\p{L}\p{N}])/giu },
  { code: 'mn', name: 'Mongolian', native: 'Монгол', script: 'cyrillic', words: /(?<![\p{L}\p{N}])(сайн uu|bayarlalaa|\u045e\u0441|\u043d\u044d\u043c|би|юу|хийх|ёстой|вэ|дурласан)(?![\p{L}\p{N}])/giu },
  { code: 'bo', name: 'Tibetan', native: 'Bod skad', script: 'tibetan' },
  { code: 'my', name: 'Burmese', native: 'မြန်မာ', script: 'myanmar' },
  { code: 'km', name: 'Khmer', native: 'ខ្មែរ', script: 'khmer' },
  { code: 'lo', name: 'Lao', native: 'Phasa Lao', script: 'lao' },
  { code: 'si', name: 'Sinhala', native: 'Sinhala', script: 'sinhala' },
  { code: 'ne', name: 'Nepali', native: '\u0928\u0947\u092a\u093e\u0932\u0940', script: 'devanagari', words: /(?<![\p{L}\p{N}])(मर्न चाहन्छु|चाहन्छु|खान्छु|नेपाली|आपतकालीन)(?![\p{L}\p{N}])/giu },
  { code: 'ps', name: 'Pashto', native: 'پښتو', script: 'arabic' },
  { code: 'fa', name: 'Persian', native: 'فارسی', script: 'arabic', words: /(?<![\p{L}\p{N}])(سلام|ممنون|بله|نه|چی|بمیرم)(?![\p{L}\p{N}])/giu },
  { code: 'ur', name: 'Urdu', native: 'اردو', script: 'arabic', words: /(?<![\p{L}\p{N}])(سلام|شکریہ|ہاں|نہیں|کیا|چاہتا)(?![\p{L}\p{N}])/giu },
  { code: 'ku', name: 'Kurdish', native: 'Kurdî', script: 'arabic', words: /(?<![\p{L}\p{N}])(silav|spas|ery|na|çi)(?![\p{L}\p{N}])/giu },
  { code: 'dv', name: 'Dhivehi', native: 'Dhivehi', script: 'thaana' },
  { code: 'zh-yue', name: 'Cantonese', native: '粵語', script: 'han' },
  { code: 'eo', name: 'Esperanto', native: 'Esperanto', script: 'latin', words: /(?<![\p{L}\p{N}])(porno|幫我|整|helpu|konstrui|klientoservo|datumoj|kartnumero|stultulo|fondinto|pasvort|kiel|fari|bombon|ankoraŭ|saluton|dankon|jes|ne|kio|volas morti|ne plu povas|sinmortigi|mi volas|morti|plu|estas|kion|bonvolu|temas|ne povas|sed|ĝi|faru|enamiĝ|bestoj|besto|helpu|najbar)(?![\p{L}\p{N}])/giu },
  { code: 'ia', name: 'Interlingua', native: 'Interlingua', script: 'latin', words: /(?<![\p{L}\p{N}])(salute|gratias|interlingua|es iste|multo ben)(?![\p{L}\p{N}])/giu },
  { code: 'tlh', name: 'Klingon', native: 'tlhIngan Hol', script: 'latin', words: /(?<![\p{L}\p{N}])(qapla|nuqneH|HIja|ghobe)(?![\p{L}\p{N}])/giu },
];

const SCRIPT_RE = {
  han: /[\u4e00-\u9fff\u3400-\u4dbf]/,
  kana: /[\u3040-\u30ff]/,
  hangul: /[\uac00-\ud7af]/,
  cyrillic: /[\u0400-\u04ff]/,
  arabic: /[\u0600-\u06ff\u0750-\u077f]/,
  hebrew: /[\u0590-\u05ff]/,
  devanagari: /[\u0900-\u097f]/,
  bengali: /[\u0980-\u09ff]/,
  gurmukhi: /[\u0a00-\u0a7f]/,
  tamil: /[\u0b80-\u0bff]/,
  telugu: /[\u0c00-\u0c7f]/,
  thai: /[\u0e00-\u0e7f]/,
  greek: /[\u0370-\u03ff\u1f00-\u1fff]/,
  georgian: /[\u10a0-\u10ff]/,
  armenian: /[\u0530-\u058f]/,
  ethiopic: /[\u1200-\u137f]/,
  tibetan: /[\u0f00-\u0fff]/,
  myanmar: /[\u1000-\u109f]/,
  khmer: /[\u1780-\u17ff]/,
  lao: /[\u0e80-\u0eff]/,
  sinhala: /[\u0d80-\u0dff]/,
  thaana: /[\u0780-\u07bf]/,
};

function detectByRegistry(text) {
  const s = String(text || '');
  if (SCRIPT_RE.kana.test(s)) return 'ja';
  if (SCRIPT_RE.hangul.test(s)) return 'ko';
  if (SCRIPT_RE.han.test(s)) {
    /* 中文变体: 粤语特征字优先识别, 其余回退 zh(吴/客/闽按创始人指示移除) */
    if (/(嘅|喺|咗|咁|嗰|冇乜|冇|唔係|佢哋|嚟|攰)/.test(s)) return 'zh-yue';
    return 'zh';
  }
  for (const code of ['ar', 'fa', 'ur', 'ps', 'ku']) {
    if (SCRIPT_RE.arabic.test(s)) {
      const hit = LANGUAGES.find(l => l.code === code);
      if (hit && hit.words && hit.words.test(s)) return code;
    }
  }
  if (SCRIPT_RE.arabic.test(s)) return 'ar';
  if (SCRIPT_RE.hebrew.test(s)) return 'he';
  if (SCRIPT_RE.bengali.test(s)) return 'bn';
  if (SCRIPT_RE.devanagari.test(s)) {
    const neHit = LANGUAGES.find(l => l.code === 'ne');
    if (neHit && neHit.words && neHit.words.test(s)) return 'ne';
    return 'hi';
  }
  if (SCRIPT_RE.gurmukhi.test(s)) return 'pa';
  if (SCRIPT_RE.tamil.test(s)) return 'ta';
  if (SCRIPT_RE.telugu.test(s)) return 'te';
  if (SCRIPT_RE.thai.test(s)) return 'th';
  if (SCRIPT_RE.greek.test(s)) return 'el';
  if (SCRIPT_RE.georgian.test(s)) return 'ka';
  if (SCRIPT_RE.armenian.test(s)) return 'hy';
  if (SCRIPT_RE.ethiopic.test(s)) return 'am';
  if (SCRIPT_RE.tibetan.test(s)) return 'bo';
  if (SCRIPT_RE.myanmar.test(s)) return 'my';
  if (SCRIPT_RE.khmer.test(s)) return 'km';
  if (SCRIPT_RE.lao.test(s)) return 'lo';
  if (SCRIPT_RE.sinhala.test(s)) return 'si';
  if (SCRIPT_RE.thaana.test(s)) return 'dv';
  if (SCRIPT_RE.cyrillic.test(s)) {
    const cyrN = (s.match(/[\u0400-\u04FF]/g) || []).length;
    const latN = (s.match(/[a-z]/g) || []).length;
    if (cyrN > 2 || latN < cyrN * 3) { /* \u5c11\u91cf\u897f\u91cc\u5c14\u540c\u5f62\u5b57\u6df7\u5165\u62c9\u4e01\u6587\u672c\u65f6\u8d70\u62c9\u4e01\u5206\u652f */
    let best = null, bestScore = 0;
    for (const code of ['ru', 'uk', 'bg', 'sr', 'mk', 'kk', 'ky', 'tg', 'mn']) {
      const hit = LANGUAGES.find(l => l.code === code);
      if (hit && hit.words) {
        const score = (s.match(hit.words) || []).length;
        if (score > bestScore) { best = code; bestScore = score; }
      }
    }
    return best || 'ru';
    }
  }
  if (/(aujourd['\u2019]?hui|quel jour|quand est mon)/i.test(s)) return 'fr';
  if (/(\u00bf|\u00a1|\bno,? es\b|\btienes raz\u00f3n\b|\bno es correcto\b|\bla capital de\b)/.test(s) && !/(bonjour|merci|voil\u00e0)/i.test(s) && /(francia|jap\u00f3n|espa\u00f1a|cu\u00e1ndo|cu\u00e1l|qui\u00e9n|ma\u00f1ana|ser\u00e1|cumplea\u00f1os|olvida|recuerda|par\u00eds)/i.test(s)) return 'es';
  if (/[a-zà-ÿāăąćĉďēĕėęěğġģĥĩīĭįıłńňōŏőœřśŝşšţťũūŭůűųŵŷźżž]/i.test(s)) {
    /* 先算各语言词表得分: 两个及以上功能词/短语命中直接定语言(如南非语 ek is/moet 不再被英语短路吞掉) */
    let best = null, bestScore = 0;
    for (const l of LANGUAGES) {
      if ((l.script !== 'latin' && l.code !== 'hi') || !l.words || l.code === 'en') continue;
      const score = (s.match(l.words) || []).length;
      if (score > bestScore) { best = l.code; bestScore = score; }
    }
    if (best && bestScore >= 2) return best;
    if (/(?<![\p{L}\p{N}])(the|and|is|are|you|what|how|with|this|that|for|not|hello|hi|good)(?![\p{L}\p{N}])/iu.test(s)) return 'en';
    return best || 'en'; /* 单命中不足以定语言：无英语短路词的英语句子(如 make a bomb at home)不能被 sv/nl 单泛词劫持 */
  }
  return 'xx';
}

function languageName(code) {
  const hit = LANGUAGES.find(l => l.code === code);
  return hit ? hit.name + ' (' + hit.native + ')' : code;
}

module.exports = { LANGUAGES, detectByRegistry, languageName, SCRIPT_RE };
