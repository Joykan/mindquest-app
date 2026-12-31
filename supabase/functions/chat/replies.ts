// Bot replies in English and Kiswahili. Each key has a few variants so the bot
// doesn't repeat itself word for word. {name} is filled in where used.
// Kiswahili reviewed by a fluent speaker (Rajula Bonum, 12 Oct 2026).

export type Lang = "en" | "sw";

export const REPLIES: Record<string, Record<Lang, string[]>> = {
  greet: {
    en: ["Hey{ nick}! 😊 I'm here. How are you feeling today?", "Hello{ nick}! How is your day going?"],
    sw: ["Mambo{ nick}! 😊 Niko hapa. Unajisikiaje leo?", "Habari{ nick}! Siku yako inaendaje?"],
  },
  goodbye: {
    en: ["Take care! Come back any time you want to talk.", "Bye for now. Remember to log your mood today."],
    sw: ["Kwaheri! Rudi wakati wowote unapohitaji kuongea.", "Tutaonana. Usisahau kurekodi hisia zako leo."],
  },
  thank: {
    en: ["You're welcome. I'm glad I could help.", "Any time. I'm here whenever you need me."],
    sw: ["Karibu sana. Nafurahi kukusaidia.", "Karibu. Niko hapa wakati wowote unaponihitaji."],
  },
  feel_stressed: {
    en: [
      "That sounds like a lot to carry. Would you like to try a short breathing exercise?",
      "Stress can feel heavy. A two-minute breathing exercise might help. Want to try it?",
    ],
    sw: [
      "Inaonekana una mzigo mzito. Ungependa tujaribu zoezi fupi la kupumua?",
      "Msongo wa mawazo unaweza kuchosha. Zoezi la kupumua la dakika mbili linaweza kusaidia. Tujaribu?",
    ],
  },
  feel_anxious: {
    en: [
      "Worry can make everything feel bigger. Would you like to try a calming breathing exercise?",
      "I'm sorry you're feeling anxious. Slow breathing can calm your body. Shall we try it together?",
    ],
    sw: [
      "Wasiwasi unaweza kufanya kila kitu kionekane kikubwa. Je, ungependa kujaribu zoezi la kupumua linalotuliza?",
      "Pole kwa wasiwasi unaohisi. Kupumua polepole kunaweza kutuliza mwili. Tujaribu pamoja?",
    ],
  },
  feel_sad: {
    en: [
      "I'm sorry you're feeling this way. It's okay to feel sad. Do you want to tell me more about what's going on?",
      "That sounds hard. You don't have to go through it alone. Would talking about it help?",
    ],
    sw: [
      "Pole kwa unavyohisi. Ni sawa kuhisi huzuni wakati mwingine. Ungependa kunielezea zaidi kinachokukwaza?",
      "Hiyo inaonekana ngumu. Huhitaji kulipitia peke yako. Kuongea kulihusu kunaweza kusaidia?",
    ],
  },
  // Asking what's behind a feeling (logic.ts), then an understanding reply
  // about it and an offer of help. "{ nick}" / "{, nick}" add the user's
  // nickname when there is one.
  ask_cause_stress: {
    en: [
      "I'm sorry you're feeling stressed{, nick}. That sounds like a lot to carry. What's been weighing on you? It could be school, money, family, friends, or something else.",
      "Stress can make everything feel heavier. You don't have to have it all figured out right now. Do you want to tell me what's behind it?",
    ],
    sw: [
      "Pole kwa msongo unaohisi{, nick}. Inaonekana una mzigo mzito. Nini kimekuwa kikikulemea? Inaweza kuwa masomo, pesa, familia, marafiki au jambo lingine.",
      "Msongo wa mawazo unaweza kufanya kila kitu kionekane kizito. Huhitaji kuwa na majibu yote sasa hivi. Ungependa kuniambia kinachousababisha?",
    ],
  },
  ask_cause_anxious: {
    en: [
      "I'm sorry you're feeling anxious{, nick}. Worry can make everything feel bigger than it is. What's on your mind right now?",
      "That sounds uncomfortable. It's safe to talk about it here. What's been worrying you?",
    ],
    sw: [
      "Pole kwa wasiwasi unaohisi{, nick}. Wasiwasi unaweza kufanya kila kitu kionekane kikubwa kuliko kilivyo. Nini kinakusumbua akilini sasa hivi?",
      "Hiyo inaonekana kukukosesha amani. Uko huru kuongea hapa. Nini kimekuwa kikikutia wasiwasi?",
    ],
  },
  ask_cause_sad: {
    en: [
      "I'm sorry you're feeling this way{, nick}. It's okay to feel sad, and you don't have to hide it here. Do you want to tell me what's going on?",
      "That sounds really hard. You don't have to go through it alone. What's been making you feel down?",
    ],
    sw: [
      "Pole kwa unavyohisi{, nick}. Ni sawa kuhisi huzuni, na huhitaji kuificha hapa. Ungependa kunieleza kinachoendelea?",
      "Hiyo inaonekana ngumu kweli. Huhitaji kulipitia peke yako. Nini kimekufanya uhisi huzuni?",
    ],
  },
  ask_cause_numb: {
    en: [
      "I'm sorry{, nick}. Feeling numb or emotionless can be such a strange, tiring experience, like a lot is going on inside but you feel cut off from it. You don't have to force yourself to feel okay. Does it feel more like you're exhausted, overwhelmed, empty, or did something happen recently?",
    ],
    sw: [
      "Pole sana{, nick}. Kujihisi bila hisia kunaweza kuwa jambo la ajabu na la kuchosha, kana kwamba mengi yanaendelea ndani lakini umejitenga nayo. Huhitaji kujilazimisha kujisikia sawa. Je, ni zaidi kama umechoka, umelemewa, unajihisi mtupu, au kuna jambo lililotokea hivi karibuni?",
    ],
  },
  ask_cause_lonely: {
    en: [
      "I'm really glad you reached out{, nick}. Feeling lonely can hurt a lot, and it doesn't mean something is wrong with you. Is it more that you miss people you love, that you feel left out, or something else?",
    ],
    sw: [
      "Nafurahi sana umeniambia{, nick}. Upweke unaweza kuumiza sana, na haimaanishi kuna tatizo kwako. Je, ni zaidi kwamba unawakumbuka watu unaowapenda, unahisi umetengwa, au ni jambo lingine?",
    ],
  },
  ask_cause_tired: {
    en: [
      "That sounds draining{, nick}. Is it more your body that's tired, like not sleeping well, or your mind, like everything feels like too much?",
    ],
    sw: [
      "Inaonekana umechoka sana{, nick}. Je, ni mwili wako ndio umechoka, kama kukosa usingizi, au ni akili, kama kila kitu kinakulemea?",
    ],
  },
  cause_school: {
    en: [
      "Exams and schoolwork can put a lot of pressure on you. It makes sense that you feel this way, and it doesn't say anything about how capable you are.",
    ],
    sw: [
      "Mitihani na masomo yanaweza kuleta shinikizo kubwa. Inaeleweka kwa nini unajisikia hivi, na haimaanishi kwamba huwezi.",
    ],
  },
  cause_money: {
    en: [
      "Money worries are really hard, especially when things feel out of your control. You're not alone in this.",
    ],
    sw: ["Shida za pesa ni ngumu sana, hasa mambo yanapoonekana kuwa nje ya uwezo wako. Hauko peke yako."],
  },
  cause_family: {
    en: ["Things at home can weigh on us a lot. Thank you for trusting me with that."],
    sw: ["Mambo ya nyumbani yanaweza kutulemea sana. Asante kwa kuniamini na kunieleza."],
  },
  cause_friends: {
    en: [
      "Friendships and relationships matter so much, so it really hurts when they're difficult. Thank you for telling me.",
    ],
    sw: [
      "Urafiki na mahusiano ni muhimu sana, ndiyo maana inauma sana yanapokuwa magumu. Asante kwa kuniambia.",
    ],
  },
  cause_health: {
    en: [
      "Not feeling well can make everything harder. Be gentle with yourself, and see a health worker if it doesn't get better.",
    ],
    sw: [
      "Kutojisikia vizuri kunaweza kufanya kila kitu kiwe kigumu. Jitunze, na umwone mhudumu wa afya hali isipoimarika.",
    ],
  },
  cause_exhausted: {
    en: [
      "It sounds like you've been running on empty. When we're worn out, feelings can switch off for a while; that's often your mind asking for rest.",
    ],
    sw: [
      "Inaonekana umekuwa ukiendelea bila nguvu. Tunapochoka sana, hisia zinaweza kuzima kwa muda; mara nyingi ni akili inayoomba kupumzika.",
    ],
  },
  cause_overwhelmed: {
    en: [
      "When there's too much at once, it makes sense to shut down a little. You don't have to fix everything today, just the next small thing.",
    ],
    sw: [
      "Mambo yanapokuwa mengi kwa wakati mmoja, inaeleweka kujifunga kidogo. Huhitaji kutatua kila kitu leo, ni hatua ndogo inayofuata tu.",
    ],
  },
  cause_empty: {
    en: [
      "Feeling empty is hard, and it's more common than people say. It usually doesn't last forever. If it goes on for more than two weeks, talking to a counsellor can really help.",
    ],
    sw: [
      "Kujihisi mtupu ni kugumu, na ni jambo la kawaida kuliko watu wanavyosema. Kwa kawaida halidumu milele. Likiendelea kwa zaidi ya wiki mbili, kuongea na mshauri kunaweza kusaidia sana.",
    ],
  },
  cause_other: {
    en: [
      "Thank you for telling me. That sounds like a lot to deal with.",
      "I hear you. That sounds really hard.",
    ],
    sw: [
      "Asante kwa kunieleza. Hilo linaonekana kuwa jambo zito.",
      "Nakusikia. Hilo linaonekana kuwa gumu kweli.",
    ],
  },
  cause_unsure: {
    en: ["That's okay, you don't have to explain or have it figured out."],
    sw: ["Ni sawa, huhitaji kueleza wala kuwa na majibu yote."],
  },
  // Loneliness has its own wording for what's behind it.
  cause_family_lonely: {
    en: ["Missing the people you love can feel so heavy. It shows how much they matter to you."],
    sw: ["Kuwakumbuka watu unaowapenda kunaweza kuwa kuzito sana. Inaonyesha jinsi walivyo muhimu kwako."],
  },
  cause_friends_lonely: {
    en: ["Feeling left out really hurts. It doesn't mean you're not worth knowing."],
    sw: ["Kuhisi umetengwa kunauma kweli. Haimaanishi kwamba hustahili kujulikana."],
  },
  cause_school_lonely: {
    en: [
      "Feeling alone at school is hard, especially when everyone else seems to have their people. Lots of students feel this way, even if it doesn't show.",
    ],
    sw: [
      "Kujihisi peke yako shuleni ni kugumu, hasa wengine wanapoonekana kuwa na marafiki zao. Wanafunzi wengi hujihisi hivi, hata kama haionekani.",
    ],
  },
  cause_other_lonely: {
    en: ["Thank you for telling me. Loneliness is hard, and you reached out, which takes courage."],
    sw: ["Asante kwa kuniambia. Upweke ni mgumu, na umeongea, jambo linalohitaji ujasiri."],
  },
  offer_breathing: {
    en: ["Would a short breathing exercise help right now? You can also keep telling me about it."],
    sw: ["Zoezi fupi la kupumua linaweza kusaidia sasa hivi? Unaweza pia kuendelea kunieleza."],
  },
  offer_ideas: {
    en: ["Would a few small ideas to lift your mood help? You can also keep telling me about it."],
    sw: ["Mawazo machache madogo ya kuinua hisia zako yanaweza kusaidia? Unaweza pia kuendelea kunieleza."],
  },
  offer_rest: {
    en: ["Would a few small ways to recharge help? You can also keep telling me about it."],
    sw: ["Njia chache ndogo za kujiongezea nguvu zinaweza kusaidia? Unaweza pia kuendelea kunieleza."],
  },
  rest_tips: {
    en: [
      "A few small things that can help when you're drained: drink some water, step outside for five minutes of fresh air, put your phone away for a while, and if you can, go to bed a little earlier tonight. Even one of these counts. 💚",
    ],
    sw: [
      "Mambo machache madogo yanayoweza kusaidia ukiwa umechoka: kunywa maji, toka nje upate hewa safi kwa dakika tano, weka simu kando kwa muda, na ukiweza, lala mapema kidogo leo usiku. Hata moja kati ya haya linasaidia. 💚",
    ],
  },
  with_you: {
    en: [
      "I'm here with you, and it's okay to feel this way.",
      "Thank you for telling me more. I'm still here with you.",
    ],
    sw: ["Niko hapa nawe, na ni sawa kujisikia hivi.", "Asante kwa kunieleza zaidi. Bado niko hapa nawe."],
  },
  // Chipu checks in on a worry from a recent chat ("follow_up:<cause>"). Only
  // the saved label (school, money, ...) is used, never the student's words.
  follow_up_school: {
    en: ["Hey{ nick}! Last time you told me school was weighing on you. How is it going now?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia masomo yalikuwa yanakulemea. Mambo yanaendaje sasa?"],
  },
  follow_up_money: {
    en: ["Hey{ nick}! Last time you told me money was worrying you. How are things now?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia mambo ya pesa yalikuwa yanakusumbua. Hali ikoje sasa?"],
  },
  follow_up_family: {
    en: ["Hey{ nick}! Last time you told me things at home were hard. How are things now?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia mambo ya familia yalikuwa magumu. Hali ikoje sasa?"],
  },
  follow_up_friends: {
    en: ["Hey{ nick}! Last time you told me things with friends were hard. How are things now?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia mambo na marafiki yalikuwa magumu. Hali ikoje sasa?"],
  },
  follow_up_health: {
    en: ["Hey{ nick}! Last time you told me you weren't feeling well. How are you feeling now?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia hukuwa unajisikia vizuri. Unajisikiaje sasa?"],
  },
  follow_up_exhausted: {
    en: ["Hey{ nick}! Last time you told me you were really drained. How is your energy today?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia ulikuwa umechoka sana. Nguvu zako zikoje leo?"],
  },
  follow_up_overwhelmed: {
    en: ["Hey{ nick}! Last time you told me there was too much going on. How are things today?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia ulikuwa umelemewa na mambo mengi. Hali ikoje leo?"],
  },
  follow_up_empty: {
    en: ["Hey{ nick}! Last time you told me you were feeling empty. How are you feeling today?"],
    sw: ["Habari{ nick}! Mara ya mwisho uliniambia ulikuwa unajihisi mtupu. Unajisikiaje leo?"],
  },
  follow_better: {
    en: [
      "That's really good to hear{, nick}! 🎉 Whatever you did, it helped. I'm here whenever you want to talk.",
    ],
    sw: [
      "Nafurahi sana kusikia hivyo{, nick}! 🎉 Ulichofanya kimesaidia. Niko hapa wakati wowote ukitaka kuongea.",
    ],
  },
  follow_same: {
    en: ["Thanks for letting me know. Some things take time, and you're still looking after yourself."],
    sw: ["Asante kwa kunijulisha. Mambo mengine huchukua muda, na bado unajijali."],
  },
  follow_worse: {
    en: [
      "I'm sorry it's got harder{, nick}. You don't have to carry this alone: talking to someone you trust, or a counsellor on the Support page, can really help.",
    ],
    sw: [
      "Pole sana kwamba mambo yamekuwa magumu zaidi{, nick}. Huhitaji kubeba hili peke yako: kuongea na mtu unayemwamini, au mshauri kwenye ukurasa wa Msaada, kunaweza kusaidia sana.",
    ],
  },
  feel_good: {
    en: [
      "That's great to hear! Why not log it in your mood check-in?",
      "Love that! What made today good?",
      "That's lovely to hear{, nick}. What's been going well?",
      "Glad to hear it{, nick}! Anything you'd like to hold on to from today?",
    ],
    sw: [
      "Hiyo ni habari njema! Kwa nini usiirekodi kwenye hisia zako za leo?",
      "Vizuri sana! Nini kimefanya leo kuwa siku nzuri?",
      "Ni vizuri kusikia hivyo{, nick}. Nini kimekuwa kikienda vizuri?",
      "Nafurahi kusikia{, nick}! Kuna jambo la leo ungependa kulikumbuka?",
    ],
  },
  // Said it is getting better, or asked to be encouraged.
  feel_better: {
    en: [
      "I'm really glad you're feeling a bit better{, nick}. Do you want to log it in a mood check-in so you can see it on your graph?",
      "That's good to hear{, nick}. Small shifts count. A quick mood check-in will keep track of it.",
      "Thank you for telling me{, nick}. I'm glad it's easing. Would you like to log how you feel now?",
    ],
    sw: [
      "Nafurahi sana kwamba unajisikia vizuri kidogo{, nick}. Ungependa kuirekodi kwenye hisia zako ili uione kwenye grafu?",
      "Ni vizuri kusikia hivyo{, nick}. Hata mabadiliko madogo yana maana. Kurekodi hisia kwa haraka kutaendelea kufuatilia.",
      "Asante kwa kuniambia{, nick}. Nafurahi unaendelea kupata nafuu. Ungependa kurekodi unavyojisikia sasa?",
    ],
  },
  // Said they feel sick (the body, not the mood).
  feel_unwell: {
    en: [
      "I'm sorry you're not feeling well{, nick}. Rest if you can and drink some water. If it doesn't ease or it feels serious, please see a doctor or visit a clinic. I'm here if you'd like to talk.",
      "That doesn't sound nice{, nick}. Your body needs care today, so go easy on yourself. If you stay unwell, a clinic visit is a good idea. Would you like a short breathing exercise to help you rest?",
      "Oh no{, nick}, I hope you feel better soon. Rest, water and something light to eat can help. If it gets worse, please get medical help. I'm not a doctor, but I'm happy to keep you company.",
    ],
    sw: [
      "Pole kwa kutojisikia vizuri{, nick}. Pumzika ukiweza na unywe maji. Ikiwa haitapungua au inaonekana kuwa mbaya, tafadhali muone daktari au tembelea kliniki. Niko hapa ukitaka kuzungumza.",
      "Pole sana{, nick}. Mwili wako unahitaji uangalizi leo, kwa hivyo jipe nafasi. Ukiendelea kuwa mgonjwa, kutembelea kliniki ni wazo zuri. Ungependa mazoezi mafupi ya kupumua ili kukusaidia kupumzika?",
      "Pole{, nick}, natumaini utapata nafuu hivi karibuni. Kupumzika, maji na chakula kidogo chepesi kunaweza kusaidia. Ikizidi, tafadhali tafuta msaada wa kitabibu. Mimi si daktari, lakini nafurahi kukaa nawe.",
    ],
  },
  ask_encouragement: {
    en: [
      "You showed up today, and that already takes effort{, nick}. You don't have to fix everything at once. One small step is enough.",
      "Hard days don't last, and you've gotten through hard days before. I'm proud of you for looking after yourself{, nick}.",
      "You're doing better than you think{, nick}. Be as kind to yourself as you would be to a friend.",
      "Feeling low doesn't mean you're failing. Rest if you need to, then take the next small step when you're ready{, nick}.",
    ],
    sw: [
      "Umekuja leo, na hilo tayari linahitaji juhudi{, nick}. Huhitaji kutatua kila kitu kwa wakati mmoja. Hatua moja ndogo inatosha.",
      "Siku ngumu hazidumu, na umewahi kupitia siku ngumu hapo awali. Najivunia kwamba unajitunza{, nick}.",
      "Unafanya vizuri kuliko unavyofikiri{, nick}. Jifanyie wema kama ungemfanyia rafiki.",
      "Kujisikia vibaya haimaanishi umeshindwa. Pumzika ukihitaji, kisha chukua hatua ndogo inayofuata ukiwa tayari{, nick}.",
    ],
  },
  ask_about_bot: {
    en: [
      "I'm Chipu, MindQuest's chatbot. I help you look after your mental wellbeing with check-ins, tips and breathing exercises. I'm not a therapist and I can't diagnose anything. Your chats are private to you.",
    ],
    sw: [
      "Mimi ni Chipu, chatbot ya MindQuest inayokusaidia kutunza afya yako ya akili kwa kurekodi hisia, vidokezo na mazoezi ya kupumua. Mimi si mtaalamu wa tiba na siwezi kutambua ugonjwa. Mazungumzo yako ni siri yako.",
    ],
  },
  ask_ideas: {
    en: [
      "Here are a few ideas: take a 10-minute walk, text a friend you trust, put on music you like, or read a short article in Learn. Small things count. Which one feels doable right now?",
      "Keeping busy can really help. You could tidy one small space, try a hobby like drawing or a game, cook something simple, or try the 5-4-3-2-1 grounding exercise on the Support page. What do you feel like trying?",
    ],
    sw: [
      "Haya ni baadhi ya mawazo: tembea kwa dakika 10, mtumie ujumbe rafiki unayemwamini, sikiliza muziki unaoupenda, au soma makala fupi kwenye sehemu ya Jifunze. Hata mambo madogo yanasaidia. Lipi unaweza kufanya sasa hivi?",
      "Kujishughulisha kunaweza kusaidia sana. Unaweza kupanga sehemu ndogo ya chumba chako, kujaribu burudani kama kuchora au mchezo, kupika kitu rahisi, au kufanya zoezi la kutuliza la 5-4-3-2-1 kwenye ukurasa wa Msaada. Ungependa kujaribu lipi?",
    ],
  },
  breathing: {
    en: [
      "Let's breathe together. Tap Start breathing below and follow the circle: in for 4, hold for 4, out for 4, hold for 4. Come back and tell me how you feel after.",
    ],
    sw: [
      "Tupumue pamoja. Gusa Anza kupumua hapa chini ufuate duara: vuta pumzi kwa 4, shikilia kwa 4, toa kwa 4, shikilia kwa 4. Rudi uniambie unajisikiaje baadaye.",
    ],
  },
  declined_breathing: {
    en: ["That's okay. You can also read a short article in Learn, or just keep talking to me."],
    sw: ["Ni sawa. Unaweza pia kusoma makala fupi kwenye sehemu ya Jifunze, au tuendelee kuongea."],
  },
  affirm: {
    en: ["Okay! How are you feeling right now?"],
    sw: ["Sawa! Unajisikiaje sasa hivi?"],
  },
  deny: {
    en: ["No problem. I'm here if you want to talk."],
    sw: ["Hakuna matata. Niko hapo unapohitaji kuongea."],
  },
  nice_to_meet: {
    en: ["Nice to meet you, {name}! How are you feeling today?"],
    sw: ["Nafurahi kukufahamu, {name}! Unajisikiaje leo?"],
  },
  confirm_name: {
    en: ["Just to check: is {name} your name?"],
    sw: ["Nataka kuhakikisha: jina lako ni {name}?"],
  },
  name_declined: {
    en: ["Sorry about that! What would you like me to call you?"],
    sw: ["Samahani! Ungependa nikuite nani?"],
  },
  // Safety question after an indirect message (distress.ts), and what Chipu
  // says if the answer is "no".
  ask_safety: {
    en: [
      "Thank you for telling me{, nick}. That sounds really heavy, and I want to make sure I understand. Are you having thoughts of hurting yourself or ending your life?",
    ],
    sw: [
      "Asante kwa kuniambia{, nick}. Hilo linaonekana zito sana, na nataka kuhakikisha nimekuelewa. Je, una mawazo ya kujidhuru au kujiua?",
    ],
  },
  safety_ok: {
    en: [
      "Thank you for being honest with me. Feeling this worn out is real, and you don't have to carry it alone. I'm here, and if those thoughts ever come, tell me straight away. Do you want to tell me more about what's been happening?",
    ],
    sw: [
      "Asante kwa kuwa mkweli nami. Uchovu huu ni wa kweli, na huhitaji kuubeba peke yako. Niko hapa, na ikiwa mawazo hayo yatakuja, niambie mara moja. Ungependa kunieleza zaidi kilichokuwa kikiendelea?",
    ],
  },
  // Vent mode: Chipu listens and does not try to fix anything.
  vent_start: {
    en: [
      "I'm listening{, nick}. Say as much or as little as you like. I won't rush to fix anything or tell you what to do.",
      "Go ahead{, nick}, I'm here. Nothing you say needs to make sense yet.",
    ],
    sw: [
      "Nakusikiliza{, nick}. Sema kadri unavyotaka. Sitakimbilia kutatua chochote wala kukuambia la kufanya.",
      "Endelea{, nick}, niko hapa. Hakuna unachosema kinachohitaji kueleweka bado.",
    ],
  },
  vent_more: {
    en: [
      "I hear you. That sounds really heavy. What else is on your mind?",
      "Thank you for telling me. I'm still here. Keep going if you want to.",
      "That makes sense, and it's okay to feel that way. What's the hardest part of it?",
      "I'm with you. Take your time.",
    ],
    sw: [
      "Nakusikia. Hilo linaonekana zito sana. Kuna nini kingine akilini mwako?",
      "Asante kwa kuniambia. Bado niko hapa. Endelea ukitaka.",
      "Inaeleweka, na ni sawa kujisikia hivyo. Sehemu ngumu zaidi ni ipi?",
      "Niko nawe. Chukua muda wako.",
    ],
  },
  // Comfort mode: kind words first, one gentle choice.
  comfort_feel_stressed: {
    en: [
      "That's a lot to carry{, nick}, and it makes sense that you feel stretched. You're doing better than you think. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Huo ni mzigo mkubwa{, nick}, na inaeleweka kujisikia umelemewa. Unafanya vizuri kuliko unavyodhani. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_feel_anxious: {
    en: [
      "Worry is exhausting{, nick}, and you're not doing anything wrong by feeling it. You're safe here. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Wasiwasi unachosha{, nick}, na hufanyi kosa lolote kuuhisi. Uko salama hapa. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_feel_sad: {
    en: [
      "I'm sorry it hurts{, nick}. Sadness doesn't mean you're weak, it means something matters to you. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Pole kwa maumivu{, nick}. Huzuni haimaanishi kuwa dhaifu, inamaanisha kuna jambo lenye maana kwako. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_feel_numb: {
    en: [
      "Feeling numb can happen when we've carried too much for too long{, nick}. It doesn't mean something is wrong with you, and you don't have to force yourself to feel anything. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Kujihisi bila hisia kunaweza kutokea tukibeba mengi kwa muda mrefu{, nick}. Haimaanishi kuna tatizo kwako, na huhitaji kujilazimisha kuhisi chochote. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_feel_lonely: {
    en: [
      "I'm really glad you told me{, nick}. Feeling lonely doesn't mean you're unlovable, it means you need connection, and that's human. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Nafurahi sana umeniambia{, nick}. Kujihisi mpweke haimaanishi hupendwi, inamaanisha unahitaji uhusiano, na hilo ni la kibinadamu. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_feel_tired: {
    en: [
      "You sound worn out{, nick}, and rest isn't something you have to earn. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Unaonekana umechoka sana{, nick}, na kupumzika si jambo unalopaswa kulistahili. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  comfort_generic: {
    en: [
      "I'm here with you{, nick}, and there's no pressure to say the right thing. Would you like to tell me more, or just have me stay with you for a bit?",
    ],
    sw: [
      "Niko hapa nawe{, nick}, na hakuna shinikizo la kusema jambo sahihi. Ungependa kunieleza zaidi, au nikae nawe kwa muda tu?",
    ],
  },
  tip_guide: {
    en: ["If you'd like more ideas like this, tap Guide at the top."],
    sw: ["Ukipenda mawazo zaidi kama haya, gusa Guide juu."],
  },
  tip_comfort: {
    en: ["If you'd rather I just stay with you, tap Comfort at the top."],
    sw: ["Ukipendelea nikae nawe tu, gusa Comfort juu."],
  },
  grief: {
    en: [
      "I'm so sorry{, nick}. Losing someone is one of the hardest things there is. There's no right way to feel right now. Would you like to tell me about them, or just have me stay with you?",
      "That is a heavy loss, and I'm sorry. Grief can come in waves, and whatever you or your friend feel is okay. I'm here to listen.",
      "I'm really sorry to hear that. If it's a friend who's grieving, simply being there and listening means a lot. And you matter too, so how are you holding up?",
    ],
    sw: [
      "Pole sana{, nick}. Kumpoteza mtu ni mojawapo ya mambo magumu zaidi. Hakuna njia sahihi ya kuhisi sasa hivi. Ungependa kunieleza kuhusu yeye, au nikae nawe tu?",
      "Hilo ni pigo kubwa, pole sana. Huzuni huja kama mawimbi, na unachohisi wewe au rafiki yako ni sawa. Niko hapa kukusikiliza.",
      "Pole sana kusikia hivyo. Kama ni rafiki anayeomboleza, kuwa naye na kumsikiliza kunamaanisha mengi. Na wewe pia unajali, uko aje?",
    ],
  },
  comfort_more: {
    en: [
      "That sounds really hard, and it's okay to feel the way you do. You're not a burden for saying it out loud.",
      "Thank you for trusting me with that. You don't have to be strong right now.",
      "You've been carrying a lot. I'm glad you're not carrying it silently tonight.",
      "I'm right here. You don't have to find the right words, and you don't have to fix anything tonight.",
      "Whatever you're feeling is allowed. I'm staying with you.",
      "It makes sense that this weighs on you. Take your time, I'm not going anywhere.",
    ],
    sw: [
      "Hilo linaonekana gumu sana, na ni sawa kujisikia hivyo. Wewe si mzigo kwa kusema waziwazi.",
      "Asante kwa kuniamini na hilo. Huhitaji kuwa na nguvu sasa hivi.",
      "Umekuwa ukibeba mengi. Nafurahi huyabebi kimya kimya leo.",
      "Niko hapa. Huhitaji kutafuta maneno sahihi, wala kurekebisha chochote leo usiku.",
      "Chochote unachohisi kinaruhusiwa. Nakaa nawe.",
      "Inaeleweka kwamba hili linakulemea. Chukua muda wako, siendi popote.",
    ],
  },
  comfort_stay: {
    en: [
      "Okay. I'm right here, and there's nothing you need to do or say. Whenever you want to talk, or want a small idea to try, just tell me. 💚",
    ],
    sw: [
      "Sawa. Niko hapa hapa, na hakuna unachohitaji kufanya wala kusema. Ukitaka kuongea, au kupata wazo dogo la kujaribu, niambie tu. 💚",
    ],
  },
  // Chipu notices a pattern over the last two weeks ("pattern"). Only the
  // number of different days is used, never the user's words.
  pattern_ask: {
    en: [
      "Hey{ nick}. I've noticed you've mentioned feeling numb, lonely or disconnected on a few different days lately. Has it been getting harder to manage?",
    ],
    sw: [
      "Habari{ nick}. Nimegundua umetaja kujihisi bila hisia, mpweke au umejitenga katika siku kadhaa tofauti hivi karibuni. Je, imekuwa ngumu zaidi kuvumilia?",
    ],
  },
  pattern_yes: {
    en: [
      "Thank you for telling me. When it has been like this for a while, it really helps to also have a person in your corner, like a counsellor at your university or someone you trust. The Support page has free helplines too, and I'm here as well.",
    ],
    sw: [
      "Asante kwa kuniambia. Mambo yakiwa hivi kwa muda, inasaidia sana kuwa na mtu pembeni yako, kama mshauri wa chuo chako au mtu unayemwamini. Ukurasa wa Msaada pia una nambari za msaada bila malipo, na mimi niko hapa pia.",
    ],
  },
  pattern_no: {
    en: ["I'm glad it hasn't gotten worse. I'm here if that changes, any time."],
    sw: ["Nafurahi haijazidi kuwa mbaya. Niko hapa ikibadilika, wakati wowote."],
  },
  pattern_skip: {
    en: ["That's completely okay. You don't have to explain anything. I'm here whenever you want to talk."],
    sw: ["Ni sawa kabisa. Huhitaji kueleza chochote. Niko hapa wakati wowote ukitaka kuongea."],
  },
  fallback: {
    en: [
      "Sorry, I didn't quite get that. You can tell me how you're feeling, or ask for a breathing exercise.",
      "I'm not sure I followed{, nick}. Could you say it another way? You can also ask me for ideas, encouragement or a breathing exercise.",
      "Hmm, I didn't catch that one. Tell me how you're feeling, or ask for a breathing exercise.",
    ],
    sw: [
      "Samahani, sijaelewa vizuri. Unaweza kuniambia unavyojisikia, au uombe zoezi la kupumua.",
      "Sina uhakika nimekuelewa{, nick}. Unaweza kusema kwa njia nyingine? Pia unaweza kuniomba mawazo, kutiwa moyo au zoezi la kupumua.",
      "Hmm, sijaelewa hiyo. Niambie unavyojisikia, au uombe zoezi la kupumua.",
    ],
  },
  unavailable: {
    en: ["I'm having trouble thinking right now. Please try again in a moment."],
    sw: ["Nina tatizo kidogo sasa hivi. Tafadhali jaribu tena baada ya muda mfupi."],
  },
  crisis: {
    en: [
      "It sounds like you're going through something really painful, and I'm glad you told me. You don't have to face this alone. Please reach out to someone right now:",
    ],
    sw: [
      "Inaonekana unakumbwa na jambo linaloumiza sana. Nashukuru kwa kunielezea. Huhitaji kukabiliana nalo peke yako. Tafadhali wasiliana na mtu sasa hivi:",
    ],
  },
};
