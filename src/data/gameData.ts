import { CharacterInfo, Stage, Badge } from '../types';

export const CHARACTERS: CharacterInfo[] = [
  {
    id: 'rabbit',
    name: {
      'zh-TW': '暗光鳥探險家',
      en: 'Night Owl Explorer',
      ja: '暗光鳥エクスプローラー',
    },
    title: {
      'zh-TW': '夜行守護 ‧ 房屋稅智慧通',
      en: 'Night Guardian ‧ Smart House Tax Expert',
      ja: '夜の守護者・住宅税エキスパート',
    },
    bio: {
      'zh-TW': '夜間視力極佳的暗光鳥探險家！擁有靈敏的洞察力，專門在夜間研讀房屋稅條文，對自用住宅優惠與房屋稅 2.0 條文瞭如指掌！',
      en: 'A sharp-eyed Night Owl Explorer! Night owl by nature, master of House Tax 2.0 regulations!',
      ja: '夜目が効く暗光鳥エクスプローラー！夜間に住宅税2.0を研究し尽くした税務のスペシャリスト！',
    },
    perk: {
      'zh-TW': '⚡ 答題時間增加 +10 秒，獲得額外經驗值加成！',
      en: '⚡ +10s bonus time per question, extra EXP boost!',
      ja: '⚡ 制限時間+10秒、ボーナスEXP獲得！',
    },
    color: '#3b82f6',
    bgGradient: 'from-slate-700 to-slate-900',
    avatarBg: 'bg-slate-200 border-slate-400',
    dialogue: {
      welcome: {
        'zh-TW': '我是暗光鳥探險家！洞察稅法細節是我的拿手好戲，這趟房屋稅地圖探險交給我吧！',
        en: 'I am Night Owl Explorer! Sharp-eyed and ready to guide you through House Tax secrets!',
        ja: '暗光鳥エクスプローラー参上！住宅税マップの探検はおまかせ！',
      },
      correct: {
        'zh-TW': '精準透視！就像暗光鳥在黑夜中精準掌握目標一樣，完美答對！',
        en: 'Sharp sight! Perfectly answered like an owl spotting target in the dark!',
        ja: '鋭い洞察力！見事な正解だ！',
      },
      wrong: {
        'zh-TW': '沒關係，暗光鳥在黑夜中也能調整方向！讓我們重新整理一下房屋稅細節！',
        en: 'No worries! Adjusting direction in the dark, let us review the House Tax rules!',
        ja: '大丈夫！暗闇でも軌道修正して、税法を再確認しよう！',
      },
      victory: {
        'zh-TW': '暗光鳥勝利！我們順利完成任務，奪下房屋稅率地圖探險冠軍！',
        en: 'Victory! Mission accomplished, Night Owl mastered the House Tax Map!',
        ja: '勝利！ミッション完了、住宅税マップ完全制覇！',
      },
    },
  },
  {
    id: 'bear',
    name: {
      'zh-TW': '鏟子超人',
      en: 'Shovel Superhero',
      ja: 'スコップ超人',
    },
    title: {
      'zh-TW': '房屋稅與聰明節稅超人',
      en: 'House Tax & Smart Savings Superhero',
      ja: '住宅税とスマート節税超人',
    },
    bio: {
      'zh-TW': '身穿正義超人戰袍、背負金光鏟子！精通房屋稅自用住宅優惠稅率與試算，揮舞正義之鏟為民眾挖出最多的聰明節稅秘訣！',
      en: 'Superhero clad in armor carrying a golden shovel! Master of House Tax exemptions and smart tax savings!',
      ja: 'ヒーロースーツに金のスコップを背負う！住宅税とスマート節税のプロフェッショナル！',
    },
    perk: {
      'zh-TW': '🛡️ 答錯時扣分減半，房屋稅關卡獲得額外 15% 基礎分！',
      en: '🛡️ Half point deduction on errors, +15% score on House Tax stages!',
      ja: '🛡️ 不正解時の減点半減、住宅税問題で+15%ボーナス！',
    },
    color: '#ea580c',
    bgGradient: 'from-red-500 via-amber-500 to-amber-600',
    avatarBg: 'bg-amber-100 border-amber-400',
    dialogue: {
      welcome: {
        'zh-TW': '我是鏟子超人！手握聰明金鏟，教你搞懂自用住宅 1.2% 房屋稅優惠與聰明節稅！',
        en: 'I am Shovel Superhero! Here to teach you smart House Tax 1.2% savings!',
        ja: 'スコップ超人参上！スマートな住宅税節税ノウハウを伝授するぞ！',
      },
      correct: {
        'zh-TW': '聰明無比！精準擊中正確答案，就像申請自住房屋稅優惠一樣高明！',
        en: 'Smart move! Spot-on answer, as clever as applying for primary residence tax savings!',
        ja: 'スマートな選択！住宅税の優遇税率申請のように見事な正解だ！',
      },
      wrong: {
        'zh-TW': '別慌！揮動鏟子剷除多餘稅負疑慮，重新檢視房屋稅聰明節稅規定！',
        en: 'No worries! Shovel away tax doubts and review the House Tax rules!',
        ja: '焦るな！スコップで迷いを掃除して、住宅税ルールを再確認しよう！',
      },
      victory: {
        'zh-TW': '聰明勝利！我們成功用正義金鏟剷平房屋稅難關，成為最聰明的節稅超人！',
        en: 'Smart Victory! We cleared all House Tax challenges with our trusty shovel!',
        ja: 'スマート勝利！スコップで住宅税の難関を制覇し、節税超人達成！',
      },
    },
  },
  {
    id: 'taxOfficer',
    name: {
      'zh-TW': '防疫尖兵',
      en: 'Epidemic Trooper',
      ja: '防疫の精鋭',
    },
    title: {
      'zh-TW': '女性醫護防疫隊長',
      en: 'Medical Hero Team Leader',
      ja: '女性医療防衛リーダー',
    },
    bio: {
      'zh-TW': '靈動親切的女性醫護尖兵！紮有俐落馬尾與明亮大眼，佩戴淡藍色防護口罩、潔白醫護袍與紅十字徽章，單手握持額溫槍並比讚！守護大眾健康與稅務權益！',
      en: 'Friendly female medical hero with a neat ponytail, bright eyes, protective face mask, white coat & thermometer gun! Protects health and tax rights!',
      ja: 'ポニーテールと明るい瞳が魅力的な女性医療ヒーロー！マスクと白衣を着用し、体温計を手にして健康と税務権利を守ります！',
    },
    perk: {
      'zh-TW': '⚖️ 每關享有 1 次「防疫尖兵免扣分申訴」，並為您提供精準法規關懷！',
      en: '⚖️ 1 Free "Epidemic Trooper Appeal Card" per stage to protect points & give tips!',
      ja: '⚖️ 各ステージで「防疫精鋭救援カード」1回無料！間違えてもポイント消費なし！',
    },
    color: '#10b981',
    bgGradient: 'from-emerald-400 to-teal-600',
    avatarBg: 'bg-emerald-100 border-emerald-300',
    dialogue: {
      welcome: {
        'zh-TW': '您好！我是防疫尖兵！佩戴專業口罩與額溫槍，隨時為您精準量測並守護健康與納稅權益！',
        en: 'Greetings! As Epidemic Trooper, I am here with a thermometer gun & mask to protect your health & rights!',
        ja: 'こんにちは！防疫の精鋭です。マスクと体温計を手に、あなたの健康と権利を全力で守ります！',
      },
      correct: {
        'zh-TW': '回答完全符合租稅公平與法令規範，表現極佳！',
        en: 'Perfect! Completely aligned with tax fairness and legal protection rules!',
        ja: '素晴らしい！租税正義と納税者権利に合致した見事な選択です！',
      },
      wrong: {
        'zh-TW': '請放心！依據納稅者權利保護法，我有義務為您指引正確法規路徑！',
        en: 'Do not worry! Under Taxpayer Protection Act, I am here to guide you!',
        ja: 'ご安心ください！権利保護法に基づき、正しいガイドを提供します！',
      },
      victory: {
        'zh-TW': '恭喜！您已精通租稅正義與納稅者權利保護，為租稅和諧立下標竿！',
        en: 'Congratulations! You have mastered tax justice and taxpayer protection!',
        ja: 'おめでとうございます！租税正義と権利保護の知識を見事マスターしました！',
      },
    },
  },
  {
    id: 'dog',
    name: {
      'zh-TW': '納保官',
      en: 'Tax Ombudsman Officer',
      ja: '納税者保護官',
    },
    title: {
      'zh-TW': '納保服務與房屋稅權益關懷',
      en: 'Tax Protection & House Tax Care Officer',
      ja: '納税者保護と住宅税相談の専門官',
    },
    bio: {
      'zh-TW': '身穿深藍色專業稅務制服、佩戴金屬徽章，單手抱著精裝稅法典籍！為納稅者提供權益保護與房屋稅諮詢關懷！',
      en: 'Wearing formal tax officer uniform with metal badge, holding tax law book! Protects taxpayer rights and provides house tax guidance!',
      ja: '紺色の税務制服とバッジを着用し、税法典を抱えた専門官！納税者の権利保護と住宅税の相談をサポート！',
    },
    perk: {
      'zh-TW': '🔥 連續答對加成 (Combo) 增加 25%，得分更快速！',
      en: '🔥 +25% Combo multiplier boost for rapid consecutive streaks!',
      ja: '🔥 連続正解コンボボーナス+25%でハイスコア狙い！',
    },
    color: '#0284c7',
    bgGradient: 'from-sky-400 to-teal-600',
    avatarBg: 'bg-sky-100 border-sky-300',
    dialogue: {
      welcome: {
        'zh-TW': '我是納保官！身穿專業稅務制服，為您仔細檢查房屋稅、地價稅與節稅優惠，防範稅務漏洞並保護您的權益！',
        en: 'I am Tax Ombudsman Officer! Checking your house tax savings and protecting taxpayer rights!',
        ja: '納税者保護官参上！住宅税と節税チェックを行い、権利を守ります！',
      },
      correct: {
        'zh-TW': '精準滿分！正確掌握房屋稅與地方稅節稅知識，守護您的納稅權益！',
        en: 'Spot-on precision! Perfectly mastered tax savings and house tax rules!',
        ja: '精密チェック完了！見事に住宅税と節税の知識をマスター！',
      },
      wrong: {
        'zh-TW': '別緊張！重新審視相關法規與題目條件後，再次試算！',
        en: "Stay calm! Inspect the house tax conditions and try again!",
        ja: '焦らずに！問題の条件をしっかり検査して再挑戦しよう！',
      },
      victory: {
        'zh-TW': '納保與稅務全勝！我們成功完成檢查，成為最安心的納保與房屋稅節稅達人！',
        en: 'Victory in tax protection! All house tax inspection quests conquered!',
        ja: '納税者保護と税務の完全勝利！住宅税と節税の検査をパーフェクト達成！',
      },
    },
  },
];

export const STAGES: Stage[] = [
  {
    id: 1,
    name: {
      'zh-TW': '第 1 關：雲端發票集章鎮',
      en: 'Stage 1: E-Invoice Town',
      ja: '第1ステージ：クラウドレシートの町',
    },
    subtitle: {
      'zh-TW': '發票載具與雲端獎金智慧學',
      en: 'E-Invoices & Cloud Lottery Rewards',
      ja: '電子レシートと自動抽選システム',
    },
    description: {
      'zh-TW': '探索手機條碼載具、雲端發票專屬獎、自動匯款設定與發票歸戶秘訣！',
      en: 'Learn mobile barcode carriers, cloud prize automatic crediting & barcode binding!',
      ja: 'スマホバーコード、自動振込設定、クラウド特別賞の知識を深めよう！',
    },
    iconName: 'Receipt',
    xPercent: 26,
    yPercent: 68,
    themeColor: '#ec4899',
    bgGradient: 'from-pink-500 to-rose-600',
    passPoints: 200,
    questions: [
      {
        id: 'q1_1',
        stageId: 1,
        type: 'multiple-choice',
        title: {
          'zh-TW': '雲端發票的專屬獎項優勢',
          en: 'Advantage of Cloud E-Invoices',
          ja: 'クラウドレシートの特別メリット',
        },
        scenario: {
          'zh-TW': '🦉 暗光鳥探險家去超商買補給，店員問「發票要存載具嗎？」。請問使用手機條碼存雲端發票有什麼好處？',
          en: 'Night Owl Explorer is buying supplies at a convenience store. The clerk asks "Store invoice on mobile carrier?". What is the benefit?',
          ja: '暗光鳥エクスプローラーがコンビニで買い物をしています。「レシートはスマホバーコードに入れますか？」と聞かれました。メリットは何でしょう？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '除了一般獎項，還可多一次「雲端發票專屬獎」中獎機會，設定中獎自動匯款還省印花稅！',
              en: 'Extra chance for "Cloud Invoice Exclusive Prizes" & saves stamp tax on auto transfers!',
              ja: '通常の抽選に加え「クラウド限定賞」もダブルで抽選可能＆自動振込で印紙税免除！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '可以讓買商品的金額打八折優惠',
              en: 'Gives 20% discount on purchased items',
              ja: '購入商品が2割引きになる',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '雲端發票不能參加任何開獎',
              en: 'Cloud invoices cannot enter any lottery',
              ja: '電子レシートは抽選対象外になる',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '正確！雲端發票不僅享有一般紙本發票對獎資格，還享有高額「雲端發票專屬獎」！設定領獎帳戶還能免去 0.4% 印花稅與手續費。',
          en: 'Correct! Cloud invoices enjoy both standard lottery drawing and high-value "Cloud Invoice Exclusive Prizes", plus zero stamp tax on auto-transfers!',
          ja: '正解！電子レシートは通常の抽選に加えて「クラウド特別賞」も二重抽選！自動振込登録で印紙税も節約できます。',
        },
        taxProtectionTip: {
          'zh-TW': '納保官提醒：雲端發票載具可至財政部電子發票整合服務平台統一管理歸戶，若有兌獎相關疑問也可以向納保官尋求免費諮詢！',
          en: 'Tax Ombudsman Tip: You can bind all carriers at the official E-Invoice Platform. For redemption issues, Tax Ombudsman provides free guidance!',
          ja: '保護官アドバイス：電子レシートは公式プラットフォームで統合管理できます。',
        },
      },
      {
        id: 'q1_2',
        stageId: 1,
        type: 'multiple-choice',
        title: {
          'zh-TW': '統一發票中獎金額匯款',
          en: 'Invoice Lottery Auto-Transfer',
          ja: '抽選当選金の自動振込設定',
        },
        scenario: {
          'zh-TW': '🐻 誠實熊在財政部統一發票兌獎APP設定了中獎金融帳戶，中獎時會發生什麼事？',
          en: 'Honest Bear linked his bank account in the Official Lottery App. What happens when he wins?',
          ja: 'くまが公式アプリで受取口座を設定しました。当選するとどうなりますか？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '獎金自動扣匯費 500 元',
              en: 'Auto deducts $500 transfer fee',
              ja: '手数料500円が自動差し引かれる',
            },
            isCorrect: false,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '開獎次月10日起，獎金自動匯入指定帳戶，且免扣印花稅！',
              en: 'Prize automatically transfers to specified account on 10th next month with zero stamp tax!',
              ja: '翌月10日以降、指定口座に自動振込され、印紙税も非課税！',
            },
            isCorrect: true,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '必須親自到國稅局臨櫃排隊領取現鈔',
              en: 'Must queue up at the Tax Bureau in person to claim cash',
              ja: '税務署の窓口で現金受取のために並ぶ必要がある',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '答對了！只要在開獎前設定好指定金融帳戶，中獎獎金將於開獎次月10日起自動匯入，不用跑超商或銀行，也不會漏接任何獎金！',
          en: 'Bingo! If configured before drawing, prize funds auto-transfer on the 10th of next month conveniently!',
          ja: '大正解！抽選日前に口座設定しておけば、自動で口座へ振り込まれます！',
        },
      },
      {
        id: 'q1_3',
        stageId: 1,
        type: 'sorting',
        title: {
          'zh-TW': '國稅 vs 地方稅 分類對對碰',
          en: 'National Tax vs Local Tax Sorting',
          ja: '国税 vs 地方税 仕分けゲーム',
        },
        scenario: {
          'zh-TW': '🐶 活力狗正在整理稅務宣傳單，請幫忙將下列稅目正確分類為「國稅」或「地方稅」！',
          en: 'Help Pup classify the following taxes into "National Tax" or "Local Tax"!',
          ja: '次の税金を「国税」と「地方税」に仕分けてください！',
        },
        sortingItems: [
          { id: 'item1', label: { 'zh-TW': '綜合所得稅', en: 'Individual Income Tax', ja: '総合所得税' }, category: 'national' },
          { id: 'item2', label: { 'zh-TW': '營業稅 / 統一發票', en: 'Business Tax / Invoice', ja: '営業税/レシート税' }, category: 'national' },
          { id: 'item3', label: { 'zh-TW': '房屋稅', en: 'House Tax', ja: '家屋税 (固定資産税)' }, category: 'local' },
          { id: 'item4', label: { 'zh-TW': '使用牌照稅', en: 'Vehicle License Tax', ja: '自動車税 (牌照税)' }, category: 'local' },
        ],
        options: [],
        explanation: {
          'zh-TW': '國稅由國稅局稽徵（如所得稅、營業稅、遺產稅）；地方稅由地方稅捐稽徵處稽徵（如房屋稅、地價稅、使用牌照稅、印花稅）。',
          en: 'National taxes include Income Tax & Business Tax. Local taxes include House Tax, Land Value Tax, and Vehicle License Tax.',
          ja: '国税（所得税・営業税など）と地方税（家屋税・自動車税・地価税など）で窓口が異なります。',
        },
      },
    ],
  },
  {
    id: 2,
    name: {
      'zh-TW': '第 2 關：綜合所得稅森林',
      en: 'Stage 2: Income Tax Forest',
      ja: '第2ステージ：総合所得税の森',
    },
    subtitle: {
      'zh-TW': '報稅扣除額與合法節稅智慧',
      en: 'Deductions & Legal Tax Relief',
      ja: '所得控除と節税の知識',
    },
    description: {
      'zh-TW': '認識標準扣除額、列舉扣除額（醫藥費、捐贈、房租）與各項特別扣除額！',
      en: 'Master standard vs itemized deductions, medical expenses, rent & special allowances!',
      ja: '標準控除、医療費・家賃などの列挙控除、各種特別控除をマスター！',
    },
    iconName: 'Trees',
    xPercent: 17,
    yPercent: 41,
    themeColor: '#fbbf24',
    bgGradient: 'from-amber-500 to-orange-600',
    passPoints: 250,
    questions: [
      {
        id: 'q2_1',
        stageId: 2,
        type: 'multiple-choice',
        title: {
          'zh-TW': '標準扣除額 vs 列舉扣除額 擇優原則',
          en: 'Standard vs Itemized Deduction',
          ja: '標準控除 vs 列挙控除の選択',
        },
        scenario: {
          'zh-TW': '🐻 誠實熊正在申報綜合所得稅，發現自己的「列舉扣除額總和（醫藥費+房租支出+捐贈）」大於「標準扣除額」。請問他該選擇哪一種？',
          en: 'Honest Bear finds his itemized deductions total is LARGER than the standard deduction. Which should he choose?',
          ja: 'くまの列挙控除額（医療費＋家賃＋寄付金）が標準控除額より高くなりました。どちらを選ぶべき？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '選擇「列舉扣除額」，因為總金額較高可扣除更多所得，達到合法節稅！',
              en: 'Choose "Itemized Deduction" because the higher amount reduces taxable income more!',
              ja: '「列挙控除」を選択！控除額が大きいほど節税効果が高いため！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '法律規定一律只能選標準扣除額',
              en: 'The law strictly mandates standard deduction only',
              ja: '法律で標準控除しか選べないと決まっている',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '隨便選哪一個繳的稅金都完全一樣',
              en: 'Whichever chosen results in the exact same tax',
              ja: 'どちらを選んでも支払う税金は全く同じ',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '完全正確！報稅時「標準扣除額」與「列舉扣除額」為二選一，試算時選擇額度較高者，能扣除最多所得額，達到最佳節稅效益！',
          en: 'Spot on! Standard and itemized deductions are mutually exclusive. Choosing the higher amount reduces taxable income and saves taxes legally!',
          ja: '正解！標準控除と列挙控除はどちらか有利な方を選択でき、額が大きい方を選べば節税になります！',
        },
        taxProtectionTip: {
          'zh-TW': '納保官提醒：試算報稅軟體會自動幫您選擇最有利的二擇一扣除額模式！若有任何爭議扣除項目，可向納保官申請溝通協調諮詢。',
          en: 'Tax Ombudsman Tip: Tax software auto-calculates the best choice! For disputed claims, Tax Ombudsman offers mediation guidance.',
          ja: '保護官アドバイス：申告ソフトは有利な方を自動計算してくれます。',
        },
      },
      {
        id: 'q2_2',
        stageId: 2,
        type: 'multiple-choice',
        title: {
          'zh-TW': '長照與幼兒學前特別扣除額',
          en: 'Long-term Care & Preschool Allowances',
          ja: '長期介護＆幼児保育の特別控除',
        },
        scenario: {
          'zh-TW': '🐶 活力狗家中照顧年長阿公，且家中有未滿6歲幼兒。請問在報稅時有哪些照顧家人的特別扣除額可以使用？',
          en: 'Pup is caring for an elderly grandfather and a preschool child (<6 yrs). What special deductions apply?',
          ja: '高齢の祖父と6歳未満の子どもがいる家庭。使える特別控除はどれ？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '符合條件可適用「長期照顧特別扣除額」與「幼兒學前特別扣除額」減輕負擔！',
              en: 'Eligible for both "Long-term Care Deduction" and "Preschool Child Deduction"!',
              ja: '条件を満たせば「長期介護特別控除」と「幼児保育特別控除」の両方が適用可能！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '照顧家人屬於私人事務，無法扣除任何稅額',
              en: 'Caring for family is private and yields zero tax deductions',
              ja: '家族の世話は私事のため税金控除は一切ない',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '只能扣除買寵物飼料的費用',
              en: 'Can only deduct pet food expenses',
              ja: 'ペットのご飯代しか控除できない',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '答對了！政府為了減輕家庭照顧負擔，提供長照特別扣除額（每人12萬元）及幼兒學前特別扣除額，符合規定者可大幅減減稅負。',
          en: 'Correct! Government provides Long-Term Care Deduction ($120k/person) and Preschool Child Deductions to ease family care burdens.',
          ja: '正解！家族介護や育児の負担を軽減するため、特別控除制度が充実しています。',
        },
      },
      {
        id: 'q2_3',
        stageId: 2,
        type: 'sorting',
        title: {
          'zh-TW': '列舉扣除額 vs 非可扣除項目 分類',
          en: 'Itemized Deductions Sorting',
          ja: '控除対象 vs 控除対象外の仕分け',
        },
        scenario: {
          'zh-TW': '請幫忙分類下列單據費用，哪些屬於列舉扣除額項目？哪些不可扣除？',
          en: 'Sort the items into "Deductible Itemized Expense" vs "Non-Deductible Expense"!',
          ja: '次の支出を「列挙控除対象」と「対象外」に分けてください！',
        },
        sortingItems: [
          { id: 'i1', label: { 'zh-TW': '全民健保費與人身保險費', en: 'National Health & Life Insurance', ja: '健康保険料・生命保険料' }, category: 'deductible' },
          { id: 'i2', label: { 'zh-TW': '公立醫院醫藥及生育費', en: 'Public Hospital Medical Care', ja: '公立病院の医療・出産費' }, category: 'deductible' },
          { id: 'i3', label: { 'zh-TW': '個人娛樂電影票與美食支出', en: 'Entertainment & Dining Expenses', ja: '個人娯楽・外食費用' }, category: 'non-deductible' },
          { id: 'i4', label: { 'zh-TW': '交通違規罰單與違規停車罰款', en: 'Traffic Violation Fines', ja: '交通違反の反則金・罰金' }, category: 'non-deductible' },
        ],
        options: [],
        explanation: {
          'zh-TW': '列舉扣除額包含保險費、醫藥生育費、災害損失、購屋借款利息或房屋租金；私人娛樂支出與行政罰鍰不可列為扣除額！',
          en: 'Itemized deductions cover health insurance, public medical care, mortgage interest/rent. Personal entertainment & traffic fines are not deductible!',
          ja: '保険料や医療費、家賃などは控除対象ですが、個人的な娯楽費や交通違反罰金などは対象外です！',
        },
      },
    ],
  },
  {
    id: 3,
    name: {
      'zh-TW': '第 3 關：地方稅務城堡',
      en: 'Stage 3: Local Tax Castle',
      ja: '第3ステージ：地方税の城',
    },
    subtitle: {
      'zh-TW': '房屋稅、地價稅與牌照稅節稅秘笈',
      en: 'House, Land & License Tax Mastery',
      ja: '固定資産税・自動車税の減税知識',
    },
    description: {
      'zh-TW': '掌握地方稅三大主力（牌照稅4月、房屋稅5月、地價稅11月）開徵月份與自用住宅優惠！',
      en: 'Learn opening months for License Tax (Apr), House Tax (May) & Land Value Tax (Nov)!',
      ja: '自動車税（4月）、家屋税（5月）、地價税（11月）の納期限と特別減税をマスター！',
    },
    iconName: 'Castle',
    xPercent: 50,
    yPercent: 20,
    themeColor: '#3b82f6',
    bgGradient: 'from-blue-500 to-indigo-600',
    passPoints: 250,
    questions: [
      {
        id: 'q3_1',
        stageId: 3,
        type: 'multiple-choice',
        title: {
          'zh-TW': '地價稅自用住宅用地優惠稅率',
          en: 'Land Value Tax Self-Use Rate',
          ja: '地価税の自用住宅優遇税率',
        },
        scenario: {
          'zh-TW': '🐶 活力狗買了一間房子自己居住，他想申請地價稅「自用住宅用地優惠稅率」。請問稅率會有多優惠？',
          en: 'Pup bought a home to live in. How much lower is the self-use residential land tax rate compared to standard rate?',
          ja: 'いぬがマイホームを購入しました。自用住宅用の優遇税率はどれくらいお得？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '適用千分之 2 優惠稅率（一般稅率為千分之 10 起），相差高達 5 倍以上！',
              en: 'Special 0.2% rate (vs standard 1.0%+), over 5x tax savings!',
              ja: '0.2%の優遇税率（一般税率は1.0%〜）適用で、5倍以上節税！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '完全不需要繳納任何地價稅',
              en: 'Completely zero land value tax forever',
              ja: '地価税が永久に完全免除される',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '自用住宅反而要多繳 2 倍稅金',
              en: 'Self-use home actually pays 2x higher tax',
              ja: '自用住宅は逆に2倍の税金を払う',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '太讚了！自用住宅用地地價稅優惠稅率僅有 2‰（千分之二），而一般用地稅率為 10‰～55‰！提醒要在每年9月22日前提出申請喔！',
          en: 'Awesome! Self-use residential land tax rate is only 2‰, saving over 5 times tax compared to basic 10‰ rates! Remember to apply before Sep 22.',
          ja: '正解！自用住宅用地なら2‰（千分の二）の優遇税率が適用され、通常の10‰〜と比べて大幅な節税になります！9月22日までに申請が必要です。',
        },
        taxProtectionTip: {
          'zh-TW': '納保官提醒：錯過9月22日申請期限，當年度就只能適用一般稅率了！若申請遭退回有疑義，可找納保官免費協助溝通諮詢。',
          en: 'Tax Ombudsman Tip: Applying after Sep 22 delays discount to next year! Contact Tax Ombudsman for application disputes.',
          ja: '保護官アドバイス：申請期限を過ぎると翌年適用になりますのでご注意を！',
        },
      },
      {
        id: 'q3_2',
        stageId: 3,
        type: 'multiple-choice',
        title: {
          'zh-TW': '地方稅開徵月份大考驗',
          en: 'Local Tax Opening Months Test',
          ja: '地方税の開徵月クイズ',
        },
        scenario: {
          'zh-TW': '🦉 暗光鳥探險家提醒大家：「每年 11 月 1 日開徵的地方稅種是什麼呢？」',
          en: 'Night Owl Explorer asks: "Which local tax opens for payment on November 1st every year?"',
          ja: '暗光鳥エクスプローラーからのクイズ：「毎年11月1日から納付が始まる地方税は何でしょう？」',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '地價稅 (Land Value Tax)',
              en: 'Land Value Tax',
              ja: '地価税 (Land Value Tax)',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '使用牌照稅（4月）',
              en: 'Vehicle License Tax (April)',
              ja: '自動車税 (4月)',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '房屋稅（5月）',
              en: 'House Tax (May)',
              ja: '家屋税 (5月)',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '答對了！我國地方稅三大開徵月：4月為使用牌照稅、5月為房屋稅、11月為地價稅！記得準時繳納避免滯納金喔！',
          en: 'Correct! Taiwan local tax schedule: April = Vehicle License Tax, May = House Tax, November = Land Value Tax!',
          ja: '正解！地方税の納期限：4月＝自動車税、5月＝家屋税、11月＝地価税！忘れずに納付しましょう。',
        },
      },
    ],
  },
  {
    id: 4,
    name: {
      'zh-TW': '第 4 關：納保官守護神殿',
      en: 'Stage 4: Tax Ombudsman Sanctum',
      ja: '第4ステージ：納税者保護官の神殿',
    },
    subtitle: {
      'zh-TW': '納稅者權利保護法與權益救濟',
      en: 'Taxpayer Rights Protection & Dispute Relief',
      ja: '納税者権利保護法と不服申し立て',
    },
    description: {
      'zh-TW': '認識納保官的三大功能：溝通協調、申訴陳情與行政救濟諮詢，維護租稅公平！',
      en: 'Master Tax Ombudsman duties: Dispute Mediation, Appeals & Legal Relief Consultations!',
      ja: '納税者保護官の3大役割：トラブル調整、陳情サポート、不服申し立て相談！',
    },
    iconName: 'ShieldCheck',
    xPercent: 83,
    yPercent: 41,
    themeColor: '#10b981',
    bgGradient: 'from-emerald-500 to-teal-700',
    passPoints: 280,
    questions: [
      {
        id: 'q4_1',
        stageId: 4,
        type: 'multiple-choice',
        title: {
          'zh-TW': '納保官（納稅者權利保護官）的職責',
          en: 'Duties of Tax Ombudsman Officer',
          ja: '納税者権利保護官の主な役割',
        },
        scenario: {
          'zh-TW': '⚖️ 納保官宣導：「民眾如果收到稅單覺得稅額計算有誤或對處分不服，納保官可以提供什麼協助？」',
          en: 'Tax Ombudsman asks: "If a taxpayer finds a tax bill error or dispute, how can the Tax Ombudsman help?"',
          ja: '保護官より：「税額の不服やトラブルがあるとき、保護官はどのような支援ができますか？」',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '協助進行稅捐爭議溝通協調、受理申訴陳情，並提供行政救濟諮詢服務（全程免費）！',
              en: 'Provides dispute mediation, handles appeals & gives legal relief consultation (All Free)!',
              ja: '税務トラブルの調整、申訴・陳情の受付、行政救濟の無料相談サポート！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '幫納稅人代付所有稅金',
              en: 'Pay all taxes on behalf of taxpayers',
              ja: '納税者の代わりに税金を全額立て替える',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '納保官只服務企業大老闆，不服務一般民眾',
              en: 'Tax Ombudsman only serves corporations, not general public',
              ja: '大企業だけを対象とし、一般住民の相談は受け付けない',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '完全正確！依據《納稅者權利保護法》，納保官為客觀獨立之專業官員，免費協助民眾溝通協調稅捐爭議、處理申訴陳情並提供復查與行政救濟諮詢！',
          en: 'Spot on! Under the Taxpayer Rights Protection Act, Tax Ombudsmen independently offer free dispute mediation, appeals, and legal consultation for all taxpayers!',
          ja: '大正解！納税者権利保護法に基づき、保護官は一般住民の立場に立って税務上のトラブル調整や無料相談を行っています！',
        },
        taxProtectionTip: {
          'zh-TW': '納保官提醒：民眾可透過臨櫃、郵寄、電話或財政部網站線上申請納保官協助，保障自身合法稅務權益！',
          en: 'Tax Ombudsman Tip: Apply via in-person, mail, phone or Ministry of Finance online portal directly!',
          ja: '保護官アドバイス：オンライン、電話、窓口でいつでも無料で申請・相談できます！',
        },
      },
      {
        id: 'q4_2',
        stageId: 4,
        type: 'multiple-choice',
        title: {
          'zh-TW': '維持基本生活所需費用不課稅原則',
          en: 'Basic Living Expense Tax Exemption',
          ja: '最低限生活費の非課税原則',
        },
        scenario: {
          'zh-TW': '🐻 誠實熊問：「納稅者權利保護法規定，國家對於保障納稅人及扶養親屬維繫基本生活所需之費用，有何規定？」',
          en: 'Honest Bear asks: "What does the Taxpayer Rights Protection Act stipulate regarding basic living expenses?"',
          ja: 'くまより：「納税者権利保護法における『最低限の生活費』に関する規定とは？」',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '不得課稅！納稅者及扶養親屬維持基本生活所需的費用，依法不得課徵所得稅！',
              en: 'Cannot be taxed! Expenses needed to maintain basic living for taxpayer & dependents shall NOT be taxed!',
              ja: '非課税！納税者および扶養家族の最低限の生活維持費は課税してはならない！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '基本生活費必須加倍課徵 50% 稅率',
              en: 'Basic living expenses are taxed at double 50% rate',
              ja: '生活費には50%の重加算税が課される',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '基本生活費由個人自行吸收，政府不受理',
              en: 'Government ignores basic living expense protection',
              ja: '政府は生活費の考慮を一切行わない',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '答對了！《納稅者權利保護法》保障「維持基本生活所需費用不得課稅」憲法生存權原則！每年主計總處會公告每人基本生活所需費用金額（如近年達20.2萬元/人）。',
          en: 'Correct! Constitutional right to survival under Taxpayer Protection Act guarantees basic living expenses are tax-exempt for taxpayer & family!',
          ja: '正解！憲法の生存権に基づき、基本生活維持費（毎年告示）は非課税となります！',
        },
      },
    ],
  },
  {
    id: 5,
    name: {
      'zh-TW': '第 5 關：智慧賦稅大決戰',
      en: 'Stage 5: Ultimate Tax Champion',
      ja: '第5ステージ：税金クイズ大決戦',
    },
    subtitle: {
      'zh-TW': '全方位稅務知識終極試煉',
      en: 'Comprehensive Tax Master Challenge',
      ja: '総合税金知識のマスター試験',
    },
    description: {
      'zh-TW': '挑戰雲端發票、綜所稅、地方稅與納保官權利保護法綜合考題，成為最高榮譽租稅大師！',
      en: 'Mixed dynamic challenge testing all cloud invoice, income tax, local tax & protection rights!',
      ja: '全ジャンル総まとめ！最高の税金マスターを目指して最終試練に挑もう！',
    },
    iconName: 'Trophy',
    xPercent: 74,
    yPercent: 68,
    themeColor: '#a855f7',
    bgGradient: 'from-purple-500 to-indigo-700',
    passPoints: 300,
    questions: [
      {
        id: 'q5_1',
        stageId: 5,
        type: 'multiple-choice',
        title: {
          'zh-TW': '雲端發票載具歸戶概念',
          en: 'Binding E-Invoice Carriers',
          ja: '電子レシートおまとめ紐付け',
        },
        scenario: {
          'zh-TW': '🦉 暗光鳥探險家有很多張悠遊卡、一卡通與會員帳號。他該怎麼做才能一次管理所有雲端發票？',
          en: 'Night Owl Explorer has transit cards and online accounts. How can he manage them all easily?',
          ja: '暗光鳥エクスプローラーは電子マネーカードやネット通販アカウントを複数持っています。一括管理するには？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '到財政部電子發票整合服務平台進行「載具歸戶」，將所有載具綁定至手機條碼！',
              en: 'Bind all cards/accounts to single Mobile Barcode via official E-Invoice Platform!',
              ja: '公式プラットフォームで「おまとめ登録（歸戶）」し、スマホバーコードに一括紐付け！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '把所有卡片用剪刀剪碎後丟棄',
              en: 'Cut up all cards with scissors and throw away',
              ja: 'すべてのカードをハサミで切り刻んで捨てる',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '每張卡片都要重新辦理一支新的手機號碼',
              en: 'Must sign up a new phone number for every single card',
              ja: 'カード1枚ごとに新しい携帯電話番号を契約する',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '正確！「載具歸戶」能將信用卡、悠遊卡、電商會員等發票載具集中綁定至個人「手機條碼」，統一自動對獎與領獎更方便！',
          en: 'Bingo! Carrier binding concentrates all transit, credit card & member invoices into one mobile barcode for automatic drawings!',
          ja: '正解！「歸戶」を行えば、各種カードや会員IDのレシートがスマホバーコードに集約され自動抽選できます！',
        },
      },
      {
        id: 'q5_2',
        stageId: 5,
        type: 'multiple-choice',
        title: {
          'zh-TW': '稅務救濟時效與納保官免費協助',
          en: 'Tax Relief Time Limit & Assistance',
          ja: '不服申し立ての期限と無料サポート',
        },
        scenario: {
          'zh-TW': '⚖️ 納保官特別提醒：若接獲稅捐稽徵機關處分書覺得不服，應於何時提起復查以維護權利？',
          en: 'Tax Ombudsman warning: If filing for administrative review (復查) against a tax order, when is the deadline?',
          ja: '保護官のアドバイス：税務処分の決定に不服がある場合、復查申し立ての期限はいつ？',
        },
        options: [
          {
            id: 'a',
            text: {
              'zh-TW': '應於繳納期間屆滿之次日起「30日內」提出復查申請，亦可尋求納保官協助！',
              en: 'Within "30 days" after the payment deadline, with free Tax Ombudsman guidance!',
              ja: '納期限の翌日から「30日以内」に復查申告！保護官の無料相談も活用可能！',
            },
            isCorrect: true,
          },
          {
            id: 'b',
            text: {
              'zh-TW': '可以拖延 10 年再提出申請',
              en: 'Can wait 10 years before filing',
              ja: '10年後でも自由に申し立てできる',
            },
            isCorrect: false,
          },
          {
            id: 'c',
            text: {
              'zh-TW': '只要收到稅單就絕對不能申請復查',
              en: 'Filing review is strictly forbidden once billed',
              ja: '税額通知が届いたら不服申告は一切認められない',
            },
            isCorrect: false,
          },
        ],
        explanation: {
          'zh-TW': '太棒了！依據稅捐稽徵法，對於核定稅額處分不服者，應於繳納期間屆滿之次日起30日內申請復查！納保官能在期間內為您提供法規諮詢與撰寫指導！',
          en: 'Great job! Taxpayers have 30 days after payment deadline to apply for administrative review. Tax Ombudsman offers free application advice!',
          ja: '正解！納期限の翌日から30日以内に復查申告を行う必要があります。保護官が手続を優しくサポートしてくれます！',
        },
      },
    ],
  },
];

export const BADGES: Badge[] = [
  {
    id: 'badge_newbie',
    title: {
      'zh-TW': '🌱 稅務探索萌芽',
      en: '🌱 Tax Explorer',
      ja: '🌱 税金ビギナー',
    },
    description: {
      'zh-TW': '成功踏出第一步，完成「雲端發票集章鎮」關卡！',
      en: 'Took the first step and completed Stage 1!',
      ja: '第1ステージをクリアして一歩踏み出した！',
    },
    icon: 'Sparkles',
    stageId: 1,
  },
  {
    id: 'badge_einvoice',
    title: {
      'zh-TW': '📱 雲端載具達人',
      en: '📱 E-Invoice Master',
      ja: '📱 クラウドレシート達人',
    },
    description: {
      'zh-TW': '精通手機條碼、載具歸戶與自動對獎！',
      en: 'Mastered mobile barcode binding & auto-lottery!',
      ja: 'スマホバーコードとおまとめ管理を完全マスター！',
    },
    icon: 'Smartphone',
    stageId: 1,
  },
  {
    id: 'badge_income_tax',
    title: {
      'zh-TW': '🌲 報稅扣除神算手',
      en: '🌲 Tax Relief Genius',
      ja: '🌲 控除計算の天才',
    },
    description: {
      'zh-TW': '通關「綜合所得稅森林」，精通扣除額擇優試算！',
      en: 'Cleared Stage 2 & calculated maximum deductions!',
      ja: '第2ステージクリア！控除額の有利計算をマスター！',
    },
    icon: 'Calculator',
    stageId: 2,
  },
  {
    id: 'badge_local_tax',
    title: {
      'zh-TW': '🏰 地方稅務大守衛',
      en: '🏰 Local Tax Guardian',
      ja: '🏰 地方税マスター',
    },
    description: {
      'zh-TW': '掌握房屋稅、地價稅與牌照稅開徵月份與優惠！',
      en: 'Mastered local tax dates and self-use rates!',
      ja: '自動車税・固定資産税・地価税の知識を攻略！',
    },
    icon: 'Shield',
    stageId: 3,
  },
  {
    id: 'badge_rights_defender',
    title: {
      'zh-TW': '⚖️ 納保權利守護者',
      en: '⚖️ Rights Defender',
      ja: '⚖️ 納税者権利の守護者',
    },
    description: {
      'zh-TW': '熟知《納稅者權利保護法》與納保官溝通救濟服務！',
      en: 'Mastered Taxpayer Rights Act & Ombudsman relief!',
      ja: '納税者権利保護法と保護官サポートを熟知！',
    },
    icon: 'Award',
    stageId: 4,
  },
  {
    id: 'badge_grand_master',
    title: {
      'zh-TW': '👑 智慧租稅大滿貫',
      en: '👑 Grand Tax Champion',
      ja: '👑 租税大満貫グランドマスター',
    },
    description: {
      'zh-TW': '突破所有關卡，成為全能租稅智慧大師！',
      en: 'Cleared all stages and earned ultimate tax wisdom!',
      ja: '全ステージ制覇！究極の税金マスター誕生！',
    },
    icon: 'Crown',
    stageId: 5,
  },
];
