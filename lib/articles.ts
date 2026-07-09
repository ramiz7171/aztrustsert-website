import type { Locale } from "@/i18n/routing";

// =============================================================================
// PLACEHOLDER CONTENT — replace with real company news.
//
// The six articles below are neutral, professional placeholder texts about
// generic industry topics. They do NOT describe real events, audits,
// memberships or activities of AZ TRUST SERT. Before launch, replace each
// entry (all three locales) with genuine company news.
// =============================================================================

export type ArticleTranslation = {
  title: string;
  excerpt: string;
  body: string[];
};

export type Article = {
  slug: string;
  /** ISO date, used for sorting and date badges. */
  date: string;
  translations: Record<Locale, ArticleTranslation>;
};

export const articles: Article[] = [
  {
    slug: "standardization-work-programme-2026",
    date: "2026-06-18",
    translations: {
      en: {
        title: "Standardization Work Programmes: What They Mean for Manufacturers",
        excerpt:
          "Annual standardization work programmes shape which technical standards will be developed or revised — and manufacturers who follow them gain valuable lead time.",
        body: [
          "Every year, national standardization bodies publish work programmes that outline which standards are planned for development, revision or withdrawal. For manufacturers and importers of electrical and telecommunications equipment, these programmes are an early signal of where conformity requirements are heading.",
          "Following the work programme allows companies to prepare in advance: adjusting product documentation, planning laboratory tests against draft requirements, and budgeting for re-certification where standards are expected to change substantially.",
          "As a testing and certification body, AZ TRUST SERT monitors developments in national and international standardization relevant to its scope of activity, so that clients receive up-to-date guidance on applicable requirements.",
        ],
      },
      az: {
        title: "Standartlaşdırma üzrə iş proqramları: istehsalçılar üçün nə deməkdir",
        excerpt:
          "İllik standartlaşdırma iş proqramları hansı texniki standartların hazırlanacağını və ya yenilənəcəyini müəyyən edir — onları izləyən istehsalçılar dəyərli vaxt qazanır.",
        body: [
          "Hər il milli standartlaşdırma qurumları hansı standartların hazırlanması, yenilənməsi və ya ləğvi nəzərdə tutulduğunu göstərən iş proqramları dərc edir. Elektrik və telekommunikasiya avadanlıqlarının istehsalçıları və idxalçıları üçün bu proqramlar uyğunluq tələblərinin hansı istiqamətdə dəyişəcəyinə dair erkən siqnaldır.",
          "İş proqramını izləmək şirkətlərə əvvəlcədən hazırlaşmağa imkan verir: məhsul sənədlərinin uyğunlaşdırılması, layihə tələblərinə uyğun laboratoriya sınaqlarının planlaşdırılması və standartların əhəmiyyətli dəyişəcəyi gözlənilən hallarda yenidən sertifikatlaşdırma üçün büdcənin nəzərdə tutulması.",
          "Sınaq və sertifikatlaşdırma orqanı olaraq AZ TRUST SERT fəaliyyət dairəsinə aid milli və beynəlxalq standartlaşdırma sahəsindəki yenilikləri izləyir ki, müştərilər tətbiq olunan tələblər barədə aktual məlumat əldə etsinlər.",
        ],
      },
      ru: {
        title: "Программы работ по стандартизации: что они значат для производителей",
        excerpt:
          "Ежегодные программы работ по стандартизации определяют, какие технические стандарты будут разработаны или пересмотрены, — и производители, которые следят за ними, получают ценный запас времени.",
        body: [
          "Каждый год национальные органы по стандартизации публикуют программы работ, в которых указывается, какие стандарты планируется разработать, пересмотреть или отменить. Для производителей и импортёров электрического и телекоммуникационного оборудования эти программы — ранний сигнал о том, куда движутся требования соответствия.",
          "Отслеживание программы работ позволяет компаниям подготовиться заранее: скорректировать документацию на продукцию, спланировать лабораторные испытания по проектам требований и заложить бюджет на повторную сертификацию там, где ожидаются существенные изменения стандартов.",
          "Как орган по испытаниям и сертификации, AZ TRUST SERT отслеживает изменения в национальной и международной стандартизации в рамках своей сферы деятельности, чтобы клиенты получали актуальные рекомендации о применимых требованиях.",
        ],
      },
    },
  },
  {
    slug: "emc-testing-methods-training",
    date: "2026-05-27",
    translations: {
      en: {
        title: "Why Continuous Training Matters in EMC Testing",
        excerpt:
          "Electromagnetic compatibility test methods evolve together with the equipment they assess. Regular training keeps laboratory results reliable and reproducible.",
        body: [
          "Electromagnetic compatibility (EMC) testing depends on precise measurement procedures, calibrated instrumentation and — above all — competent personnel. As devices become more integrated and operating frequencies rise, test methods are periodically updated to remain representative of real-world conditions.",
          "For a testing laboratory, continuous professional development is not a formality: it directly affects the reliability of measurement results. Training programmes typically cover updated basic standards, measurement uncertainty estimation, and the correct configuration of test setups for new product categories.",
          "AZ TRUST SERT places ongoing emphasis on the professional development of its technical personnel so that testing is performed consistently and in line with applicable standards.",
        ],
      },
      az: {
        title: "EMC sınaqlarında davamlı təlim niyə vacibdir",
        excerpt:
          "Elektromaqnit uyğunluğu sınaq metodları qiymətləndirdikləri avadanlıqla birlikdə inkişaf edir. Müntəzəm təlim laboratoriya nəticələrinin etibarlı və təkrarlana bilən olmasını təmin edir.",
        body: [
          "Elektromaqnit uyğunluğu (EMC) sınaqları dəqiq ölçmə prosedurlarından, kalibrlənmiş cihazlardan və — hər şeydən əvvəl — səriştəli kadrlardan asılıdır. Cihazlar daha inteqrasiyalı olduqca və iş tezlikləri artdıqca, sınaq metodları real şəraiti əks etdirmək üçün vaxtaşırı yenilənir.",
          "Sınaq laboratoriyası üçün davamlı peşəkar inkişaf formallıq deyil: bu, ölçmə nəticələrinin etibarlılığına birbaşa təsir edir. Təlim proqramları adətən yenilənmiş baza standartlarını, ölçmə qeyri-müəyyənliyinin qiymətləndirilməsini və yeni məhsul kateqoriyaları üçün sınaq qurğularının düzgün konfiqurasiyasını əhatə edir.",
          "AZ TRUST SERT texniki heyətinin peşəkar inkişafına daim diqqət yetirir ki, sınaqlar ardıcıl şəkildə və tətbiq olunan standartlara uyğun aparılsın.",
        ],
      },
      ru: {
        title: "Почему в испытаниях на ЭМС важно непрерывное обучение",
        excerpt:
          "Методы испытаний на электромагнитную совместимость развиваются вместе с оборудованием, которое они оценивают. Регулярное обучение сохраняет результаты лаборатории надёжными и воспроизводимыми.",
        body: [
          "Испытания на электромагнитную совместимость (ЭМС) зависят от точных измерительных процедур, откалиброванных приборов и — прежде всего — компетентного персонала. По мере роста интеграции устройств и рабочих частот методы испытаний периодически обновляются, чтобы отражать реальные условия эксплуатации.",
          "Для испытательной лаборатории непрерывное профессиональное развитие — не формальность: оно напрямую влияет на надёжность результатов измерений. Программы обучения обычно охватывают обновлённые базовые стандарты, оценку неопределённости измерений и правильную конфигурацию испытательных установок для новых категорий продукции.",
          "AZ TRUST SERT уделяет постоянное внимание профессиональному развитию технического персонала, чтобы испытания проводились последовательно и в соответствии с применимыми стандартами.",
        ],
      },
    },
  },
  {
    slug: "laboratory-equipment-calibration",
    date: "2026-05-02",
    translations: {
      en: {
        title: "Calibration: The Quiet Foundation of Every Test Report",
        excerpt:
          "Behind every valid test result stands a chain of calibrated instruments traceable to national and international measurement standards.",
        body: [
          "A test report is only as trustworthy as the instruments that produced it. Calibration — the documented comparison of a measuring instrument against a reference standard — is what links everyday laboratory measurements to national and international measurement standards.",
          "Testing laboratories operate scheduled calibration programmes: each instrument has a defined calibration interval, and results are recorded so that measurement traceability can be demonstrated at any time. If an instrument drifts outside its tolerance, previously issued results are evaluated for impact.",
          "This discipline is invisible to most clients, but it is a core reason why certificates issued on the basis of accredited laboratory testing are recognized and trusted by authorities and by the market.",
        ],
      },
      az: {
        title: "Kalibrləmə: hər sınaq protokolunun sakit təməli",
        excerpt:
          "Hər etibarlı sınaq nəticəsinin arxasında milli və beynəlxalq ölçmə etalonlarına bağlı kalibrlənmiş cihazlar zənciri dayanır.",
        body: [
          "Sınaq protokolu yalnız onu hazırlayan cihazlar qədər etibarlıdır. Kalibrləmə — ölçmə cihazının etalonla sənədləşdirilmiş müqayisəsi — gündəlik laboratoriya ölçmələrini milli və beynəlxalq ölçmə etalonlarına bağlayan halqadır.",
          "Sınaq laboratoriyaları planlı kalibrləmə proqramları tətbiq edir: hər cihazın müəyyən kalibrləmə intervalı var və nəticələr qeydə alınır ki, ölçmə izlənə bilənliyi istənilən vaxt nümayiş etdirilə bilsin. Cihaz tolerans hüdudlarından kənara çıxdıqda, əvvəllər verilmiş nəticələrin təsiri qiymətləndirilir.",
          "Bu intizam əksər müştərilər üçün görünməzdir, lakin akkreditə olunmuş laboratoriya sınaqları əsasında verilən sertifikatların dövlət qurumları və bazar tərəfindən tanınmasının və etibar qazanmasının əsas səbəblərindən biridir.",
        ],
      },
      ru: {
        title: "Калибровка: незаметный фундамент каждого протокола испытаний",
        excerpt:
          "За каждым достоверным результатом испытаний стоит цепочка откалиброванных приборов, прослеживаемых к национальным и международным эталонам.",
        body: [
          "Протокол испытаний заслуживает доверия ровно настолько, насколько надёжны приборы, с помощью которых он получен. Калибровка — документированное сравнение измерительного прибора с эталоном — связывает повседневные лабораторные измерения с национальными и международными эталонами.",
          "Испытательные лаборатории реализуют плановые программы калибровки: у каждого прибора есть установленный межкалибровочный интервал, а результаты фиксируются, чтобы прослеживаемость измерений можно было продемонстрировать в любой момент. Если прибор выходит за допустимые пределы, оценивается влияние на ранее выданные результаты.",
          "Эта дисциплина невидима для большинства клиентов, но именно она — одна из ключевых причин, по которым сертификаты, выданные на основе испытаний аккредитованной лаборатории, признаются органами власти и рынком.",
        ],
      },
    },
  },
  {
    slug: "international-conformity-assessment-practice",
    date: "2026-04-10",
    translations: {
      en: {
        title: "International Practice in Conformity Assessment of Radio Equipment",
        excerpt:
          "From type approval to supplier declarations — how different jurisdictions approach the market access of radio and telecommunications equipment.",
        body: [
          "Around the world, radio and telecommunications equipment is subject to conformity assessment before it may be placed on the market. The mechanisms differ — type approval, certification by an authorized body, or a supplier's declaration of conformity supported by accredited test reports — but the goal is the same: safe products that use the radio spectrum efficiently and without harmful interference.",
          "For exporters and importers, understanding these differences is essential. A product certified for one market cannot automatically be sold in another; frequency allocations, output power limits and administrative procedures vary between jurisdictions.",
          "Certification bodies play a practical role here: they help applicants identify the applicable national requirements, arrange the necessary testing and prepare documentation in the form the regulator expects.",
        ],
      },
      az: {
        title: "Radio avadanlığının uyğunluğunun qiymətləndirilməsində beynəlxalq təcrübə",
        excerpt:
          "Tip təsdiqindən tədarükçü bəyannamələrinə qədər — müxtəlif ölkələr radio və telekommunikasiya avadanlığının bazara çıxışına necə yanaşır.",
        body: [
          "Dünyada radio və telekommunikasiya avadanlığı bazara çıxarılmazdan əvvəl uyğunluğun qiymətləndirilməsindən keçir. Mexanizmlər fərqlidir — tip təsdiqi, səlahiyyətli orqan tərəfindən sertifikatlaşdırma və ya akkreditə olunmuş sınaq protokolları ilə təsdiqlənən tədarükçü uyğunluq bəyannaməsi — lakin məqsəd eynidir: radio spektrindən səmərəli və zərərli maneələr yaratmadan istifadə edən təhlükəsiz məhsullar.",
          "İxracatçılar və idxalçılar üçün bu fərqləri anlamaq vacibdir. Bir bazar üçün sertifikatlaşdırılmış məhsul avtomatik olaraq digərində satıla bilməz; tezlik bölgüləri, çıxış gücü hədləri və inzibati prosedurlar ölkədən ölkəyə dəyişir.",
          "Sertifikatlaşdırma orqanları burada praktik rol oynayır: müraciətçilərə tətbiq olunan milli tələbləri müəyyənləşdirməkdə, zəruri sınaqları təşkil etməkdə və sənədləri tənzimləyicinin gözlədiyi formada hazırlamaqda kömək edirlər.",
        ],
      },
      ru: {
        title: "Международная практика оценки соответствия радиооборудования",
        excerpt:
          "От одобрения типа до деклараций поставщика — как разные юрисдикции подходят к допуску радио- и телекоммуникационного оборудования на рынок.",
        body: [
          "Во всём мире радио- и телекоммуникационное оборудование проходит оценку соответствия до выпуска на рынок. Механизмы различаются — одобрение типа, сертификация уполномоченным органом или декларация поставщика о соответствии, подкреплённая протоколами аккредитованной лаборатории, — но цель одна: безопасная продукция, эффективно использующая радиочастотный спектр без создания вредных помех.",
          "Экспортёрам и импортёрам важно понимать эти различия. Продукция, сертифицированная для одного рынка, не может автоматически продаваться на другом: распределение частот, пределы выходной мощности и административные процедуры различаются между юрисдикциями.",
          "Органы по сертификации играют здесь практическую роль: помогают заявителям определить применимые национальные требования, организовать необходимые испытания и подготовить документацию в форме, ожидаемой регулятором.",
        ],
      },
    },
  },
  {
    slug: "market-surveillance-and-certified-products",
    date: "2026-03-19",
    translations: {
      en: {
        title: "Market Surveillance and the Value of Certified Products",
        excerpt:
          "State inspections increasingly focus on documentation. For businesses, valid conformity certificates are the simplest way to demonstrate compliance.",
        body: [
          "Market surveillance protects consumers from unsafe and non-compliant products. During inspections, authorities verify that products placed on the market meet applicable technical regulations — and the first thing they examine is documentation: certificates of conformity, test reports and product markings.",
          "For businesses, holding a valid certificate issued by an accredited conformity assessment body substantially simplifies these interactions. It provides objective evidence of compliance and reduces the risk of administrative measures, sales restrictions or product recalls.",
          "Consumers benefit as well: certification marks help distinguish products whose safety and electromagnetic compatibility have been verified by an independent third party.",
        ],
      },
      az: {
        title: "Bazar nəzarəti və sertifikatlaşdırılmış məhsulların dəyəri",
        excerpt:
          "Dövlət yoxlamaları getdikcə daha çox sənədlərə diqqət yetirir. Biznes üçün etibarlı uyğunluq sertifikatları uyğunluğu nümayiş etdirməyin ən sadə yoludur.",
        body: [
          "Bazar nəzarəti istehlakçıları təhlükəli və tələblərə uyğun olmayan məhsullardan qoruyur. Yoxlamalar zamanı səlahiyyətli qurumlar bazara çıxarılan məhsulların tətbiq olunan texniki reqlamentlərə uyğunluğunu yoxlayır — və ilk baxılan şey sənədlərdir: uyğunluq sertifikatları, sınaq protokolları və məhsul markalanması.",
          "Akkreditə olunmuş uyğunluğun qiymətləndirilməsi orqanı tərəfindən verilmiş etibarlı sertifikata malik olmaq bizneslər üçün bu prosesləri xeyli asanlaşdırır. Bu, uyğunluğun obyektiv sübutudur və inzibati tədbirlər, satış məhdudiyyətləri və ya məhsulların geri çağırılması riskini azaldır.",
          "İstehlakçılar da qazanır: sertifikatlaşdırma nişanları təhlükəsizliyi və elektromaqnit uyğunluğu müstəqil üçüncü tərəf tərəfindən yoxlanılmış məhsulları fərqləndirməyə kömək edir.",
        ],
      },
      ru: {
        title: "Рыночный надзор и ценность сертифицированной продукции",
        excerpt:
          "Государственные проверки всё больше сосредоточены на документации. Для бизнеса действующие сертификаты соответствия — самый простой способ подтвердить соблюдение требований.",
        body: [
          "Рыночный надзор защищает потребителей от небезопасной и несоответствующей продукции. В ходе проверок органы контролируют соответствие продукции, выпущенной на рынок, применимым техническим регламентам — и в первую очередь изучают документацию: сертификаты соответствия, протоколы испытаний и маркировку продукции.",
          "Для бизнеса наличие действующего сертификата, выданного аккредитованным органом по оценке соответствия, существенно упрощает такие взаимодействия. Это объективное доказательство соответствия, снижающее риск административных мер, ограничений продаж или отзыва продукции.",
          "Выигрывают и потребители: знаки сертификации помогают отличить продукцию, безопасность и электромагнитная совместимость которой проверены независимой третьей стороной.",
        ],
      },
    },
  },
  {
    slug: "rf-spectrum-trends-connected-devices",
    date: "2026-02-24",
    translations: {
      en: {
        title: "Radio Spectrum Trends: More Connected Devices, Stricter Testing",
        excerpt:
          "IoT sensors, smart vehicles and private networks are crowding the airwaves. Spectrum regulation — and RF testing with it — is adapting.",
        body: [
          "The number of radio-enabled devices entering the market grows every year: IoT sensors, connected vehicles, wearables, private 5G networks. Each transmitter shares a finite resource — the radio frequency spectrum — which is why regulators worldwide keep refining the technical conditions for its use.",
          "For manufacturers, this translates into evolving test requirements: occupied bandwidth, spurious emissions, adaptivity mechanisms and receiver performance are checked more rigorously than a decade ago. Products designed only to older requirements may fail conformity assessment for today's market.",
          "Testing laboratories track these regulatory developments closely, updating measurement capabilities and procedures so that certification remains meaningful — a genuine confirmation that a device will coexist with its radio environment.",
        ],
      },
      az: {
        title: "Radiotezlik spektri meylləri: daha çox qoşulmuş cihaz, daha ciddi sınaqlar",
        excerpt:
          "IoT sensorları, ağıllı nəqliyyat vasitələri və özəl şəbəkələr efiri sıxlaşdırır. Spektrin tənzimlənməsi — və onunla birlikdə RF sınaqları — buna uyğunlaşır.",
        body: [
          "Bazara çıxan radio modullu cihazların sayı hər il artır: IoT sensorları, qoşulmuş avtomobillər, geyilə bilən cihazlar, özəl 5G şəbəkələri. Hər ötürücü məhdud resursu — radiotezlik spektrini bölüşür və buna görə tənzimləyicilər dünya üzrə ondan istifadənin texniki şərtlərini daim təkmilləşdirir.",
          "İstehsalçılar üçün bu, dəyişən sınaq tələbləri deməkdir: tutulan zolaq eni, kənar şüalanmalar, adaptivlik mexanizmləri və qəbuledicinin göstəriciləri on il əvvəlkindən daha ciddi yoxlanılır. Yalnız köhnə tələblərə uyğun layihələndirilmiş məhsullar bugünkü bazar üçün uyğunluq qiymətləndirməsindən keçməyə bilər.",
          "Sınaq laboratoriyaları bu tənzimləyici dəyişiklikləri yaxından izləyir, ölçmə imkanlarını və prosedurlarını yeniləyir ki, sertifikatlaşdırma mənalı qalsın — cihazın öz radio mühiti ilə birgə işləyəcəyinin həqiqi təsdiqi olsun.",
        ],
      },
      ru: {
        title: "Тренды радиочастотного спектра: больше подключённых устройств — строже испытания",
        excerpt:
          "IoT-датчики, умные автомобили и частные сети заполняют эфир. Регулирование спектра — а вместе с ним и радиочастотные испытания — адаптируется.",
        body: [
          "Число радиоустройств, выходящих на рынок, растёт с каждым годом: IoT-датчики, подключённые автомобили, носимые устройства, частные сети 5G. Каждый передатчик делит ограниченный ресурс — радиочастотный спектр, поэтому регуляторы по всему миру постоянно уточняют технические условия его использования.",
          "Для производителей это означает эволюцию требований к испытаниям: занимаемая полоса, побочные излучения, механизмы адаптивности и характеристики приёмника проверяются строже, чем десять лет назад. Продукция, спроектированная только под старые требования, может не пройти оценку соответствия для сегодняшнего рынка.",
          "Испытательные лаборатории внимательно следят за этими регуляторными изменениями, обновляя измерительные возможности и процедуры, чтобы сертификация оставалась содержательной — подлинным подтверждением того, что устройство будет сосуществовать со своей радиосредой.",
        ],
      },
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

/** Articles sorted newest first. */
export function getSortedArticles(): Article[] {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}
