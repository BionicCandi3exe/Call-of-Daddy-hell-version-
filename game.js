"use strict";

let playerName = "Candi";
let currentNodeKey = "battlefield_intro";
let restClickCount = 0; // 统计玩家在同一个节点上连续“继续休息”的次数

function formatText(raw) {
  if (typeof raw !== "string") return raw;
  return raw.replaceAll("[NAME]", playerName);
}

const story = {
  // 你在战场上重伤、濒死，看到两扇门
  battlefield_intro: {
    speaker: "Abyssal Echo",
    text:
      "你在battlefield上被炸得七荤八素，意识一点点往外飘的时候，世界突然安静下来。\n\n" +
      "等你再醒来时，枪声不见了，血腥味不见了，只剩下一片灰白的空间。\n" +
      "面前竖着两扇门：左边写着『Heaven』，右边写着『Hell』。",
    choices: [
      { text: "走向『Heaven』那扇门，我要当小天使！^_^", next: "heaven_reject" },
      { text: "算了，我直接去『Hell』本人要当魅魔哼哼哼( ̀⌄ ́)", next: "hell_stairs_start" }
    ]
  },

  // 天堂拒绝你
  heaven_reject: {
    speaker: "Abyssal Echo",
    text:
      "你刚推开写着『Heaven』的那扇门，强光差点把你眼睛闪瞎。\n\n" +
      "一道冷冰冰的系统声音在耳边炸响：\n\n" +
      "'Access denied. Moral score too low to enter Heaven.'\n\n" +
      "门在你面前砰地关上，差点夹到你的鼻子。\n\n" +
      "人品不够？？……好。那就去地狱吧。",
    choices: [
      { text: "转身去『Hell』那一边", next: "hell_stairs_start" }
    ]
  },

  // 选择地狱，脚下打开螺旋楼梯
  hell_stairs_start: {
    speaker: "Abyssal Echo",
    text:
      "你刚走到写着『Hell』的那扇门旁边，脚下的地面就突然裂开。\n\n" +
      "一条螺旋向下的石头台阶从裂缝里缓缓伸出来，看上去没有尽头。\n" +
      "雾气从裂缝里缓缓涌出，缠在你的脚踝上，凉得有点过分。\n\n" +
      "你深吸一口气，硬着头皮往下走。\n" +
      "不知道为什么，你很确定这条路就是给你准备的。",
    choices: [
      { text: "踏上台阶，开始往下走", next: "hell_stairs_step1" }
    ]
  },

  // 第一次“继续走 / 休息”
  hell_stairs_step1: {
    speaker: "Abyssal Echo",
    text:
      "你一圈一圈往下走，脚步声在石阶上回荡。\n\n" +
      "雾气缠在脚边，空气又冷又潮，你已经感觉不到时间到底过了多久，只知道腿开始有点酸。",
    choices: [
      { text: "休息一下", next: "hell_stairs_rest1" },
      { text: "继续走", next: "hell_stairs_step2" }
    ]
  },

  hell_stairs_rest1: {
    speaker: "Abyssal Echo",
    text:
      "你停在台阶中间坐下，背靠在冰凉的石墙上。\n\n" +
      "这里安静得过分。没有风，没有声音，连自己的回声都像被雾气吃掉了。\n" +
      "只有你的呼吸和心跳在胸腔里一下一下敲着，提醒你还没真正死透。",
    choices: [
      { text: "再休息一会儿", next: "hell_stairs_rest1" },
      { text: "站起来继续往下走", next: "hell_stairs_step2" }
    ]
  },

  // 第二次“继续走 / 休息”
  hell_stairs_step2: {
    speaker: "Abyssal Echo",
    text:
      "你重新站起来，继续沿着螺旋台阶往下走。\n\n" +
      "石阶在脚下无穷无尽地延伸，脚步节奏慢慢变得机械。\n" +
      "膝盖开始发酸，脚底隐隐作痛，每一步都变成了折磨。",
    choices: [
      { text: "靠着墙再休息一会儿", next: "hell_stairs_rest2" },
      { text: "咬牙继续走", next: "hell_stairs_step3" }
    ]
  },

  hell_stairs_rest2: {
    speaker: "Abyssal Echo",
    text:
      "你再次停下，靠着墙慢慢滑坐在台阶上。\n\n" +
      "头顶那一点光已经完全看不见了，只剩石阶在雾气里勉强露出轮廓。\n" +
      "这里安静得像一张褪色的老照片，时间被卡在某一秒里面动也不动。",
    choices: [
      { text: "再发一会儿呆", next: "hell_stairs_rest2" },
      { text: "好吧，继续走", next: "hell_stairs_step3" }
    ]
  },

  // 第三次“继续走 / 休息”
  hell_stairs_step3: {
    speaker: "Abyssal Echo",
    text:
      "你又一次逼自己站起来往下走。\n\n" +
      "这一次，空气开始变得有点热，雾气里多了一点焦灼的味道。\n" +
      "就在你怀疑这条楼梯是不是在无尽循环的时候，前方的黑暗里终于出现了一点摇晃的橘红色光。",
    choices: [
      { text: "停下缓一缓", next: "hell_stairs_rest3" },
      { text: "冲着光走过去", next: "hell_gate" }
    ]
  },

  hell_stairs_rest3: {
    speaker: "Abyssal Echo",
    text:
      "我在离那团光不远的地方停下来，坐在台阶上喘气。\n\n" +
      "那团橘红色的光安静地挂在前方，既不靠近，也不远离，好像在等我自己做决定。\n" +
      "楼梯依旧什么都没发生，只是静静地看着我。",
    choices: [
      { text: "再多坐一会儿", next: "hell_stairs_rest3" },
      { text: "站起来走向那道光", next: "hell_gate" }
    ]
  },

  // 地狱巨门 + Cerberus 出场
  hell_gate: {
    speaker: "Abyssal Echo",
    text:
      "你终于走到那团橘红色光芒的源头。\n\n" +
      "一扇巨大的黑门横在面前，高得看不到顶。门板被地狱火烧得发黑，边缘还有暗红色的烧痕。\n" +
      "门前趴着一只三头犬，大得像hulk级别的怪物，身体铺开像一块活的地毯。\n\n" +
      "三颗头睡得各有各的样子，其中一颗嘴巴张着，口水顺着犬牙一滴一滴往下掉。\n" +
      "你居然觉得它们有点可爱。",
    choices: [
      { text: "走近一点，看看那只三头狗勾", next: "cerberus_observe" }
    ]
  },

  // 选择摸哪一个头
  cerberus_observe: {
    speaker: "Abyssal Echo",
    text:
      "你小心翼翼地靠近那只三头犬。\n\n" +
      "即便在打盹，它身上的压迫感还是让人心脏发紧，但你忍不住伸出手——\n" +
      "你居然想撸地狱看门狗的头。",
    choices: [
      { text: "摸左边那颗流哈喇子的头", next: "cerberus_wake" },
      { text: "摸中间睡得最安稳的那颗头", next: "cerberus_wake" },
      { text: "摸右边正在抽动耳朵的那颗头", next: "cerberus_wake" }
    ]
  },

  // 不管摸哪一颗，三头一起醒
  cerberus_wake: {
    speaker: "Abyssal Echo",
    text:
      "你的指尖刚碰到那层灼热又蓬松的毛，那颗头的眼睛就慢慢睁开了一条缝。\n\n" +
      "它盯着你，sniff，sniff，sniff——\n" +
      "然后整颗头突然精神起来，猛地一抬，把另外两颗头也撞醒了。\n\n" +
      "三对眼睛同时看向我，我只来得及结结巴巴地说：\n" +
      "\"What… happen? Puppies?\"",
    choices: [
      { text: "盯着三颗头发呆", next: "cerberus_react" }
    ]
  },

  cerberus_react: {
    speaker: "Cerberus",
    text:
      "三颗头齐齐死死盯着你\n\n" +
      "然后它们一起叫起来, voices crashing into each other:\n\n" +
      "'IT'S YOU!!'\n" +
      "'You are the one Satan and Lucifer talked about!'\n" +
      "'The one who is supposed to take my shift!'\n\n" +
      "你愣在原地，只能在心里慢吞吞地翻译：\n" +
      "……等一下，什么班？",
    choices: [
      { text: "\"Hold on—what??\"", next: "cerberus_hug" }
    ]
  },

  // Cerberus 开心扑上来狂舔
  cerberus_hug: {
    speaker: "Abyssal Echo",
    text:
      "完全不给我继续吐槽的机会，那只三头犬整个扑了过来。\n\n" +
      "巨大的身体把我整个人卷进一团炽热的毛海里，三颗头兴奋得像三只被放大的小狗：\n\n" +
      "'Finally!! I can go on vacation!!'\n" +
      "'You have no idea how long I've been stuck here!'\n" +
      "'I am so done with guarding this stupid door!'\n\n" +
      "火热又黏稠的唾液糊满你的脸，落在皮肤上火辣辣地烧，沾到衣服的地方还发出细微的“滋滋”声，布料慢慢被腐蚀出小洞。\n" +
      "一只大爪子牢牢按住你，把你压在地上，好像你只是它新得到的咬咬玩具。",
    choices: [
      { text: "\"Puppies, stop! I'm not your toy!\"", next: "cerberus_end" }
    ]
  },

  // 临时收尾，之后再接“签合同、输入名字”
  cerberus_end: {
    speaker: "Abyssal Echo",
    text:
      "我在三头犬的爪子底下艰难地喘气，认真怀疑自己是否真的刚从battlefield上死掉之后，又立刻被安排了一份地狱的新工作。\n\n" +
      "至少可以确定一件事：\n" +
      "不管这是不是梦，我已经被地狱的狗狗登记在册了。\n\n" ,
    choices: [
      { text: "被Cerberus拱进审判堂", next: "cerb_push_hall" }
    ]
  },
  lazy_game_over: {
    speaker: "System",
    text:
      "你在这条螺旋楼梯上一次又一次选择「继续休息」，久到连地狱系统都看不下去了。\n\n" +
      "一行红字在空气中浮现：\n" +
      "'WARNING: Excessive idleness detected.'\n" +
      "'Lazy soul identified. Process terminated.'\n\n" +
      "你还没反应过来，脚下的台阶就像被人按下了Delete键，整段场景直接崩塌成一片黑。\n\n" +
      "GAME OVER。",
    choices: [
      { text: "这次我一定重新做人！啊不...做鬼", next: "battlefield_intro" }
    ]
  },
  cerb_push_hall: {
    speaker: "Abyssal Echo",
    text: "Cerberus开心的用脑袋拱拱，把你拱到审判堂大殿，拱的太用力，你没站稳摔在地上，衣服都被Cerberus的唾液腐蚀成战损版，却还努力的挂在身上。",
    choices: [{ text: "从地上撑起来", next: "cerb_scroll_appears" }]
  },
  cerb_scroll_appears: {
    speaker: "Abyssal Echo",
    text: "一个卷轴出现，Cerberus咬着你的手往签名那一栏按，血红色的签名行在黑暗里发着光。",
    choices: [
      {
        text: "……签名",
        next: "sign_contract",
        setName: true
      },
      {
        text: "拒绝签名：上面密密麻麻写满了字！谁看得懂是什么条款🥲",
        next: "death_no_sense"
      }
    ]
  },
  death_no_sense: {
    speaker: "Abyssal Echo",
    text:
      "你硬生生把手抽回来，拒绝签名，生怕自己签的是什么无期限卖身契。卷轴表面一点点失去光泽，忽然整张纸爆出一圈血色的光，细小的字从纸上爬出来，像虫一样在你视线里乱窜，直到血红色覆满你的视野。\n\n死因：没眼力见。和恶魔做交易还有的选？\nGAME OVER。",
    choices: [{ text: "……对不起，我签🥲", next: "cerb_scroll_appears" }]
  },
  sign_contract: {
    speaker: "Abyssal Echo",
    text:
      "你咬着牙在卷轴底下签上自己的名字：[NAME]。血红色的光顺着字迹一点点蔓延开来，像刻印一样烙进羊皮。Cerberus三颗脑袋一起发出很满意的低吼，又用力一拱，把你往审判堂更深处顶去。",
    choices: [{ text: "踉跄着往前走", next: "keegan_footsteps" }]
  },
  keegan_footsteps: {
    speaker: "Abyssal Echo",
    text: "身后传来极其熟悉的脚步声，节奏沉稳克制，每一步都像事先算好了一样。",
    choices: [
      {
        text: "抬头看看是谁",
        next: "keegan_appear"
      },
      {
        text: "小声嘀咕一句“who…who is that…？”",
        next: "keegan_appear_talk"
      }
    ]
  },
  keegan_appear_talk: {
    speaker: "[NAME]",
    text:
      "“who…who is that…？”[NAME]声音轻得像是只说给自己听。脚步声却一点不受影响，反而一步一步靠近，空气里的温度和压迫感都跟着改变，等你转过身，视野已经被铺天盖地的黑色羽毛占满。",
    choices: [{ text: "抬头", next: "keegan_appear" }]
  },
  keegan_appear: {
    speaker: "Abyssal Echo",
    text:
      "Keegan三对巨大的黑色羽翅几乎把他罩住，羽尖在昏暗的光线里反着冷光，头上还有一个黑但泛光的光圈，像被烧过的金属磨得锃亮。脸更是比天使还…俊美。",
    choices: [{ text: "[NAME]：🥲mommy是….过于美丽所以掉下地狱了吗。", next: "keegan_react" }]
  },
  keegan_react: {
    speaker: "Abyssal Echo",
    text:
      "Keegan低头看了[NAME]一眼，表情几乎没什么变化，只是嘴角很轻很轻地弯了一下。然后他随手一抬，空气里刷地出现一沓卷宗📜，厚得像一块砖头，稳稳落在他手里。",
    choices: [{ text: "你盯着那一沓卷宗发抖", next: "keegan_files" }]
  },
  keegan_files: {
    speaker: "[NAME]",
    text: "“what…is that… mommy🥲（最好不要是我做过的坏事吧，怎么这么厚）”",
    choices: [{ text: "等他回答", next: "keegan_lets_begin" }]
  },
  keegan_lets_begin: {
    speaker: "Abyssal Echo",
    text: "Keegan只是伸手拍了拍[NAME]的头：\n\n“kid. Let’s begin.”",
    choices: [{ text: "[NAME]：Begin Whatttt？🥲", next: "keegan_your_sin" }]
  },
  keegan_your_sin: {
    speaker: "Keegan",
    text: "“your sin.”",
    choices: [
      {
        text: "低头翻开自己的sin账本",
        next: "open_sin_book"
      },
      {
        text: "抬头硬撑：I don't have sin..",
        next: "death_no_remorse"
      }
    ]
  },
  death_no_remorse: {
    speaker: "Abyssal Echo",
    text:
      "[NAME]抬起头，硬着脖子说自己没做错什么，不认罪。空气瞬间安静下来，安静到连呼吸声都显得突兀。\n\nKeegan那三对黑色羽翅在头顶缓缓展开，又像帷幕一样合上，地狱连争辩对错的兴趣都没有。下一秒，你胸口猛地一紧，Keegan修长的手指穿透了你，捏住了心脏。\n\n死因：被Keegan收走不知悔改的灵魂，心梗而死。\nGAME OVER。",
    choices: [{ text: "……Daddy i have sin...", next: "keegan_your_sin" }]
  },
  open_sin_book: {
    speaker: "Abyssal Echo",
    text:
      "[NAME]深吸一口气，把手放到那一沓卷宗上。封皮冰冷又沉重，像整本书就要把人拖进深渊。你慢慢翻开第一页，鲜红的字几乎要从纸上跳出来。",
    choices: [
      {
        text: "往下看你第一条罪状",
        next: "sin1_lust_page"
      }
    ]
  },
  sin1_lust_page: {
    speaker: "Abyssal Echo",
    text:
      "🕊️📖第一页内容 · 大罪其一：Lust（欲）\n" +
      "「你对Ghost微笑的那一晚，你心跳比平时快了16%。\n" +
      "你说你是乖孩子，但你穿了低领的训练服出现在他眼前。\n" +
      "你在任务后说“thanks sir”，语气带着喘息。\n" +
      "你知道他会盯着你看，你知道你在试图引诱教官。」",
    choices: [
      {
        text: "🥲这…这不是我能控制的啊啊啊啊！",
        next: "sin1_lust_accept"
      },
      {
        text: "我没有！！",
        next: "death_no_remorse"
      }
    ]
  },
  sin1_lust_accept: {
    speaker: "[NAME]",
    text:
      "“这…这不是我能控制的啊啊啊啊！🥲”\n\n" +
      "[NAME]一边小声抗议，一边又不敢抬头看Keegan的表情。指尖还搭在那一页的边角上，纸张边缘凉凉的，逼得你不得不继续往下翻。",
    choices: [
      {
        text: "乖乖翻到下一页",
        next: "sin2_sloth_page"
      }
    ]
  },
  sin2_sloth_page: {
    speaker: "Abyssal Echo",
    text:
      "🕊️Keegan继续翻页📄：\n\n" +
      "📖大罪其二：Sloth — 拖延练枪\n" +
      "躺在床上赖床刷了一个小时47分钟的tiktok。并且没有叠被子。",
    choices: [
      {
        text: "🥲Mommy你怎么连这个都写进去！你监控我生活吗？！",
        next: "sin2_sloth_react"
      },
      {
        text: "我没有！！",
        next: "death_no_remorse"
      }
    ]
  },
  sin2_sloth_react: {
    speaker: "Abyssal Echo",
    text:
      "[NAME]忍不住抬头，终于对上了Keegan那双眼睛：\n\n" +
      "“Mommy你怎么连这个都写进去！你监控我生活吗？！”\n\n" +
      "Keegan抬头看了[NAME]一眼，视线稳得像钉子，缓缓道：\n" +
      "“What kind of mommy would I be… if I don’t keep track of my kid’s growth?”\n\n" +
      "[NAME]：……（甚至无法反驳）",
    choices: [
      {
        text: "默默闭嘴，继续听审判",
        next: "sins_overview"
      }
    ]
  },
  sins_overview: {
    speaker: "Abyssal Echo",
    text:
      "🕊️📜卷宗继续 · 全套大罪一览：\n" +
      "1. Lust — 偷看Ghost训练\n" +
      "2. Gluttony — 一口气吃三块提拉米苏还骗Konig是因为“低血糖”\n" +
      "3. Greed — 拿了Soap的一包薯片却只说“我以为是共享的…”\n" +
      "4. Sloth — 拖延练枪\n" +
      "5. Wrath — 对Krueger踹了一脚，虽然他确实欠踹\n" +
      "6. Envy — 偷偷嫉妒Keegan跟女医生聊得很开心\n" +
      "7. Pride — 在训练后偷偷自拍说自己“果然是神颜”🥲",
    choices: [
      {
        text: "继续让Keegan审判你",
        next: "verdict_start"
      },
      {
        text: "……趁现在转身就跑！",
        next: "death_run_from_trial"
      }
    ]
  },
  verdict_start: {
    speaker: "Abyssal Echo",
    text:
      "🕊️最后，Keegan合上卷宗📜，将手放在审判石台上，语调低沉却坚定：\n\n" +
      "“Final verdict:\n" +
      "Guilty\n" +
      "Sentence:\n" +
      "Unconditional parental custody in Hell.”",
    choices: [
      {
        text: "🥲……啥？！是养我一辈子的意思吗？！",
        next: "verdict_react"
      }
    ]
  },
  verdict_react: {
    speaker: "[NAME]",
    text:
      "“……啥？！是养我一辈子的意思吗？！”🥲\n\n" +
      "你怀疑自己是不是听错了：在地狱被宣判的居然不是刑期，而是监护权。",
    choices: [
      {
        text: "抬头看向Keegan",
        next: "verdict_mommy_hug"
      },
      {
        text: "假装没听见，立刻转身跑路",
        next: "death_run_from_trial"
      }
    ]
  },
  death_run_from_trial: {
    speaker: "Abyssal Echo",
    text:
      "[NAME]猛地转身想从审判堂里逃出去，却只来得及迈出半步。\n\n" +
      "身后的脚步声停了，整个审判堂像被人按下静音键。\n\n" +
      "Keegan轻轻叹了一口气：\n" +
      "“kid… why you always try to run away from me?”\n\n" +
      "下一秒，冰凉的手掌穿过你的胸腔，精准地捏住心脏。视野猛地一缩，世界只剩下一声闷响，你甚至来不及尖叫。\n\n" +
      "死因：从审判席逃跑，被Keegan收走你的心脏。\n" +
      "GAME OVER。",
    choices: [
      {
        text: "……我错了mommy...🥲",
        next: "sins_overview"
      }
    ]
  },
  verdict_mommy_hug: {
    speaker: "Abyssal Echo",
    text:
      "🕊️Keegan走下审判席，伸手一捞，把[NAME]整个人捞进怀里。\n\n" +
      "Keegan：“Exactly. Now come here, kid. Let mommy show you what hell really means.”\n\n" +
      "克尔伯洛斯在一旁继续用脑袋推着[NAME]，完全等不及要享受自己的假期，干脆直接把[NAME]叼起来走了。",
    choices: [
      {
        text: "被三头犬叼走（无路可退）",
        next: "verdict_thorn_crown"
      }
    ]
  },
  verdict_thorn_crown: {
    speaker: "Abyssal Echo",
    text:
      "Keegan只是随手一挥，荆棘圈便在空气中凝成形，稳稳卡在[NAME]的额头与四肢上。\n" +
      "利刺缓缓嵌进皮肉，精准的像手术刀，却是被刻意压着力度。\n\n" +
      "[NAME]只是弱弱地嘟囔了一句：\n" +
      "“🥲 is not very hurt. 我说不疼就不疼…嘤嘤嘤…”",
    choices: [
      {
        text: "To be continued…",
        next: "demo_to_be_continued"
      }
    ]
  },
  demo_to_be_continued: {
    speaker: "System",
    text:
      "TO BE CONTINUED：等作者Candi小姐有空继续往地狱深处写[NAME]的后续体验。",
    choices: [
      {
        text: "（占位用，之后再从这里继续写）",
        next: "demo_to_be_continued"
      }
    ]
  }
};

const speakerEl = document.getElementById("speaker");
const dialogueEl = document.getElementById("dialogue");
const choicesEl = document.getElementById("choices");

function renderNode() {
  const node = story[currentNodeKey];
  if (!node) {
    console.error("Missing node:", currentNodeKey);
    return;
  }

  speakerEl.textContent = node.speaker ? formatText(node.speaker) : "";
  dialogueEl.textContent = formatText(node.text);
  choicesEl.innerHTML = "";

  (node.choices || []).forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = formatText(choice.text);
    button.addEventListener("click", () => {
      let nextKey = choice.next;

      // 规则说明：
      // 1. 楼梯“继续休息”那种选项，通常是：点了以后还留在同一个节点，
      //    也就是 choice.next === currentNodeKey。
      // 2. 我们把这种“留在同一节点”的选择当成一次“继续摸鱼”。
      // 3. 如果连续摸鱼 >= 3 次，就触发懒虫 Game Over。

      if (choice.next === currentNodeKey) {
        // 在同一个节点上原地打转，算一次“继续休息”
        restClickCount++;

        if (restClickCount >= 3) {
          // 连续三次原地休息，判定为懒虫，直接 Game Over
          nextKey = "lazy_game_over";
          restClickCount = 0; // 触发之后重置，以免影响下一轮
        }
      } else {
        // 只要做了别的选择（比如“我继续往下走”），说明终于动了，清空计数
        restClickCount = 0;
      }

      if (choice.setName === true) {
        const inputValue = prompt("Write your name on the scroll:");
        playerName = (inputValue && inputValue.trim()) || "Candi";
      }

      currentNodeKey = nextKey;
      renderNode();
    });
    choicesEl.appendChild(button);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderNode();
});
