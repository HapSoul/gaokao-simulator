export interface SceneChoice {
  text: string;
  minChange: number;
  maxChange: number;
  description: string;
  randomEvents: RandomEvent[];
}

export interface RandomEvent {
  id: string;
  text: string;
  minBonus: number;
  maxBonus: number;
  probability: number;
}

export interface Scene {
  id: string;
  year: number;
  semester: string;
  title: string;
  description: string;
  choices: SceneChoice[];
}

export const scenes: Scene[] = [
  {
    id: 's1',
    year: 1,
    semester: '高一上',
    title: '新的开始',
    description: '踏入高中的第一天，你发现课桌上刻着"XX我爱你"，墙角的蜘蛛网比你脸还大，窗外飞过一只不明生物。你决定：',
    choices: [
      {
        text: '假装没看见，专心学习',
        minChange: 3,
        maxChange: 10,
        description: '你决定做一个正常人。',
        randomEvents: [
          { id: 'e1', text: '突然顿悟：学习的本质是"装"！你开窍了', minBonus: 8, maxBonus: 15, probability: 0.25 },
          { id: 'e2', text: '同桌突然拿出一个榴莲味的文具盒，你窒息了', minBonus: -8, maxBonus: -3, probability: 0.35 },
          { id: 'e3', text: '窗外飞进一只青蛙，它跳进了你书包里', minBonus: -5, maxBonus: 5, probability: 0.3 },
          { id: 'e4', text: '校长从窗边飘过，你不确定他是不是真的', minBonus: -3, maxBonus: 3, probability: 0.2 },
        ]
      },
      {
        text: '加入课桌刻字大队',
        minChange: -2,
        maxChange: 6,
        description: '你说：这叫社交货币。',
        randomEvents: [
          { id: 'e1', text: '你刻的字被学弟学妹们奉为"神作"，成了校园传说', minBonus: 6, maxBonus: 12, probability: 0.2 },
          { id: 'e2', text: '你刻的是班主任的名字，第二天全校都知道了', minBonus: -15, maxBonus: -8, probability: 0.25 },
          { id: 'e3', text: '刻字技术太好，被人请去"代刻"，赚了一笔巨款', minBonus: 3, maxBonus: 8, probability: 0.2 },
          { id: 'e4', text: '你发现课桌有机关，里面藏着前任的恋爱日记', minBonus: -5, maxBonus: 2, probability: 0.25 },
        ]
      },
      {
        text: '去研究那只不明生物',
        minChange: 0,
        maxChange: 8,
        description: '好奇心害死猫，但不害死学霸。',
        randomEvents: [
          { id: 'e1', text: '不明生物其实是伪装的外星人，你获得了神秘力量', minBonus: 10, maxBonus: 18, probability: 0.15 },
          { id: 'e2', text: '你追着它跑遍了整个校园，错过了第一节课', minBonus: -8, maxBonus: -3, probability: 0.35 },
          { id: 'e3', text: '它其实是校长养的神奇宠物，校长对你印象不错', minBonus: 3, maxBonus: 8, probability: 0.25 },
          { id: 'e4', text: '你发现它是校草变的，他求你保密', minBonus: -5, maxBonus: 5, probability: 0.2 },
        ]
      }
    ]
  },
  {
    id: 's2',
    year: 1,
    semester: '高一下',
    title: '期中考试',
    description: '期中考试成绩出来了：你考了58分，隔壁桌考了59分，据说是因为答题卡被风吹走了半张。班主任要求每个人写检讨，你决定：',
    choices: [
      {
        text: '写一篇情真意切的检讨书',
        minChange: 0,
        maxChange: 8,
        description: '态度决定一切。',
        randomEvents: [
          { id: 'e1', text: '检讨书写得太过真情实感，被语文老师拿去当范文朗读', minBonus: 5, maxBonus: 10, probability: 0.25 },
          { id: 'e2', text: '检讨书写成了小说，足足三万字，班主任看哭了', minBonus: 3, maxBonus: 8, probability: 0.2 },
          { id: 'e3', text: '你把检讨书发到了家长群，一夜成名', minBonus: -10, maxBonus: -5, probability: 0.3 },
          { id: 'e4', text: '检讨书里藏了求救暗号，被FBI盯上了', minBonus: -5, maxBonus: 5, probability: 0.15 },
        ]
      },
      {
        text: '质疑成绩的公正性',
        minChange: -3,
        maxChange: 5,
        description: '58分一定有问题！',
        randomEvents: [
          { id: 'e1', text: '你成功找到阅卷系统的bug，成绩被修正，还获得了奖励', minBonus: 8, maxBonus: 15, probability: 0.15 },
          { id: 'e2', text: '你大闹教务处，被请了家长', minBonus: -12, maxBonus: -6, probability: 0.35 },
          { id: 'e3', text: '查分后发现真的少加了20分，你一战成名', minBonus: 5, maxBonus: 10, probability: 0.2 },
          { id: 'e4', text: '班主任觉得你很有潜力，开始特别关注你', minBonus: 3, maxBonus: 6, probability: 0.25 },
        ]
      },
      {
        text: '撕掉成绩单假装什么都没发生',
        minChange: -5,
        maxChange: 3,
        description: '眼不见为净。',
        randomEvents: [
          { id: 'e1', text: '你撕的其实是别人的成绩单，对方哭了三天', minBonus: -10, maxBonus: -3, probability: 0.3 },
          { id: 'e2', text: '你获得了"年度最佳鸵鸟"称号，意外获得勇气buff', minBonus: 2, maxBonus: 6, probability: 0.25 },
          { id: 'e3', text: '成绩单自己长腿跑了，老师觉得你被附身了', minBonus: -3, maxBonus: 3, probability: 0.25 },
          { id: 'e4', text: '你成了全校唯一一个"没有成绩"的人，载入校史', minBonus: -5, maxBonus: 5, probability: 0.15 },
        ]
      }
    ]
  },
  {
    id: 's3',
    year: 2,
    semester: '高二上',
    title: '运动会奇遇',
    description: '运动会上，你被选为班级旗帜手，走方阵时突然一阵妖风吹过，你的裤子掉了。你决定：',
    choices: [
      {
        text: '若无其事继续走，用意志力hold住全场',
        minChange: 2,
        maxChange: 10,
        description: '你选择了社死，但可能名垂青史。',
        randomEvents: [
          { id: 'e1', text: '全校为你鼓掌，你成了"裤子侠"，收获了一票粉丝', minBonus: 8, maxBonus: 15, probability: 0.2 },
          { id: 'e2', text: '你被做成了表情包，在群里流传了十年', minBonus: -8, maxBonus: -3, probability: 0.35 },
          { id: 'e3', text: '有个神秘人说要收你为徒，教你"裤子神功"', minBonus: 5, maxBonus: 12, probability: 0.15 },
          { id: 'e4', text: '你的裤子被风吹到了校长头上，校长当场开悟', minBonus: 3, maxBonus: 8, probability: 0.2 },
        ]
      },
      {
        text: '当场躺平，假装晕倒',
        minChange: -3,
        maxChange: 5,
        description: '战略性撤退。',
        randomEvents: [
          { id: 'e1', text: '你的演技太逼真，校医给你开了三天病假', minBonus: 3, maxBonus: 8, probability: 0.3 },
          { id: 'e2', text: '你真的晕过去了，醒来发现自己成了"晕倒侠"', minBonus: -5, maxBonus: 2, probability: 0.3 },
          { id: 'e3', text: '被扶起来的时候踩到了自己的裤子，再次社死', minBonus: -8, maxBonus: -3, probability: 0.25 },
          { id: 'e4', text: '有人给你做了人工呼吸，是年级第一的那个TA', minBonus: 5, maxBonus: 10, probability: 0.1 },
        ]
      },
      {
        text: '脱掉外衣绑在腰上，化身时尚达人',
        minChange: 0,
        maxChange: 8,
        description: '危机公关大师。',
        randomEvents: [
          { id: 'e1', text: '你的穿搭引爆全校，成为"腰间时尚教主"', minBonus: 5, maxBonus: 10, probability: 0.25 },
          { id: 'e2', text: '你外衣上印着班主任大头照，全校笑疯了', minBonus: -8, maxBonus: -4, probability: 0.25 },
          { id: 'e3', text: '时尚媒体来采访你，你成了校园名人', minBonus: 6, maxBonus: 12, probability: 0.15 },
          { id: 'e4', text: '外衣是班服的，上面写满了同学签名，你感动了', minBonus: 3, maxBonus: 8, probability: 0.25 },
        ]
      }
    ]
  },
  {
    id: 's4',
    year: 2,
    semester: '高二下',
    title: '神秘纸条',
    description: '你收到一张匿名纸条，上面写着："今夜子时，天台见，不见不散"。你决定：',
    choices: [
      {
        text: '准时赴约，管他是人是鬼',
        minChange: -5,
        maxChange: 8,
        description: '赌一把！',
        randomEvents: [
          { id: 'e1', text: '天台上是一个神秘组织，你被邀请加入"学习者联盟"', minBonus: 8, maxBonus: 15, probability: 0.15 },
          { id: 'e2', text: '等了一晚上没来，第二天发现是同桌的恶作剧', minBonus: -8, maxBonus: -3, probability: 0.3 },
          { id: 'e3', text: '你发现天台有宝藏！里面是上一届学长的高考笔记', minBonus: 6, maxBonus: 12, probability: 0.2 },
          { id: 'e4', text: '赴约路上踩到了香蕉皮，住院一周', minBonus: -12, maxBonus: -6, probability: 0.25 },
          { id: 'e5', text: '原来是年级第一的TA想约你一起学习', minBonus: 5, maxBonus: 10, probability: 0.1 },
        ]
      },
      {
        text: '带上防身装备赴约',
        minChange: 0,
        maxChange: 6,
        description: '有备无患。',
        randomEvents: [
          { id: 'e1', text: '你带了水枪、抱枕和零食，TA觉得你很有趣', minBonus: 5, maxBonus: 10, probability: 0.25 },
          { id: 'e2', text: '你带了全套盔甲，被门卫拦下请了家长', minBonus: -10, maxBonus: -5, probability: 0.25 },
          { id: 'e3', text: '防身装备意外派上用场，你制服了一个闯入者', minBonus: 3, maxBonus: 8, probability: 0.2 },
          { id: 'e4', text: '你带的电击棒其实是充电宝，被嘲笑了一整年', minBonus: -5, maxBonus: 0, probability: 0.25 },
        ]
      },
      {
        text: '把这事告诉班主任',
        minChange: -8,
        maxChange: 2,
        description: '安全第一。',
        randomEvents: [
          { id: 'e1', text: '纸条是班主任自己写的，想测试你，被你识破了', minBonus: 5, maxBonus: 10, probability: 0.2 },
          { id: 'e2', text: '你被定性为"告密者"，全班孤立你', minBonus: -15, maxBonus: -8, probability: 0.4 },
          { id: 'e3', text: '班主任调查后发现是连环纸条事件，你成了破案英雄', minBonus: 3, maxBonus: 8, probability: 0.2 },
          { id: 'e4', text: '发纸条的人转学了，没人知道真相', minBonus: -3, maxBonus: 3, probability: 0.2 },
        ]
      }
    ]
  },
  {
    id: 's5',
    year: 3,
    semester: '高三上',
    title: '最后的疯狂',
    description: '高三最后一次元旦晚会，班主任说可以自由表演节目。你决定：',
    choices: [
      {
        text: '来一段rapdiss全班同学',
        minChange: -5,
        maxChange: 10,
        description: 'real talk time。',
        randomEvents: [
          { id: 'e1', text: '你的rap火出圈了，被选秀节目邀请', minBonus: 8, maxBonus: 15, probability: 0.15 },
          { id: 'e2', text: '你说唱的内容太真实，得罪了全班', minBonus: -15, maxBonus: -8, probability: 0.35 },
          { id: 'e3', text: '你的歌词被做成了毕业歌，传唱十年', minBonus: 5, maxBonus: 12, probability: 0.2 },
          { id: 'e4', text: '你忘词了，尴尬了整整三分钟', minBonus: -8, maxBonus: -3, probability: 0.25 },
        ]
      },
      {
        text: 'cosplay成班主任的样子上台',
        minChange: -8,
        maxChange: 5,
        description: '复刻经典。',
        randomEvents: [
          { id: 'e1', text: '班主任觉得你模仿得太像了，决定收你为关门弟子', minBonus: 6, maxBonus: 12, probability: 0.15 },
          { id: 'e2', text: '班主任当场社死，第二天请了病假', minBonus: -12, maxBonus: -5, probability: 0.35 },
          { id: 'e3', text: '你被做成了表情包，成为永远的传说', minBonus: 3, maxBonus: 8, probability: 0.25 },
          { id: 'e4', text: '班主任觉得你很有才，给你介绍了家教兼职', minBonus: 4, maxBonus: 10, probability: 0.2 },
        ]
      },
      {
        text: '安静地唱一首《送别》然后退学',
        minChange: -15,
        maxChange: 5,
        description: '行为艺术。',
        randomEvents: [
          { id: 'e1', text: '全校被你感动哭了，你的故事被写进了校史', minBonus: 8, maxBonus: 15, probability: 0.15 },
          { id: 'e2', text: '你真的退学了，但一年后后悔了', minBonus: -20, maxBonus: -10, probability: 0.4 },
          { id: 'e3', text: '其实你是想开玩笑，但没人笑得出来', minBonus: -8, maxBonus: 0, probability: 0.3 },
          { id: 'e4', text: '你被一个导演看中，邀请你去拍电影', minBonus: 5, maxBonus: 10, probability: 0.1 },
        ]
      }
    ]
  }
];

export const getScenesByYear = (year: number): Scene[] => {
  return scenes.filter(s => s.year === year);
};

export const triggerRandomEvent = (events: RandomEvent[]): RandomEvent | null => {
  for (const event of events) {
    if (Math.random() < event.probability) {
      return event;
    }
  }
  return null;
};

export const calculateChange = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};
