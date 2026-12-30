/**
 * Altony Portfolio - Main Application Logic
 * Creator: Omar Ramadan Altony (عمر رمضان التوني)
 * Features:
 * - Preloader Glow Ring Dismissal
 * - Twinkling Stars Micro-Animation
 * - Cosmic Particles Engine
 * - Dynamic Page Routing (Home, Creators, About, Contact, Terms)
 * - Arabic / English Internationalization
 * - Creators Showcase Hub (Maysem, Ali Gelany, Youssef Magdy, Hossam, Scenes Street, Helmy)
 * - Interactive Testimonials with Real Client Photos
 * - Direct WhatsApp Business & Instagram Integration
 * - Terms of Service & Working Ethics
 * - Robust YouTube Players with Direct Fallback Links
 */

const translations = {
    ar: {
        pageTitle: "التوني | مونتير وموشن جرافيك ديزاينر | Omar Altony",
        logoText: "التوني",
        navHome: "الرئيسية",
        navContact: "تواصل معي",
        navTerms: "شروط العمل",
        navAbout: "عن التوني",
        
        preloaderTagline: "جاري إعداد التجربة البصرية...",

        heroTitlePart1: "وسّع ",
        heroTwinkleWord: "نطاقك",
        heroTitlePart2: " مع التوني",
        heroSubtitle: "video editor & motion graphic",
        btnBrowse: "استكشف أعمالي",
        btnContactHero: "تواصل معي",
        btnAboutMe: "عن التوني",
        btnTermsHero: "شروط العمل",

        showreelPill: "SHOWREEL",
        showreelQuality: "",

        stat1Num: "+4",
        stat1Label: "سنوات خبرة",
        stat2Num: "+3",
        stat2Label: "سنوات في Carrots",
        stat3Num: "+400M",
        stat3Label: "مشاهدة حصدتها المشاريع",

        trustedTag: "نجاح وشراكات مع كبرى العلامات التجارية",

        selectedWorksTag: "معرض الأعمال والتصنيفات",
        categoriesTitle: "المشاريع والتخصصات الإبداعية",

        filterAll: "الكل (6 تخصصات)",
        filterTopCreators: "👑 الأكثر مشاريع (صناع المحتوى)",
        filterDoctors: "🔥 الأكثر طلباً (الأطباء)",
        filterBrandedAds: "⭐ الأكثر شهرة (البراندات)",
        filterMediaPost: "📊 الأكثر جذباً للعملاء (الميديا)",
        filterShortFilm: "💜 الأكثر حباً لي (أفلام ووثائقية)",
        filterUAESpecial: "💎 الأكثر فخامة (الإمارات)",
        filterMotion: "✨ موشن جرافيك",

        badgeMostProjects: "أكبر عدد مشاريع",
        catTopCreators: '<span class="bento-title-main">كبار صناع المحتوى</span>',
        catTopCreatorsDesc: "كبار صناع المحتوي لكل منهم اسلوب مونتاج خاص بيه والوان مستخدمة خاص بيه.",
        btnViewCreatorHub: "استعراض المشاريع",
        bentoExplore: "استعرض المشاريع",

        badgeDoctors: "الأكثر طلباً",
        catDoctors: '<span class="bento-title-main">الأطباء والمجال الطبي</span>',
        catDoctorsDesc: "ريلز وفيديوهات تثقيفية طبية احترافية للمراكز والعيادات تبرز رزانة الطبيب ووضوح المعلومة.",

        badgeBranded: "الأكثر شهرة",
        catBrandedAds: '<span class="bento-title-main">إعلانات العلامات التجارية</span>',
        catBrandedAdsDesc: "إعلانات ترويجية لشركات كبرى مثل Yango Play و Samsung و PUBG Mobile بإبداع ومؤثرات ترفع المبيعات.",

        badgeMediaPost: "الأكثر جذباً للعملاء",
        catMediaPost: '<span class="bento-title-main">ميديا وبوست برودكشن</span>',
        catMediaPostDesc: "إدارة ستوديوهات وإنتاج متكامل، هندسة صوتية وتدريج لوني بجودة سينمائية فائقة.",

        badgeShortFilms: "الأكثر حباً لي",
        catShortFilms: '<span class="bento-title-main">أفلام وثائقية ومونتاج سينمائي</span>',
        catShortFilmsDesc: "أفلام وثائقية ومونتاج درامي احترافي بأسلوب سردي سينمائي مشوق ومشاعر عميقة.",

        badgeUAE: "الأكثر فخامة",
        catUAESpecial: '<span class="bento-title-main">المحتوى الخاص بالإمارات</span>',
        catUAESpecialDesc: "تغطيات عقارية وسياحية فاخرة لفنادق وفعاليات دولة الإمارات بأسلوب بصري فريد.",

        badgeMotion: "✨ 2D & 3D كينيتك جرافيك",
        catMotionGraphic: "موشن جرافيك (Motion Graphic)",
        catMotionGraphicDesc: "انفوجرافيك متحرك، كينيتك تايبوجرافي، وشروحات علمية تفاعلية لشارع العلوم تضمن نسب استبقاء مشاهدين (Retention) تفوق 75%.",
        
        modalDeliverablesTitle: "أبرز المخرجات والخدمات المقدمة:",
        modalClientsTitle: "أبرز الشركاء والمشاريع المنجزة:",
        modalRequestBtn: "طلب مشروع في هذا التخصص عبر واتساب",
        modalCloseBtn: "إغلاق",
        backToProjectsBtn: "← العودة إلى الرئيسية وكافة المشاريع",
        modalBackBtn: "← العودة للمشاريع",
        scrollModeLabel: "Scroll Mode",
        scrollModeExit: "خروج",
        scrollModeSwipeHint: "اسحب للأعلى للفيديو التالي",
        scrollModePillAll: "الكل",
        scrollModePillCreators: "صناع المحتوى",
        scrollModePillDoctors: "الأطباء",
        scrollModePillUAE: "الإمارات",
        scrollModePillFilms: "أفلام",
        scrollModePillMedia: "ميديا",
        scrollModePillAds: "إعلانات",
        scrollModeAutoplay: "تلقائي",
        autoplayNote: "استنى ثانيتين.. الفيديوهات هتشتغل لوحدها من غير ما تدوس",
        modalTermsHeading: "شروط وضوابط العمل",
        modalContactTitle: "جاهز لبدء مشروعك القادم؟",
        modalContactDesc: "تواصل معي مباشرة لمناقشة التفاصيل وبدء التنفيذ فوراً.",
        mediaPostHeading: "فيديوهات ومشاريع الميديا والبوست برودكشن",
        brandedAdsHeading: "إعلانات تجارية لأكبر البراندات والشركات العالمية",
        uaeVideosHeading: "كافة مشاريع وفيديوهات الإمارات",
        uaeBadgePill: "مشاريع دولة الإمارات العربية المتحدة",
        uaeMainTitle: "أعمال وإبداع بروح إماراتية فاخرة",
        uaeQuote: "إن بناء الإنسان هو الأساس، ومن لا يعرف ماضيه لا يمكن أن يعيش حاضره ومستقبله.",
        uaeQuoteAuthor: "— الشيخ زايد بن سلطان آل نهيان، طيب الله ثراه",
        uaeIntroDesc: "مونتاج وإخراج بصري فائق الدقة لأرقى مشاريع دبي وأبوظبي.",
        creatorsModalBadge: "👑 نخبة صناع المحتوى | Elite Content Creators",
        creatorsModalTitle: "سرد قصصي ومونتاج يحقق ملايين المشاهدات",
        creatorsModalQuote: "صناعة محتوى متقن يضمن أعلى معدلات البقاء والتفاعل.",
        creatorsModalAuthor: "— عمر التوني | مونتير محترف",
        creatorsModalDesc: "نماذج وبصمات مونتاجية لأبرز صناع المحتوى في العالم العربي.",
        watchOnYouTube: "مشاهدة على YouTube",
        watchDirectYouTube: "مشاهدة مباشرة على YouTube",
        miniWindow: "نافذة مصغرة",
        openOriginal: "فتح الرابط الأصلي",
        playInCinema: "تشغيل في المشغل السينمائي",
        openFullPlaylist: "فتح قائمة التشغيل كاملة",
        reelsCount: "فيديوهات ريلز",
        videoCount: "فيديو",
        watchInternal: "▶ تشغيل داخلي في الموقع",
        closeModal: "إغلاق",
        fullscreenModal: "فتح الصفحة كاملة",
        exitFullscreen: "تصغير للنافذة",
        backToProjects: "← العودة للمشاريع",
        creatorsPhilosophy: "فلسفة وستايل المونتاج الخاص",
        shortFilmHeroTag: "🎬 شغفي الأكبر | السينما والوثائقيات",
        shortFilmHeroTitle: "سرد درامي وثائقي ومونتاج سينمائي متقن",
        shortFilmQuote: "",
        shortFilmQuoteAuthor: "",
        shortFilmIntroDesc: "استعراض لأهم المشاريع السينمائية والوثائقية وكواليس الإنتاج الحصرية داخل الموقع.",
        exploreOtherBadge: "✨ استكشف باقي التخصصات",
        exploreOtherTitle: "تصفح باقي المشاريع والأعمال الإبداعية",
        filmPillPalestine: "فيلم فلسطين",
        filmPillCtrlZ: "فيلم Ctrl Z",
        filmPillEgygab: "وثائقي egygab",
        palestineRoleHeading: "قيادة الفريق والمونتاج والموشن جرافيك:",
        palestineRoleTag: "بصمة ثلاثية 🌟",
        btsTitle1: "جرافيك وتتبع حركة ثيودور هرتزل",
        btsTitle2: "طبقات After Effects المتداخلة والمؤثرات",
        btsTitle3: "التايم لاين الشامل في Premiere Pro (v3)",
        btsTitle4: "عتاد تسجيل وهندسة الصوت اللاسلكي LENS 50",
        palestineCatPill: "🇵🇸 وثائقي تاريخي وسينمائي",
        palestineMetaPill: "مشروع التربية العسكرية",
        palestineTitle: "الفيلم المجهول لفلسطين",
        palestineSubtitle: "سيمفونية وثائقية عن قضية أمة ونضال تاريخي — <bdi>The Unknown Film of Palestine</bdi>",
        palestineNoticeTitle: "توضيح مهم حول العرض وحقوق الملكية:",
        palestineNoticeDesc: "الفيلم الكامل مدته <strong>ساعة إلا ثلث (40 دقيقة)</strong>، ولكن المعروض هنا مقتطفات حصرية فقط لأن حقوق النشر والملكية الكاملة تعود لـ <strong>العقيد هيثم</strong> وسيتم نشره رسمياً في وقت لاحق، ولهذا سُمي بـ <strong>\"الفيلم المجهول لفلسطين\"</strong>.",
        palestineStoryTitle: "قصة العمل والرؤية الإخراجية:",
        palestineStoryP1: "هذان جزئين من هذا الفيلم الذي قمنا بعمله أنا وأشخاص رائعين، متميزين ومحبين لعملهم في مشروع التربية العسكرية بطلب من العقيد هيثم (القصة الكاملة سأشاركها معكم لاحقاً).",
        palestineStoryP2: "في قصة فلسطين كان هناك فصل مخصص عن <strong>حرب أكتوبر والنكسة</strong>، ولكن لم نتبحر فيه لأن في الأساس القصة عن فلسطين، وحرب أكتوبر هي قصة وبطولة عن مصر، وهذا كان رأي الأخ العزيز والزميل المبدع <strong>حازم إبراهيم (<a href=\"https://www.instagram.com/103_hazemibrahim/\" target=\"_blank\" rel=\"noopener noreferrer\">@103_hazemibrahim</a>)</strong> بأن يتم وضع قصة نصر أكتوبر كجزء صغير ومركز لأن القصة الأساسية هي عن فلسطين.",
        palestineQuoteHighlight: "✨ <strong>شهر أكتوبر:</strong> الشهر الذي يذكرنا بفلسطين (7 أكتوبر) وبنصر العزة والكرامة لجيش مصر العظيم (6 أكتوبر).",
        palestineExcerptsHeading: "مقتطفات الفيديو الحصرية (شاهد مباشرة في المشغل السينمائي الداخلي):",
        palestineVid1Title: "الجزء الأول: مقتطف حرب أكتوبر 1973",
        palestineVid1Desc: "معالجة بصرية وسرد درامي وثائقي يربط بين أكتوبر فلسطين ونصر أكتوبر العظيم ومرحلة النكسة.",
        palestineVid2Title: "الفصل الثالث (النسخة الأولية غير النهائية - Draft Cut)",
        palestineVid2Desc: "مقتطف سينمائي حصري من الفصل الثالث كنسخة مونتاج أولية توضح تدفق المشاهد وبناء الإيقاع.",
        palestineCreditsHeading: "صناع الفيلم وطاقم العمل (Credits):",
        palestineBtsHeading: "كواليس الصناعة والمونتاج والعتاد (اضغط للتكبير في المشغل):",
        ctrlZCatPill: "⚡ فيلم روائي قصير وخيال علمي",
        ctrlZMetaPill: "✨ دور ثلاثي محوري للتوني",
        ctrlZTitle: "فيلم Ctrl Z",
        ctrlZSubtitle: "مشروع صغير اشتغلنا عليه وجه الوقت نشارككم بيه... <bdi>What if Ctrl+Z worked in real life?</bdi>",
        ctrlZRoleHeading: "المونتاج والتدريج اللوني والمؤثرات البصرية:",
        ctrlZRoleTag: "بصمة فنية ثلاثية 🌟",
        ctrlZFullTitle: "شاهد فيلم Ctrl Z كاملاً",
        ctrlZFullDesc: "قصة شاب يحاول التراجع عن أخطاء وقرارات الماضي الحقيقية بضغطة زر، بإيقاع درامي متصاعد وتدريج لوني يجسد تقلبات المزاج النفسي.",
        ctrlZCreditsHeading: "صناع فيلم Ctrl Z وطاقم العمل:",
        ctrlZGradingHeading: "كواليس التدريج اللوني في DaVinci Resolve Studio:",
        ctrlZGradingTitle: "شاشة التلوين وشجرة العقد (<bdi>Node Tree</bdi>) في <bdi>DaVinci Resolve</bdi> — اضغط للتكبير",
        egygabCatPill: "🏛️ مونتاج سينمائي وتوثيق عقاري",
        egygabMetaPill: "شركة egygab للتطوير العقاري",
        egygabTitle: "مونتاج سينمائي وتوثيق مشاريع — <bdi>egygab</bdi>",
        egygabSubtitle: "سرد بصري وثائقي يعكس جودة وفخامة المشاريع المعمارية بإيقاع هادئ وتدريج لوني فخم",
        egygabFullTitle: "المونتاج السينمائي الكامل — <bdi>egygab</bdi>",
        egygabFullDesc: "توثيق سينمائي لمعالم ومشاريع إيجي جاب بأسلوب إعلاني وثائقي راقٍ، ضبط درجات الألوان لتبرز جمال المعمار، مع هندسة صوتية موسيقية محيطية.",

        clientsTag: "ثقة ونتائج واقعية",
        testimonialsTitle: "آراء شركاء النجاح",
        test1Name: "علي جيلاني",
        test1Role: "صانع محتوى وبودكاست الكبسولة",
        test1Msg: "لو قولتلك أنت عالمي.. قليلة عليك والله 😀",
        
        test2Name: "يوسف مجدي",
        test2Role: "صانع محتوى (Voral Media)",
        test2Msg: "شكراً جداً لـ عمر التوني، تحفة تحفة تحفة.",

        test3Name: "حلمي حازم",
        test3Role: "صانع محتوى وريلز",
        test3Msg: "جامد جداً يا توني يا اللي مزغلل عيني بشغلك ✨",

        test4Name: "العقيد هيثم",
        test4Role: "مؤسس محتوى وقائد مشاريع",
        test4Msg: "تسلم إيديكوا يا شباب، عاملين عظمة حقيقية تستحق كل التقدير.",

        test5Name: "egygab",
        test5Role: "شركة تطوير عقاري كبرى",
        test5Msg: "حلو أوي أوي ومتقن لأقصى درجة، شرفتونا.",

        test6Name: "مشروع الإمارات (UAE)",
        test6Role: "حملة إعلانية دولية",
        test6Msg: "شو هذا! ما اتوقعت يطلع حلو لها الدرجة.",

        test7Name: "Harry",
        test7Role: "CEO - LifeEdition",
        test7Msg: "you edited exactly the way i expected",

        test8Name: "فريق المتدربين",
        test8Role: "خريجو ورش المونتاج",
        test8Msg: "ما كناش هنتطور بالسرعة دي لولا ربنا ثم متابعتك وشرحك الصادق يا توني.",

        /* Creators Hub Page */
        creatorsHubTag: "نخبة صناع المحتوى",
        creatorsHubTitle: "أعمال وتجارب كبار الكريتورز",
        tabMaysem: "🌟 مايسم (Yango Play)",
        tabYoussef: "يوسف مجدي (Voral Media)",
        tabGelany: "علي جيلاني (الكبسولة)",
        tabScenes: "شارع العلوم & حسام & حلمي",
        directWatch: "مشاهدة مباشرة",
        
        maysemTitle: "مايسم — صانعة محتوى فيرال (الحشورة)",
        maysemRole: "صانعة محتوى (الحشورة)",
        maysemStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">طبيعة السرد الفيرال:</h4>
            <p>إيقاع سريع مشوق، زوومات حركية ومؤثرات صوتية مرحة، وتدريج لوني مشبع يعزز حس الدعابة ويزيد من معدل انتشار الريلز (Viral Content).</p>
        `,

        youssefTitle: "يوسف مجدي — صانع محتوى (Voral Media)",
        youssefRole: "صانع محتوى",
        youssefStyleDesc: `
            <div style="line-height: 1.8;">
                <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">الفكرة العامة وسيكولوجية الألوان:</h4>
                <p>خلفية رمادي فحمي هادئة + عناصر بيضاء متوهجة + لمسة صفراء وحيدة = هوية فخمة، منظمة، وغير مشتتة.</p>
                <ul style="list-style: none; padding: 0; margin-top: 10px;">
                    <li style="margin-bottom: 6px;"><strong style="color: #F4E85F;">الأصفر الليموني:</strong> يجذب الانتباه فوراً، يعطي طاقة وتفاؤل، ويصنع هوية بصرية لا تُنسى.</li>
                    <li style="margin-bottom: 6px;"><strong style="color: #fff;">الأبيض المتوهج:</strong> أعلى تباين ممكن لقراءة مريحة مع توهج ناعم وأنيق.</li>
                    <li><strong style="color: #94a3b8;">الفحمي الداكن:</strong> يعطي إحساس الفخامة (Premium) وعمق بصري مريح للعينين.</li>
                </ul>
            </div>
        `,

        gelanyTitle: "علي جيلاني — برنامج الكبسولة ومنصة Carrots",
        gelanyRole: "صانع محتوى ومدير Carrots",
        gelanyStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">إيقاع السرد والحوار:</h4>
            <p>مونتاج حواري تفاعلي عالي التركيز، تقطيع ذكي يواكب انفعالات المتحدثين، مؤثرات صوتية مدروسة مع تدريج لوني دافئ مريح للعين في الحلقات الطويلة والكبسولات السريعة.</p>
        `,

        scenesTitle: "شارع العلوم & حسام الإمام & حلمي حازم",
        scenesRole: "صناع محتوى تعليمي وترفيهي",
        scenesStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">موشن جرافيك علمي وتجريبي:</h4>
            <p>تبسيط النظريات والتجارب عبر انفوجرافيك وموشن 2D/3D ديناميكي يحافظ على نسب المشاهدة (Retention Rate) فوق 75% على يوتيوب ومنصات التواصل.</p>
        `,

        /* About Page */
        aboutTag: "✨ عن صانع الإبداع",
        aboutTitle: "عمر رمضان التوني",
        fullNameDisplay: "Senior Video Editor & Motion Designer",
        aboutIntroLead: "أنا <strong>عمر رمضان التوني</strong>، مونتير وموشن جرافيك ديزاينر بخبرة <strong>4 سنوات</strong> في صناعة المحتوى الإبداعي، منها <strong>3 سنوات كاملة في شركة Carrots</strong> (حتى أكتوبر 2026).",
        aboutH1Title: "إعلانات تجارية كبرى",
        aboutH2Title: "كبار صناع المحتوى",
        aboutH3Title: "أفلام وثائقية وسينمائية",
        aboutH4Title: "المجال العقاري والتسويقي",
        aboutMentorTitle: "مونتير أول ومدرّب (<bdi>Senior Editor &amp; Mentor</bdi>)",
        aboutMentorText: "أعمل حالياً كـ Senior Editor ومدرّب للمتدربين الجدد لنقل خبرات المونتاج الاحترافي وصناعة الإيقاع البصري، إلى جانب إدارة مشاريع الفريلانس لكبرى الشركات وصناع المحتوى. جاهز دائماً لصناعة الفارق في مشروعك القادم!",
        aboutText: `أنا <strong>عمر رمضان التوني</strong>، مونتير وموشن جرافيك ديزاينر بخبرة 4 سنوات في صناعة المحتوى الإبداعي.`,

        statusAvailable: "هيّا نعمل معاً",
        statExp: "سنوات خبرة",
        statCarrots: "سنوات في Carrots",
        statViews: "مشاهدة حصدتها المشاريع",
        
        contactBtn: "تواصل معي الآن",
        btnTermsNav: "ميثاق وشروط العمل",

        /* Contact Page */
        contactTag: "قنوات التواصل الرسمية",
        contactTitle: "لنبدأ العمل على مشروعك القادم",
        contactDesc: "تواصل معي مباشرة عبر القنوات الرسمية التالية لمناقشة أفكارك وتحويلها لعمل بصري يبهر جمهورك.",
        
        whatsappCardTitle: "واتساب بيزنس",
        whatsappBadge: "رد سريع ومباشر",
        whatsappCardDesc: "تواصل معي بنقرة واحدة لفتح محادثة واتساب شات فورية ومباشرة بدون الحاجة لتسجيل الرقم مسبقاً.",
        btnOpenWhatsApp: "فتح شات واتساب فوري",
        copyNumberBtn: "نسخ الرقم",
        copiedTooltip: "تم النسخ بنجاح!",

        instagramCardTitle: "حساب الإنستجرام",
        instagramBadge: "الأعمال واليوميات",
        instagramCardDesc: "تابع جديد مشاريعي، ووراء الكواليس، وتواصل معي عبر الرسائل المباشرة في أي وقت.",
        btnOpenInstagram: "زيارة حسابي على إنستجرام",

        emailCardTitle: "البريد الإلكتروني (Email)",
        emailBadge: "العقود والمشاريع الرسمية",
        emailCardDesc: "أرسل تفاصيل مشروعك أو طلبات عروض الأسعار والتعاقدات الرسمية، وسيتم الرد خلال ساعات.",
        btnOpenEmail: "إرسال إيميل",
        copyEmailBtn: "نسخ الإيميل",

        inquiryTitle: "جاهز لبدء مشروع نوعي ومختلف؟",
        inquiryDesc: "سواء كان مشروعك إعلاناً تجارياً، ريلز لفيديو فيرال، أو إنتاج وثائقي متكامل، أنا هنا لضمان أعلى مستوى إخراجي.",

        /* Terms Page */
        termsTag: "محددات وضوابط العمل ⚖️",
        termsTitle: "شروط وميثاق العمل المهني",
        termsIntro: "من مبادئي الراسخة أن الإتقان الحقيقي يقترن بالقيم والأخلاق. هذه الضوابط ثابتة ولا تقبل الاستثناء لضمان البركة والاحترافية الكاملة:",

        term1Title: "1. ضابط الحجاب والاحتشام",
        term1Desc: "أعتذر بشكل قاطع عن العمل على أي محتوى تظهر فيه فتيات غير محجبات. يُشترط في أي ظهور نسائي في المحتوى أن يكون بالحجاب الكامل والاحتشام التام دون تبرج.",

        term2Title: "2. الحفلات والمهرجانات الغنائية",
        term2Desc: "لا أعمل على تصوير أو تغطية أو مونتاج الحفلات الغنائية أو المهرجانات الموسيقية أو أي فعاليات صاخبة ومماثلة.",

        term3Title: "3. الخمور والمراهنات والمحرمات",
        term3Desc: "أرفض تماماً العمل مع أو الترويج لمنتجات الكحوليات، المشروبات الروحية، منصات الرهانات والقمار، أو أي منتجات محرمة أو غير مشروعة.",

        termGuarantee: "هذه الشروط وُضعت عن قناعة تامة ومبدأ ثابت، وهي ما تضمن أعلى جودة وتكريس كامل للجهد في المشاريع الهادفة والراقية.",

        exploreOtherBadge: "استكشف باقي التخصصات",
        exploreOtherTitle: "تصفح باقي المشاريع والأعمال الإبداعية",

        backBtn: "الرجوع للرئيسية",
        footerText: "© 2026 التوني (Omar Ramadan Altony). جميع الحقوق محفوظة."
    },
    en: {
        pageTitle: "Altony | Video Editor & Motion Graphics Designer | Omar Altony",
        logoText: "Altony",
        navHome: "Home",
        navContact: "Contact",
        navTerms: "Terms",
        navAbout: "About Me",

        preloaderTagline: "Preparing visual experience...",

        heroTitlePart1: "SCALE ",
        heroTwinkleWord: "YOUR BUSINESS",
        heroTitlePart2: " WITH ALTONY",
        heroSubtitle: "Video Editor & Motion Graphics Designer",
        btnBrowse: "Explore My Work",
        btnContactHero: "Get in Touch",
        btnAboutMe: "About Altony",
        btnTermsHero: "Working Terms",

        showreelPill: "SHOWREEL",
        showreelQuality: "",

        stat1Num: "+4",
        stat1Label: "Years of Experience",
        stat2Num: "+3",
        stat2Label: "Years at Carrots",
        stat3Num: "+400M",
        stat3Label: "Project Views Generated",

        trustedTag: "Trusted by Industry Leaders & Global Brands",

        selectedWorksTag: "FEATURED WORK & SPECIALIZATIONS",
        categoriesTitle: "Creative Disciplines & Portfolio",

        filterAll: "All (6 Disciplines)",
        filterTopCreators: "👑 Top Creators",
        filterDoctors: "🔥 Healthcare & Doctors",
        filterBrandedAds: "⭐ Branded Commercials",
        filterMediaPost: "📊 Media & Post-Production",
        filterShortFilm: "💜 Cinema & Documentaries",
        filterUAESpecial: "💎 UAE Luxury Content",
        filterMotion: "✨ Motion Graphics",

        badgeMostProjects: "Most Projects",
        catTopCreators: '<span class="bento-title-main">Top Content Creators</span>',
        catTopCreatorsDesc: "Ali Gelany, Hossam El-Emam, Youssef Magdy, Sharea El-Oloum, Maysem (El 7ashoura), and more. Crafting customized visual identities, dynamic pacing, and tailored color grading for each creator to achieve record engagement.",
        btnViewCreatorHub: "Explore Projects",
        bentoExplore: "Explore Projects",

        badgeDoctors: "Most In-Demand",
        catDoctors: '<span class="bento-title-main">Doctors & Healthcare</span>',
        catDoctorsDesc: "Professional medical reels and clinic educational campaigns blending authority with high viewer retention.",

        badgeBranded: "Most Renowned",
        catBrandedAds: '<span class="bento-title-main">Branded Commercials</span>',
        catBrandedAdsDesc: "Commercial campaigns for international brands including Samsung, PUBG Mobile, and Yango Play.",

        badgeMediaPost: "Highest Client Conversion",
        catMediaPost: '<span class="bento-title-main">Media & Post-Production</span>',
        catMediaPostDesc: "Full studio management, broadcast post-production, sound engineering, and cinematic color grading.",

        badgeShortFilms: "Personal Favorite",
        catShortFilms: '<span class="bento-title-main">Documentaries & Cinematic Editing</span>',
        catShortFilmsDesc: "Documentary post-production, dramatic pacing, and cinematic storytelling delivering high emotional impact.",

        badgeUAE: "Most Luxurious",
        catUAESpecial: '<span class="bento-title-main">UAE Special Content</span>',
        catUAESpecialDesc: "Prestigious marketing campaigns and luxury real estate showcases tailored for the United Arab Emirates.",

        badgeMotion: "✨ 2D & 3D Motion",
        catMotionGraphic: "Motion Graphics",
        catMotionGraphicDesc: "Kinetic typography, 2D/3D explainer motion graphics, and scientific visualizations for Sciences Street maintaining 75%+ audience retention.",

        modalDeliverablesTitle: "Key Deliverables & Services:",
        modalClientsTitle: "Key Partners & Delivered Projects:",
        modalRequestBtn: "Request Project in this Specialty via WhatsApp",
        modalCloseBtn: "Close",
        backToProjectsBtn: "← Back to All Projects",
        modalBackBtn: "← Back to Projects",
        scrollModeLabel: "Scroll Mode",
        scrollModeExit: "Exit",
        scrollModeSwipeHint: "Swipe up for next video",
        scrollModePillAll: "All",
        scrollModePillCreators: "Creators",
        scrollModePillDoctors: "Doctors",
        scrollModePillUAE: "UAE",
        scrollModePillFilms: "Films",
        scrollModePillMedia: "Media",
        scrollModePillAds: "Ads",
        scrollModeAutoplay: "Auto",
        autoplayNote: "Wait 2 seconds.. videos will start playing on their own",
        modalTermsHeading: "Work Guidelines & Ethical Standards",
        modalContactTitle: "Ready to Launch Your Next Project?",
        modalContactDesc: "Connect directly to discuss scope and kick off production immediately.",
        mediaPostHeading: "Media & Post-Production Projects",
        brandedAdsHeading: "Commercial Campaigns for Global & Regional Brands",
        uaeVideosHeading: "All UAE Projects & Commercials",
        uaeBadgePill: "United Arab Emirates Showcase",
        uaeMainTitle: "High-End Creations with Emirati Luxury",
        uaeQuote: "The real asset of any nation is in its youth, and he who does not know his past cannot live in his present and future.",
        uaeQuoteAuthor: "— Sheikh Zayed bin Sultan Al Nahyan",
        uaeIntroDesc: "Ultra-HD post-production capturing prestigious real estate, tourism, and sovereign innovation in Dubai & Abu Dhabi.",
        creatorsModalBadge: "👑 Top Creators | Elite Showcase",
        creatorsModalTitle: "Dynamic Storytelling Driving Millions of Views",
        creatorsModalQuote: "Crafting high-retention narrative edits that build lasting visual identity.",
        creatorsModalAuthor: "— Omar Altony | Senior Video Editor",
        creatorsModalDesc: "Curated showcase of high-performing creator collaborations and signature editing styles.",
        watchOnYouTube: "Watch on YouTube",
        watchDirectYouTube: "Watch directly on YouTube",
        miniWindow: "Mini Window",
        openOriginal: "Open Original Link",
        playInCinema: "Play in Cinema Lightbox",
        openFullPlaylist: "Open Full Playlist",
        reelsCount: "Reels",
        videoCount: "videos",
        watchInternal: "▶ Play in Site Player",
        closeModal: "Close",
        fullscreenModal: "Fullscreen",
        exitFullscreen: "Exit Fullscreen",
        backToProjects: "← Back to Projects",
        creatorsPhilosophy: "Signature Editing Style & Philosophy",
        shortFilmHeroTag: "🎬 My Greatest Passion | Cinema & Documentaries",
        shortFilmHeroTitle: "Dramatic Documentary Storytelling & Cinematic Editing",
        shortFilmQuote: "",
        shortFilmQuoteAuthor: "",
        shortFilmIntroDesc: "Explore premier cinematic and documentary works with exclusive behind-the-scenes material.",
        exploreOtherBadge: "✨ Explore Other Specialties",
        exploreOtherTitle: "Browse More Creative Projects & Categories",
        filmPillPalestine: "Palestine Film",
        filmPillCtrlZ: "Ctrl Z Film",
        filmPillEgygab: "egygab Documentary",
        palestineRoleHeading: "Team Lead, Editing & Motion Graphics:",
        palestineRoleTag: "Triple Creative Role 🌟",
        btsTitle1: "Theodor Herzl Graphic Motion Tracking",
        btsTitle2: "Complex After Effects Layer Composition",
        btsTitle3: "Full Master Timeline in Premiere Pro (v3)",
        btsTitle4: "Professional Field Audio Recording Gear LENS 50",
        palestineCatPill: "🇵🇸 Historical Cinematic Documentary",
        palestineMetaPill: "Military Education Commission",
        palestineTitle: "The Unknown Film of Palestine",
        palestineSubtitle: "The Unknown Film of Palestine — A documentary symphony of historic resilience",
        palestineNoticeTitle: "Important Note on Screening & Rights:",
        palestineNoticeDesc: "The complete film runs <strong>40 minutes</strong>, but only select excerpts are featured here as full rights belong to <strong>Colonel Haitham</strong> for official release—hence titled <strong>\"The Unknown Film of Palestine\"</strong>.",
        palestineStoryTitle: "Behind the Story & Editorial Vision:",
        palestineStoryP1: "These are two excerpts from this film created alongside wonderful, passionate collaborators for the Military Education project commissioned by Colonel Haitham.",
        palestineStoryP2: "A dedicated chapter addressed the <strong>October War & the Naksa</strong>, crafted concisely as advised by colleague <strong>Hazem Ibrahim (@103_hazemibrahim)</strong> to keep the central focus firmly on Palestine.",
        palestineQuoteHighlight: "✨ <strong>The Month of October:</strong> A reminder of Palestine (Oct 7) and Egypt's historic pride and triumph (Oct 6).",
        palestineExcerptsHeading: "Exclusive Video Excerpts (Watch in site player):",
        palestineVid1Title: "Part 1: October 1973 War Excerpt",
        palestineVid1Desc: "Dramatic documentary treatment connecting the narrative of Palestine, the triumph of October, and historical perseverance.",
        palestineVid2Title: "Chapter Three (Initial Draft Cut)",
        palestineVid2Desc: "Exclusive rough-cut excerpt demonstrating scene pacing, rhythm construction, and visual flow.",
        palestineCreditsHeading: "Film Credits & Production Team:",
        palestineBtsHeading: "Production & Color Grading Gear (Click to enlarge):",
        ctrlZCatPill: "⚡ Sci-Fi & Psychological Drama",
        ctrlZMetaPill: "✨ Triple Core Role by Altony",
        ctrlZTitle: "Sci-Fi Short Film: Ctrl Z",
        ctrlZSubtitle: "A passion project we crafted together... What if Ctrl+Z worked in real life?",
        ctrlZRoleHeading: "Editing, Color Grading & Visual Effects:",
        ctrlZRoleTag: "Triple Creative Imprint 🌟",
        ctrlZFullTitle: "Watch Full Ctrl Z Short Film",
        ctrlZFullDesc: "The story of a young man attempting to reverse real-life past mistakes with a single keystroke, paced with mounting dramatic tension and psychological color grading.",
        ctrlZCreditsHeading: "Ctrl Z Cast & Crew (Credits):",
        ctrlZGradingHeading: "Color Grading Breakdown (DaVinci Resolve Studio):",
        ctrlZGradingTitle: "DaVinci Resolve Studio Node Tree & Color Pipeline — Click to enlarge",
        egygabCatPill: "🏛️ Architectural Documentary & Film",
        egygabMetaPill: "egygab Developments",
        egygabTitle: "egygab — Architectural Showcase & Film",
        egygabSubtitle: "Prestigious documentary storytelling showcasing architectural luxury with calm pacing and rich grading",
        egygabFullTitle: "egygab — Full Cinematic Feature",
        egygabFullDesc: "Cinematic documentation capturing modern architecture with warm luxury grading and ambient spatial audio.",

        clientsTag: "CLIENT REVIEWS & TESTIMONIALS",
        testimonialsTitle: "What Industry Partners Say",
        test1Name: "Ali Gelany",
        test1Role: "Content Creator & Host of El Kabsoula",
        test1Msg: "Calling you world-class is an understatement! 😀",
        
        test2Name: "Youssef Magdy",
        test2Role: "Content Creator (Voral Media)",
        test2Msg: "Thank you so much Omar Altony, truly a masterpiece, masterpiece, masterpiece! ✨",

        test3Name: "Helmy Hazem",
        test3Role: "Content Creator & Reels",
        test3Msg: "Awesome work Tony, you truly twinkle my eyes ✨",

        test4Name: "Colonel Haitham",
        test4Role: "Content Creator & Project Lead",
        test4Msg: "Bless your hands guys, you made a true masterpiece worth every praise.",

        test5Name: "egygab",
        test5Role: "Leading Real Estate Developer",
        test5Msg: "Extremely beautiful and executed with precision.",

        test6Name: "UAE Project",
        test6Role: "International Campaign",
        test6Msg: "What is this? I never expected it to come out this stunning.",

        test7Name: "Harry",
        test7Role: "CEO - LifeEdition",
        test7Msg: "You edited exactly the way I expected!",

        test8Name: "Trainees Cohort",
        test8Role: "Editing Masterclass Trainees",
        test8Msg: "We wouldn't have grown this fast without God first, then your constant guidance Tony.",

        /* Creators Hub Page */
        creatorsHubTag: "CREATOR COLLABORATIONS",
        creatorsHubTitle: "Top Creators Case Studies",
        tabMaysem: "🌟 Maysem (Yango Play)",
        tabYoussef: "Youssef Magdy (Voral Media)",
        tabGelany: "Ali Gelany (El Kabsoula)",
        tabScenes: "Sciences Street & Creators",
        directWatch: "Watch Direct",
        
        maysemTitle: "Maysem — Viral Content Creator (El 7ashoura)",
        maysemRole: "Content Creator (El 7ashoura)",
        maysemStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">Viral Narrative & Visual Comedy:</h4>
            <p>High-energy visual pacing, dynamic punch zooms, comical sound design, and vibrant color grading engineered for record viral reach and audience retention.</p>
        `,

        youssefTitle: "Youssef Magdy — Content Creator (Voral Media)",
        youssefRole: "Content Creator",
        youssefStyleDesc: `
            <div style="line-height: 1.8;">
                <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">Visual Strategy & Color Psychology:</h4>
                <p>Calm charcoal gray background + glowing white elements + single lemon yellow accent = clean, prestigious identity.</p>
                <ul style="list-style: none; padding: 0; margin-top: 10px;">
                    <li style="margin-bottom: 6px;"><strong style="color: #F4E85F;">Lemon Yellow:</strong> Grabs immediate attention, radiates optimistic energy, and anchors branding.</li>
                    <li style="margin-bottom: 6px;"><strong style="color: #fff;">Glowing White:</strong> Offers maximum readability with a modern neon edge.</li>
                    <li><strong style="color: #94a3b8;">Dark Charcoal:</strong> Delivers high-end luxury feel without visual fatigue.</li>
                </ul>
            </div>
        `,

        gelanyTitle: "Ali Gelany — El Kabsoula & Carrots",
        gelanyRole: "Content Creator & Host of El Kabsoula",
        gelanyStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">Narrative Pacing & Dialogue:</h4>
            <p>Snappy, highly engaging dialogue cutting, dynamic multi-cam transitions, sound design that accentuates key insights, and warm cinematic color grading for high watch-time.</p>
        `,

        scenesTitle: "Sciences Street & Hossam El Imam & Helmy",
        scenesRole: "Educational & Viral Creators",
        scenesStyleDesc: `
            <h4 style="color: var(--accent-purple-light); margin-bottom: 10px;">Scientific & Experimental Motion:</h4>
            <p>Simplifying complex experiments with tailored 2D/3D motion graphics and kinetic typography that consistently achieves 75%+ audience retention.</p>
        `,

        /* About Page */
        aboutTag: "✨ ABOUT THE CREATOR",
        aboutTitle: "Omar Ramadan Altony",
        fullNameDisplay: "Senior Video Editor & Motion Designer",
        aboutIntroLead: "I am <strong>Omar Ramadan Altony</strong>, a Senior Video Editor and Motion Graphics Designer with <strong>4+ years of industry experience</strong>, including <strong>3 years at Carrots Agency</strong> (as of October 2026).",
        aboutH1Title: "Global Commercials",
        aboutH2Title: "Top Content Creators",
        aboutH3Title: "Documentaries & Cinema",
        aboutH4Title: "Corporate & Real Estate",
        aboutMentorTitle: "Senior Editor & Mentor",
        aboutMentorText: "Currently mentoring upcoming video editors to master rhythm, pacing, and visual storytelling, alongside spearheading high-impact freelance projects for premier brands and creators.",
        aboutText: `I am <strong>Omar Ramadan Altony</strong>, a Senior Video Editor and Motion Graphics Designer.`,

        statusAvailable: "Let's Work Together",
        statExp: "Years Experience",
        statCarrots: "Years at Carrots",
        statViews: "Views Generated",
        
        contactBtn: "Let's Work Together",
        btnTermsNav: "Terms & Ethics",

        /* Contact Page */
        contactTag: "OFFICIAL CHANNELS",
        contactTitle: "Let's Build Something Exceptional",
        contactDesc: "Reach out directly via WhatsApp or Instagram to discuss your project requirements and start immediately.",

        whatsappCardTitle: "WhatsApp Business",
        whatsappBadge: "Fastest Direct Response",
        whatsappCardDesc: "Click below to immediately initiate a WhatsApp chat without needing to save the contact number first.",
        btnOpenWhatsApp: "Start Instant Chat",
        copyNumberBtn: "Copy Number",
        copiedTooltip: "Copied successfully!",

        instagramCardTitle: "Instagram Profile",
        instagramBadge: "Showcase & Stories",
        instagramCardDesc: "Check out current projects, behind-the-scenes breakdowns, and shoot me a DM directly on Instagram.",
        btnOpenInstagram: "Visit @the.altony",

        emailCardTitle: "Official Email",
        emailBadge: "Briefs & Inquiries",
        emailCardDesc: "Send comprehensive project briefs, contracts, or RFP requests directly to my official mailbox.",
        btnOpenEmail: "Send Email",
        copyEmailBtn: "Copy Email",

        inquiryTitle: "Ready for High-Retention Creative Work?",
        inquiryDesc: "Whether it's a high-impact brand commercial, viral YouTube shorts, or a full documentary, I ensure top-tier cinematic quality.",

        /* Terms Page */
        termsTag: "STANDARDS & ETHICS ⚖️",
        termsTitle: "Professional Working Terms & Ethics",
        termsIntro: "Craftsmanship thrives when aligned with core values. The following non-negotiable standards govern all my creative collaborations:",

        term1Title: "1. Modesty & Hijab Policy",
        term1Desc: "I do not work on any content featuring non-hijabi women. Any female presence in the produced media must strictly observe complete hijab and modesty.",

        term2Title: "2. No Parties or Festivals",
        term2Desc: "I decline editing or media coverage for music concerts, nightlife parties, festivals, or similar loud entertainment events.",

        term3Title: "3. Strict Prohibition on Alcohol & Gambling",
        term3Desc: "I strictly refuse promoting alcoholic beverages, liquor brands, sports betting, gambling apps, or any unlawful products.",

        termGuarantee: "These principles are held with sincere conviction, guaranteeing that 100% of my dedication is focused on dignified, high-value projects.",

        exploreOtherBadge: "Explore More Disciplines",
        exploreOtherTitle: "Browse Other Creative Projects & Disciplines",

        backBtn: "Back to Home",
        footerText: "© 2026 Altony (Omar Ramadan Altony). All Rights Reserved."
    }
};

let currentLang = 'ar'; // Defaulting to Arabic as requested by user

/* ========================================================
   v3 PERFORMANCE PROFILE
   "perf-lite" is set in <head> for phones, tablets, touch devices,
   low-core machines and reduced-motion users. Heavy effects
   (blur layers, parallax, canvas glow) are toned down there.
   ======================================================== */
const PERF = (() => {
    const mq = (q) => !!(window.matchMedia && window.matchMedia(q).matches);
    const touch = mq('(hover: none)') || mq('(pointer: coarse)');
    const reducedMotion = mq('(prefers-reduced-motion: reduce)');
    const low = document.documentElement.classList.contains('perf-lite') || touch || reducedMotion || mq('(max-width: 900px)');
    if (low) document.documentElement.classList.add('perf-lite');
    return { low, touch, reducedMotion };
})();

/* Shared autoplay preference (scroll mode + video cards on normal pages).
   Remembered per visitor; every switch on the site stays in sync. */
const AutoplayPref = {
    get() {
        try { return localStorage.getItem('altony-autoplay-v2') !== 'off'; } catch (e) { return true; }
    },
    set(on) {
        try { localStorage.setItem('altony-autoplay-v2', on ? 'on' : 'off'); } catch (e) {}
        window.dispatchEvent(new CustomEvent('altony-autoplay-change', { detail: on }));
    }
};

/* True while a fullscreen layer (scroll mode / category modal) covers the page,
   so background animations can pause instead of burning CPU/GPU underneath. */
function isPageCovered() {
    return document.body.classList.contains('v3-overlay-open') ||
        document.body.classList.contains('v3-modal-open');
}

/* ========================================================
   HIGH-PERFORMANCE COSMIC PARTICLES & CURSOR ENGINE
   ======================================================== */
class CosmicParticles {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.trailParticles = [];
        this.particleCount = PERF.reducedMotion ? 0 : (PERF.low ? 26 : 70);
        this.glow = !PERF.low; // shadowBlur is the most expensive canvas op — desktop only
        this.frameSkip = 0;
        this.mouse = { x: -1000, y: -1000, prevX: -1000, prevY: -1000, radius: 150, active: false };
        this.scrollVelocity = 0;
        this.targetScrollVelocity = 0;
        this.lastScrollY = window.scrollY || window.pageYOffset || 0;
        this.colors = [
            'rgba(192, 132, 252, ',  // Luminous Lavender / Purple (Reference Poster)
            'rgba(168, 85, 247, ',   // Cosmic Violet
            'rgba(124, 58, 237, ',   // Deep Electric Purple
            'rgba(255, 255, 255, ',  // Pure Shimmer White
            'rgba(245, 158, 11, '    // Warm Gold Stardust Spark
        ];

        this.init();
    }

    init() {
        this.resize();
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                // Ignore small height-only changes (mobile URL bar showing/hiding)
                if (window.innerWidth === this.width && Math.abs(window.innerHeight - this.height) < 140) return;
                this.resize();
            }, 150);
        });
        if (this.particleCount === 0) { this.canvas.style.display = 'none'; return; }

        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY || window.pageYOffset || 0;
            const deltaY = currentScrollY - this.lastScrollY;
            this.lastScrollY = currentScrollY;
            this.targetScrollVelocity = Math.max(-14, Math.min(14, deltaY * 0.16));
        }, { passive: true });

        window.addEventListener('mousemove', (e) => {
            this.mouse.prevX = this.mouse.x;
            this.mouse.prevY = this.mouse.y;
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            this.mouse.active = true;

            // Spawn gentle purple stardust trail
            const moveDist = Math.hypot(this.mouse.x - this.mouse.prevX, this.mouse.y - this.mouse.prevY);
            if (moveDist > 8 && this.trailParticles.length < 25) {
                this.spawnTrailParticle(this.mouse.x, this.mouse.y);
            }
        });

        document.addEventListener('mouseleave', () => {
            this.mouse.active = false;
            this.mouse.x = -1000;
            this.mouse.y = -1000;
        });

        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(this.createParticle());
        }

        this.animate();
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
    }

    createParticle() {
        const colorBase = this.colors[Math.floor(Math.random() * this.colors.length)];
        const size = 0.9 + Math.random() * 2.0;
        const baseAlpha = 0.25 + Math.random() * 0.5;

        return {
            x: Math.random() * this.width,
            y: Math.random() * this.height,
            vx: (Math.random() - 0.5) * 0.22,
            vy: (Math.random() - 0.5) * 0.22 - 0.04,
            size: size,
            baseAlpha: baseAlpha,
            currentAlpha: baseAlpha,
            pulseSpeed: 0.01 + Math.random() * 0.02,
            pulsePhase: Math.random() * Math.PI * 2,
            colorBase: colorBase,
            isGlowing: size > 1.8
        };
    }

    spawnTrailParticle(x, y) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.2;
        this.trailParticles.push({
            x: x + (Math.random() - 0.5) * 14,
            y: y + (Math.random() - 0.5) * 14,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.2,
            size: 1.2 + Math.random() * 1.8,
            alpha: 0.85,
            decay: 0.02 + Math.random() * 0.025,
            color: Math.random() > 0.4 ? 'rgba(56, 189, 248,' : 'rgba(255, 255, 255,'
        });
    }

    animate() {
        // Pause while a fullscreen layer covers the page; run at ~30fps on lite devices
        if (isPageCovered() || (PERF.low && (this.frameSkip = (this.frameSkip + 1) % 2) === 1)) {
            requestAnimationFrame(() => this.animate());
            return;
        }
        this.ctx.clearRect(0, 0, this.width, this.height);
        if (!this.glow) this.ctx.shadowBlur = 0;

        // 1. Draw Trail Particles
        for (let i = this.trailParticles.length - 1; i >= 0; i--) {
            const tp = this.trailParticles[i];
            tp.x += tp.vx;
            tp.y += tp.vy;
            tp.alpha -= tp.decay;

            if (tp.alpha <= 0) {
                this.trailParticles.splice(i, 1);
                continue;
            }

            this.ctx.beginPath();
            this.ctx.arc(tp.x, tp.y, tp.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${tp.alpha})`;
            if (this.glow) {
                this.ctx.shadowBlur = 8;
                this.ctx.shadowColor = '#ffffff';
            }
            this.ctx.fill();
        }

                // Interpolate scroll velocity smoothly
        this.scrollVelocity += (this.targetScrollVelocity - this.scrollVelocity) * 0.14;
        this.targetScrollVelocity *= 0.92;

        // 2. Update & Draw Main Cosmic Dust Particles
        const now = Date.now();
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];

            p.x += p.vx;
            p.y += p.vy - (this.scrollVelocity * 0.48);

            // Shimmering alpha pulse
            const pulse = Math.sin(now * p.pulseSpeed * 0.05 + p.pulsePhase);
            const alpha = Math.max(0.15, Math.min(0.95, p.baseAlpha + pulse * 0.22));

            // Cursor magnetic / fluid interaction
            if (this.mouse.active) {
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.hypot(dx, dy);

                if (dist < this.mouse.radius) {
                    const force = (this.mouse.radius - dist) / this.mouse.radius;
                    // Gentle elastic repulsion with slight tangential spin
                    const angle = Math.atan2(dy, dx);
                    p.x -= Math.cos(angle) * force * 2.2;
                    p.y -= Math.sin(angle) * force * 2.2;
                }
            }

            // Boundary wrapping
            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            if (p.y < 0) p.y = this.height;
            if (p.y > this.height) p.y = 0;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `${p.colorBase}${alpha})`;

            if (!this.glow) {
                // no shadow on lite devices
            } else if (p.isGlowing) {
                this.ctx.shadowBlur = 10;
                this.ctx.shadowColor = '#38bdf8';
            } else {
                this.ctx.shadowBlur = 3;
                this.ctx.shadowColor = 'rgba(168, 85, 247, 0.4)';
            }
            this.ctx.fill();

            // Subtle connection threads near cursor
            if (this.mouse.active) {
                const distToMouse = Math.hypot(this.mouse.x - p.x, this.mouse.y - p.y);
                if (distToMouse < 160) {
                    for (let j = i + 1; j < this.particles.length; j++) {
                        const p2 = this.particles[j];
                        const pDist = Math.hypot(p.x - p2.x, p.y - p2.y);
                        if (pDist < 80) {
                            const lineAlpha = (1 - pDist / 80) * (1 - distToMouse / 160) * 0.25;
                            this.ctx.beginPath();
                            this.ctx.moveTo(p.x, p.y);
                            this.ctx.lineTo(p2.x, p2.y);
                            this.ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
                            this.ctx.lineWidth = 0.6;
                            this.ctx.shadowBlur = 0;
                            this.ctx.stroke();
                        }
                    }
                }
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

/* Smooth Background Cursor Glow Spotlight */
function initCursorGlowFollower() {
    const follower = document.getElementById('cursorGlowFollower');
    if (!follower) return;
    // No mouse on phones/tablets: drop the 600px blurred layer entirely
    if (PERF.touch || PERF.reducedMotion) {
        follower.remove();
        return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let isVisible = false;
    let running = false;

    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!isVisible) {
            isVisible = true;
            follower.style.opacity = '1';
        }
        if (!running) {
            running = true;
            requestAnimationFrame(loop);
        }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        isVisible = false;
        follower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        isVisible = true;
        follower.style.opacity = '1';
    });

    function loop() {
        // Silky smooth lerp easing — stops itself once it reaches the cursor
        currentX += (targetX - currentX) * 0.075;
        currentY += (targetY - currentY) * 0.075;

        follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        if (Math.abs(targetX - currentX) < 0.5 && Math.abs(targetY - currentY) < 0.5) {
            running = false;
            return;
        }
        requestAnimationFrame(loop);
    }
    follower.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
}

/* ========================================================
   DOM READY & INITIALIZATION
   ======================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Dismiss Preloader
    initPreloader();

        // 2. Initialize Particles, Background Cursor Glow & Animated Scroll Engine
    new CosmicParticles('particles-canvas');
    initCursorGlowFollower();
    initCosmicBackgroundScrollAnimation();

    // 3. Initialize Language & Set initial direction
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    updateLanguage(currentLang);

    // 4. Language Switch Handler
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'ar' ? 'en' : 'ar';
            document.documentElement.lang = currentLang;
            document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
            langBtn.textContent = currentLang === 'ar' ? 'EN' : 'AR';
            updateLanguage(currentLang);
        });
    }

    // 5. Page Navigation & Routing
    initNavigation();

    // 6. Creators Showcase Tabs (Maysem, Gelany, Youssef, etc.)
    renderCreatorsSection();
    initCreatorsAnchorNav();

    // 7. Interactive Cursor (Disabled as requested by user to keep natural OS cursor)
    // initCustomCursor();

    // 8. Testimonials Drag Slider
    initTestimonialsSlider();

    // 8.1 Brands Marquee Left / Right Controls
    initBrandsSliderControls();

    // 9. Copy Actions for WhatsApp & Email
    initCopyButtons();

    // 10. Animated Statistics Counters
    initAnimatedCounters();

    // 11. Category Details Modal
    initCategoryModals();
    renderCreatorsModalSection();
    renderShortFilmsSection();
    initStickyNavArrows();
    initTikTokScrollMode();

    // 12. Scroll Reveals
    observeReveals();

    // 13. Deep linking to category modals via URL params (e.g. ?modal=short-film)
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const autoModal = urlParams.get('modal');
        if (autoModal) {
            setTimeout(() => {
                const card = document.querySelector(`[data-category-modal="${autoModal}"]`);
                if (card) {
                    card.click();
                    if (urlParams.get('openFirstImage')) {
                        setTimeout(() => {
                            const bts = document.querySelector('.film-bts-card');
                            if (bts) bts.click();
                        }, 400);
                    }
                    if (urlParams.get('openSecondVideo')) {
                        setTimeout(() => {
                            const vids = document.querySelectorAll('.film-video-card');
                            if (vids.length > 1) vids[1].click();
                        }, 400);
                    }
                    if (urlParams.get('openFirstVideo')) {
                        setTimeout(() => {
                            const firstVid = document.querySelector('.film-video-card');
                            if (firstVid) firstVid.click();
                        }, 400);
                    }
                }
            }, 350);
        }
    } catch (e) {
        console.error(e);
    }
});

/* ========================================================
   PRELOADER
   ======================================================== */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    let done = false;
    const dismiss = () => {
        if (done) return;
        done = true;
        preloader.classList.add('fade-out');
        // Remove it from rendering after the fade so its spinner stops animating
        setTimeout(() => { preloader.style.display = 'none'; }, 900);
    };
    window.addEventListener('load', () => setTimeout(dismiss, 300));

    // Don't make visitors wait for every image/video to finish loading
    setTimeout(dismiss, 1200);
}

/* ========================================================
   NAVIGATION & PAGE SWITCHING
   ======================================================== */
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.page-section');

    function updateNavIndicator() {
        const activeLink = document.querySelector('.nav-links .nav-btn.active');
        const indicator = document.getElementById('navIndicatorPill');
        const navLinks = document.querySelector('.nav-links');
        if (!activeLink || !indicator || !navLinks) return;

        const activeRect = activeLink.getBoundingClientRect();
        const parentRect = navLinks.getBoundingClientRect();

        const leftOffset = activeRect.left - parentRect.left;
        const topOffset = activeRect.top - parentRect.top;

        indicator.style.width = `${activeRect.width}px`;
        indicator.style.height = `${activeRect.height}px`;
        indicator.style.transform = `translate(${leftOffset}px, ${topOffset}px)`;
        indicator.style.opacity = '1';
    }
    window.updateNavIndicator = updateNavIndicator;

    function navigateTo(targetPage) {
        if (!targetPage) return;

        const targetSection = document.getElementById(`${targetPage}-section`);
        if (!targetSection) {
            console.warn(`Target section #${targetPage}-section not found, keeping current page active.`);
            return;
        }

        // Update active nav links
        document.querySelectorAll('.nav-links .nav-btn').forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-page') === targetPage);
        });

        // Update sliding nav indicator pill with smooth transition
        updateNavIndicator();

        // Switch active section immediately
        sections.forEach(sec => {
            if (sec.id === `${targetPage}-section`) {
                sec.classList.add('active');
                // Players in a page load only when that page is opened
                sec.querySelectorAll('iframe[data-src]').forEach(f => {
                    f.src = f.getAttribute('data-src');
                    f.removeAttribute('data-src');
                });
            } else {
                sec.classList.remove('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
        observeReveals();

        if (targetPage === 'home') {
            runCountersAnimation();
        }
    }
    window.navigateTo = navigateTo;

    navButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetPage = btn.getAttribute('data-page');
            if (targetPage) {
                e.preventDefault();
                navigateTo(targetPage);
            }
        });
    });

    window.addEventListener('resize', () => {
        requestAnimationFrame(updateNavIndicator);
    });

    // Initial positioning of the nav indicator pill
    setTimeout(updateNavIndicator, 100);
    setTimeout(updateNavIndicator, 400);

    // Explore work button scroll action
    const exploreBtn = document.getElementById('exploreWorkBtn');
    if (exploreBtn) {
        exploreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo('home');
            setTimeout(() => {
                const workSec = document.getElementById('work-section');
                if (workSec) {
                    workSec.scrollIntoView({ behavior: 'smooth' });
                }
            }, 60);
        });
    }

    // Logo Click returns to Home
    const logoEl = document.querySelector('.logo');
    if (logoEl) {
        logoEl.addEventListener('click', () => navigateTo('home'));
    }
}

/* ========================================================
   ANIMATED STATS COUNTER
   ======================================================== */
function initAnimatedCounters() {
    const counterElements = document.querySelectorAll('.stat-box-number[data-target]');
    if (!counterElements.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSingleCounter(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    counterElements.forEach(el => observer.observe(el));
}

function runCountersAnimation() {
    const counterElements = document.querySelectorAll('.stat-box-number[data-target]');
    counterElements.forEach(el => animateSingleCounter(el));
}

function animateSingleCounter(el) {
    // Phones: the final numbers are already in the HTML, so they paint with the
    // first frame (this box is the page's "largest paint" on mobile). No count-up.
    if (PERF.low) {
        el.classList.add('counted');
        return;
    }
    const targetVal = parseFloat(el.getAttribute('data-target'));
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 2000;
    const start = performance.now();

    el.classList.add('counting');

    function frame(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const currentVal = ease * targetVal;
        const formatted = decimals > 0 ? currentVal.toFixed(decimals) : Math.floor(currentVal);
        el.textContent = `${prefix}${formatted}${suffix}`;

        if (progress < 1) {
            requestAnimationFrame(frame);
        } else {
            const finalVal = decimals > 0 ? targetVal.toFixed(decimals) : targetVal;
            el.textContent = `${prefix}${finalVal}${suffix}`;
            el.classList.remove('counting');
            el.classList.add('counted');
        }
    }

    requestAnimationFrame(frame);
}

/* ========================================================
   CATEGORY DETAILS MODAL
   ======================================================== */
const categoryDetailsData = {
    doctors: {
        badgeAr: "🔥 الأكثر طلباً",
        badgeEn: "🔥 Most In-Demand",
        titleAr: "الأطباء والمجال الطبي",
        titleEn: "Doctors & Healthcare Content",
        descAr: "صناعة ريلز وفيديوهات تثقيفية طبية احترافية للمراكز والعيادات تبرز مكانة الطبيب ورزانة المحتوى الطبي، مع تعزيز ثقة المريض وضمان وصول المعلومة بأعلى دقة وجاذبية بصرية.",
        descEn: "Crafting authoritative, high-retention medical reels and educational campaigns for specialized clinics and doctors that build trust, authority, and patient engagement.",
        deliverablesAr: [
            "ريلز وفيديوهات تيك توك تثقيفية وسريعة بأسلوب تفاعلي",
            "موشن جرافيك توضيحي لتبسيط العمليات الجراحية والمفاهيم الطبية",
            "تصميم هوية بصرية كاملة لحسابات الأطباء والعيادات",
            "تدريج لوني سينمائي وإضاءة نظيفة تعكس الأمان والاحترافية"
        ],
        deliverablesEn: [
            "High-retention medical reels and TikTok educational snippets",
            "2D/3D explainer motion graphics simplifying medical procedures",
            "Complete personal branding identity for doctors and clinics",
            "Cinematic clean color grading reflecting trust and hygiene"
        ],
        partners: ["عيادات كبرى", "أطباء استشاريون", "مراكز تجميل وجراحة", "بودكاست طبي"],
        partnersEn: ["Premier Clinics", "Consultant Doctors", "Surgical Centers", "Medical Podcasts"],
        whatsappMsgAr: "مرحباً عمر، أود مناقشة مشروع محتوى طبي (ريلز وفيديوهات عيادة)",
        whatsappMsgEn: "Hello Omar, I would like to discuss a medical video project"
    },
    'uae-special': {
        badgeAr: "💎 الأكثر فخامة",
        badgeEn: "💎 Most Luxurious",
        titleAr: "المحتوى الخاص بالإمارات",
        titleEn: "UAE Luxury & Real Estate Content",
        descAr: "إنتاج وإخراج تغطيات عقارية وسياحية وتجارية فاخرة لفنادق ومنتجعات وفعاليات دولة الإمارات العربية المتحدة، بتدريج لوني غني وسرد بصري يواكب تطلعات السوق الخليجي الراقي.",
        descEn: "Prestigious real estate, hospitality, and event campaigns tailored for Dubai, Abu Dhabi, and the UAE luxury market with high-production aesthetic.",
        deliverablesAr: [
            "فيديوهات تسويق عقاري للفلل والقصور والأبراج الفاخرة (4K)",
            "تغطيات بصرية للفعاليات الدولية والمؤتمرات الكبرى في دبي وأبوظبي",
            "إعلانات موجهة للجمهور الخليجي بنسب مشاهدة وتفاعل قياسية",
            "مؤثرات بصرية وتعديل صوتي سينمائي فاخر"
        ],
        deliverablesEn: [
            "4K Ultra-HD luxury villa and penthouse real estate films",
            "High-profile event and international conference coverage in UAE",
            "Targeted social media commercials for GCC audiences",
            "Cinematic sound design and dynamic speed ramps"
        ],
        partners: ["أدنوك ADNOC", "شركات عقارية بدبي", "فنادق ومنتجعات فاخرة", "حملات سياحية"],
        partnersEn: ["ADNOC", "Dubai Real Estate Firms", "Luxury Hotels & Resorts", "Tourism Campaigns"],
        whatsappMsgAr: "مرحباً عمر، أود مناقشة مشروع محتوى فاخر خاص بالإمارات والخليج",
        whatsappMsgEn: "Hello Omar, I'd like to discuss a UAE luxury content project"
    },
    'branded-ads': {
        badgeAr: "⭐ الأكثر شهرة",
        badgeEn: "⭐ Most Renowned",
        titleAr: "إعلانات العلامات التجارية",
        titleEn: "Branded Commercials & Campaigns",
        descAr: "حملات إعلانية إبداعية ترفع من قيمة البراند ومعدلات التحويل (Conversions). تعاونت مع علامات عالمية وإقليمية مثل Samsung و PUBG Mobile و Yango Play لتحقيق ملايين المشاهدات.",
        descEn: "High-conversion commercials and product films for leading international and regional brands including Samsung, PUBG Mobile, and Yango Play.",
        deliverablesAr: [
            "إعلانات رقمية وتلفزيونية سريعة الإيقاع وجاذبة",
            "موشن جرافيك ثلاثي الأبعاد وإعلانات منتجات هاردوير وتطبيقات",
            "تصميم استراتيجية البوست برودكشن لرفع نسبة الاستبقاء (Retention)",
            "هندسة صوتية وتوليف مؤثرات تضمن تأثيراً لا يُنسى"
        ],
        deliverablesEn: [
            "Fast-paced digital media and commercial broadcast ads",
            "3D motion graphics and product launch visualizations",
            "Post-production strategies maximizing retention and watch-time",
            "High-impact audio engineering and custom sound design"
        ],
        partners: ["Samsung", "Yango Play", "PUBG Mobile", "Carrots Agency", "Voral Media"],
        partnersEn: ["Samsung", "Yango Play", "PUBG Mobile", "Carrots Agency", "Voral Media"],
        whatsappMsgAr: "مرحباً عمر، أود طلب إعلان تجاري لعلامة تجارية",
        whatsappMsgEn: "Hello Omar, I would like to request a branded commercial"
    },
    'short-film': {
        badgeAr: "💜 الأكثر حباً لي",
        badgeEn: "💜 Personal Favorite",
        titleAr: "أفلام وثائقية ومونتاج سينمائي",
        titleEn: "Documentaries & Cinematic Editing",
        descAr: "الشغف السينمائي الحقيقي في بناء السرد الدرامي (Pacing & Storytelling)، إثارة المشاعر عبر تقطيع متناغم مع الموسيقى والمؤثرات، وتدريج لوني يمنح كل كادر هوية فنية فريدة.",
        descEn: "Deep passion for narrative pacing, dramatic tension, emotional storytelling, Foley sound design, and atmospheric cinematic color grading.",
        deliverablesAr: [
            "مونتاج أفلام روائية قصيرة وخيال علمي (فيلم Ctrl Z)",
            "إدارة فريق البوست برودكشن والمونتاج (فيلم فلسطين الوثائقي)",
            "تدريج لوني سينمائي احترافي عبر DaVinci Resolve",
            "تصميم شريط صوتي متكامل وسرد درامي مشوق"
        ],
        deliverablesEn: [
            "Sci-Fi & dramatic narrative editing (Ctrl Z short film)",
            "Documentary lead post-production management (Palestine Documentary)",
            "Professional color grading in DaVinci Resolve",
            "Cinematic sound design and dramatic tension building"
        ],
        partners: ["فيلم فلسطين الوثائقي", "فيلم Ctrl Z", "أفلام سينمائية قصيرة"],
        partnersEn: ["Palestine Documentary Film", "Ctrl Z Short Film", "Independent Cinema"],
        whatsappMsgAr: "مرحباً عمر، أود مناقشة مشروع فيلم سينمائي / وثائقي",
        whatsappMsgEn: "Hello Omar, I want to discuss a cinematic / documentary project"
    },
    'media-post': {
        badgeAr: "📊 الأكثر جذباً للعملاء",
        badgeEn: "📊 Highest Client Conversion",
        titleAr: "ميديا وبوست برودكشن",
        titleEn: "Media & Post-Production Studio",
        descAr: "إدارة وإنتاج العمليات الفنية بعد التصوير للمنصات الرقمية وستوديوهات الإنتاج، مع معايير جودة صارمة وسرعة تسليم تلبي جداول النشر المكثفة بدون أي تهاون في الجودة.",
        descEn: "End-to-end post-production pipeline for studios and media networks, delivering rapid turnarounds with rigorous broadcast-quality standards.",
        deliverablesAr: [
            "إدارة سلاسل محتوى يوتيوب كاملة من التقطيع وحتى النشر (egygab)",
            "مونتاج الحوارات والبودكاست متعدد الكاميرات (Multi-cam Editing)",
            "تصحيح عيوب الإضاءة والصوت وتنقية الحوارات بنسبة 100%",
            "تسليم ملفات ماستر بأعلى كوديكات البث وجودة الألوان"
        ],
        deliverablesEn: [
            "Full YouTube documentary channel production (egygab series)",
            "Multi-camera podcast cutting and live-switch workflows",
            "Advanced audio noise reduction and dialogue enhancement",
            "Master delivery optimized for web, social, and broadcast"
        ],
        partners: ["egygab", "بودكاست الكبسولة", "Voral Media", "LifeEdition"],
        partnersEn: ["egygab", "El Kabsoula Podcast", "Voral Media", "LifeEdition"],
        whatsappMsgAr: "مرحباً عمر، أود مناقشة خدمات الميديا والبوست برودكشن",
        whatsappMsgEn: "Hello Omar, I'd like to discuss media and post-production services"
    },
    'creators': {
        badgeAr: "👑 نخبة صناع المحتوى • Elite YouTubers",
        badgeEn: "👑 TOP CONTENT CREATORS",
        titleAr: "أعمال وتجارب كبار صناع المحتوى",
        titleEn: "Top Content Creators Portfolio",
        descAr: "سرد قصصي ومونتاج إيقاعي ساهم في صدارة التريند وتحقيق ملايين المشاهدات للعديد من رواد صناعة المحتوى في العالم العربي.",
        descEn: "Dynamic visual storytelling and high-retention pacing behind viral hits and millions of views.",
        whatsappMsgAr: "مرحباً عمر، أود الاستفسار عن باقات مونتاج فيديوهات صناع المحتوى واليوتيوب.",
        whatsappMsgEn: "Hi Omar, I would like to inquire about video editing services for content creators and YouTube."
    },
    'top-creators': {
        badgeAr: "👑 نخبة صناع المحتوى • Elite YouTubers",
        badgeEn: "👑 TOP CONTENT CREATORS",
        titleAr: "أعمال وتجارب كبار صناع المحتوى",
        titleEn: "Top Content Creators Portfolio",
        descAr: "سرد قصصي ومونتاج إيقاعي ساهم في صدارة التريند وتحقيق ملايين المشاهدات للعديد من رواد صناعة المحتوى في العالم العربي.",
        descEn: "Dynamic visual storytelling and high-retention pacing behind viral hits and millions of views.",
        whatsappMsgAr: "مرحباً عمر، أود الاستفسار عن باقات مونتاج فيديوهات صناع المحتوى واليوتيوب.",
        whatsappMsgEn: "Hi Omar, I would like to inquire about video editing services for content creators and YouTube."
    }
};
/* Branded Ads Data (Clean Titles & Descriptions - All Ad/Reel/Insta clutter removed) */
const brandedAdsData = [
    {
        brand: "Yango Play",
        logo: "images and videos/yango-clean.png",
        logoAlt: "Yango Play",
        title: "Yango Play 01",
        titleAr: "Yango Play 01",
        titleEn: "Yango Play 01",
        url: "https://www.instagram.com/reel/DImZEJyCZqP/",
        platform: "instagram",
        thumb: "images and videos/thumb_yango_ig.png",
        desc: "حملة ترويجية سينمائية",
        descAr: "حملة ترويجية سينمائية",
        descEn: "Cinematic Promotional Campaign"
    },
    {
        brand: "Yango Play",
        logo: "images and videos/yango-clean.png",
        logoAlt: "Yango Play",
        title: "Yango Play 02",
        titleAr: "Yango Play 02",
        titleEn: "Yango Play 02",
        url: "https://www.tiktok.com/@dswilliam96/video/7446786952491437358",
        platform: "tiktok",
        thumb: "images and videos/thumb_yango_tiktok.png",
        desc: "محتوى ترفيهي إيقاعي سريع",
        descAr: "محتوى ترفيهي إيقاعي سريع",
        descEn: "Fast-Paced Entertainment Feature"
    },
    {
        brand: "PUBG Mobile",
        logo: "images and videos/pubg-clean.png",
        logoAlt: "PUBG Mobile",
        title: "PUBG Mobile",
        titleAr: "PUBG Mobile",
        titleEn: "PUBG Mobile",
        url: "https://www.instagram.com/reel/DGQxEcnI1Fa/",
        platform: "instagram",
        thumb: "images and videos/thumb_pubg_ig.jpg",
        desc: "حملة PUBG Mobile الحماسية",
        descAr: "حملة PUBG Mobile الحماسية",
        descEn: "Action-Packed PUBG Mobile Launch"
    },
    {
        brand: "Samsung × Insomnia",
        logo: "images and videos/insomnia-logo.svg",
        logoAlt: "Insomnia Egypt",
        logoSecondary: "images and videos/samsung-clean.png",
        title: "Samsung × Insomnia",
        titleAr: "Samsung × Insomnia",
        titleEn: "Samsung × Insomnia",
        url: "https://www.tiktok.com/@hossam_elemam/video/7629027788883758357",
        platform: "tiktok",
        thumb: "images and videos/thumb_samsung_tiktok.jpg",
        desc: "تعاون Samsung Galaxy × Insomnia Egypt",
        descAr: "تعاون Samsung Galaxy × Insomnia Egypt",
        descEn: "Samsung Galaxy × Insomnia Egypt Collaboration"
    },
    {
        brand: "NVIDIA",
        logo: "images and videos/nvidia-logo.svg",
        logoAlt: "NVIDIA",
        title: "NVIDIA",
        titleAr: "NVIDIA",
        titleEn: "NVIDIA",
        url: "https://youtube.com/shorts/zqcW9pc9OVw",
        platform: "youtube",
        youtubeId: "zqcW9pc9OVw",
        thumb: "https://img.youtube.com/vi/zqcW9pc9OVw/maxresdefault.jpg",
        desc: "حملة NVIDIA الرسمية",
        descAr: "حملة NVIDIA الرسمية",
        descEn: "Official NVIDIA Hardware Showcase"
    }
];

/* Real Doctors Playlists Data with Exact Video IDs Extracted from YouTube */
const doctorsPlaylistsData = [
    {
        id: "highlighted",
        isHighlighted: true,
        name: "المشاريع الطبية المميزة",
        nameAr: "المشاريع الطبية المميزة",
        nameEn: "Highlighted Medical Projects",
        subtitle: "أبرز مشاريع نخبة الأطباء والمراكز الطبية",
        subtitleAr: "أبرز مشاريع نخبة الأطباء والمراكز الطبية",
        subtitleEn: "Premier Healthcare & Medical Showcase",
        icon: "⭐",
        playlistId: "PLBlUUxOUN6Gk",
        playlistUrl: "https://www.youtube.com/playlist?list=PLBlUUxOUN6Gk",
        desc: "أقوى المشاريع المختارة لنخبة الأطباء التي حققت أعلى نسب استبقاء وتفاعل ونمو في الحجوزات الطبية.",
        descAr: "أقوى المشاريع المختارة لنخبة الأطباء التي حققت أعلى نسب استبقاء وتفاعل ونمو في الحجوزات الطبية.",
        descEn: "Curated showcase of high-retention, high-converting medical projects for top doctors and health institutions.",
        videos: [
            { id: "tgn06qvk6_k", title: "قصة dr abdullah", titleAr: "قصة dr abdullah", titleEn: "Dr. Abdullah Story" },
            { id: "cSjQy2nt4rA", title: "الخلايا السرطانيه alwsj", titleAr: "الخلايا السرطانيه alwsj", titleEn: "Cancer Cells Awareness | Al-Washj" },
            { id: "FOYx6-fyl9Y", title: "امثله لا انساها cure arena part 1", titleAr: "امثله لا انساها cure arena part 1", titleEn: "Memorable Cases | Cure Arena Part 1" },
            { id: "-Np9fMDXJMQ", title: "هشاشة العظام ultra", titleAr: "هشاشة العظام ultra", titleEn: "Osteoporosis Explained | Ultra" }
        ]
    },
    {
        id: "dr-rania",
        name: "د. رانيا | Dr. Rania",
        nameAr: "د. رانيا",
        nameEn: "Dr. Rania",
        subtitle: "صحة المرأة والنساء والتوليد",
        subtitleAr: "صحة المرأة والنساء والتوليد",
        subtitleEn: "Women's Health & Obstetrics",
        icon: "🩺",
        playlistId: "PLY2py0SXZqcE",
        playlistUrl: "https://www.youtube.com/playlist?list=PLY2py0SXZqcE",
        desc: "محتوى طبي تثقيفي عالي الرزانة والدقة في صحة المرأة ومتابعة الحمل والولادة بأسلوب مريح وجذاب.",
        descAr: "محتوى طبي تثقيفي عالي الرزانة والدقة في صحة المرأة ومتابعة الحمل والولادة بأسلوب مريح وجذاب.",
        descEn: "Authoritative, comforting educational medical content on women's health and prenatal care.",
        videos: [
            { id: "OlGqts0PVLw", title: "الهرمونات التعويضية", titleAr: "الهرمونات التعويضية", titleEn: "Hormone Replacement Therapy" },
            { id: "vwM4NsVRwuc", title: "أشعة الصبغة", titleAr: "أشعة الصبغة", titleEn: "Hysterosalpingography (HSG)" },
            { id: "xqVdz6-MCzs", title: "مثبتات الحمل", titleAr: "مثبتات الحمل", titleEn: "Pregnancy Stabilizers" },
            { id: "F_WjfiYpDZY", title: "الطلق الكاذب", titleAr: "الطلق الكاذب", titleEn: "Braxton Hicks (False Labor)" },
            { id: "hRuJSUtEZY4", title: "إبرة الظهر", titleAr: "إبرة الظهر", titleEn: "Epidural Analgesia" },
            { id: "YfzodWyqK18", title: "الهرمونات التعويضية - الجزء الأول", titleAr: "الهرمونات التعويضية - الجزء الأول", titleEn: "Hormone Therapy - Part 1" }
        ]
    },
    {
        id: "dr-abdallah",
        name: "د. عبد الله | Dr. Abdallah",
        nameAr: "د. عبد الله",
        nameEn: "Dr. Abdallah",
        subtitle: "الأورام والتثقيف الصحي الدقيق",
        subtitleAr: "الأورام والتثقيف الصحي الدقيق",
        subtitleEn: "Oncology & Preventive Healthcare",
        icon: "🔬",
        playlistId: "PLDRbJqVLssAI",
        playlistUrl: "https://www.youtube.com/playlist?list=PLDRbJqVLssAI",
        desc: "تبسيط أدق المفاهيم الطبية والوقائية بمونتاج هادئ وواضح يمنح المشاهد الأمل والمعرفة العلمية الموثوقة.",
        descAr: "تبسيط أدق المفاهيم الطبية والوقائية بمونتاج هادئ وواضح يمنح المشاهد الأمل والمعرفة العلمية الموثوقة.",
        descEn: "Demystifying complex oncology concepts with calm, precise editing that instills clarity and hope.",
        videos: [
            { id: "aNKwCAq0UKs", title: "كيف تضمن ما تنصاب بالسرطان", titleAr: "كيف تضمن ما تنصاب بالسرطان", titleEn: "How to Minimize Cancer Risk" },
            { id: "kePrPH7PKHA", title: "5 علامات لسرطان الرحم", titleAr: "5 علامات لسرطان الرحم", titleEn: "5 Symptoms of Uterine Cancer" },
            { id: "hlRGwnovjEg", title: "كارتسيل", titleAr: "كارتسيل", titleEn: "CAR-T Cell Therapy" },
            { id: "cyOA4j_41cg", title: "مراحل سرطان الثدي", titleAr: "مراحل سرطان الثدي", titleEn: "Stages of Breast Cancer" }
        ]
    },
    {
        id: "dr-nancy",
        name: "د. نانسي | Dr. Nancy",
        nameAr: "د. نانسي",
        nameEn: "Dr. Nancy",
        subtitle: "التغذية العلاجية والصحة العامة",
        subtitleAr: "التغذية العلاجية والصحة العامة",
        subtitleEn: "Clinical Nutrition & Wellness",
        icon: "🥗",
        playlistId: "PLbFmwKicbSLw",
        playlistUrl: "https://www.youtube.com/playlist?list=PLbFmwKicbSLw",
        desc: "ريلز سريعة الإيقاع بألوان زاهية وخطوط كينيتك تايبوجرافي مبهرة تشرح العادات الغذائية الصحية.",
        descAr: "ريلز سريعة الإيقاع بألوان زاهية وخطوط كينيتك تايبوجرافي مبهرة تشرح العادات الغذائية الصحية.",
        descEn: "Fast-paced kinetic reels with bright aesthetics explaining healthy nutritional habits.",
        videos: [
            { id: "a6Lb7-jb7dg", title: "الكربوهيدرات", titleAr: "الكربوهيدرات", titleEn: "Carbohydrates Demystified" },
            { id: "xSyhYe12Q10", title: "السكر", titleAr: "السكر", titleEn: "The Truth About Sugar" },
            { id: "0zwzqcvCoh4", title: "المالح", titleAr: "المالح", titleEn: "Sodium & Salt Balance" }
        ]
    },
    {
        id: "dr-manar",
        name: "د. منار | Dr. Manar",
        nameAr: "د. منار",
        nameEn: "Dr. Manar",
        subtitle: "صحة الأم والجنين",
        subtitleAr: "صحة الأم والجنين",
        subtitleEn: "Maternal & Fetal Care",
        icon: "💜",
        playlistId: "PLRZ-yaA9QGdw",
        playlistUrl: "https://www.youtube.com/playlist?list=PLRZ-yaA9QGdw",
        desc: "شروحات طبية متخصصة ومبسطة تركز على صحة الأم ومتابعة أعراض الحمل المختلفة دون قلق.",
        descAr: "شروحات طبية متخصصة ومبسطة تركز على صحة الأم ومتابعة أعراض الحمل المختلفة دون قلق.",
        descEn: "Clear, calming medical explainers dedicated to maternal wellness and symptom tracking.",
        videos: [
            { id: "qfMD4LaNOdY", title: "تكيس المبايض", titleAr: "تكيس المبايض", titleEn: "Polycystic Ovary Syndrome (PCOS)" },
            { id: "mxJF5VmuSLQ", title: "مثبت الحمل", titleAr: "مثبت الحمل", titleEn: "Pregnancy Support Medications" },
            { id: "jgw0lj5nU1s", title: "المسكنات أثناء الحمل", titleAr: "المسكنات أثناء الحمل", titleEn: "Safe Pain Relief During Pregnancy" },
            { id: "Ee_8M48JdVU", title: "الطلق الكاذب والحقيقي", titleAr: "الطلق الكاذب والحقيقي", titleEn: "False vs. True Labor Signs" }
        ]
    },
    {
        id: "dr-hend",
        name: "د. هند | Dr. Hend",
        nameAr: "د. هند",
        nameEn: "Dr. Hend",
        subtitle: "طب وتجميل الأسنان",
        subtitleAr: "طب وتجميل الأسنان",
        subtitleEn: "Aesthetic & General Dentistry",
        icon: "✨",
        playlistId: "PLY8iXJD5hPFs",
        playlistUrl: "https://www.youtube.com/playlist?list=PLY8iXJD5hPFs",
        desc: "نصائح طب الأسنان وتجارب المرضى في إطار بصري أنيق يعزز ثقة المراجع في العيادة.",
        descAr: "نصائح طب الأسنان وتجارب المرضى في إطار بصري أنيق يعزز ثقة المراجع في العيادة.",
        descEn: "Dental hygiene advice and real patient journeys framed in an elegant aesthetic building clinical trust.",
        videos: [
            { id: "LRoVSFkxXu0", title: "العناية والأشياء الخطيرة", titleAr: "العناية والأشياء الخطيرة", titleEn: "Essential Oral Care Habits" },
            { id: "wSJz5Ja-mzw", title: "بعت البريز", titleAr: "بعت البريز", titleEn: "Dental Braces Guidance" },
            { id: "QRagavZGo1w", title: "رأي بيشنت", titleAr: "رأي بيشنت", titleEn: "Patient Testimonial & Review" },
            { id: "QrVF61duSjg", title: "العلكة", titleAr: "العلكة", titleEn: "Chewing Gum: Benefits & Myths" }
        ]
    },
    {
        id: "dr-shimaa",
        name: "د. شيماء | Dr. Shimaa",
        nameAr: "د. شيماء",
        nameEn: "Dr. Shimaa",
        subtitle: "الاستشارات والرعاية الطبية",
        subtitleAr: "الاستشارات والرعاية الطبية",
        subtitleEn: "Medical Consultations & Patient Care",
        icon: "🩺",
        playlistId: "PLRXFDjCTUnro",
        playlistUrl: "https://www.youtube.com/playlist?list=PLRXFDjCTUnro",
        desc: "محتوى توعوي بأسلوب حواري عفوي وسلس يقرب الطبيب من الجمهور المستهدف.",
        descAr: "محتوى توعوي بأسلوب حواري عفوي وسلس يقرب الطبيب من الجمهور المستهدف.",
        descEn: "Warm conversational medical insights connecting seamlessly with patients.",
        videos: [
            { id: "eij7R98_guo", title: "حلقة د. شيماء 01", titleAr: "حلقة د. شيماء 01", titleEn: "Dr. Shimaa Consultation 01" },
            { id: "2fgA_8CuzO0", title: "حلقة د. شيماء 02", titleAr: "حلقة د. شيماء 02", titleEn: "Dr. Shimaa Consultation 02" },
            { id: "UHyVxhwOn9k", title: "حلقة د. شيماء 03", titleAr: "حلقة د. شيماء 03", titleEn: "Dr. Shimaa Consultation 03" }
        ]
    },
    {
        id: "revira",
        name: "Revira | عيادات ريفيرا",
        nameAr: "عيادات ريفيرا",
        nameEn: "Revira Clinics",
        subtitle: "مراكز طبية وتجميلية متكاملة",
        subtitleAr: "مراكز طبية وتجميلية متكاملة",
        subtitleEn: "Comprehensive Medical & Aesthetic Clinics",
        icon: "🏥",
        playlistId: "PLZEbn8ZSNIvg",
        playlistUrl: "https://www.youtube.com/playlist?list=PLZEbn8ZSNIvg",
        desc: "فيديوهات تعريفية ونماذج طبية للمراكز الطبية بتدريج لوني نقي وهوية بصرية فخمة.",
        descAr: "فيديوهات تعريفية ونماذج طبية للمراكز الطبية بتدريج لوني نقي وهوية بصرية فخمة.",
        descEn: "Showcase brand videos for specialized healthcare clinics with clean aesthetic grading.",
        videos: [
            { id: "om4Rbs0yEYk", title: "المشروبات الغازية", titleAr: "المشروبات الغازية", titleEn: "Soft Drinks & Dental Health" },
            { id: "HeXNiOom4Jo", title: "غسيل الأسنان", titleAr: "غسيل الأسنان", titleEn: "Proper Brushing Techniques" },
            { id: "8qXZ7etPWyg", title: "نصائح ريفيرا", titleAr: "نصائح ريفيرا", titleEn: "Revira Wellness Tips" }
        ]
    }
];

const uaeVideosData = [
    { id: "Vj_E9Fvy0qQ", title: "صناع الأمل (عيال زايد 18)", titleAr: "صناع الأمل (عيال زايد 18)", titleEn: "Hope Makers (Eyal Zayed 18)" },
    { id: "puvxOyqik1s", title: "عيال زايد 17 | فخر الاتحاد", titleAr: "عيال زايد 17 | فخر الاتحاد", titleEn: "Eyal Zayed 17 | Union Pride" },
    { id: "DQifG0HCmX0", title: "عيال زايد 16 | قيادة وإنجاز", titleAr: "عيال زايد 16 | قيادة وإنجاز", titleEn: "Eyal Zayed 16 | Leadership & Vision" },
    { id: "xAuABpf48DY", title: "عيال زايد 13 | أصالة ومجد", titleAr: "عيال زايد 13 | أصالة ومجد", titleEn: "Eyal Zayed 13 | Heritage & Glory" },
    { id: "tJTo9xRmn9k", title: "عيال زايد 1 | روح الاتحاد", titleAr: "عيال زايد 1 | روح الاتحاد", titleEn: "Eyal Zayed 1 | Spirit of the Union" },
    { id: "O63yKzihfug", title: "عيال زايد 2 | مسيرة العزم", titleAr: "عيال زايد 2 | مسيرة العزم", titleEn: "Eyal Zayed 2 | Journey of Resolve" },
    { id: "Wys51gKP36c", title: "عيال زايد 2 (v4) | رؤية المستقبل", titleAr: "عيال زايد 2 (v4) | رؤية المستقبل", titleEn: "Eyal Zayed 2 (v4) | Future Vision" },
    { id: "s8HmtLL_hX8", title: "عيال زايد 14 | شموخ الوطن", titleAr: "عيال زايد 14 | شموخ الوطن", titleEn: "Eyal Zayed 14 | National Loftiness" },
    { id: "76LwVxt_pyA", title: "عيال زايد 6 | بصمة الإبداع", titleAr: "عيال زايد 6 | بصمة الإبداع", titleEn: "Eyal Zayed 6 | Creative Imprint" }
];

const mediaPostVideosData = [
    { id: "JeGKTwaI_xw", title: "إعلان تجاري لخدمات الإنتاج 01", titleAr: "إعلان تجاري لخدمات الإنتاج 01", titleEn: "Commercial Production Showcase 01" },
    { id: "sXAt8N1q0ro", title: "بوست برودكشن وسينماتيك لوك 02", titleAr: "بوست برودكشن وسينماتيك لوك 02", titleEn: "Post-Production Cinematic Grade 02" },
    { id: "cZhAONy5HBY", title: "إعلان ترويجي لشركة ميديا 03", titleAr: "إعلان ترويجي لشركة ميديا 03", titleEn: "Media Agency Promo Campaign 03" },
    { id: "0B7Yb4_NlLM", title: "مونتاج إعلاني سريع الإيقاع 04", titleAr: "مونتاج إعلاني سريع الإيقاع 04", titleEn: "Dynamic Rhythmic Editing 04" },
    { id: "d50w7HiPBMU", title: "ريلز تسويقي لخدمات الاستوديو 05", titleAr: "ريلز تسويقي لخدمات الاستوديو 05", titleEn: "Studio Services Commercial Reel 05" },
    { id: "zuRG36Gh4wk", title: "تدريج لوني وهندسة صوتية 06", titleAr: "تدريج لوني وهندسة صوتية 06", titleEn: "Color Grading & Sound Design 06" },
    { id: "fYjK5zhiSEk", title: "إعلان حملة تسويقية متكاملة 07", titleAr: "إعلان حملة تسويقية متكاملة 07", titleEn: "Full Marketing Campaign Ad 07" },
    { id: "lFu9YbQd_XQ", title: "مونتاج تجاري فخم 08", titleAr: "مونتاج تجاري فخم 08", titleEn: "Luxury Commercial Post 08" },
    { id: "uK8ndAd2CbE", title: "عرض خدمات البوست برودكشن 09", titleAr: "عرض خدمات البوست برودكشن 09", titleEn: "Studio Workflow Presentation 09" },
    { id: "p8c-iRvLfas", title: "ريلز إعلاني لشركات الميديا 10", titleAr: "ريلز إعلاني لشركات الميديا 10", titleEn: "Media Agency Video Reel 10" },
    { id: "UwmNn21LCWU", title: "إعلان Carrots مع د. مجدي 11", titleAr: "إعلان Carrots مع د. مجدي 11", titleEn: "Carrots x Dr. Magdy Promo 11" }
];

const creatorsData = [
    {
        id: "annanscience",
        name: "شارع العلوم (عبدالله عنان)",
        nameAr: "شارع العلوم (عبدالله عنان)",
        nameEn: "Sciences Street (Abdullah Annan)",
        subtitle: "محتوى التجارب والعلوم التفاعلي",
        subtitleAr: "محتوى التجارب والعلوم التفاعلي",
        subtitleEn: "Interactive Science & Experiments Content",
        icon: "🔬",
        avatar: "images and videos/science-street.jpg",
        fallbackAvatar: "https://unavatar.io/instagram/annanscience",
        socials: [
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@annanscience" },
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/annanscience/" },
            { type: "youtube", label: "يوتيوب", url: "https://www.youtube.com/@annanscience" }
        ],
        philosophy: "تبسيط التجارب العلمية المعقدة عبر موشن جرافيك 2D/3D ديناميكي، كينيتك تايبوجرافي فائق الوضوح، وريتم سردي مشوق يحافظ على نسب استبقاء المشاهدين (Retention Rate) فوق 75% مع مؤثرات صوتية تحاكي لحظة الانفجار والتفاعل العلمي.",
        philosophyAr: "تبسيط التجارب العلمية المعقدة عبر موشن جرافيك 2D/3D ديناميكي، كينيتك تايبوجرافي فائق الوضوح، وريتم سردي مشوق يحافظ على نسب استبقاء المشاهدين (Retention Rate) فوق 75% مع مؤثرات صوتية تحاكي لحظة الانفجار والتفاعل العلمي.",
        philosophyEn: "Simplifying complex scientific experiments through dynamic 2D/3D motion graphics, crisp kinetic typography, and high-retention pacing (75%+ retention rate) with explosive sound design.",
        videos: [
            { id: "PBOFaVJXoyM", title: "شارع العلوم | تجربة كيميائية وانفوجرافيك 01", titleAr: "شارع العلوم | تجربة كيميائية وانفوجرافيك 01", titleEn: "Sciences Street | Chemical Experiment & Infographics 01" },
            { id: "TOe9t4Dfyyk", title: "شارع العلوم | شروحات علمية وموشن 02", titleAr: "شارع العلوم | شروحات علمية وموشن 02", titleEn: "Sciences Street | Scientific Explainer & Motion 02" },
            { id: "LS3YBhys0O4", title: "شارع العلوم | تبسيط النظريات بالتحريك 03", titleAr: "شارع العلوم | تبسيط النظريات بالتحريك 03", titleEn: "Sciences Street | Theory Animation & Visuals 03" },
            { id: "qc3My1QNnxQ", title: "شارع العلوم | إثارة علمية وكينيتك 04", titleAr: "شارع العلوم | إثارة علمية وكينيتك 04", titleEn: "Sciences Street | Scientific Kinetic Energy 04" },
            { id: "9LKV8UACX9I", title: "شارع العلوم | تجارب ومؤثرات صوتية 05", titleAr: "شارع العلوم | تجارب ومؤثرات صوتية 05", titleEn: "Sciences Street | Experiments & Sound Design 05" }
        ]
    },
    {
        id: "youssefmagdy",
        name: "يوسف مجدي (Voral Media)",
        nameAr: "يوسف مجدي (Voral Media)",
        nameEn: "Youssef Magdy (Voral Media)",
        subtitle: "صانع محتوى وبودكاست (زي ما بقولك كده)",
        subtitleAr: "صانع محتوى وبودكاست (زي ما بقولك كده)",
        subtitleEn: "Content Creator & Host of Zay Ma Baolack Keda",
        icon: "⚡",
        avatar: "images and videos/youssef-magdy.jpg",
        fallbackAvatar: "https://unavatar.io/instagram/youssefmagdii",
        socials: [
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@zambaolak_keda" },
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/youssefmagdii/" }
        ],
        philosophy: "سيكولوجية التباين الفخم: خلفية رمادية فحمية هادئة تعطي وزناً ورزانة للكادر، عناصر بيضاء متوهجة لقراءة مريحة بدون تشتيت، ولمسة صفراء ليمونية بارزة تضفي طاقة وتفاؤل وترسخ هوية لا تُنسى في ذهن المشاهد.",
        philosophyAr: "سيكولوجية التباين الفخم: خلفية رمادية فحمية هادئة تعطي وزناً ورزانة للكادر، عناصر بيضاء متوهجة لقراءة مريحة بدون تشتيت، ولمسة صفراء ليمونية بارزة تضفي طاقة وتفاؤل وترسخ هوية لا تُنسى في ذهن المشاهد.",
        philosophyEn: "Luxury Contrast Psychology: Muted charcoal gray backdrop for grounding authority, glowing white elements for high legibility, and signature lemon yellow accents radiating optimism and memorable brand recall.",
        videos: [
            { id: "N8bCDzAX7GM", title: "يوسف مجدي | زي ما بقولك كده 01", titleAr: "يوسف مجدي | زي ما بقولك كده 01", titleEn: "Youssef Magdy | Zay Ma Baolack Keda 01" },
            { id: "wh-iSGxUV-o", title: "يوسف مجدي | قصة نجاح وريلز تباين 02", titleAr: "يوسف مجدي | قصة نجاح وريلز تباين 02", titleEn: "Youssef Magdy | Success Story & Contrast Reel 02" },
            { id: "zHlX0TuJEds", title: "يوسف مجدي | بودكاست وسرد تفاعلي 03", titleAr: "يوسف مجدي | بودكاست وسرد تفاعلي 03", titleEn: "Youssef Magdy | Interactive Podcast Storytelling 03" },
            { id: "24Qtbu7h9wk", title: "يوسف مجدي | ريلز أصفر ليموني مميز 04", titleAr: "يوسف مجدي | ريلز أصفر ليموني مميز 04", titleEn: "Youssef Magdy | Signature Lemon Yellow Reel 04" },
            { id: "P5mvE3PxdWE", title: "يوسف مجدي | Voral Media ريلز سريع 05", titleAr: "يوسف مجدي | Voral Media ريلز سريع 05", titleEn: "Youssef Magdy | Voral Media Fast Paced Reel 05" }
        ]
    },
    {
        id: "aligelany",
        name: "علي جيلاني (برنامج الكبسولة)",
        nameAr: "علي جيلاني (برنامج الكبسولة)",
        nameEn: "Ali Gelany (El Kabsoula)",
        subtitle: "محتوى ريادة الأعمال وحوارات الكبسولة",
        subtitleAr: "محتوى ريادة الأعمال وحوارات الكبسولة",
        subtitleEn: "Business & Entrepreneurship Content",
        icon: "🎙️",
        avatar: "images and videos/ali-gelany-notes.jpg",
        fallbackAvatar: "images and videos/ali-gelany-notes.jpg",
        socials: [
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@the.capsule" },
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/the.capsule.official/" }
        ],
        philosophy: "مونتاج حواري تفاعلي عالي التركيز، تقطيع ذكي متعدد الزوايا يواكب ذروة انفعالات المتحدثين، هندسة صوتية وتدريج لوني دافئ مريح للعينين في الحلقات الطويلة والكبسولات السريعة.",
        philosophyAr: "مونتاج حواري تفاعلي عالي التركيز، تقطيع ذكي متعدد الزوايا يواكب ذروة انفعالات المتحدثين، هندسة صوتية وتدريج لوني دافئ مريح للعينين في الحلقات الطويلة والكبسولات السريعة.",
        philosophyEn: "High-focus conversational cutting, multi-cam switching tailored to emotional peaks, warm cinematic color grading, and crisp vocal mastering optimized for long-form episodes and short-form capsules.",
        videos: [
            { id: "O2iAYiPRdao", title: "علي جيلاني | الكبسولة حوار أعمال 01", titleAr: "علي جيلاني | الكبسولة حوار أعمال 01", titleEn: "Ali Gelany | El Kabsoula Business Talk 01" },
            { id: "dwOehpuKi64", title: "علي جيلاني | لقاء أعمال واستراتيجيات 02", titleAr: "علي جيلاني | لقاء أعمال واستراتيجيات 02", titleEn: "Ali Gelany | Business Strategies Interview 02" },
            { id: "9aXhpdF_cxg", title: "علي جيلاني | كبسولة سريعة ومونتاج دقيق 03", titleAr: "علي جيلاني | كبسولة سريعة ومونتاج دقيق 03", titleEn: "Ali Gelany | Quick Capsule Precise Cut 03" },
            { id: "hKQrqpMO040", title: "علي جيلاني | تقطيع متعدد الكاميرات 04", titleAr: "علي جيلاني | تقطيع متعدد الكاميرات 04", titleEn: "Ali Gelany | Multi-Cam Conversational Pacing 04" },
            { id: "_yVjR93bKb8", title: "علي جيلاني | تدريج لوني دافئ مريح 05", titleAr: "علي جيلاني | تدريج لوني دافئ مريح 05", titleEn: "Ali Gelany | Warm Cinematic Grading 05" },
            { id: "rdlq3Bz2mgQ", title: "علي جيلاني | إيقاع السرد والتفاعل 06", titleAr: "علي جيلاني | إيقاع السرد والتفاعل 06", titleEn: "Ali Gelany | Narrative Rhythm & Engagement 06" },
            { id: "09NxwHCeXZ0", title: "علي جيلاني | كبسولة حوارية مميزة 07", titleAr: "علي جيلاني | كبسولة حوارية مميزة 07", titleEn: "Ali Gelany | Featured Dialogue Capsule 07" }
        ]
    },
    {
        id: "el7ashoura",
        name: "مايسم (الحشورة)",
        nameAr: "مايسم (الحشورة)",
        nameEn: "Maysem (El 7ashoura)",
        subtitle: "محتوى ترفيهي وسرد قصصي سريع الانتشار (Viral Content)",
        subtitleAr: "محتوى ترفيهي وسرد قصصي سريع الانتشار (Viral Content)",
        subtitleEn: "Viral Entertainment & Comedic Storytelling",
        icon: "🔥",
        avatar: "images and videos/maysem-avatar.jpg",
        fallbackAvatar: "images and videos/maysem-avatar.jpg",
        socials: [
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@el7ashoura" },
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/el7ashoura/" }
        ],
        philosophy: "إيقاع فيرال فائق السرعة، زوومات وانتقالات ديناميكية مشوقة، مؤثرات بصرية مبهجة وألوان مشبعة تعزز روح الدعابة وتجعل المشاهد يتابع الريلز حتى آخر ثانية.",
        philosophyAr: "إيقاع فيرال فائق السرعة، زوومات وانتقالات ديناميكية مشوقة، مؤثرات بصرية مبهجة وألوان مشبعة تعزز روح الدعابة وتجعل المشاهد يتابع الريلز حتى آخر ثانية.",
        philosophyEn: "Ultra-fast viral rhythm, punchy dynamic zooms, playful visual and sound effects, and saturated vibrant colors maximizing humor and completion rates.",
        videos: [
            { id: "JnXwuJNHpfs", title: "مايسم الحشورة | ريلز فيرال سريع 01", titleAr: "مايسم الحشورة | ريلز فيرال سريع 01", titleEn: "Maysem El 7ashoura | Viral Fast Reel 01" },
            { id: "gV4jZbXNba0", title: "مايسم الحشورة | كوميديا وسرد قصصي 02", titleAr: "مايسم الحشورة | كوميديا وسرد قصصي 02", titleEn: "Maysem El 7ashoura | Comedy Storytelling 02" },
            { id: "mFYRS1rAXbQ", title: "مايسم الحشورة | زوومات حركية ومؤثرات 03", titleAr: "مايسم الحشورة | زوومات حركية ومؤثرات 03", titleEn: "Maysem El 7ashoura | Dynamic Motion Zooms 03" },
            { id: "S1q6f3hGjjE", title: "مايسم الحشورة | سكتش وسرد ترفيهي 04", titleAr: "مايسم الحشورة | سكتش وسرد ترفيهي 04", titleEn: "Maysem El 7ashoura | Entertainment Sketch 04" },
            { id: "cJqdl66z7X8", title: "مايسم الحشورة | ريلز عالي الانتشار 05", titleAr: "مايسم الحشورة | ريلز عالي الانتشار 05", titleEn: "Maysem El 7ashoura | High-Spread Viral Reel 05" },
            { id: "zxe4dOTJ7mk", title: "مايسم الحشورة | مؤثرات صوتية وبصرية 06", titleAr: "مايسم الحشورة | مؤثرات صوتية وبصرية 06", titleEn: "Maysem El 7ashoura | Audio & Visual FX 06" }
        ]
    },
    {
        id: "hossam",
        name: "حسام الإمام",
        nameAr: "حسام الإمام",
        nameEn: "Hossam El-Emam",
        subtitle: "صانع محتوى وسرد شبابي تفاعلي",
        subtitleAr: "صانع محتوى وسرد شبابي تفاعلي",
        subtitleEn: "Youth Lifestyle & Engaging Storytelling",
        icon: "🎬",
        avatar: "images and videos/hossam-elemam.jpg",
        fallbackAvatar: "images and videos/hossam-elemam.jpg",
        socials: [
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/hossam.el_emam/" },
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@hossam_elemam" }
        ],
        philosophy: "مونتاج درامي واقعي بألوان طبيعية متوازنة، تقطيع ناعم يخدم بناء الفكرة، وانتقالات بصرية متقنة تدعم أسلوب الإلقاء المميز وتجعل المحتوى قريباً من الجمهور.",
        philosophyAr: "مونتاج درامي واقعي بألوان طبيعية متوازنة، تقطيع ناعم يخدم بناء الفكرة، وانتقالات بصرية متقنة تدعم أسلوب الإلقاء المميز وتجعل المحتوى قريباً من الجمهور.",
        philosophyEn: "Realistic dramatic editing with balanced organic grading, seamless cuts serving narrative progression, and subtle transitions enhancing genuine creator connection.",
        videos: [
            { id: "EWNSQS-hOEw", title: "حسام الإمام | سرد قصصي وتصوير واقعي 01", titleAr: "حسام الإمام | سرد قصصي وتصوير واقعي 01", titleEn: "Hossam El-Emam | Narrative Storytelling 01" },
            { id: "0ke0LBKbK5k", title: "حسام الإمام | ريلز شبابي مشوق 02", titleAr: "حسام الإمام | ريلز شبابي مشوق 02", titleEn: "Hossam El-Emam | Youth Cinematic Reel 02" },
            { id: "AIJYmgsmiaw", title: "حسام الإمام | مونتاج درامي وإلقاء 03", titleAr: "حسام الإمام | مونتاج درامي وإلقاء 03", titleEn: "Hossam El-Emam | Dramatic Pacing & Narration 03" },
            { id: "BxKl7-Ia5Bg", title: "حسام الإمام | إيقاع متزن وسلاسة بصرية 04", titleAr: "حسام الإمام | إيقاع متزن وسلاسة بصرية 04", titleEn: "Hossam El-Emam | Balanced Visual Rhythm 04" }
        ]
    },
    {
        id: "helmy",
        name: "حلمي حازم",
        nameAr: "حلمي حازم",
        nameEn: "Helmy Hazem",
        subtitle: "ريلز وسكتشات فكاهية خلاقة",
        subtitleAr: "ريلز وسكتشات فكاهية خلاقة",
        subtitleEn: "Creative Comedy & Viral Sketches",
        icon: "✨",
        avatar: "images and videos/helmy-hazem.jpg",
        fallbackAvatar: "https://unavatar.io/instagram/helmyyhazem",
        socials: [
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/helmyyhazem/" },
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@helmyhazem" }
        ],
        philosophy: "توقيت فكاهي استثنائي (Punchline Timing)، تقطيع مفاجئ يدعم الإيفيهات، مؤثرات صوتية مدروسة، وموشن خفيف يصنع تفاعلاً مضحكاً ومشاركات قياسية على منصات التواصل.",
        philosophyAr: "توقيت فكاهي استثنائي (Punchline Timing)، تقطيع مفاجئ يدعم الإيفيهات، مؤثرات صوتية مدروسة، وموشن خفيف يصنع تفاعلاً مضحكاً ومشاركات قياسية على منصات التواصل.",
        philosophyEn: "Precision comedic punchline timing, micro-cuts that amplify jokes, pinpoint sound design, and subtle kinetic motion driving peak laughs and viral shares.",
        videos: [
            { id: "XSF4JxDOGaI", title: "حلمي حازم | سكتش فكاهي ومونتاج ذكي 01", titleAr: "حلمي حازم | سكتش فكاهي ومونتاج ذكي 01", titleEn: "Helmy Hazem | Smart Comedic Sketch 01" },
            { id: "Fpax4pCqREs", title: "حلمي حازم | توقيت كوميدي دقيق 02", titleAr: "حلمي حازم | توقيت كوميدي دقيق 02", titleEn: "Helmy Hazem | Precise Punchline Timing 02" },
            { id: "a0NbJtWhp7U", title: "حلمي حازم | ريلز تفاعلي ومؤثرات 03", titleAr: "حلمي حازم | ريلز تفاعلي ومؤثرات 03", titleEn: "Helmy Hazem | Engaging Reels FX 03" }
        ]
    },
    {
        id: "uaeproject",
        name: "مشروع الإمارات (UAE Project)",
        nameAr: "مشروع الإمارات (UAE Project)",
        nameEn: "UAE National Project",
        subtitle: "حملات إعلانية وتغطيات وطنية فاخرة",
        subtitleAr: "حملات إعلانية وتغطيات وطنية فاخرة",
        subtitleEn: "Prestigious National & Luxury Campaigns",
        icon: "🇦🇪",
        avatar: "images and videos/uae-project.jpg",
        fallbackAvatar: "images and videos/bento-art-uae.jpg",
        socials: [
            { type: "instagram", label: "إنستجرام", url: "https://www.instagram.com/uaeproject/" },
            { type: "tiktok", label: "تيك توك", url: "https://www.tiktok.com/@uaeproject" }
        ],
        philosophy: "كادر كلين مينيمال بألوان ملكية داكنة (Deep Luxury Grading)، نصوص فيد ناعم بتوهج أخضر إماراتي فخم، لقطات سينمائية ملحمية وبيرولز ذكاء اصطناعي تجسد روح الاتحاد الخالدة.",
        philosophyAr: "كادر كلين مينيمال بألوان ملكية داكنة (Deep Luxury Grading)، نصوص فيد ناعم بتوهج أخضر إماراتي فخم، لقطات سينمائية ملحمية وبيرولز ذكاء اصطناعي تجسد روح الاتحاد الخالدة.",
        philosophyEn: "Clean minimal framing with deep luxury grading, elegant green glowing typography, epic aerial cinematography, and AI B-roll celebrating the enduring spirit of the Union.",
        videos: [
            { id: "dHBXB8yIVJg", title: "مرسى العقبة | ahmed dubai v1", titleAr: "مرسى العقبة | ahmed dubai v1", titleEn: "Marsa Aqaba | Ahmed Dubai v1" },
            { id: "42OMUceJfUc", title: "تكايا | ahmed v2", titleAr: "تكايا | ahmed v2", titleEn: "Takaya | Ahmed v2" },
            { id: "sL8XH1Zmubw", title: "يجوز | ahmed dubai yjoz v4", titleAr: "يجوز | ahmed dubai yjoz v4", titleEn: "Yajoz | Ahmed Dubai Yjoz v4" },
            { id: "1fS-KskiROo", title: "الجائزة | ahmed v4", titleAr: "الجائزة | ahmed v4", titleEn: "The Award | Ahmed v4" },
            { id: "ptRrepL0zDs", title: "تايجر | ahmed tiger v3", titleAr: "تايجر | ahmed tiger v3", titleEn: "Tiger Properties | Ahmed Tiger v3" },
            { id: "QUh90wWIkns", title: "هيئة الطرق والمواصلات | ahmed rta v2", titleAr: "هيئة الطرق والمواصلات | ahmed rta v2", titleEn: "RTA Roads & Transport | Ahmed RTA v2" },
            { id: "Xy7a2W5Y2lw", title: "أوه نانان | ahmed ohnanan", titleAr: "أوه نانان | ahmed ohnanan", titleEn: "Oh Nanan | Ahmed Ohnanan" },
            { id: "y-dkpeBFM5c", title: "بن غاطي دبي | ahmed dubai binghatti", titleAr: "بن غاطي دبي | ahmed dubai binghatti", titleEn: "Binghatti Dubai | Ahmed Dubai" },
            { id: "RsedWj6DVJ0", title: "الطي | ahmed altay v2", titleAr: "الطي | ahmed altay v2", titleEn: "Al Tay | Ahmed Al Tay v2" }
        ]
    },
    {
        id: "motion",
        name: "موشن ديزاين (Motion Graphics)",
        nameAr: "موشن ديزاين (Motion Graphics)",
        nameEn: "Motion Graphics & 3D",
        subtitle: "أعمال 2D & 3D وانفوجرافيك متحرك لكبرى الشركات وعملاء مختلفين",
        subtitleAr: "أعمال 2D & 3D وانفوجرافيك متحرك لكبرى الشركات وعملاء مختلفين",
        subtitleEn: "2D & 3D Explainer Infographics & Commercial Motion",
        icon: "🎨",
        avatar: "images and videos/after-effects-logo.png",
        fallbackAvatar: "images and videos/bento-art-films.jpg",
        socials: [],
        philosophy: "تحريك رسومي وفيزيائي انسيابي عالي الدقة (Smooth Easing & Curves)، تجسيد الأفكار المجردة في عناصر ثلاثية الأبعاد بصرية تبرز احترافية العلامة التجارية وترسخ رسالتها التسويقية.",
        philosophyAr: "تحريك رسومي وفيزيائي انسيابي عالي الدقة (Smooth Easing & Curves)، تجسيد الأفكار المجردة في عناصر ثلاثية الأبعاد بصرية تبرز احترافية العلامة التجارية وترسخ رسالتها التسويقية.",
        philosophyEn: "High-precision physical motion curves and smooth easing, transforming abstract concepts into 3D visual assets that reinforce brand credibility.",
        videos: [
            { id: "vgzknOOI5FA", title: "موشن ديزاين | إنفوجرافيك ثلاثي الأبعاد 01", titleAr: "موشن ديزاين | إنفوجرافيك ثلاثي الأبعاد 01", titleEn: "Motion Graphics | 3D Infographics 01" },
            { id: "KRNaXLYY_E4", title: "موشن ديزاين | تحريك كينيتك للهوية التجارية 02", titleAr: "موشن ديزاين | تحريك كينيتك للهوية التجارية 02", titleEn: "Motion Graphics | Kinetic Brand Identity 02" },
            { id: "3_Fdwi8jTcA", title: "موشن ديزاين | شروحات ورسوم متحركة 03", titleAr: "موشن ديزاين | شروحات ورسوم متحركة 03", titleEn: "Motion Graphics | Educational Animation 03" },
            { id: "m_cpXF_l3Hk", title: "موشن ديزاين | مؤثرات بصرية وانتقالات 04", titleAr: "موشن ديزاين | مؤثرات بصرية وانتقالات 04", titleEn: "Motion Graphics | Visual FX & Transitions 04" },
            { id: "vdm_TSanFy0", title: "موشن ديزاين | إعلان موشن تجاري 05", titleAr: "موشن ديزاين | إعلان موشن تجاري 05", titleEn: "Motion Graphics | Commercial Explainer 05" }
        ]
    }
];

/* Universal Cinema Lightbox */
function openCinema(vid, title, platform = 'youtube', directUrl = '') {
    const cinemaModal = document.getElementById('uaeCinemaModal');
    const cinemaDialog = cinemaModal ? cinemaModal.querySelector('.uae-cinema-dialog') : null;
    const cinemaPlayerWrap = document.getElementById('uaeCinemaPlayerWrap');
    const cinemaVideoTitle = document.getElementById('uaeCinemaVideoTitle');
    const cinemaYtBtn = document.getElementById('uaeCinemaYtBtn');

    const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';
    if (!cinemaModal || !cinemaPlayerWrap) return;
    if (cinemaVideoTitle) cinemaVideoTitle.textContent = title || (isEn ? 'Cinema Player' : 'عرض سينمائي');

    const cinemaPill = cinemaModal.querySelector('.uae-cinema-pill');
    if (cinemaPill) {
        if (platform === 'instagram') {
            cinemaPill.textContent = 'Instagram Reel 📸';
        } else if (platform === 'tiktok') {
            cinemaPill.textContent = 'TikTok Video 🎵';
        } else if (platform === 'playlist') {
            cinemaPill.textContent = 'YouTube Playlist 📺';
        } else if (platform === 'drive' || platform === 'gdrive') {
            cinemaPill.textContent = 'Google Drive Preview 📁';
        } else if (platform === 'image') {
            cinemaPill.textContent = isEn ? 'BTS Preview 🔍' : 'معاينة كواليس 🔍';
        } else {
            cinemaPill.textContent = isEn ? 'Cinema Player 🎬' : 'عرض سينمائي 🎬';
        }
    }

    if (cinemaYtBtn) {
        if (platform === 'drive' || platform === 'gdrive') {
            cinemaYtBtn.href = directUrl || `https://drive.google.com/file/d/${vid}/view`;
        } else if (platform === 'youtube') {
            cinemaYtBtn.href = directUrl || `https://www.youtube.com/watch?v=${vid}`;
        } else {
            cinemaYtBtn.href = directUrl || '#';
        }
        const span = cinemaYtBtn.querySelector('span');
        if (span) {
            if (platform === 'instagram') span.textContent = isEn ? 'Open in Instagram' : 'فتح في Instagram';
            else if (platform === 'tiktok') span.textContent = isEn ? 'Open in TikTok' : 'فتح في TikTok';
            else if (platform === 'playlist') span.textContent = isEn ? 'Open Playlist on YouTube' : 'فتح القائمة في YouTube';
            else if (platform === 'drive' || platform === 'gdrive') span.textContent = isEn ? 'Open in Google Drive' : 'فتح في Google Drive';
            else if (platform === 'image') span.textContent = isEn ? 'View Original Image' : 'عرض الصورة الأصلية';
            else span.textContent = isEn ? 'Open on YouTube' : 'فتح في YouTube';
        }
    }

    if (cinemaDialog) {
        if (platform === 'playlist' || platform === 'horizontal' || platform === 'youtube' || platform === 'drive' || platform === 'gdrive') {
            cinemaDialog.classList.add('is-horizontal');
            cinemaDialog.classList.remove('is-image-mode');
        } else if (platform === 'image') {
            cinemaDialog.classList.remove('is-horizontal');
            cinemaDialog.classList.add('is-image-mode');
        } else {
            cinemaDialog.classList.remove('is-horizontal');
            cinemaDialog.classList.remove('is-image-mode');
        }
    }

    if (platform === 'instagram') {
        const cleanUrl = directUrl.endsWith('/') ? directUrl : directUrl + '/';
        cinemaPlayerWrap.innerHTML = `
            <iframe class="uae-cinema-iframe"
                src="${cleanUrl}embed/"
                frameborder="0"
                scrolling="no"
                allowtransparency="true"
                allowfullscreen>
            </iframe>
        `;
    } else if (platform === 'drive' || platform === 'gdrive') {
        cinemaPlayerWrap.innerHTML = `
            <iframe class="uae-cinema-iframe"
                src="https://drive.google.com/file/d/${vid}/preview"
                frameborder="0"
                allow="autoplay; encrypted-media; fullscreen"
                allowfullscreen>
            </iframe>
        `;
    } else if (platform === 'image') {
        cinemaPlayerWrap.innerHTML = `
            <div class="cinema-image-wrapper">
                <img src="${directUrl || vid}" alt="${title}" class="cinema-lightbox-img" />
            </div>
        `;
    } else if (platform === 'tiktok') {
        const match = directUrl.match(/video\/(\d+)/);
        const tiktokId = vid || (match ? match[1] : '');
        cinemaPlayerWrap.innerHTML = `
            <iframe class="uae-cinema-iframe"
                src="https://www.tiktok.com/embed/v2/${tiktokId}"
                frameborder="0"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen>
            </iframe>
        `;
    } else if (platform === 'playlist') {
        cinemaPlayerWrap.innerHTML = `
            <iframe class="uae-cinema-iframe"
                src="https://www.youtube-nocookie.com/embed/videoseries?list=${vid}&autoplay=1&rel=0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        `;
    } else {
        cinemaPlayerWrap.innerHTML = `
            <iframe class="uae-cinema-iframe"
                src="https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0&playsinline=1"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowfullscreen>
            </iframe>
        `;
    }

    cinemaModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCinema() {
    const cinemaModal = document.getElementById('uaeCinemaModal');
    const cinemaDialog = cinemaModal ? cinemaModal.querySelector('.uae-cinema-dialog') : null;
    const cinemaPlayerWrap = document.getElementById('uaeCinemaPlayerWrap');
    if (!cinemaModal || !cinemaPlayerWrap) return;
    cinemaModal.classList.remove('active');
    cinemaPlayerWrap.innerHTML = '';
    if (cinemaDialog) {
        cinemaDialog.classList.remove('is-horizontal');
        cinemaDialog.classList.remove('is-image-mode');
    }

    // Only restore body scroll if category modal is not open
    const catModal = document.getElementById('categoryModal');
    if (!catModal || !catModal.classList.contains('active')) {
        document.body.style.overflow = '';
    }
}


/* Render All 8 Creators Stacked in Creators Hub */
function renderCreatorsSection() {
    const container = document.getElementById('creatorsStackedContainer');
    if (!container) return;

    const isEn = currentLang === 'en';
    const watchDirectLabel = isEn ? 'Watch on YouTube' : 'مشاهدة مباشرة على YouTube';
    const playTip = isEn ? 'Play in Cinema Lightbox' : 'تشغيل في المشغل السينمائي';
    const philosophyHeading = isEn ? 'Signature Editing Style & Philosophy' : 'فلسفة وستايل المونتاج الخاص';

    container.innerHTML = creatorsData.map(creator => {
        const creatorName = isEn && creator.nameEn ? creator.nameEn : (creator.nameAr || creator.name);
        const creatorSub = isEn && creator.subtitleEn ? creator.subtitleEn : (creator.subtitleAr || creator.subtitle);
        const creatorPhil = isEn && creator.philosophyEn ? creator.philosophyEn : (creator.philosophyAr || creator.philosophy);

        const socialButtonsHtml = creator.socials && creator.socials.length > 0 ? `
            <div class="creator-social-links">
                ${creator.socials.map(s => {
                    let iconSvg = '';
                    let btnClass = '';
                    if (s.type === 'tiktok') {
                        btnClass = 'btn-tiktok';
                        iconSvg = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.53.02C13.84 0 15.14 0 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>';
                    } else if (s.type === 'instagram') {
                        btnClass = 'btn-instagram';
                        iconSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
                    } else if (s.type === 'youtube') {
                        btnClass = 'btn-youtube';
                        iconSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>';
                    }
                    const sLabel = isEn ? (s.type === 'tiktok' ? 'TikTok' : s.type === 'instagram' ? 'Instagram' : s.type === 'youtube' ? 'YouTube' : s.label) : s.label;
                    return `
                        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="creator-social-btn ${btnClass}">
                            ${iconSvg}
                            <span>${sLabel}</span>
                        </a>
                    `;
                }).join('')}
            </div>
        ` : `
            <div class="creator-social-links">
                <span class="creator-social-btn" style="border-color: rgba(56,189,248,0.3); color: #38bdf8;">
                    <span>${isEn ? '✨ Selected Works & Brand Collabs' : '✨ نماذج لأبرز العملاء والشركات'}</span>
                </span>
            </div>
        `;

        const videosCardsHtml = creator.videos.map(v => {
            const vTitle = isEn && v.titleEn ? v.titleEn : (v.titleAr || v.title);
            return `
            <div class="uae-video-card" data-vid="${v.id}" data-title="${vTitle}">
                <img class="uae-video-thumb" src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${v.id}/hqdefault.jpg'" alt="${vTitle}" loading="lazy">
                <div class="uae-play-overlay">
                    <div class="uae-play-btn" title="${playTip}">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>
                <div class="uae-video-card-actions">
                    <span class="uae-video-tag">${vTitle}</span>
                    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="uae-direct-link-btn" onclick="event.stopPropagation()">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        <span>${watchDirectLabel}</span> ↗
                    </a>
                </div>
            </div>
        `;
        }).join('');

        return `
            <div class="creator-stacked-block reveal" id="creator-${creator.id}">
                <div class="creator-block-header">
                    <div class="creator-block-meta">
                        <div class="creator-block-icon">
                            <img class="creator-avatar-img" src="${creator.avatar}" alt="${creatorName}" onerror="this.onerror=null;this.src='${creator.fallbackAvatar || 'images and videos/profile.jpg'}'">
                        </div>
                        <div class="creator-block-title-wrap">
                            <h3>${creatorName}</h3>
                            <p>${creatorSub}</p>
                        </div>
                    </div>
                    ${socialButtonsHtml}
                </div>

                <!-- Philosophy & Style Card -->
                <div class="creator-philosophy-card">
                    <div class="creator-philosophy-header">
                        <span class="pulse-dot-green"></span>
                        <span>${philosophyHeading}</span>
                    </div>
                    <p>${creatorPhil}</p>
                </div>

                <!-- Video Showcase Grid -->
                <div class="uae-videos-section" style="margin-top: 1rem;">
                    <div class="uae-triplets-grid">
                        ${videosCardsHtml}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Wire clicks to open cinema
    container.querySelectorAll('.uae-video-card').forEach(card => {
        card.addEventListener('click', () => {
            const vid = card.getAttribute('data-vid');
            const title = card.getAttribute('data-title');
            if (vid) {
                openCinema(vid, title);
            }
        });
    });
}

/* Sticky Anchor Navigation Bar Behavior & Left/Right Navigation Arrows */
function initStickyNavArrows() {
    document.querySelectorAll('.sticky-nav-arrow').forEach(btn => {
        btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            const targetId = btn.getAttribute('data-nav-target');
            const navEl = document.getElementById(targetId);
            if (!navEl) return;
            const isLeft = btn.classList.contains('sticky-nav-left');
            const scrollDistance = 180;
            navEl.scrollBy({
                left: isLeft ? -scrollDistance : scrollDistance,
                behavior: 'smooth'
            });
        };
    });
}

function initCreatorsAnchorNav() {
    initStickyNavArrows();
    const pills = document.querySelectorAll('.creator-anchor-pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const targetId = pill.getAttribute('data-target');
            if (!targetId) return;

            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                pills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');

                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Update active pill on scroll
    window.addEventListener('scroll', () => {
        const blocks = document.querySelectorAll('.creator-stacked-block');
        let currentActiveId = '';
        blocks.forEach(block => {
            const rect = block.getBoundingClientRect();
            if (rect.top <= 240 && rect.bottom >= 200) {
                currentActiveId = block.id;
            }
        });

        if (currentActiveId) {
            pills.forEach(pill => {
                pill.classList.toggle('active', pill.getAttribute('data-target') === currentActiveId);
            });
        }
    }, { passive: true });
}

/* Render Creators inside Category Modal (Stacked Creators Hub) */
function renderCreatorsModalSection() {
    const container = document.getElementById('modalCreatorsStackedContainer') || document.getElementById('creatorsStackedContainer');
    const anchorNav = document.getElementById('modalCreatorsAnchorNav');
    if (!container) return;

    const isEn = currentLang === 'en';
    const watchDirectLabel = isEn ? 'Watch on YouTube' : 'مشاهدة مباشرة على YouTube';
    const playTip = isEn ? 'Play in Cinema Lightbox' : 'تشغيل في المشغل السينمائي';
    const philosophyHeading = isEn ? 'Signature Editing Style & Philosophy' : 'فلسفة وستايل المونتاج الخاص';

    if (anchorNav) {
        anchorNav.innerHTML = creatorsData.map((c, i) => {
            const creatorName = isEn && c.nameEn ? c.nameEn : (c.nameAr || c.name);
            return `
            <button class="creator-anchor-pill ${i === 0 ? 'active' : ''}" data-target="modal-creator-${c.id}" type="button" title="${creatorName}">
                <img class="pill-avatar-img" src="${c.avatar}" alt="${creatorName}" onerror="this.onerror=null;this.src='${c.fallbackAvatar || 'images and videos/profile.jpg'}'">
                <span>${creatorName.split(' ')[0]}</span>
            </button>
        `;
        }).join('');

        let isProgrammaticScroll = false;
        let programmaticTimer = null;

        anchorNav.querySelectorAll('.creator-anchor-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = pill.getAttribute('data-target');
                const targetEl = document.getElementById(targetId);
                const scrollBody = document.getElementById('modalScrollBody');
                if (targetEl && scrollBody) {
                    isProgrammaticScroll = true;
                    anchorNav.querySelectorAll('.creator-anchor-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');

                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    clearTimeout(programmaticTimer);
                    programmaticTimer = setTimeout(() => {
                        isProgrammaticScroll = false;
                    }, 800);
                }
            });
        });

        // Auto-update active pill on scroll (Scrollspy)
        const scrollBody = document.getElementById('modalScrollBody');
        if (scrollBody && !scrollBody._creatorsSpyBound) {
            scrollBody._creatorsSpyBound = true;

            const onModalScroll = () => {
                if (isProgrammaticScroll) return;

                const creatorsContent = document.getElementById('modalCreatorsContent');
                if (!creatorsContent || creatorsContent.style.display === 'none') return;

                const blocks = Array.from(container.querySelectorAll('.creator-stacked-block'));
                if (blocks.length === 0) return;

                const scrollRect = scrollBody.getBoundingClientRect();
                const triggerPoint = scrollRect.top + Math.min(260, scrollRect.height * 0.4);

                let currentId = blocks[0].id;

                const isBottom = (scrollBody.scrollHeight - scrollBody.scrollTop - scrollBody.clientHeight) < 60;
                if (isBottom) {
                    currentId = blocks[blocks.length - 1].id;
                } else {
                    for (let i = 0; i < blocks.length; i++) {
                        const bRect = blocks[i].getBoundingClientRect();
                        if (bRect.top <= triggerPoint) {
                            currentId = blocks[i].id;
                        }
                    }
                }

                const pills = anchorNav.querySelectorAll('.creator-anchor-pill');
                let newlyActive = null;
                pills.forEach(p => {
                    if (p.getAttribute('data-target') === currentId) {
                        if (!p.classList.contains('active')) {
                            p.classList.add('active');
                        }
                        newlyActive = p;
                    } else {
                        p.classList.remove('active');
                    }
                });

                if (newlyActive) {
                    const navRect = anchorNav.getBoundingClientRect();
                    const pillRect = newlyActive.getBoundingClientRect();
                    if (pillRect.left < navRect.left || pillRect.right > navRect.right) {
                        newlyActive.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    }
                }
            };

            scrollBody.addEventListener('scroll', onModalScroll, { passive: true });
        }
    }

    container.innerHTML = creatorsData.map(creator => {
        const creatorName = isEn && creator.nameEn ? creator.nameEn : (creator.nameAr || creator.name);
        const creatorSub = isEn && creator.subtitleEn ? creator.subtitleEn : (creator.subtitleAr || creator.subtitle);
        const creatorPhil = isEn && creator.philosophyEn ? creator.philosophyEn : (creator.philosophyAr || creator.philosophy);

        const socialButtonsHtml = creator.socials && creator.socials.length > 0 ? `
            <div class="creator-social-links">
                ${creator.socials.map(s => {
                    let iconSvg = '';
                    let btnClass = '';
                    if (s.type === 'tiktok') {
                        btnClass = 'btn-tiktok';
                        iconSvg = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12.53.02C13.84 0 15.14 0 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>';
                    } else if (s.type === 'instagram') {
                        btnClass = 'btn-instagram';
                        iconSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
                    } else if (s.type === 'youtube') {
                        btnClass = 'btn-youtube';
                        iconSvg = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>';
                    }
                    const sLabel = isEn ? (s.type === 'tiktok' ? 'TikTok' : s.type === 'instagram' ? 'Instagram' : s.type === 'youtube' ? 'YouTube' : s.label) : s.label;
                    return `
                        <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="creator-social-btn ${btnClass}">
                            ${iconSvg}
                            <span>${sLabel}</span>
                        </a>
                    `;
                }).join('')}
            </div>
        ` : '';

        const videosCardsHtml = creator.videos.map(v => {
            const vTitle = isEn && v.titleEn ? v.titleEn : (v.titleAr || v.title);
            return `
            <div class="uae-video-card" data-vid="${v.id}" data-title="${vTitle}">
                <img class="uae-video-thumb" src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${v.id}/hqdefault.jpg'" alt="${vTitle}" loading="lazy">
                <div class="uae-play-overlay">
                    <div class="uae-play-btn" title="${playTip}">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>
                <div class="uae-video-card-actions">
                    <span class="uae-video-tag">${vTitle}</span>
                    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="uae-direct-link-btn" onclick="event.stopPropagation()">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        <span>${watchDirectLabel}</span> ↗
                    </a>
                </div>
            </div>
        `;
        }).join('');

        return `
            <div class="creator-stacked-block" id="modal-creator-${creator.id}">
                <div class="creator-block-header">
                    <div class="creator-block-meta">
                        <div class="creator-block-icon">
                            <img class="creator-avatar-img" src="${creator.avatar}" alt="${creatorName}" onerror="this.onerror=null;this.src='${creator.fallbackAvatar || 'images and videos/profile.jpg'}'">
                        </div>
                        <div class="creator-block-title-wrap">
                            <h3>${creatorName}</h3>
                            <p>${creatorSub}</p>
                        </div>
                    </div>
                    ${socialButtonsHtml}
                </div>

                <div class="creator-philosophy-card">
                    <div class="creator-philosophy-header">
                        <span class="pulse-dot-green"></span>
                        <span>${philosophyHeading}</span>
                    </div>
                    <p>${creatorPhil}</p>
                </div>

                <div class="uae-videos-section" style="margin-top: 1rem;">
                    <div class="uae-triplets-grid">
                        ${videosCardsHtml}
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.querySelectorAll('.uae-video-card').forEach(card => {
        card.addEventListener('click', () => {
            const vid = card.getAttribute('data-vid');
            const title = card.getAttribute('data-title');
            if (vid) openCinema(vid, title);
        });
    });
}

/* Branded Ads Grid Rendering */
function renderBrandedAdsGrid() {
    const grid = document.getElementById('brandedAdsGrid');
    if (!grid) return;

    const isEn = currentLang === 'en';

    grid.innerHTML = brandedAdsData.map((item, idx) => {
        let platformLabel = 'Instagram 📸';
        let platformClass = 'platform-instagram';
        if (item.platform === 'tiktok') {
            platformLabel = 'TikTok 🎵';
            platformClass = 'platform-tiktok';
        } else if (item.platform === 'youtube') {
            platformLabel = 'YouTube Shorts 🎬';
            platformClass = 'platform-youtube';
        }

        const secondaryLogoHtml = item.logoSecondary ? `
            <div class="brand-logo-img-wrapper" title="${item.brand}">
                <img src="${item.logoSecondary}" alt="${item.brand}" class="brand-card-logo-img">
            </div>
        ` : '';

        const cardTitle = isEn && item.titleEn ? item.titleEn : (item.titleAr || item.title);
        const cardDesc = isEn && item.descEn ? item.descEn : (item.descAr || item.desc);
        const miniLabel = isEn ? 'Mini Window' : 'نافذة مصغرة';
        const openOrigLabel = isEn ? 'Open Original' : 'فتح الرابط الأصلي';
        const playTip = isEn ? 'Play in Mini Lightbox' : 'تشغيل في نافذة مصغرة';

        return `
            <div class="branded-ad-card" data-idx="${idx}">
                <div class="branded-ad-topbar">
                    <div class="brand-logos-container">
                        <div class="brand-logo-img-wrapper" title="${item.brand}">
                            <img src="${item.logo}" alt="${item.brand}" class="brand-card-logo-img">
                        </div>
                        ${secondaryLogoHtml}
                    </div>
                    <span class="brand-ad-platform-badge ${platformClass}">${platformLabel}</span>
                </div>

                <div class="branded-ad-preview-wrap">
                    <img src="${item.thumb}" alt="${cardTitle}" class="branded-ad-thumb-img" onerror="this.onerror=null;this.src='images and videos/bento-art-brands.jpg'" loading="lazy">
                    <div class="uae-play-overlay">
                        <div class="uae-play-btn" title="${playTip}">
                            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                        </div>
                    </div>
                    <div class="branded-thumb-bottom-gradient"></div>
                </div>

                <div class="branded-ad-info">
                    <h4 class="branded-ad-title">${cardTitle}</h4>
                    <p class="branded-ad-desc">${cardDesc}</p>
                    <div class="branded-ad-actions">
                        <button class="branded-mini-window-btn" data-idx="${idx}" type="button">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                            <span>${miniLabel}</span>
                        </button>
                        <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="branded-external-link" onclick="event.stopPropagation()">
                            <span>${openOrigLabel}</span> ↗
                        </a>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    grid.querySelectorAll('.branded-ad-card').forEach(card => {
        card.addEventListener('click', () => {
            const idx = parseInt(card.getAttribute('data-idx'), 10);
            const item = brandedAdsData[idx];
            if (!item) return;
            const vid = item.youtubeId || (item.url.match(/video\/(\d+)/) ? item.url.match(/video\/(\d+)/)[1] : '');
            openCinema(vid, item.title, item.platform, item.url);
        });
    });
}

/* Doctors Playlists Section Rendering */
/* Doctors Stacked Section Rendering with Real Playlists & Vertical 9:16 Video Cards */
function renderDoctorsPlaylistsSection() {
    const container = document.getElementById('doctorsStackedContainer');
    if (!container) return;

    const isEn = currentLang === 'en';

    function getCleanDocTitle(d, isEnglish) {
        if (d.isHighlighted) {
            return isEnglish ? (d.nameEn || "Highlighted Projects") : (d.nameAr || d.name || "المشاريع الطبية المميزة");
        }
        if (isEnglish && d.nameEn) return d.nameEn;
        if (!isEnglish && d.nameAr) return d.nameAr;
        if (d.name && d.name.includes(' | ')) {
            const parts = d.name.split(' | ');
            const isFirstArabic = /[\u0600-\u06FF]/.test(parts[0]);
            if (isEnglish) {
                return isFirstArabic ? (parts[1] || parts[0]) : parts[0];
            } else {
                return isFirstArabic ? parts[0] : (parts[1] || parts[0]);
            }
        }
        return d.name;
    }

    const anchorNav = document.getElementById('modalDoctorsAnchorNav');
    if (anchorNav) {
        anchorNav.innerHTML = doctorsPlaylistsData.map((d, i) => {
            const docName = getCleanDocTitle(d, isEn);
            const shortName = d.isHighlighted ? (isEn ? "Featured" : "المميزة") : docName;
            return `
                <button class="creator-anchor-pill ${i === 0 ? 'active' : ''}" data-target="doc-block-${d.id}" type="button" title="${docName}">
                    <span style="font-size: 1.15rem; line-height: 1; margin-left: 5px;">${d.icon}</span>
                    <span>${shortName}</span>
                </button>
            `;
        }).join('');

        let isDocScroll = false;
        let docTimer = null;

        anchorNav.querySelectorAll('.creator-anchor-pill').forEach(pill => {
            pill.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = pill.getAttribute('data-target');
                const targetEl = document.getElementById(targetId);
                const scrollBody = document.getElementById('modalScrollBody');
                if (targetEl && scrollBody) {
                    isDocScroll = true;
                    anchorNav.querySelectorAll('.creator-anchor-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');

                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    clearTimeout(docTimer);
                    docTimer = setTimeout(() => {
                        isDocScroll = false;
                    }, 800);
                }
            });
        });

        const scrollBody = document.getElementById('modalScrollBody');
        if (scrollBody && !scrollBody._docSpyBound) {
            scrollBody._docSpyBound = true;
            scrollBody.addEventListener('scroll', () => {
                if (isDocScroll) return;
                const doctorsContent = document.getElementById('modalDoctorsContent');
                if (!doctorsContent || doctorsContent.style.display === 'none') return;

                const blocks = Array.from(container.querySelectorAll('.doctor-stacked-block'));
                if (blocks.length === 0) return;

                const scrollRect = scrollBody.getBoundingClientRect();
                const triggerPoint = scrollRect.top + Math.min(260, scrollRect.height * 0.35);

                let currentId = blocks[0].id;
                for (let i = 0; i < blocks.length; i++) {
                    const bRect = blocks[i].getBoundingClientRect();
                    if (bRect.top <= triggerPoint) {
                        currentId = blocks[i].id;
                    }
                }

                anchorNav.querySelectorAll('.creator-anchor-pill').forEach(p => {
                    p.classList.toggle('active', p.getAttribute('data-target') === currentId);
                });
            }, { passive: true });
        }
    }
    container.innerHTML = doctorsPlaylistsData.map(doc => {
        const highlightClass = doc.isHighlighted ? 'is-highlighted' : '';
        const docName = getCleanDocTitle(doc, isEn);
        const docSub = isEn && doc.subtitleEn ? doc.subtitleEn : (doc.subtitleAr || doc.subtitle);
        const docDesc = isEn && doc.descEn ? doc.descEn : (doc.descAr || doc.desc);
        const watchLabel = isEn ? 'Watch on YouTube' : 'مشاهدة على YouTube';
        const playTip = isEn ? 'Play in Cinema Lightbox' : 'تشغيل في المشغل السينمائي';
        const reelsText = `${doc.videos.length} ${isEn ? 'Reels' : 'فيديوهات ريلز'}`;
        const playlistBtnText = `${isEn ? 'Open Full Playlist' : 'قائمة التشغيل كاملة'} (${doc.videos.length} ${isEn ? 'videos' : 'فيديو'})`;

        const badgeHtml = doc.isHighlighted ? `
            <div class="doctor-badge-wrap">
                <span class="doctor-gold-badge">⭐ ${isEn ? 'Highlighted Projects • Most In-Demand' : 'المشاريع المميزة • الأكثر طلباً'}</span>
            </div>
        ` : '';

        const videosHtml = doc.videos.map(v => {
            const vTitle = isEn && v.titleEn ? v.titleEn : (v.titleAr || v.title);
            return `
            <div class="doctor-video-card" data-vid="${v.id}" data-title="${vTitle}">
                <img class="doctor-video-thumb" src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${v.id}/hqdefault.jpg'" alt="${vTitle}" loading="lazy">
                <div class="uae-play-overlay">
                    <div class="uae-play-btn" title="${playTip}">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>
                <div class="doctor-video-actions">
                    <span class="doctor-video-tag" title="${vTitle}">${vTitle}</span>
                    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="doctor-direct-link-btn" onclick="event.stopPropagation()">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        <span>${watchLabel}</span> ↗
                    </a>
                </div>
            </div>
        `;
        }).join('');

        return `
            <div class="doctor-stacked-block ${highlightClass}" id="doc-block-${doc.id}">
                ${badgeHtml}
                <div class="doctor-block-header">
                    <div class="doctor-block-meta">
                        <div class="doctor-avatar-circle">
                            <span>${doc.icon}</span>
                        </div>
                        <div class="doctor-block-title-wrap">
                            <h3>${docName}</h3>
                            <p>${docSub} • <span class="doc-video-count">${reelsText}</span></p>
                        </div>
                    </div>
                    <a href="${doc.playlistUrl}" target="_blank" rel="noopener noreferrer" class="doctor-playlist-btn">
                        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><path d="M19 9H2V7h17v2zm0-4H2V3h17v2zm-7 8H2v-2h10v2zm5-2v6l5-3-5-3z"/></svg>
                        <span>${playlistBtnText}</span> ↗
                    </a>
                </div>

                <div class="doctor-desc-box">
                    <p style="margin: 0;">${docDesc}</p>
                </div>

                <div class="doctor-videos-grid">
                    ${videosHtml}
                </div>
            </div>
        `;
    }).join('');

    // Wire clicks to open in vertical cinema lightbox
    container.querySelectorAll('.doctor-video-card').forEach(card => {
        card.addEventListener('click', () => {
            const vid = card.getAttribute('data-vid');
            const title = card.getAttribute('data-title');
            if (vid) {
                openCinema(vid, title, 'youtube', `https://www.youtube.com/watch?v=${vid}`);
            }
        });
    });
}

/* Category Modals (UAE, Media-Post, Branded-Ads, Doctors, and Standard) */
/* ========================================================
   SMOOTH 60FPS LIVING COSMIC BACKGROUND SCROLL ENGINE (REFERENCE POSTER THEME)
   ======================================================== */
function initCosmicBackgroundScrollAnimation() {
    // Phones / tablets: static background. Parallax on touch scrolling is the
    // main source of jank, and the effect is barely visible on a small screen.
    if (PERF.low) return;

    let ticking = false;
    let maxScroll = 1;

    // Query once (previously re-queried on every scroll frame)
    const posterBg = document.querySelector('.ambient-reference-poster');
    const speedLines = document.querySelector('.ambient-speed-lines');
    const dotsTL = document.querySelector('.dots-top-left');
    const dotsBR = document.querySelector('.dots-bottom-right');

    function measure() {
        maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }
    measure();
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure);

    function updateScrollVars() {
        const scrollY = window.scrollY || window.pageYOffset || 0;
        const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

        // Transforms are written directly on the few moving layers instead of a
        // root CSS variable (which forced a style recalc of the whole page each frame).
        if (dotsTL) dotsTL.style.transform = `translate3d(${scrollY * 0.04}px, ${scrollY * 0.08}px, 0)`;
        if (dotsBR) dotsBR.style.transform = `translate3d(${scrollY * -0.04}px, ${scrollY * -0.08}px, 0)`;

        if (posterBg) {
            posterBg.style.transform = `translate3d(${-scrollY * 0.02}px, ${scrollY * 0.08}px, 0) scale(${1 + progress * 0.03})`;
            posterBg.style.opacity = `${0.18 + Math.sin(progress * Math.PI) * 0.06}`;
        }
        if (speedLines) {
            speedLines.style.transform = `translate3d(${scrollY * 0.08}px, ${scrollY * 0.22}px, 0)`;
        }
        // (Aurora ribbons, streaks and orbs are driven by their own CSS keyframe
        // animations, which always override an inline transform — writing them
        // here every frame was wasted work, so it was removed.)

        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(updateScrollVars);
            ticking = true;
        }
    }, { passive: true });

    // Initial update
    updateScrollVars();
}

function initCategoryModals() {
    const modal = document.getElementById('categoryModal');
    const dialog = document.getElementById('categoryModalDialog');
    const closeBtn = document.getElementById('categoryModalClose');
    const backdrop = document.getElementById('categoryModalBackdrop');
    const expandBtn = document.getElementById('categoryModalExpand');
    const backBtn = document.getElementById('categoryModalBack');
    const backFooterBtn = document.getElementById('modalBackFooterBtn');
    const scrollTopBtn = document.getElementById('categoryModalScrollTop');
    const scrollBody = document.getElementById('modalScrollBody');

    const standardContent = document.getElementById('modalStandardContent');
    const uaeContent = document.getElementById('modalUAEContent');
    const mediaPostContent = document.getElementById('modalMediaPostContent');
    const brandedContent = document.getElementById('modalBrandedContent');
    const doctorsContent = document.getElementById('modalDoctorsContent');
    const creatorsContent = document.getElementById('modalCreatorsContent');
    const shortFilmContent = document.getElementById('modalShortFilmContent');
    const uaeVideosGrid = document.getElementById('uaeVideosGrid');
    const mediaPostVideosGrid = document.getElementById('mediaPostVideosGrid');
    const mediapostFeaturedCard = document.getElementById('mediapostFeaturedCard');

    const modalBadge = document.getElementById('modalBadge');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const deliverablesList = document.getElementById('modalDeliverablesList');
    const partnersTags = document.getElementById('modalPartnersTags');
    const waBtn = document.getElementById('modalWhatsAppBtn');

    if (!modal) return;

    // Cinema lightbox listeners
    const cinemaBackdrop = document.getElementById('uaeCinemaBackdrop');
    const cinemaClose = document.getElementById('uaeCinemaClose');
    if (cinemaBackdrop) cinemaBackdrop.addEventListener('click', closeCinema);
    if (cinemaClose) cinemaClose.addEventListener('click', closeCinema);

    // Standalone Renderers for UAE and MediaPost Video Grids with Full Bilingual Support
    function renderUAEVideosSection() {
        const grid = document.getElementById('uaeVideosGrid');
        if (!grid) return;
        const isEn = currentLang === 'en';
        const watchDirectLabel = isEn ? 'Watch directly on YouTube' : 'مشاهدة مباشرة على YouTube';
        const playTip = isEn ? 'Play in Cinema Lightbox' : 'تشغيل في المشغل السينمائي';

        grid.innerHTML = uaeVideosData.map(v => {
            const vTitle = isEn && v.titleEn ? v.titleEn : (v.titleAr || v.title);
            return `
            <div class="uae-video-card" data-vid="${v.id}" data-title="${vTitle}">
                <img class="uae-video-thumb" src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${v.id}/hqdefault.jpg'" alt="${vTitle}" loading="lazy">
                <div class="uae-play-overlay">
                    <div class="uae-play-btn" title="${playTip}">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>
                <div class="uae-video-card-actions">
                    <span class="uae-video-tag">${vTitle}</span>
                    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="uae-direct-link-btn" onclick="event.stopPropagation()">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        <span>${watchDirectLabel}</span> ↗
                    </a>
                </div>
            </div>
        `;
        }).join('');

        grid.querySelectorAll('.uae-video-card').forEach(card => {
            card.addEventListener('click', () => {
                const vid = card.getAttribute('data-vid');
                const title = card.getAttribute('data-title');
                if (vid) openCinema(vid, title);
            });
        });
    }

    function renderMediaPostVideosSection() {
        const grid = document.getElementById('mediaPostVideosGrid');
        if (!grid) return;
        const isEn = currentLang === 'en';
        const watchDirectLabel = isEn ? 'Watch directly on YouTube' : 'مشاهدة مباشرة على YouTube';
        const playTip = isEn ? 'Play in Cinema Lightbox' : 'تشغيل في المشغل السينمائي';

        grid.innerHTML = mediaPostVideosData.map(v => {
            const vTitle = isEn && v.titleEn ? v.titleEn : (v.titleAr || v.title);
            return `
            <div class="uae-video-card" data-vid="${v.id}" data-title="${vTitle}">
                <img class="uae-video-thumb" src="https://img.youtube.com/vi/${v.id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${v.id}/hqdefault.jpg'" alt="${vTitle}" loading="lazy">
                <div class="uae-play-overlay">
                    <div class="uae-play-btn" title="${playTip}">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>
                <div class="uae-video-card-actions">
                    <span class="uae-video-tag">${vTitle}</span>
                    <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener noreferrer" class="uae-direct-link-btn" onclick="event.stopPropagation()">
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                        <span>${watchDirectLabel}</span> ↗
                    </a>
                </div>
            </div>
        `;
        }).join('');

        grid.querySelectorAll('.uae-video-card').forEach(card => {
            card.addEventListener('click', () => {
                const vid = card.getAttribute('data-vid');
                const title = card.getAttribute('data-title');
                if (vid) openCinema(vid, title);
            });
        });
    }

    window.renderUAEVideosSection = renderUAEVideosSection;
    window.renderMediaPostVideosSection = renderMediaPostVideosSection;

    // Initial render
    renderUAEVideosSection();
    renderMediaPostVideosSection();

    // Wire Featured Card (Ali & Magdy collab)
    if (mediapostFeaturedCard) {
        mediapostFeaturedCard.addEventListener('click', () => {
            const vid = mediapostFeaturedCard.getAttribute('data-vid');
            const title = mediapostFeaturedCard.getAttribute('data-title');
            if (vid) openCinema(vid, title);
        });
    }

    function openModal(catKey) {
        if (scrollTopBtn) scrollTopBtn.classList.remove('visible');
        setTimeout(initStickyNavArrows, 100);
        modal.setAttribute('data-active-cat', catKey);
        const data = categoryDetailsData[catKey];
        if (!data) return;

        const isAr = currentLang === 'ar';
        if (modalBadge) modalBadge.textContent = isAr ? data.badgeAr : data.badgeEn;
        if (modalTitle) modalTitle.textContent = isAr ? data.titleAr : data.titleEn;
        if (modalDesc) modalDesc.textContent = isAr ? data.descAr : data.descEn;

        // Always populate deliverables and partner tags so details are never lost
        if (deliverablesList && data.deliverablesAr) {
            const items = isAr ? data.deliverablesAr : data.deliverablesEn;
            deliverablesList.innerHTML = items.map(item => `<li><span class="check-icon">✓</span> ${item}</li>`).join('');
        }
        if (partnersTags && data.partners) {
            const pList = (isAr ? data.partners : (data.partnersEn || data.partners));
            partnersTags.innerHTML = pList.map(p => `<span class="partner-tag">${p}</span>`).join('');
        }

        const genericHeader = document.getElementById('modalGenericHeader');

        // Manage visibility per category
        if (catKey === 'short-film') {
            if (genericHeader) genericHeader.style.display = 'none';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'block';
            renderShortFilmsSection();
        } else if (catKey === 'uae-special') {
            if (genericHeader) genericHeader.style.display = 'none';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'block';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
            renderUAEVideosSection();
        } else if (catKey === 'media-post') {
            if (genericHeader) genericHeader.style.display = 'block';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'block';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
            renderMediaPostVideosSection();
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
        } else if (catKey === 'branded-ads') {
            if (genericHeader) genericHeader.style.display = 'block';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'block';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
            renderBrandedAdsGrid();
        } else if (catKey === 'doctors') {
            if (genericHeader) genericHeader.style.display = 'block';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'block';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
            renderDoctorsPlaylistsSection();
        } else if (catKey === 'creators' || catKey === 'top-creators') {
            if (genericHeader) genericHeader.style.display = 'none';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'block';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
            renderCreatorsModalSection();
        } else {
            if (genericHeader) genericHeader.style.display = 'block';
            if (standardContent) standardContent.style.display = 'none';
            if (uaeContent) uaeContent.style.display = 'none';
            if (mediaPostContent) mediaPostContent.style.display = 'none';
            if (brandedContent) brandedContent.style.display = 'none';
            if (doctorsContent) doctorsContent.style.display = 'none';
            if (creatorsContent) creatorsContent.style.display = 'none';
            if (shortFilmContent) shortFilmContent.style.display = 'none';
        }

        if (waBtn) {
            const rawMsg = isAr ? data.whatsappMsgAr : data.whatsappMsgEn;
            waBtn.href = `https://wa.me/201147003530?text=${encodeURIComponent(rawMsg)}`;
        }

        const scrollParam = (new URLSearchParams(window.location.search)).get('scroll');
        if (scrollBody) {
            scrollBody.scrollTop = scrollParam ? parseInt(scrollParam, 10) : 0;
            setTimeout(() => {
                scrollBody.dispatchEvent(new Event('scroll'));
            }, 300);
        }
        if (dialog) dialog.classList.remove('is-fullscreen');
        updateExpandButtonText(false);

        modal.classList.add('active');
        document.body.classList.add('v3-modal-open');
        renderModalDynamicThemeBg(catKey);
        updateModalOtherProjectsState(catKey);
        document.body.style.overflow = 'hidden';
    }

    function updateModalOtherProjectsState(activeCat) {
        let normalizedKey = activeCat;
        if (activeCat === 'creators') normalizedKey = 'top-creators';
        if (activeCat === 'cinema') normalizedKey = 'short-film';
        if (activeCat === 'uae') normalizedKey = 'uae-special';
        if (activeCat === 'commercials') normalizedKey = 'branded-ads';
        if (activeCat === 'post') normalizedKey = 'media-post';

        const isArLang = (typeof currentLang !== 'undefined' ? currentLang : 'ar') === 'ar';

        document.querySelectorAll('.other-project-card[data-switch-cat]').forEach(card => {
            const cardCat = card.getAttribute('data-switch-cat');
            const isCurrent = (cardCat === normalizedKey);

            card.classList.toggle('is-current', isCurrent);
            card.disabled = isCurrent;
            card.setAttribute('aria-disabled', isCurrent ? 'true' : 'false');

            const statusTag = card.querySelector('.op-status-tag');
            if (statusTag) {
                statusTag.style.display = isCurrent ? 'inline-block' : 'none';
                statusTag.textContent = isArLang ? 'القسم الحالي' : 'Current Section';
            }

            const actionLabel = card.querySelector('.op-action-label');
            if (actionLabel) {
                if (isCurrent) {
                    actionLabel.textContent = isArLang ? 'أنت تتصفح هذا التخصص الآن' : 'Currently Viewing';
                } else {
                    actionLabel.textContent = isArLang ? 'استعراض التخصص' : 'Explore Category';
                }
            }
        });
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.classList.remove('v3-modal-open');
        document.body.style.overflow = '';
        if (dialog) dialog.classList.remove('is-fullscreen');
        stopModalWavesAnimation();
    }

    function toggleFullscreen() {
        if (!dialog) return;
        const isFull = dialog.classList.toggle('is-fullscreen');
        updateExpandButtonText(isFull);
    }

    function updateExpandButtonText(isFull) {
        if (!expandBtn) return;
        const textSpan = expandBtn.querySelector('.expand-text');
        if (textSpan) {
            const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';
            textSpan.textContent = isFull ? (isEn ? 'Exit Fullscreen' : 'تصغير للنافذة') : (isEn ? 'Fullscreen' : 'فتح الصفحة كاملة');
        }
    }

    if (expandBtn) expandBtn.addEventListener('click', toggleFullscreen);
    if (backBtn) backBtn.addEventListener('click', closeModal);
    if (backFooterBtn) backFooterBtn.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);

    const jumpTermsBtn = document.getElementById('modalJumpTermsBtn');
    if (jumpTermsBtn) {
        jumpTermsBtn.addEventListener('click', () => {
            closeModal();
            if (typeof window.navigateTo === 'function') {
                window.navigateTo('terms');
            }
        });
    }

    document.querySelectorAll('.other-project-card[data-switch-cat]').forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            if (card.disabled || card.classList.contains('is-current')) return;
            const targetCat = card.getAttribute('data-switch-cat');
            if (targetCat) {
                openModal(targetCat);
                if (scrollBody) scrollBody.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

        if (scrollTopBtn && scrollBody) {
        scrollTopBtn.addEventListener('click', () => {
            scrollBody.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Modal Scroll-driven reactive background effect
    if (scrollBody && dialog) {
        let modalScrollTicking = false;
        scrollBody.addEventListener('scroll', () => {
            if (!modalScrollTicking) {
                window.requestAnimationFrame(() => {
                    const sTop = scrollBody.scrollTop;
                    if (scrollTopBtn) {
                        if (sTop > 280) {
                            scrollTopBtn.classList.add('visible');
                        } else {
                            scrollTopBtn.classList.remove('visible');
                        }
                    }
                    const sMax = Math.max(1, scrollBody.scrollHeight - scrollBody.clientHeight);
                    const mProg = Math.min(1, Math.max(0, sTop / sMax));
                    dialog.style.setProperty('--modal-scroll-y', `${sTop}px`);
                    dialog.style.setProperty('--modal-scroll-progress', mProg.toFixed(4));

                    const floatingItems = dialog.querySelectorAll('.theme-floating-item');
                    floatingItems.forEach((item, idx) => {
                        const speed = 0.05 + (idx % 3) * 0.04;
                        item.style.transform = `translate3d(0, ${-sTop * speed}px, 0)`;
                    });

                    modalScrollTicking = false;
                });
                modalScrollTicking = true;
            }
        }, { passive: true });
    }

    document.querySelectorAll('[data-category-modal]').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category-modal');
            openModal(cat);
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const cinemaModal = document.getElementById('uaeCinemaModal');
            if (cinemaModal && cinemaModal.classList.contains('active')) {
                closeCinema();
            } else if (modal && modal.classList.contains('active')) {
                closeModal();
            }
        }
    });
}
/* ========================================================
   COPY ACTIONS WITH TOOLTIPS
   ======================================================== */
function initCopyButtons() {
    const copyBtns = document.querySelectorAll('[data-copy-target]');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const textToCopy = btn.getAttribute('data-copy-target');
            if (!textToCopy) return;

            navigator.clipboard.writeText(textToCopy).then(() => {
                const originalText = btn.innerHTML;
                const feedbackText = currentLang === 'ar' ? 'تم النسخ ✓' : 'Copied ✓';
                btn.innerHTML = feedbackText;
                btn.style.borderColor = 'var(--accent-cyan-light)';

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.borderColor = '';
                }, 1800);
            });
        });
    });
}

/* ========================================================
   CUSTOM CURSOR
   ======================================================== */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    if (!cursor || !follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function renderFollower() {
        posX += (mouseX - posX) * 0.2;
        posY += (mouseY - posY) * 0.2;
        follower.style.transform = `translate(${posX}px, ${posY}px)`;
        requestAnimationFrame(renderFollower);
    }
    renderFollower();

    function bindHoverables() {
        const hoverables = document.querySelectorAll('a, button, .card, .chat-bubble, iframe, .stat-box, .about-avatar-card, .creator-tab-btn, .contact-card, .term-card');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });
    }
    bindHoverables();
}

/* ========================================================
   TESTIMONIALS INFINITE SMOOTH AUTO-SLIDER & DRAG
   ======================================================== */
/* --------------------------------------------------------
   v3 Infinite marquee engine (shared by logos + testimonials)
   - Moves the track with a GPU transform and sub-pixel float
     position instead of nudging scrollLeft by 0.85px a frame
     (scrollLeft gets rounded on phones -> stutter / stalls).
   - Drag / swipe with pointer events; vertical page scrolling
     keeps working on phones (touch-action: pan-y).
   - Pauses itself while off-screen or covered by an overlay.
   -------------------------------------------------------- */
function createAutoMarquee(container, track, opts = {}) {
    if (!container || !track) return null;
    const pxPerSecond = opts.speed || 50;
    const dragFactor = opts.dragFactor || 1;

    container.classList.add('v3-marquee');
    track.classList.add('v3-marquee-track');

    let pos = 0;               // current offset in px (track moves left by pos)
    let loopWidth = 0;         // width of one repeat cycle (half of the duplicated track)
    let speed = PERF.reducedMotion ? 0 : pxPerSecond;
    let targetSpeed = speed;
    let visible = true;
    let hovering = false;
    let dragging = false;
    let dragStartX = 0;
    let dragStartPos = 0;
    let moved = 0;
    let resumeTimer = null;
    let lastTs = 0;
    let rafId = null;

    function measure() {
        loopWidth = track.scrollWidth / 2;
        wrap();
        render();
    }
    function wrap() {
        if (loopWidth > 0) {
            pos = ((pos % loopWidth) + loopWidth) % loopWidth;
        }
    }
    function render() {
        track.style.transform = `translate3d(${-pos}px, 0, 0)`;
    }

    function frame(ts) {
        rafId = null;
        if (!visible) return;
        const dt = lastTs ? Math.min(64, ts - lastTs) / 1000 : 0;
        lastTs = ts;
        if (!dragging && !isPageCovered()) {
            speed += (targetSpeed - speed) * Math.min(1, dt * 4);
            if (Math.abs(speed) > 0.5) {
                pos += speed * dt;
                wrap();
                render();
            }
        }
        rafId = requestAnimationFrame(frame);
    }
    function start() {
        if (rafId === null && visible) {
            lastTs = 0;
            rafId = requestAnimationFrame(frame);
        }
    }

    function setPaused(paused) {
        targetSpeed = (paused || PERF.reducedMotion) ? 0 : pxPerSecond;
    }

    // Hover pause (desktop)
    container.addEventListener('mouseenter', () => { hovering = true; setPaused(true); });
    container.addEventListener('mouseleave', () => { hovering = false; if (!dragging) setPaused(false); });

    // Drag / swipe (mouse + touch)
    container.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        dragging = true;
        moved = 0;
        dragStartX = e.clientX;
        dragStartPos = pos;
        speed = 0;
        clearTimeout(resumeTimer);
        container.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - dragStartX;
        moved = Math.max(moved, Math.abs(dx));
        pos = dragStartPos - dx * dragFactor;
        wrap();
        render();
    }, { passive: true });
    const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        container.classList.remove('is-dragging');
        clearTimeout(resumeTimer);
        // Resume auto-scroll shortly after the finger lifts
        resumeTimer = setTimeout(() => { if (!hovering) setPaused(false); }, 1200);
        if (!hovering) setPaused(true);
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    window.addEventListener('blur', endDrag);
    document.addEventListener('mouseleave', endDrag);
    // Block click-through after a real drag (so dragging doesn't open links)
    container.addEventListener('click', (e) => {
        if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; }
    }, true);
    container.addEventListener('dragstart', (e) => e.preventDefault());

    // Optional step buttons
    const step = (dir) => {
        const startPos = pos;
        const dist = (opts.stepPx || 280) * dir;
        const t0 = performance.now();
        const dur = 420;
        setPaused(true);
        const anim = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            const ease = 1 - Math.pow(1 - p, 3);
            pos = startPos + dist * ease;
            wrap();
            render();
            if (p < 1) requestAnimationFrame(anim);
            else {
                clearTimeout(resumeTimer);
                resumeTimer = setTimeout(() => { if (!hovering) setPaused(false); }, 1500);
            }
        };
        requestAnimationFrame(anim);
    };
    if (opts.prevBtn) opts.prevBtn.addEventListener('click', () => step(-1));
    if (opts.nextBtn) opts.nextBtn.addEventListener('click', () => step(1));

    // Only animate while on screen
    if ('IntersectionObserver' in window) {
        new IntersectionObserver((entries) => {
            visible = entries[0].isIntersecting;
            if (visible) start();
        }, { rootMargin: '100px 0px' }).observe(container);
    }
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) start();
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(measure, 150);
    });
    // Images inside the track change its width once they load
    track.querySelectorAll('img').forEach(img => {
        if (!img.complete) img.addEventListener('load', measure, { once: true });
    });
    window.addEventListener('load', measure);

    measure();
    start();
    return { measure };
}

function initTestimonialsSlider() {
    if (window.USE_3D) return; // 3D experiment: the comments are a ring (3d/stage.js)
    createAutoMarquee(
        document.getElementById('testimonialsSlider'),
        document.getElementById('testimonialsTrack'),
        { speed: 48, dragFactor: 1.2 }
    );
}

/* ========================================================
   BRANDS MARQUEE AUTO-SLIDER & INFINITE SMOOTH SCROLL (LIKE TESTIMONIALS)
   ======================================================== */
function initBrandsSliderControls() {
    createAutoMarquee(
        document.getElementById('brandsMarqueeContainer'),
        document.getElementById('brandsTrack'),
        {
            speed: 45,
            dragFactor: 1.2,
            prevBtn: document.getElementById('brandsPrevBtn'),
            nextBtn: document.getElementById('brandsNextBtn')
        }
    );
}

/* ========================================================
   SCROLL REVEALS
   ======================================================== */
function observeReveals() {
    const activeSectionReveals = document.querySelectorAll('.page-section.active .reveal');
    activeSectionReveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 80) {
            el.classList.add('active');
        }
    });

    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // reveal once, then stop watching
            }
        });
    }, { threshold: 0.05 });

    reveals.forEach(reveal => {
        if (!reveal.classList.contains('active')) observer.observe(reveal);
    });
}

/* ========================================================
   LANGUAGE TRANSLATION
   ======================================================== */
function updateLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.title = dict.pageTitle;
    const mainWrap = document.querySelector('main') || document.querySelector('.container') || document.body;
    if (mainWrap) {
        mainWrap.classList.remove('lang-switch-anim');
        void mainWrap.offsetWidth;
        mainWrap.classList.add('lang-switch-anim');
        setTimeout(() => mainWrap.classList.remove('lang-switch-anim'), 500);
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
            if (dict[key].includes('<') || el.id === 'bioText' || el.classList.contains('rich-content')) {
                el.innerHTML = dict[key];
            } else {
                el.textContent = dict[key];
            }
        }
    });

    // Re-render all project grids & modals with updated language
    if (typeof renderCreatorsSection === 'function') renderCreatorsSection();
    if (typeof renderCreatorsModalSection === 'function') renderCreatorsModalSection();
    if (typeof renderBrandedAdsGrid === 'function') renderBrandedAdsGrid();
    if (typeof renderDoctorsPlaylistsSection === 'function') renderDoctorsPlaylistsSection();
    if (typeof renderUAEVideosSection === 'function') renderUAEVideosSection();
    if (typeof renderMediaPostVideosSection === 'function') renderMediaPostVideosSection();
    if (typeof renderShortFilmsSection === 'function') renderShortFilmsSection();

    // If category modal is active, refresh its dynamic contents
    const catModal = document.getElementById('categoryModal');
    if (catModal && catModal.classList.contains('active') && typeof window.openCategoryModalById === 'function') {
        const activeCat = catModal.getAttribute('data-active-cat') || 'doctors';
        window.openCategoryModalById(activeCat);
    }

    // Re-bind hoverables for newly rendered content
    const hoverables = document.querySelectorAll('a, button, .card, .chat-bubble, iframe, .stat-box, .about-avatar-card, .creator-tab-btn, .contact-card, .term-card');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    if (typeof window.updateNavIndicator === 'function') {
        setTimeout(window.updateNavIndicator, 60);
        setTimeout(window.updateNavIndicator, 300);
    }
}


let modalWavesAnimationId = null;

function stopModalWavesAnimation() {
    if (modalWavesAnimationId) {
        cancelAnimationFrame(modalWavesAnimationId);
        modalWavesAnimationId = null;
    }
}

function renderModalDynamicThemeBg(catKey) {
    const bgContainer = document.getElementById('modalThemeDynamicBg');
    if (!bgContainer) return;

    let canvas = document.getElementById('modalDynamicWavesCanvas');
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'modalDynamicWavesCanvas';
        canvas.className = 'modal-dynamic-waves-canvas';
        bgContainer.innerHTML = '';
        bgContainer.appendChild(canvas);
    }

    startModalWavesAnimation(canvas);
}

function startModalWavesAnimation(canvas) {
    stopModalWavesAnimation();
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    // Lite devices: 1x resolution, no shadow glow, ~30fps — the ribbons are soft anyway
    const lite = PERF.low;
    let skip = 0;

    function resize() {
        const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : null;
        const dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 2);
        width = rect && rect.width ? rect.width : window.innerWidth;
        height = rect && rect.height ? rect.height : window.innerHeight;
        canvas.width = Math.max(300, Math.floor(width * dpr));
        canvas.height = Math.max(300, Math.floor(height * dpr));
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.scale(dpr, dpr);
    }
    resize();

    let step = 0;

    // Luxurious Royal Purple & Violet Atmospheric Aurora ribbons (Radiant & Bright)
    const ribbons = [
        { baseAlpha: 0.16, glowAlpha: 0.35, width: 85, speed: 0.007, color1: '#7c3aed', color2: '#a855f7', offset: 0, amp: 42 },
        { baseAlpha: 0.18, glowAlpha: 0.38, width: 65, speed: 0.009, color1: '#9333ea', color2: '#c084fc', offset: 1.8, amp: 52 },
        { baseAlpha: 0.15, glowAlpha: 0.32, width: 50, speed: 0.006, color1: '#a855f7', color2: '#d946ef', offset: 3.2, amp: 58 },
        { baseAlpha: 0.14, glowAlpha: 0.28, width: 32, speed: 0.011, color1: '#c084fc', color2: '#e879f9', offset: 4.5, amp: 38 },
        { baseAlpha: 0.12, glowAlpha: 0.25, width: 110, speed: 0.005, color1: '#581c87', color2: '#7c3aed', offset: 2.4, amp: 70 }
    ];

    function draw() {
        const modal = document.getElementById('categoryModal');
        if (!modal || !modal.classList.contains('active')) {
            modalWavesAnimationId = null;
            return;
        }
        // Skip frames on lite devices, and entirely while scroll mode covers the modal
        if (document.body.classList.contains('v3-overlay-open') || (lite && (skip = (skip + 1) % 2) === 1)) {
            modalWavesAnimationId = requestAnimationFrame(draw);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        // Deep subtle atmospheric veil (Keeps background comfortably dim while moving ribbons pop)
        const bgGrad = ctx.createLinearGradient(width, 0, 0, height);
        bgGrad.addColorStop(0, 'rgba(32, 8, 59, 0.22)');
        bgGrad.addColorStop(0.5, 'rgba(21, 4, 38, 0.14)');
        bgGrad.addColorStop(1, 'rgba(13, 2, 23, 0.08)');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        step += 1;

        // Draw each flowing aurora wave ribbon
        ribbons.forEach((ribbon) => {
            ctx.save();
            ctx.beginPath();

            const t = step * ribbon.speed + ribbon.offset;
            const points = [];
            const numPoints = 12;

            for (let i = 0; i <= numPoints; i++) {
                const progress = i / numPoints;
                const startX = width * 1.05;
                const startY = -40;
                const endX = -width * 0.1;
                const endY = height * 0.95;

                const baseX = startX + (endX - startX) * progress;
                const baseY = startY + (endY - startY) * Math.pow(progress, 0.85);

                const waveOffset = Math.sin(progress * 4.5 + t) * ribbon.amp +
                                   Math.cos(progress * 2.8 - t * 0.8) * (ribbon.amp * 0.45);

                const px = baseX - waveOffset * 0.6;
                const py = baseY + waveOffset * 0.8;
                points.push({ x: px, y: py });
            }

            ctx.moveTo(points[0].x, points[0].y);
            for (let i = 1; i < points.length - 2; i++) {
                const xc = (points[i].x + points[i + 1].x) / 2;
                const yc = (points[i].y + points[i + 1].y) / 2;
                ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
            }
            ctx.quadraticCurveTo(
                points[points.length - 2].x,
                points[points.length - 2].y,
                points[points.length - 1].x,
                points[points.length - 1].y
            );

            const grad = ctx.createLinearGradient(width, 0, 0, height * 0.8);
            grad.addColorStop(0, ribbon.color2);
            grad.addColorStop(0.5, ribbon.color1);
            grad.addColorStop(1, 'rgba(88, 28, 135, 0)');

            ctx.strokeStyle = grad;
            ctx.lineWidth = ribbon.width;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.globalAlpha = ribbon.baseAlpha;
            ctx.shadowColor = ribbon.color1;
            ctx.shadowBlur = lite ? 0 : 24;
            ctx.stroke();

            ctx.lineWidth = Math.max(1.5, ribbon.width * 0.12);
            ctx.globalAlpha = ribbon.glowAlpha;
            ctx.shadowBlur = lite ? 0 : 15;
            ctx.shadowColor = '#f5d0fe';
            ctx.strokeStyle = '#f5d0fe';
            ctx.stroke();

            ctx.restore();
        });

        modalWavesAnimationId = requestAnimationFrame(draw);
    }

    modalWavesAnimationId = requestAnimationFrame(draw);

    if (!canvas._hasResizeListener) {
        window.addEventListener('resize', () => {
            if (modalWavesAnimationId) resize();
        });
        canvas._hasResizeListener = true;
    }
}

/* Render and wire Short Films & Documentaries Section */
function renderShortFilmsSection() {
    const container = document.getElementById('modalShortFilmContent');
    if (!container) return;

    // Wire sticky anchor navigation pills for films
    const anchorNav = document.getElementById('modalFilmsAnchorNav');
    const scrollBody = document.getElementById('modalScrollBody');
    if (anchorNav && scrollBody) {
        let isFilmScroll = false;
        let filmTimer = null;

        anchorNav.querySelectorAll('.creator-anchor-pill').forEach(pill => {
            pill.onclick = (e) => {
                e.preventDefault();
                const targetId = pill.getAttribute('data-target');
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    isFilmScroll = true;
                    anchorNav.querySelectorAll('.creator-anchor-pill').forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    clearTimeout(filmTimer);
                    filmTimer = setTimeout(() => {
                        isFilmScroll = false;
                    }, 800);
                }
            };
        });

        if (!scrollBody._filmSpyBound) {
            scrollBody._filmSpyBound = true;
            scrollBody.addEventListener('scroll', () => {
                if (isFilmScroll) return;
                const shortFilmContent = document.getElementById('modalShortFilmContent');
                if (!shortFilmContent || shortFilmContent.style.display === 'none') return;

                const cards = Array.from(shortFilmContent.querySelectorAll('.film-project-card'));
                if (cards.length === 0) return;

                const scrollRect = scrollBody.getBoundingClientRect();
                const triggerPoint = scrollRect.top + Math.min(260, scrollRect.height * 0.35);

                let currentId = cards[0].id;
                for (let i = 0; i < cards.length; i++) {
                    const bRect = cards[i].getBoundingClientRect();
                    if (bRect.top <= triggerPoint) {
                        currentId = cards[i].id;
                    }
                }

                anchorNav.querySelectorAll('.creator-anchor-pill').forEach(p => {
                    p.classList.toggle('active', p.getAttribute('data-target') === currentId);
                });
            }, { passive: true });
        }
    }

    // Attach click handlers to all video cards
    container.querySelectorAll('.film-video-card').forEach(card => {
        card.onclick = (e) => {
            const vid = card.getAttribute('data-film-vid');
            const type = card.getAttribute('data-film-type') || 'youtube';
            const url = card.getAttribute('data-film-url') || '';
            const title = card.getAttribute('data-film-title') || 'فيلم سينمائي';
            if (vid || url) {
                openCinema(vid, title, type, url);
            }
        };
    });

    // Attach click handlers to all behind-the-scenes gallery cards
    container.querySelectorAll('.film-bts-card').forEach(card => {
        card.onclick = (e) => {
            const imgSrc = card.getAttribute('data-img-src');
            const title = card.getAttribute('data-img-title') || 'كواليس العمل السينمائي';
            if (imgSrc) {
                openCinema(imgSrc, title, 'image', imgSrc);
            }
        };
    });
}

/* ========================================================
   TIKTOK-STYLE SCROLL MODE (AUTOPLAY VERTICAL REELS FEED)
======================================================== */
function initTikTokScrollMode() {
    const overlay = document.getElementById('tiktokScrollOverlay');
    const container = document.getElementById('tiktokSlidesContainer');
    const closeBtn = document.getElementById('tiktokCloseBtn');
    const muteBtn = document.getElementById('tiktokMuteBtn');
    const muteIcon = document.getElementById('tiktokMuteIcon');
    const catPills = document.getElementById('tiktokCatPills');
    const clientsBar = document.getElementById('tiktokClientsBar');
    const clientsScroll = document.getElementById('tiktokClientsScroll');
    const swipeHint = document.getElementById('tiktokSwipeHint');
    const modalScrollBtn = document.getElementById('categoryScrollModeBtn');

    if (!overlay || !container) return;

    let allVideos = [];
    let currentVideos = [];
    let activeIndex = 0;
    let isMuted = false;
    let observer = null;
    let hintTimeout = null;
    // v3: exactly ONE live player at a time
    let activeSlideEl = null;   // slide currently snapped into view
    let loadTimer = null;       // delayed player creation (skips slides you flick past)
    let isOpen = false;
    const PLAYER_LOAD_DELAY = 200; // ms a slide must stay in view before its video loads (skips fast flicks)

    // v3.2: Autoplay switch (remembered per visitor)
    const autoplayBtn = document.getElementById('tiktokAutoplayBtn');
    let autoplayOn = AutoplayPref.get();

    function renderAutoplayBtn() {
        overlay.classList.toggle('autoplay-off', !autoplayOn);
        if (autoplayBtn) {
            autoplayBtn.classList.toggle('is-off', !autoplayOn);
            autoplayBtn.setAttribute('aria-pressed', autoplayOn ? 'true' : 'false');
        }
    }
    renderAutoplayBtn();

    if (muteIcon) muteIcon.textContent = isMuted ? '🔇' : '🔊';

    // Collect all videos from existing data sets
    function collectAllVideos() {
        const list = [];
        const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';

        // 1. Creators
        if (typeof creatorsData !== 'undefined' && Array.isArray(creatorsData)) {
            creatorsData.forEach(c => {
                if (c.videos && Array.isArray(c.videos)) {
                    c.videos.forEach(v => {
                        list.push({
                            id: v.id,
                            creatorId: c.id,
                            platform: 'youtube',
                            url: `https://www.youtube.com/watch?v=${v.id}`,
                            titleAr: v.titleAr || v.title,
                            titleEn: v.titleEn || v.title,
                            creatorAr: c.nameAr || c.name,
                            creatorEn: c.nameEn || c.name,
                            creatorNameAr: c.nameAr || c.name,
                            creatorNameEn: c.nameEn || c.name,
                            avatar: c.avatar || 'images and videos/science-street.jpg',
                            thumb: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
                            hasImage: true,
                            badgeIcon: c.icon || '👑',
                            catKey: 'creators',
                            catNameAr: 'صناع المحتوى',
                            catNameEn: 'Top Creators'
                        });
                    });
                }
            });
        }

        // 2. Doctors (Use distinct medical emoji icons, no Science Street images)
        if (typeof doctorsPlaylistsData !== 'undefined' && Array.isArray(doctorsPlaylistsData)) {
            doctorsPlaylistsData.forEach(d => {
                const docName = (isEn && d.nameEn) ? d.nameEn : (d.nameAr || d.name);
                const shortName = d.isHighlighted ? (isEn ? "Featured" : "المميزة") : docName;
                if (d.videos && Array.isArray(d.videos)) {
                    d.videos.forEach(v => {
                        list.push({
                            id: v.id,
                            creatorId: d.id,
                            platform: 'youtube',
                            url: `https://www.youtube.com/watch?v=${v.id}`,
                            titleAr: v.titleAr || v.title,
                            titleEn: v.titleEn || v.title,
                            creatorAr: docName,
                            creatorEn: (d.nameEn || d.name),
                            creatorNameAr: shortName,
                            creatorNameEn: shortName,
                            avatar: '',
                            thumb: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
                            hasImage: false,
                            badgeIcon: d.icon || '🩺',
                            catKey: 'doctors',
                            catNameAr: 'الأطباء والمجال الطبي',
                            catNameEn: 'Doctors & Healthcare'
                        });
                    });
                }
            });
        }

        // 3. UAE Special
        if (typeof uaeVideosData !== 'undefined' && Array.isArray(uaeVideosData)) {
            uaeVideosData.forEach((v, vI) => {
                list.push({
                    id: v.id,
                    creatorId: 'uae',
                    platform: 'youtube',
                    url: `https://www.youtube.com/watch?v=${v.id}`,
                    titleAr: v.titleAr || v.title,
                    titleEn: v.titleEn || v.title,
                    creatorAr: 'مشروع الإمارات (دبي وأبوظبي)',
                    creatorEn: 'UAE Project (Dubai & Abu Dhabi)',
                    creatorNameAr: 'مشاريع الإمارات',
                    creatorNameEn: 'UAE Projects',
                    avatar: 'images and videos/uae-project.jpg',
                    thumb: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
                    hasImage: true,
                    badgeIcon: '🇦🇪',
                    catKey: 'uae',
                    catNameAr: 'الإمارات',
                    catNameEn: 'UAE Project'
                });
            });
        }

        // 4. Films & Documentaries (Palestine, Ctrl Z, egygab)
        // 4.1 Palestine Film
        list.push({
            id: 'Dem_K9JRi68',
            creatorId: 'palestine',
            platform: 'instagram',
            url: 'https://www.instagram.com/reel/Dem_K9JRi68/',
            titleAr: 'فيلم فلسطين | مقتطف شهر أكتوبر ونصر 1973',
            titleEn: 'Palestine Film | October War 1973 Excerpt',
            creatorAr: 'الفيلم المجهول لفلسطين',
            creatorEn: 'The Unknown Film of Palestine',
            creatorNameAr: 'فيلم فلسطين',
            creatorNameEn: 'Palestine Film',
            avatar: 'images and videos/palestine-oct-thumb.jpg',
            thumb: 'images and videos/palestine-oct-thumb.jpg',
            hasImage: true,
            badgeIcon: '🇵🇸',
            catKey: 'films',
            catNameAr: 'وثائقي تاريخي وسينمائي',
            catNameEn: 'Historical Cinema'
        });
        list.push({
            id: '1QEIApHA1cdHa_b9tn8B8WFUxorUYpmZH',
            creatorId: 'palestine',
            platform: 'drive',
            url: 'https://drive.google.com/open?id=1QEIApHA1cdHa_b9tn8B8WFUxorUYpmZH',
            titleAr: 'فيلم فلسطين | الفصل الثالث (النسخة غير النهائية)',
            titleEn: 'Palestine Film | Chapter 3 (Draft Cut)',
            creatorAr: 'الفيلم المجهول لفلسطين',
            creatorEn: 'The Unknown Film of Palestine',
            creatorNameAr: 'فيلم فلسطين',
            creatorNameEn: 'Palestine Film',
            avatar: 'images and videos/palestine-ch3-thumb.jpg',
            thumb: 'images and videos/palestine-ch3-thumb.jpg',
            hasImage: true,
            badgeIcon: '🇵🇸',
            catKey: 'films',
            catNameAr: 'وثائقي تاريخي وسينمائي',
            catNameEn: 'Historical Cinema'
        });

        // 4.2 Ctrl Z Short Film
        list.push({
            id: 'DUleSd4iCqY',
            creatorId: 'ctrlz',
            platform: 'instagram',
            url: 'https://www.instagram.com/reel/DUleSd4iCqY/',
            titleAr: 'فيلم قصير | Ctrl Z - What if Ctrl+Z work in real life',
            titleEn: 'Short Film | Ctrl Z - Real Life Undo',
            creatorAr: 'فيلم Ctrl Z',
            creatorEn: 'Ctrl Z Short Film',
            creatorNameAr: 'فيلم Ctrl Z',
            creatorNameEn: 'Ctrl Z Film',
            avatar: 'images and videos/ctrl-z-thumb.jpg',
            thumb: 'images and videos/ctrl-z-thumb.jpg',
            hasImage: true,
            badgeIcon: '⚡',
            catKey: 'films',
            catNameAr: 'أفلام سينمائية',
            catNameEn: 'Short Films'
        });

        // 4.3 egygab Documentary
        list.push({
            id: 'wfk7GyrL080',
            creatorId: 'egygab',
            platform: 'youtube',
            url: 'https://youtu.be/wfk7GyrL080',
            titleAr: 'مونتاج سينمائي وتوثيق مشاريع — <bdi>egygab</bdi>',
            titleEn: 'egygab — Cinematic Showcase',
            creatorAr: 'وثائقي egygab',
            creatorEn: 'egygab Documentary',
            creatorNameAr: 'وثائقي egygab',
            creatorNameEn: 'egygab Doc',
            avatar: 'images and videos/bento-art-films.jpg',
            thumb: 'https://img.youtube.com/vi/wfk7GyrL080/hqdefault.jpg',
            hasImage: true,
            badgeIcon: '🏛️',
            catKey: 'films',
            catNameAr: 'أفلام سينمائية',
            catNameEn: 'Short Films'
        });

        // 5. Media & Post-Production
        if (typeof mediaPostVideosData !== 'undefined' && Array.isArray(mediaPostVideosData)) {
            mediaPostVideosData.forEach((v, vI) => {
                list.push({
                    id: v.id,
                    creatorId: 'media',
                    platform: 'youtube',
                    url: `https://www.youtube.com/watch?v=${v.id}`,
                    titleAr: v.titleAr || v.title,
                    titleEn: v.titleEn || v.title,
                    creatorAr: 'ميديا وبوست برودكشن',
                    creatorEn: 'Media & Post-Production',
                    creatorNameAr: 'ميديا وبوست برودكشن',
                    creatorNameEn: 'Media & Post-Production',
                    avatar: 'images and videos/bento-art-media.jpg', // media-production.jpg doesn't exist in the repo
                    thumb: `https://img.youtube.com/vi/${v.id}/hqdefault.jpg`,
                    hasImage: true,
                    badgeIcon: '🎬',
                    catKey: 'media',
                    catNameAr: 'ميديا وبوست برودكشن',
                    catNameEn: 'Media & Post-Production'
                });
            });
        }

        // 6. Branded Commercials (YouTube / Instagram / TikTok)
        if (typeof brandedAdsData !== 'undefined' && Array.isArray(brandedAdsData)) {
            brandedAdsData.forEach((ad, aI) => {
                let platform = ad.platform || 'youtube';
                let id = ad.youtubeId || '';
                const url = ad.url || '';
                if (platform === 'instagram') {
                    const m = url.match(/instagram\.com\/(?:reel|p)\/([^/?#]+)/);
                    id = m ? m[1] : '';
                } else if (platform === 'tiktok') {
                    const m = url.match(/\/video\/(\d+)/);
                    id = m ? m[1] : '';
                } else if (!id) {
                    const m = url.match(/(?:shorts\/|v=|youtu\.be\/)([\w-]{6,})/);
                    id = m ? m[1] : '';
                }
                if (!id) return;
                list.push({
                    id,
                    creatorId: 'ad-' + (ad.brand || aI),
                    platform,
                    url,
                    titleAr: ad.titleAr || ad.title,
                    titleEn: ad.titleEn || ad.title,
                    creatorAr: ad.brand,
                    creatorEn: ad.brand,
                    creatorNameAr: ad.brand,
                    creatorNameEn: ad.brand,
                    avatar: ad.logo || '',
                    thumb: ad.thumb || '',
                    hasImage: !!ad.logo,
                    badgeIcon: '📢',
                    catKey: 'commercials',
                    catNameAr: 'إعلانات تجارية',
                    catNameEn: 'Commercials'
                });
            });
        }

        return list;
    }

    allVideos = collectAllVideos();

    function getFilteredVideos(catKey) {
        if (!catKey || catKey === 'all') return allVideos;
        return allVideos.filter(v => v.catKey === catKey);
    }

    function renderClientsBar(videos, activeCat) {
        if (!clientsBar || !clientsScroll) return;

        // In UAE Special, Media & Post-Production, and Branded Commercials:
        // There is no client/creator sticky bar originally, so hide it in Scroll Mode
        if (activeCat === 'uae' || activeCat === 'uae-special' || activeCat === 'media' || activeCat === 'media-post' || activeCat === 'commercials' || activeCat === 'branded-ads') {
            clientsBar.style.display = 'none';
            clientsScroll.innerHTML = '';
            return;
        }

        const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';
        const clientsMap = new Map();

        videos.forEach((v, vIdx) => {
            const cId = v.creatorId || v.creatorAr;
            if (!clientsMap.has(cId)) {
                clientsMap.set(cId, {
                    id: cId,
                    nameAr: v.creatorNameAr || v.creatorAr,
                    nameEn: v.creatorNameEn || v.creatorEn,
                    avatar: v.avatar,
                    hasImage: v.hasImage,
                    badgeIcon: v.badgeIcon,
                    firstSlideIndex: vIdx
                });
            }
        });

        const clientsList = Array.from(clientsMap.values());
        if (clientsList.length > 1) {
            clientsBar.style.display = 'block';
            clientsScroll.innerHTML = clientsList.map((client, i) => {
                const avatarContent = (client.hasImage && client.avatar) ?
                    `<img src="${client.avatar}" class="pill-avatar-img" alt="${client.nameAr}">` :
                    `<span class="pill-emoji-icon" style="font-size: 1.15rem; line-height: 1;">${client.badgeIcon || '🩺'}</span>`;

                return `
                    <button class="tiktok-client-pill ${i === 0 ? 'active' : ''}" data-client-id="${client.id}" data-target-index="${client.firstSlideIndex}" type="button">
                        <span class="pill-avatar-wrap">
                            ${avatarContent}
                        </span>
                        <span class="pill-name">${isEn ? client.nameEn : client.nameAr}</span>
                    </button>
                `;
            }).join('');

            clientsScroll.querySelectorAll('.tiktok-client-pill').forEach(pill => {
                pill.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const targetIdx = parseInt(pill.getAttribute('data-target-index'), 10);
                    const targetSlide = container.querySelector(`.tiktok-slide[data-index="${targetIdx}"]`);
                    if (targetSlide) {
                        // Jump straight there (a smooth scroll would fly past every slide in between)
                        container.scrollTo({ top: targetSlide.offsetTop, behavior: 'instant' });
                    }
                });
            });
        } else {
            clientsBar.style.display = 'none';
            clientsScroll.innerHTML = '';
        }
    }

    function renderSlides(videos, activeCat) {
        if (observer) {
            observer.disconnect();
            observer = null;
        }
        clearTimeout(loadTimer);
        activeSlideEl = null;
        activeIndex = 0;

        container.innerHTML = '';
        currentVideos = videos;

        if (videos.length === 0) {
            container.innerHTML = `
                <div class="tiktok-slide" style="color: #fff; text-align: center; font-size: 1.1rem;">
                    <p>لا توجد فيديوهات في هذا القسم حالياً.</p>
                </div>
            `;
            if (clientsBar) clientsBar.style.display = 'none';
            return;
        }

        renderClientsBar(videos, activeCat);

        const isEn = typeof currentLang !== 'undefined' && currentLang === 'en';
        const total = videos.length;

        videos.forEach((video, idx) => {
            const slide = document.createElement('div');
            slide.className = 'tiktok-slide';
            slide.setAttribute('data-index', idx);
            slide.setAttribute('data-vid', video.id);
            slide.setAttribute('data-cat', video.catKey);
            slide.setAttribute('data-platform', video.platform || 'youtube');
            slide.setAttribute('data-url', video.url || '');
            slide.setAttribute('data-creator-id', video.creatorId || video.creatorAr);

            const title = isEn && video.titleEn ? video.titleEn : (video.titleAr || video.title);
            const creator = isEn && video.creatorEn ? video.creatorEn : (video.creatorAr || video.creator);
            const catName = isEn && video.catNameEn ? video.catNameEn : (video.catNameAr || video.catName);
            const thumbUrl = video.thumb || (video.platform === 'youtube' ? `https://img.youtube.com/vi/${video.id}/hqdefault.jpg` : (video.avatar || 'images and videos/bento-art-films.jpg'));

            const railAvatar = (video.hasImage && video.avatar) ?
                `<img src="${video.avatar}" class="tiktok-rail-avatar" alt="${creator}">` :
                `<div class="tiktok-rail-avatar tiktok-emoji-avatar">${video.badgeIcon || '🩺'}</div>`;

            // Images are attached lazily (only for slides near the one on screen)
            slide.setAttribute('data-thumb', thumbUrl);
            const isYouTube = (video.platform || 'youtube') === 'youtube';

            slide.innerHTML = `
                <div class="tiktok-media-box">
                    <div class="tiktok-bg-blur"></div>
                    <div class="tiktok-thumb-cover">
                        <div class="tiktok-play-indicator">
                            <svg viewBox="0 0 24 24" width="34" height="34" fill="#fff"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                        </div>
                        <div class="tiktok-loading-ring" aria-hidden="true"></div>
                        <span class="tiktok-tap-hint">${isEn ? 'Tap to play' : 'اضغط للتشغيل'}</span>
                    </div>
                    <div class="tiktok-player-slot"></div>
                    <div class="tiktok-touch-layer" title="${isEn ? 'Tap to play / pause' : 'انقر لتشغيل / إيقاف الفيديو'}"></div>
                    <div class="tiktok-paused-badge" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>
                    </div>
                </div>

                <div class="tiktok-side-rail">
                    <div class="tiktok-rail-avatar-wrap" title="${creator}">
                        ${railAvatar}
                        <div class="tiktok-rail-badge">${video.badgeIcon || '⭐'}</div>
                    </div>
                    <button class="tiktok-rail-btn tiktok-rail-up" type="button" title="السابق" aria-label="Previous Video">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"></polyline></svg>
                    </button>
                    <button class="tiktok-rail-btn tiktok-rail-down" type="button" title="التالي" aria-label="Next Video">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
                    </button>
                    <a href="${video.url || '#'}" target="_blank" rel="noopener noreferrer" class="tiktok-rail-btn tiktok-rail-yt" title="فتح الرابط الأصلي" aria-label="Open Video Link">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    </a>
                </div>

                <div class="tiktok-bottom-info">
                    <div class="tiktok-creator-title-row">
                        <span class="tiktok-creator-name">${creator}</span>
                        <span class="tiktok-cat-badge">${catName}</span>
                    </div>
                    <h3 class="tiktok-video-title">${title}</h3>
                    <div class="tiktok-audio-pill">
                        <span class="music-note">🎵</span>
                        <span class="audio-text">${creator} — Original Edit</span>
                        <span class="tiktok-index-pill" dir="ltr">${idx + 1} / ${total}</span>
                    </div>
                </div>
            `;

            // Wire Up / Down buttons
            const upBtn = slide.querySelector('.tiktok-rail-up');
            const downBtn = slide.querySelector('.tiktok-rail-down');
            if (upBtn) {
                upBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    goToSlide(activeIndex - 1);
                });
            }
            if (downBtn) {
                downBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    goToSlide(activeIndex + 1);
                });
            }

            // Wire Touch Layer for Play/Pause toggle
            const touchLayer = slide.querySelector('.tiktok-touch-layer');
            if (touchLayer) {
                touchLayer.addEventListener('click', () => {
                    togglePlayPause(slide);
                });
            }

            container.appendChild(slide);
        });

        setupObserver();
    }

    function setupObserver() {
        observer = new IntersectionObserver((entries) => {
            let best = null;
            let bestRatio = 0;
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
                    best = entry.target;
                    bestRatio = entry.intersectionRatio;
                }
                // As soon as the playing slide is mostly scrolled away, silence it
                if (entry.target === activeSlideEl && entry.intersectionRatio < 0.5) {
                    unloadPlayer(entry.target);
                    activeSlideEl = null; // so scrolling back to it reloads the video
                }
            });
            if (best && bestRatio >= 0.6 && best !== activeSlideEl) {
                setActiveSlide(best);
            }
        }, {
            root: container,
            threshold: [0, 0.5, 0.6, 0.9]
        });

        container.querySelectorAll('.tiktok-slide').forEach(slide => {
            observer.observe(slide);
        });
    }

    function sendYT(iframe, func, args) {
        if (!iframe || !iframe.contentWindow) return;
        try {
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: args || '' }), '*');
        } catch (err) {}
    }

    // Attach thumbnail images only for the visible slide and its neighbours
    function hydrateNearby(idx) {
        const slides = container.querySelectorAll('.tiktok-slide');
        for (let i = Math.max(0, idx - 1); i <= Math.min(slides.length - 1, idx + 2); i++) {
            const s = slides[i];
            if (s.dataset.hydrated) continue;
            const url = s.getAttribute('data-thumb');
            if (url) {
                const bg = s.querySelector('.tiktok-bg-blur');
                const cover = s.querySelector('.tiktok-thumb-cover');
                const css = `url("${url.replace(/"/g, '%22')}")`;
                if (bg) bg.style.backgroundImage = css;
                if (cover) cover.style.backgroundImage = css;
            }
            s.dataset.hydrated = '1';
        }
    }

    function setActiveSlide(slide) {
        const idx = parseInt(slide.getAttribute('data-index'), 10);

        // Kill every other player first — guarantees no overlapping audio
        if (activeSlideEl && activeSlideEl !== slide) unloadPlayer(activeSlideEl);
        container.querySelectorAll('.tiktok-slide.has-player').forEach(s => {
            if (s !== slide) unloadPlayer(s);
        });

        activeSlideEl = slide;
        activeIndex = idx;
        hydrateNearby(idx);

        // Highlight matching client pill in clients bar
        const creatorId = slide.getAttribute('data-creator-id');
        if (clientsScroll && creatorId) {
            const activePill = clientsScroll.querySelector(`.tiktok-client-pill[data-client-id="${creatorId}"]`);
            if (activePill && !activePill.classList.contains('active')) {
                clientsScroll.querySelectorAll('.tiktok-client-pill').forEach(p => p.classList.remove('active'));
                activePill.classList.add('active');
                const left = activePill.offsetLeft - (clientsScroll.clientWidth - activePill.offsetWidth) / 2;
                clientsScroll.scrollTo({ left, behavior: 'smooth' });
            }
        }

        clearTimeout(loadTimer);
        cleanupPreloads(idx);

        // A silently preloaded YouTube player is already waiting here: start it
        // right away (no loading wait). Otherwise create the player once the user
        // stops on this slide.
        if (slide.dataset.preloaded) {
            if (autoplayOn) promotePreloaded(slide, true);
        } else if (autoplayOn) {
            loadTimer = setTimeout(() => {
                if (isOpen && activeSlideEl === slide) loadPlayer(slide);
            }, PLAYER_LOAD_DELAY);
        }

        // Warm up the next video in the background (muted + paused = silent)
        setTimeout(() => {
            if (isOpen && activeSlideEl === slide) preloadSlide(idx + 1);
        }, 700);
    }

    function youtubeSrc(vid, autoplay, mute) {
        return `https://www.youtube-nocookie.com/embed/${vid}?autoplay=${autoplay ? 1 : 0}&enablejsapi=1&mute=${mute ? 1 : 0}&playsinline=1&controls=0&loop=1&playlist=${vid}&rel=0&modestbranding=1&iv_load_policy=3&origin=${encodeURIComponent(location.origin)}`;
    }

    function subscribeYT(iframe, slide) {
        try {
            iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: slide.getAttribute('data-index'), channel: 'widget' }), '*');
        } catch (e) {}
    }

    // Preload a YouTube slide's player muted and paused — it makes no sound
    // until it becomes the active slide.
    function preloadSlide(idx) {
        const slides = container.querySelectorAll('.tiktok-slide');
        const s = slides[idx];
        if (!s || s === activeSlideEl || s.dataset.preloaded) return;
        if ((s.getAttribute('data-platform') || 'youtube') !== 'youtube') return;
        const slot = s.querySelector('.tiktok-player-slot');
        const vid = s.getAttribute('data-vid');
        if (!slot || !vid || slot.querySelector('iframe')) return;

        const iframe = document.createElement('iframe');
        iframe.className = 'tiktok-video-iframe';
        iframe.src = youtubeSrc(vid, false, true);
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen');
        iframe.setAttribute('allowfullscreen', '');
        iframe.addEventListener('load', () => {
            s.dataset.preloadReady = '1';
            // If the user already swiped here while it was loading, start now
            if (s === activeSlideEl && s.classList.contains('has-player')) {
                subscribeYT(iframe, s);
                sendYT(iframe, 'playVideo');
                if (!isMuted) sendYT(iframe, 'unMute');
            }
        });
        slot.appendChild(iframe);
        s.dataset.preloaded = '1';
    }

    // Turn a preloaded (paused, muted) player into the live one
    function promotePreloaded(slide, play) {
        const iframe = slide.querySelector('.tiktok-player-slot iframe');
        delete slide.dataset.preloaded;
        if (!iframe) { loadPlayer(slide); return; }
        slide.classList.add('has-player', 'is-loading');
        slide.classList.remove('is-paused');
        if (slide.dataset.preloadReady) {
            subscribeYT(iframe, slide);
            if (play) {
                sendYT(iframe, 'playVideo');
                if (!isMuted) sendYT(iframe, 'unMute');
            }
        }
        setTimeout(() => {
            if (slide === activeSlideEl && slide.classList.contains('has-player')) slide.classList.add('is-playing');
            slide.classList.remove('is-loading');
        }, 1500);
    }

    // Keep only the preload for the next slide; drop any others
    function cleanupPreloads(activeIdx) {
        container.querySelectorAll('.tiktok-slide[data-preloaded]').forEach(s => {
            const i = parseInt(s.getAttribute('data-index'), 10);
            if (i !== activeIdx && i !== activeIdx + 1) {
                const slot = s.querySelector('.tiktok-player-slot');
                if (slot) slot.innerHTML = '';
                delete s.dataset.preloaded;
                delete s.dataset.preloadReady;
            }
        });
    }

    function loadPlayer(slide) {
        const slot = slide.querySelector('.tiktok-player-slot');
        const vid = slide.getAttribute('data-vid');
        const platform = slide.getAttribute('data-platform') || 'youtube';
        if (!slot || !vid || slot.querySelector('iframe')) return;

        const muteVal = isMuted ? 1 : 0;
        let src = '';
        let cls = 'tiktok-video-iframe';
        if (platform === 'instagram') {
            src = `https://www.instagram.com/reel/${vid}/embed/`;
            cls += ' is-instagram';
        } else if (platform === 'drive') {
            src = `https://drive.google.com/file/d/${vid}/preview`;
            cls += ' is-drive';
        } else if (platform === 'tiktok') {
            src = `https://www.tiktok.com/embed/v2/${vid}`;
            cls += ' is-tiktok';
        } else {
            src = youtubeSrc(vid, true, muteVal === 1);
        }

        const iframe = document.createElement('iframe');
        iframe.className = cls;
        iframe.src = src;
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen');
        iframe.setAttribute('allowfullscreen', '');
        if (platform === 'instagram') iframe.setAttribute('scrolling', 'no');
        iframe.addEventListener('load', () => {
            if (slide !== activeSlideEl) return;
            slide.classList.add('is-playing');
            if (platform === 'youtube') {
                // Subscribe to state updates so tap-to-pause knows the real state
                subscribeYT(iframe, slide);
                sendYT(iframe, isMuted ? 'mute' : 'unMute');
            }
        });

        slot.appendChild(iframe);
        slide.classList.add('has-player', 'is-loading');
        slide.classList.remove('is-paused');
        // Fallback: reveal the player even if the load event is slow
        setTimeout(() => {
            if (slide === activeSlideEl && slide.classList.contains('has-player')) slide.classList.add('is-playing');
            slide.classList.remove('is-loading');
        }, 2500);
    }

    // Remove the iframe completely: the only 100% reliable way to stop its sound
    // (Instagram / Drive / TikTok embeds can't be paused from outside at all).
    function unloadPlayer(slide) {
        if (!slide) return;
        if (slide === activeSlideEl) clearTimeout(loadTimer);
        const slot = slide.querySelector('.tiktok-player-slot');
        if (slot && slot.firstChild) {
            const iframe = slot.querySelector('iframe');
            if (iframe) {
                sendYT(iframe, 'pauseVideo');
                iframe.src = 'about:blank';
            }
            slot.innerHTML = '';
        }
        slide.classList.remove('is-playing', 'is-paused', 'has-player', 'is-loading');
        delete slide.dataset.ytState;
        delete slide.dataset.preloaded;
        delete slide.dataset.preloadReady;
    }

    function togglePlayPause(slide) {
        if (slide.dataset.preloaded) {
            // Autoplay is off and the player is already warm: start it instantly
            clearTimeout(loadTimer);
            promotePreloaded(slide, true);
            return;
        }
        const iframe = slide.querySelector('iframe');
        if (!iframe) {
            // Not loaded yet (or blocked) — load it now on tap
            if (slide === activeSlideEl) { clearTimeout(loadTimer); loadPlayer(slide); }
            return;
        }
        // Prefer the real state reported by YouTube (1 = playing, 3 = buffering)
        const state = slide.dataset.ytState;
        const isPlayingNow = state !== undefined ? (state === '1' || state === '3') : !slide.classList.contains('is-paused');
        if (isPlayingNow) {
            slide.classList.add('is-paused');
            sendYT(iframe, 'pauseVideo');
        } else {
            slide.classList.remove('is-paused');
            sendYT(iframe, 'playVideo');
            if (!isMuted) sendYT(iframe, 'unMute');
        }
    }

    // Player state updates coming back from YouTube iframes
    window.addEventListener('message', (e) => {
        if (!isOpen || typeof e.data !== 'string') return;
        let host = '';
        try { host = new URL(e.origin).hostname; } catch (err) { return; }
        if (!/(^|\.)youtube(-nocookie)?\.com$/.test(host)) return;
        let data;
        try { data = JSON.parse(e.data); } catch (err) { return; }
        if (!data || data.event !== 'infoDelivery' || !data.info || data.info.playerState === undefined) return;
        const slide = activeSlideEl;
        if (!slide) return;
        const iframe = slide.querySelector('iframe');
        if (!iframe || iframe.contentWindow !== e.source) {
            // A stale player is still talking — make sure it is silent
            return;
        }
        const st = String(data.info.playerState);
        slide.dataset.ytState = st;
        slide.classList.toggle('is-paused', st === '2');
        if (st === '1') slide.classList.add('is-playing');
        slide.classList.remove('is-loading');
    });

    function goToSlide(idx) {
        const slides = container.querySelectorAll('.tiktok-slide');
        if (!slides.length) return;
        const target = slides[Math.max(0, Math.min(slides.length - 1, idx))];
        container.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    }

    function openScrollMode(initialCat = 'all') {
        isOpen = true;
        allVideos = collectAllVideos(); // pick up the current language
        overlay.style.display = 'flex';
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        document.body.classList.add('v3-overlay-open');

        // When opened from a specific category page, hide global category chips
        if (initialCat && initialCat !== 'all') {
            if (catPills) catPills.style.display = 'none';
        } else {
            if (catPills) catPills.style.display = 'flex';
        }

        if (catPills) {
            catPills.querySelectorAll('.tiktok-cat-pill').forEach(btn => {
                btn.classList.toggle('active', btn.getAttribute('data-cat') === initialCat);
            });
        }

        renderSlides(getFilteredVideos(initialCat), initialCat);
        container.scrollTop = 0;

        if (swipeHint) {
            swipeHint.style.opacity = '1';
            clearTimeout(hintTimeout);
            hintTimeout = setTimeout(() => {
                swipeHint.style.opacity = '0';
            }, 3200);
        }
    }

    function closeScrollMode() {
        isOpen = false;
        clearTimeout(loadTimer);
        overlay.style.display = 'none';
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('v3-overlay-open');

        if (observer) {
            observer.disconnect();
            observer = null;
        }
        container.querySelectorAll('.tiktok-slide.has-player').forEach(unloadPlayer);
        container.innerHTML = '';
        activeSlideEl = null;

        const catModal = document.getElementById('categoryModal');
        if (!catModal || !catModal.classList.contains('active')) {
            document.body.style.overflow = '';
        }
    }

    // Category Filter Chips
    if (catPills) {
        catPills.querySelectorAll('.tiktok-cat-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                const cat = btn.getAttribute('data-cat') || 'all';
                catPills.querySelectorAll('.tiktok-cat-pill').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderSlides(getFilteredVideos(cat), cat);
                container.scrollTop = 0;
            });
        });
    }

    // Mute / Unmute Toggle
    if (muteBtn) {
        muteBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            if (muteIcon) muteIcon.textContent = isMuted ? '🔇' : '🔊';
            if (activeSlideEl) {
                const iframe = activeSlideEl.querySelector('iframe');
                sendYT(iframe, isMuted ? 'mute' : 'unMute');
            }
        });
    }

    // Autoplay on / off. Turning it off leaves the current video as it is and
    // stops the next ones from starting by themselves; turning it on starts the
    // current slide if it isn't playing yet.
    if (autoplayBtn) {
        autoplayBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            AutoplayPref.set(!autoplayOn); // the change event below updates state
        });
    }
    window.addEventListener('altony-autoplay-change', (e) => {
        autoplayOn = !!e.detail;
        renderAutoplayBtn();
        if (isOpen && autoplayOn && activeSlideEl && !activeSlideEl.classList.contains('has-player')) {
            clearTimeout(loadTimer);
            if (activeSlideEl.dataset.preloaded) promotePreloaded(activeSlideEl, true);
            else loadPlayer(activeSlideEl);
        }
    });

    // Leaving the tab / locking the phone: stop the sound
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && isOpen && activeSlideEl) {
            const iframe = activeSlideEl.querySelector('iframe');
            const platform = activeSlideEl.getAttribute('data-platform') || 'youtube';
            if (platform === 'youtube') {
                sendYT(iframe, 'pauseVideo');
                activeSlideEl.classList.add('is-paused');
            } else {
                unloadPlayer(activeSlideEl);
                activeSlideEl = null;
            }
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeScrollMode);

    if (modalScrollBtn) {
        modalScrollBtn.addEventListener('click', () => {
            const catModal = document.getElementById('categoryModal');
            let catKey = 'all';
            if (catModal) {
                const currentCat = catModal.getAttribute('data-active-cat');
                if (currentCat === 'creators' || currentCat === 'top-creators') catKey = 'creators';
                else if (currentCat === 'doctors') catKey = 'doctors';
                else if (currentCat === 'uae-special' || currentCat === 'uae') catKey = 'uae';
                else if (currentCat === 'short-film' || currentCat === 'cinema') catKey = 'films';
                else if (currentCat === 'media-post' || currentCat === 'post') catKey = 'media';
                else if (currentCat === 'branded-ads' || currentCat === 'commercials') catKey = 'commercials';
            }
            openScrollMode(catKey);
        });
    }

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
        if (overlay.style.display !== 'flex') return;
        if (e.key === 'Escape') {
            closeScrollMode();
        } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            e.preventDefault();
            goToSlide(activeIndex + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            goToSlide(activeIndex - 1);
        } else if (e.key === ' ' || e.key === 'k') {
            e.preventDefault();
            if (activeSlideEl) togglePlayPause(activeSlideEl);
        } else if (e.key === 'm' || e.key === 'M') {
            if (muteBtn) muteBtn.click();
        }
    });

    window.openTikTokScrollMode = openScrollMode;
    window.closeTikTokScrollMode = closeScrollMode;
}


/* ========================================================
   v3.3 AUTOPLAY VIDEO CARDS ON NORMAL PAGES
   - YouTube video cards play by themselves (muted) as soon as
     they are on screen; tapping a card still opens the cinema
     player with sound.
   - 6 play at once (on screen first, then the nearest ones), and a
     card is dropped when it is no longer among the 6 nearest.
   - Paused while scroll mode or the cinema player is open,
     when the tab is hidden, or when autoplay is switched off.
   ======================================================== */
function initCardAutoplay() {
    if (!('IntersectionObserver' in window)) return;
    const CARD_SELECTOR = '.uae-video-card[data-vid], .doctor-video-card[data-vid]';
    const MAX_LIVE = 6;            // always keep 6 videos playing (on screen first, then the nearest)
    const near = new Set();        // cards on screen or close to it
    const live = new Map();        // card -> iframe
    let enabled = AutoplayPref.get();
    let soundCard = null;          // the one card currently playing with sound
    let syncTimer = null;
    const isEn = () => (typeof currentLang !== 'undefined' && currentLang === 'en');

    const onEntries = (entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) near.add(e.target);
            else near.delete(e.target);
        });
        scheduleSync();
    };
    const thresholds = [0, 0.25, 0.5, 0.75, 1];
    // Cards on the main page: watch the viewport (plus several screens above/below)
    const pageIO = new IntersectionObserver(onEntries, { rootMargin: '400% 0px', threshold: thresholds });
    // Cards inside a category page: watch its own scroll area
    const scrollBody = document.getElementById('modalScrollBody');
    const modalIO = scrollBody
        ? new IntersectionObserver(onEntries, { root: scrollBody, rootMargin: '400% 0px', threshold: thresholds })
        : pageIO;
    if (scrollBody) scrollBody.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('scroll', scheduleSync, { passive: true });

    function scheduleSync() {
        clearTimeout(syncTimer);
        syncTimer = setTimeout(sync, 200);
    }

    function cinemaOpen() {
        const m = document.getElementById('uaeCinemaModal');
        return !!(m && m.classList.contains('active'));
    }

    // How far a card is from the middle of the area it is shown in (0 = on screen)
    function distance(card) {
        const r = card.getBoundingClientRect();
        if (!r.width || !r.height) return Infinity; // hidden section
        // The category page is only faded out (not display:none) when closed —
        // never play its cards in the background.
        if (scrollBody && scrollBody.contains(card) && !document.body.classList.contains('v3-modal-open')) return Infinity;
        if (card.closest('.page-section:not(.active)')) return Infinity;
        let top = 0, bottom = window.innerHeight;
        if (scrollBody && scrollBody.contains(card)) {
            const s = scrollBody.getBoundingClientRect();
            top = Math.max(top, s.top);
            bottom = Math.min(bottom, s.bottom);
        }
        if (r.bottom > top && r.top < bottom) return 0;
        return r.top >= bottom ? r.top - bottom : top - r.bottom;
    }
    function onScreen(card) { return distance(card) === 0; }

    function send(iframe, func) {
        try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: '' }), '*'); } catch (e) {}
    }

    // Players are started one at a time (not 6 at once) so the page's own
    // images and the first video get the bandwidth first.
    const startQueue = [];
    let queueTimer = null;
    function enqueue(card) {
        if (!startQueue.includes(card)) startQueue.push(card);
        if (!queueTimer) queueTimer = setTimeout(runQueue, 0);
    }
    function runQueue() {
        const card = startQueue.shift();
        if (card && wanted.has(card)) start(card);
        queueTimer = startQueue.length ? setTimeout(runQueue, 450) : null;
    }
    let wanted = new Set();
    let pageLoaded = document.readyState === 'complete';
    if (!pageLoaded) window.addEventListener('load', () => { pageLoaded = true; scheduleSync(); });

    function sync() {
        const blocked = !pageLoaded || !enabled || document.hidden || cinemaOpen() ||
            document.body.classList.contains('v3-overlay-open');
        let want = [];
        if (!blocked) {
            want = [...near]
                .filter(c => c.isConnected && /^[\w-]{11}$/.test(c.getAttribute('data-vid') || ''))
                .map(c => ({ c, d: distance(c), r: c.getBoundingClientRect() }))
                .filter(x => x.d !== Infinity)
                .sort((a, b) => (a.d - b.d) || (a.r.top - b.r.top) || (b.r.left - a.r.left))
                .slice(0, MAX_LIVE)
                .map(x => x.c);
        }
        wanted = new Set(want);
        live.forEach((_, card) => { if (!wanted.has(card)) stop(card); });
        for (let i = startQueue.length - 1; i >= 0; i--) if (!wanted.has(startQueue[i])) startQueue.splice(i, 1);
        want.forEach(card => {
            if (!live.has(card)) { enqueue(card); return; }
            // Browsers pause muted videos that scroll out of view; resume when back
            if (card.dataset.ytState === '2' && onScreen(card)) {
                const iframe = live.get(card);
                if (card !== soundCard) send(iframe, 'mute');
                send(iframe, 'playVideo');
            }
        });
    }

    function setSoundIcon(card, on) {
        const b = card.querySelector('.card-sound-btn');
        if (!b) return;
        b.classList.toggle('is-on', on);
        b.textContent = on ? '🔊' : '🔇';
        b.setAttribute('aria-label', on ? (isEn() ? 'Mute' : 'كتم الصوت') : (isEn() ? 'Play sound' : 'تشغيل الصوت'));
    }

    // Tap the speaker on a card: sound on for that card only, right there
    // (no fullscreen player). Every other card goes back to mute.
    function toggleSound(card) {
        const iframe = live.get(card);
        if (!iframe) return;
        if (soundCard === card) {
            send(iframe, 'mute');
            setSoundIcon(card, false);
            soundCard = null;
            return;
        }
        if (soundCard && live.has(soundCard)) {
            send(live.get(soundCard), 'mute');
            setSoundIcon(soundCard, false);
        }
        soundCard = card;
        send(iframe, 'unMute');
        send(iframe, 'setVolume');
        send(iframe, 'playVideo');
        setSoundIcon(card, true);
    }

    function start(card) {
        if (live.has(card)) return;
        const vid = card.getAttribute('data-vid');
        const iframe = document.createElement('iframe');
        iframe.className = 'card-preview-iframe';
        iframe.src = `https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&mute=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}&controls=0&loop=1&playlist=${vid}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0`;
        iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
        iframe.setAttribute('frameborder', '0');
        // Once loaded: subscribe to player state and command it to play muted
        // (YouTube sometimes ignores autoplay=1 on players added after load).
        iframe.addEventListener('load', () => {
            let tries = 0;
            const kick = () => {
                if (live.get(card) !== iframe || card.dataset.ytState === '1') return;
                try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'card', channel: 'widget' }), '*'); } catch (e) {}
                if (card !== soundCard) send(iframe, 'mute');
                send(iframe, 'playVideo');
                if (++tries < 10) setTimeout(kick, 700);
            };
            kick();
        });

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'card-sound-btn';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation(); // don't open the cinema player
            toggleSound(card);
        });

        card.appendChild(iframe);
        card.appendChild(btn);
        setSoundIcon(card, false);
        card.classList.add('is-previewing');
        live.set(card, iframe);
    }

    function stop(card) {
        const iframe = live.get(card);
        if (iframe) {
            iframe.src = 'about:blank';
            iframe.remove();
        }
        const btn = card.querySelector('.card-sound-btn');
        if (btn) btn.remove();
        if (soundCard === card) soundCard = null;
        live.delete(card);
        card.classList.remove('is-previewing', 'preview-ready');
        delete card.dataset.ytState;
    }

    // Player state reports from the preview iframes (1 = playing)
    window.addEventListener('message', (e) => {
        if (typeof e.data !== 'string' || e.data.indexOf('infoDelivery') === -1) return;
        let host = '';
        try { host = new URL(e.origin).hostname; } catch (err) { return; }
        if (!/(^|\.)youtube(-nocookie)?\.com$/.test(host)) return;
        let data;
        try { data = JSON.parse(e.data); } catch (err) { return; }
        if (!data.info || data.info.playerState === undefined) return;
        live.forEach((iframe, card) => {
            if (iframe.contentWindow !== e.source) return;
            const st = String(data.info.playerState);
            card.dataset.ytState = st;
            // The thumbnail stays on top until YouTube reports "playing"
            if (st === '1') card.classList.add('preview-ready');
            if (st === '2' && onScreen(card) && !document.hidden) {
                setTimeout(() => {
                    if (live.get(card) === iframe && card.dataset.ytState === '2' && onScreen(card)) {
                        if (card !== soundCard) send(iframe, 'mute');
                        send(iframe, 'playVideo');
                    }
                }, 800);
            }
        });
    });

    function observeAll() {
        document.querySelectorAll(CARD_SELECTOR).forEach(card => {
            if (card.dataset.apObserved) return;
            card.dataset.apObserved = '1';
            (scrollBody && scrollBody.contains(card) ? modalIO : pageIO).observe(card);
        });
    }

    // Cards are re-rendered on language switch / modal open — pick new ones up
    new MutationObserver((muts) => {
        let found = false;
        muts.forEach(m => m.addedNodes.forEach(n => {
            if (n.nodeType === 1 && (n.matches?.(CARD_SELECTOR) || n.querySelector?.(CARD_SELECTOR))) found = true;
        }));
        live.forEach((_, card) => { if (!card.isConnected) { live.delete(card); near.delete(card); if (soundCard === card) soundCard = null; } });
        if (found) observeAll();
    }).observe(document.body, { childList: true, subtree: true });

    // "Wait 2 seconds" note when a category page opens with autoplay on
    const note = document.getElementById('modalAutoplayNote');
    let noteTimer = null;
    let modalWasOpen = document.body.classList.contains('v3-modal-open');
    function showNote() {
        if (!note || !enabled) return;
        note.classList.add('show');
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => note.classList.remove('show'), 4500);
    }

    // Re-check when the cinema player / scroll mode / category page opens or closes
    const cinema = document.getElementById('uaeCinemaModal');
    if (cinema) new MutationObserver(scheduleSync).observe(cinema, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(() => {
        const open = document.body.classList.contains('v3-modal-open');
        if (open && !modalWasOpen) showNote();
        if (!open && note) note.classList.remove('show');
        modalWasOpen = open;
        scheduleSync();
    }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', scheduleSync);

    window.addEventListener('altony-autoplay-change', (e) => {
        enabled = !!e.detail;
        renderButtons();
        if (enabled) showNote(); else if (note) note.classList.remove('show');
        sync();
    });

    // "Auto" switch in the category page top bar
    const buttons = [...document.querySelectorAll('.js-autoplay-toggle')];
    function renderButtons() {
        buttons.forEach(b => {
            b.classList.toggle('is-off', !enabled);
            b.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        });
    }
    buttons.forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        AutoplayPref.set(!enabled);
    }));
    renderButtons();

    observeAll();
    if (modalWasOpen) showNote();
}
document.addEventListener('DOMContentLoaded', initCardAutoplay);

/* ========================================================
   v3.5.2 SHOWREEL POSTER -> VIMEO PLAYER ON DEMAND
   The Vimeo player (~370KB of scripts) used to load with the page even
   though the reel only plays when pressed. Now a poster image is shown and
   the player is created on the first press, with autoplay so one press plays.
   ======================================================== */
(function initReelFacade() {
    const btn = document.getElementById('reelFacade');
    if (!btn) return;
    btn.addEventListener('click', () => {
        const iframe = document.createElement('iframe');
        iframe.src = btn.getAttribute('data-src');
        iframe.width = '100%';
        iframe.height = '100%';
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share');
        iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        iframe.setAttribute('allowfullscreen', '');
        iframe.title = 'Altony Showreel';
        btn.replaceWith(iframe);
    }, { once: true });
    // Warm up the connection when the visitor is about to press
    const warm = () => {
        ['https://player.vimeo.com', 'https://f.vimeocdn.com', 'https://i.vimeocdn.com'].forEach(h => {
            const l = document.createElement('link');
            l.rel = 'preconnect';
            l.href = h;
            document.head.appendChild(l);
        });
    };
    btn.addEventListener('pointerenter', warm, { once: true });
    btn.addEventListener('touchstart', warm, { once: true, passive: true });
})();
