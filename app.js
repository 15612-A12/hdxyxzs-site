const colleges = {
  east: [
    ["教育学院", "学前教育、教育学、应用心理学、小学教育"],
    ["信息工程学院", "通信工程、计算机科学与技术、网络工程、物流工程、电子信息工程"],
    ["化学化工与材料学院", "化学、制药工程、材料化学、化学工程与工艺"],
    ["生命科学与工程学院", "生物科学、生物技术、食品科学与工程、环境生态工程（中外合作）"],
    ["特殊教育学院", "康复医疗学、特殊教育"],
    ["外国语学院", "商务英语、英语、日语"],
    ["音乐学院", "音乐学、舞蹈表演"],
    ["体育学院", "体育教育、社会体育指导与管理、运动训练"],
    ["夏青传媒学院", "数字媒体艺术、播音与主持艺术"]
  ],
  west: [
    ["数理学院", "数学与应用数学、物理学、统计学"],
    ["文史学院", "汉语言文学、历史学"],
    ["机电学院", "机械设计制造及其自动化、电气工程及其自动化、智能制造工程"],
    ["经济管理学院", "文化产业管理、财务管理、地理科学、经济与金融、数字经济、地理信息科学"],
    ["软件学院", "软件工程、人工智能"],
    ["美术与设计学院", "美术学、视觉传达设计、书法学、环境设计"],
    ["太极文化学院", "体育教育、武术与民族传统教育"],
    ["马克思主义学院", "思想政治教育"]
  ]
};

const answers = [
  {
    keys: ["床帘", "挂床帘", "床帘能挂", "床帘能用"],
    priorityKeys: ["床帘", "挂床帘", "床帘能挂", "床帘能用"],
    priorityWeight: 1000,
    title: "宿舍能挂床帘吗？",
    text: `<p><strong>不能。</strong></p>`
  },
  {
    keys: ["校园跑", "有没有校园跑", "要不要校园跑"],
    priorityKeys: ["校园跑", "有没有校园跑", "要不要校园跑"],
    priorityWeight: 1000,
    title: "学校有校园跑吗？",
    text: `<p><strong>有。</strong>每学期都有校园跑，一般第一学期 40 次，第二学期 60 次，学期内跑完即可。</p>`
  },
  {
    keys: ["通知书", "录取通知书", "通知书发放", "通知书时间", "通知书什么时候到", "提前批", "普通批", "录取发放"],
    priorityKeys: ["通知书", "录取通知书", "通知书发放", "通知书时间", "通知书什么时候到", "提前批", "普通批", "录取发放"],
    priorityWeight: 1000,
    title: "录取通知书什么时候发放？",
    text: `<p>参考 25 年时间：<br>提前批 7 月 18 日录取发放<br>普通批 7 月 28 日陆续发放</p>`
  },
  { keys: ["报到", "材料", "带什么", "开学"], title: "新生报到要带什么？", text: "请准备好<strong>录取通知书、准考证、居民身份证、密封新生档案、身心成长状况调查表和一寸证件照</strong>。档案不要自行拆封，关键材料建议随身携带。" },
  {
    keys: ["宿舍", "住宿", "空调", "几人", "六人间", "4人间", "四人间", "床", "床位", "床垫", "被褥", "上床下桌", "上下床", "独卫", "卫生间", "洗衣", "饮水", "wifi", "网络", "校园网", "查寝", "门禁", "校园跑", "外卖", "共享单车", "电动车", "自行车", "床帘", "违禁", "大功率", "插排", "卷发棒"],
    title: "宿舍与生活条件怎么样？",
    text: `
      <p><strong>房型与费用</strong></p>
      <ul>
        <li>宿舍以 <strong>6 人间</strong>为主，住宿费约 <strong>800 元/年</strong>。</li>
        <li>床位参考尺寸为长 190 cm、宽 90 cm，被褥和床垫可在校超市购买或自带。</li>
        <li>6 人间和部分 4 人间为上下床，部分 4 人间为上床下桌。</li>
      </ul>
      <p><strong>宿舍设施</strong></p>
      <ul>
        <li>宿舍配有空调，部分宿舍有独立卫浴。</li>
        <li>每栋宿舍楼一层设洗衣房，每层配有饮水机。</li>
        <li>宿舍没有免费 Wi-Fi，可使用校园卡办理校园网络账号；知识库参考口径为账号一次性收费 100 元，具体以入校办理通知为准。</li>
      </ul>
      <p><strong>日常生活与管理</strong></p>
      <ul>
        <li>宿舍有查寝和门禁，也有校园跑安排。</li>
        <li>允许点外卖：学校食堂可送到宿舍楼下，校外外卖送到校门口取餐点。</li>
        <li>校园内有共享单车，禁止电动车入校，可以骑自行车。</li>
      </ul>
      <p><strong>宿舍安全提醒</strong></p>
      <ul>
        <li>宿舍不允许悬挂床帘，学校会定期检查。</li>
        <li>禁止携带大功率电器，如电热锅、电暖器、卷发棒等。</li>
        <li>禁止携带无 3C 认证的劣质插排、烟酒火机和管制刀具；违规可能触发断电警告。</li>
      </ul>`
  },
  {
    keys: ["东校区宿舍", "东校区公寓", "东公寓村", "公寓村宿舍", "9栋宿舍", "九栋宿舍", "大套间", "套间结构", "小室", "六人间上下铺", "洗漱间卫生间", "教学区生活区"],
    priorityKeys: ["东校区宿舍", "东校区公寓", "东公寓村", "公寓村宿舍", "9栋宿舍", "九栋宿舍", "大套间", "套间结构"],
    title: "东校区宿舍和生活区怎么样？",
    text: `<p>东校区学生在教学区学习，住宿集中在公寓村。公寓村由 9 栋宿舍楼、食堂和配套商超组成。</p><p>宿舍楼内一个大套间通常包含 2-4 个小室，每个小室为 6 人间上下铺；每个大套间内配有洗漱间、卫生间和洗澡间。</p>`
  },
  {
    keys: ["西校区宿舍", "西校区东区", "西校区西区", "西校区生活区", "西区教学区", "10余栋宿舍", "十余栋宿舍", "西校区公共澡堂", "西校区六人间", "西校区四人间", "八人间"],
    priorityKeys: ["西校区宿舍", "西校区东区", "西校区西区", "西校区生活区", "西区教学区", "10余栋宿舍", "十余栋宿舍", "八人间"],
    title: "西校区宿舍和生活区怎么样？",
    text: `<p>西校区东区主要是学生生活区，设有 10 余栋宿舍楼，并配套学生食堂、公共澡堂、超市和小卖部等。</p><p>宿舍一般分为 6 人间上下铺和 4 人间上床下桌，个别宿舍为 8 人间。西校区西区主要是教学区和行政办公区。</p>`
  },
  {
    keys: ["宿舍有空调吗", "有没有空调", "宿舍空调", "所有宿舍有空调", "主校区空调", "西校区空调"],
    priorityKeys: ["宿舍有空调吗", "有没有空调", "宿舍空调", "所有宿舍有空调", "主校区空调", "西校区空调"],
    priorityWeight: 500,
    title: "学校宿舍有空调吗？",
    text: `<p><strong>有。</strong>主校区和西校区所有宿舍均有空调。</p>`
  },
  {
    keys: ["2026级宿舍", "2026级宿舍分配", "宿舍分配", "宿舍怎么分", "宿舍安排", "分宿舍", "床位分配", "抢床位", "先到先得"],
    priorityKeys: ["2026级宿舍", "2026级宿舍分配", "宿舍分配", "宿舍怎么分", "宿舍安排", "分宿舍", "床位分配", "抢床位", "先到先得"],
    title: "2026 级宿舍怎么分配？",
    text: `<p>2026 级具体宿舍分配需要开学后才能知道。床位需要自行选择，按先到先得的方式确定。</p>`
  },
  {
    keys: ["校区食堂数量", "食堂数量", "几个食堂", "各有一个食堂", "两层食堂", "两层建筑食堂", "主校区公寓村食堂", "西校区有几个食堂"],
    priorityKeys: ["校区食堂数量", "食堂数量", "几个食堂", "各有一个食堂", "两层食堂", "主校区公寓村食堂", "西校区有几个食堂"],
    title: "主校区和西校区各有几个食堂？",
    text: `<p>主校区公寓村和西校区各有一个食堂，两个食堂均为两层建筑。食堂整体干净卫生，菜品口味丰富多样。</p>`
  },
  {
    keys: ["校园环境", "学校环境", "环境优美", "校园有湖", "学校有湖", "湖和鸭子", "校园鸭子", "学校大不大", "校园面积大"],
    priorityKeys: ["校园环境", "学校环境", "环境优美", "校园有湖", "学校有湖", "湖和鸭子", "校园鸭子", "学校大不大"],
    title: "学校的校园环境怎么样？",
    text: `<p><strong>抖音扫码关注小助手抖音账号，查找关于校园环境的视频。</strong></p><img class="answer-media" src="assets/douyin-campus-environment.jpg" alt="邯郸学院小助手抖音账号二维码，抖音号 46586203381">`
  },
  {
    keys: ["宿舍标配", "床铺尺寸", "床尺寸", "床板", "床垫", "被子", "枕头", "床品", "床上用品", "0.9米", "1.9米", "0.9m", "1.9m", "床品邮寄"],
    priorityKeys: ["宿舍标配", "床铺尺寸", "床尺寸", "床板", "床垫", "被子", "枕头", "床品", "床上用品", "床品邮寄"],
    title: "宿舍床铺和床品需要准备什么？",
    text: `<p>宿舍床铺尺寸约为 <strong>0.9 m × 1.9 m</strong>。宿舍只提供床板，床垫、被子、枕头和整套床品都需要自行准备；可以提前网购并邮寄到学校。</p>`
  },
  {
    keys: ["必带生活用品", "衣架", "收纳箱", "洗护用品", "防滑拖鞋", "3C插排", "3c插排", "长线插排", "纸巾", "雨伞", "常用药品", "床帘", "床帘抽查"],
    priorityKeys: ["必带生活用品", "衣架", "收纳箱", "洗护用品", "防滑拖鞋", "3C插排", "3c插排", "长线插排", "纸巾", "雨伞", "常用药品", "床帘"],
    title: "入学必带哪些生活用品？",
    text: `<p>建议准备衣架、收纳箱、洗护用品、防滑拖鞋、符合 3C 认证的长线插排、纸巾、雨伞和常用小药品。</p><p><strong>注意：邯院宿舍不允许使用床帘，学校会定期抽查。</strong></p>`
  },
  {
    keys: ["证件资料", "录取通知书", "身份证", "证件照", "团员档案", "银行卡", "文件袋", "证件袋", "资料防丢"],
    priorityKeys: ["证件资料", "录取通知书", "证件照", "团员档案", "银行卡", "文件袋", "证件袋"],
    title: "入学证件资料怎么准备？",
    text: `<p>请准备录取通知书、身份证、证件照、团员档案和银行卡。建议使用单独的文件袋集中装好，避免遗失。</p>`
  },
  {
    keys: ["严禁携带", "违禁物品", "违禁电器", "电煮锅", "电热毯", "大功率取暖器", "取暖器", "大功率电器", "大件家具", "宿舍放不下"],
    priorityKeys: ["严禁携带", "违禁物品", "违禁电器", "电煮锅", "电热毯", "大功率取暖器", "取暖器", "大功率电器", "大件家具"],
    title: "哪些物品不能带进宿舍？",
    text: `<p>严禁携带电煮锅、电热毯、大功率取暖器等违禁电器。大件家具也不要携带，宿舍空间有限、无法放置；确有需要的生活用品通常可以在校外超市购买。</p>`
  },
  {
    keys: ["行李精简", "精简行李", "厚重课本", "带课本", "带教材", "教材购买", "图书馆藏书", "开学再买教材", "出行负担"],
    priorityKeys: ["行李精简", "精简行李", "厚重课本", "带课本", "带教材", "图书馆藏书", "开学再买教材"],
    title: "课本和教材需要提前带吗？",
    text: `<p>厚重课本不用长途搬运。校内图书馆藏书较齐全，可以开学后再按课程需要购买教材，减轻出行负担。</p>`
  },
  {
    keys: ["行李建议", "分季节带衣服", "分季节添置", "衣物不用带全年", "易碎品", "单独包裹", "快递邮寄", "增减行李", "减少行李", "大件生活用品网购"],
    priorityKeys: ["行李建议", "分季节带衣服", "分季节添置", "衣物不用带全年", "易碎品", "单独包裹", "快递邮寄", "增减行李", "减少行李", "大件生活用品网购"],
    title: "新生行李怎么精简？",
    text: `<p>开学衣物不必一次带齐全年，可按季节逐步添置；易碎物品应单独包裹。大件生活用品可以网购后直接快递到校，更省力，也方便之后按需要增减行李。</p>`
  },
  {
    keys: ["选课系统", "教务选课", "选课", "抢课", "抢体育课", "体育课", "热门课程", "课程名额", "选修课", "补选", "错过选课"],
    priorityKeys: ["选课系统", "教务选课", "抢课", "抢体育课", "热门课程", "课程名额", "补选", "错过选课"],
    title: "大学选课需要注意什么？",
    text: `<p>大一入学稳定后，学校会统一开放校内教务选课系统。下半年通常需要抢体育课，热门课程名额有限、抢课时间固定，一定要提前登录系统等候；错过后只能选择其他课程或等待补选。</p>`
  },
  {
    keys: ["绩点", "综合绩点", "期末绩点", "绩点重要", "挂科", "重修", "奖学金看绩点", "入党推优", "公费师范生分配", "毕业定向分配", "考试挂科"],
    priorityKeys: ["绩点", "综合绩点", "期末绩点", "绩点重要", "挂科", "重修", "奖学金看绩点", "入党推优", "公费师范生分配", "考试挂科"],
    title: "大学绩点重要吗？",
    text: `<p>期末综合绩点是大学阶段的重要衡量标准，会直接影响校级奖学金、入党推优，以及公费师范生毕业定向分配等事项。</p><p><strong>考试尽量不要挂科：</strong>挂科不仅没有绩点，次年还需要参加重修，并会占用课余时间。</p>`
  },
  {
    keys: ["考证", "证书规划", "英语四级", "四级", "CET4", "普通话证书", "普通话二甲", "二甲", "计算机二级", "资格证", "教师资格证", "教资", "四六级", "个人履历"],
    priorityKeys: ["考证", "证书规划", "英语四级", "四级", "普通话证书", "普通话二甲", "计算机二级", "教师资格证", "教资", "四六级"],
    title: "大学期间应该怎么规划考证？",
    text: `<p><strong>大一：</strong>优先取得英语四级和普通话证书；师范专业有普通话要求，语文相关方向通常需要达到二甲。</p><p><strong>大二：</strong>可以准备计算机二级和本专业相关资格证。</p><p>空余时间还可以根据个人需要准备教师资格证、英语四级或六级等考试，丰富个人履历。</p>`
  },
  {
    keys: ["自习地点", "去哪自习", "自习室", "空闲教学楼", "图书馆自习", "图书馆楼层", "东区实训楼", "实训楼教室", "线上预约", "预约自习", "考研自习区", "复习备考", "静音环境", "插座"],
    priorityKeys: ["自习地点", "去哪自习", "自习室", "图书馆自习", "东区实训楼", "线上预约", "预约自习", "考研自习区", "复习备考"],
    title: "学校有哪些自习地点？",
    text: `<p>校内空闲教学楼、图书馆各楼层和东区实训楼教室都可以用于自习，但通常需要线上预约。</p><p>图书馆设有面向考研需求的自习区域，插座、灯光和安静环境比较齐全，适合日常复习与集中备考。</p>`
  },
  {
    keys: ["断水", "断电", "停水", "停电", "断不断水", "断不断电", "水电", "宿舍供电", "宿舍供水", "24小时供电", "24小时供水", "熄灯", "饮用水", "冷热饮用水"],
    priorityKeys: ["断水", "断电", "停水", "停电", "断不断水", "断不断电", "水电", "宿舍供电", "宿舍供水", "熄灯"],
    title: "学校宿舍会断水断电吗？",
    text: `
      <ul>
        <li>宿舍 <strong>24 小时不断电</strong>。建议每天和舍友约定统一熄灯时间，共同维护宿舍秩序。</li>
        <li>每层楼道配有公共饮水机，24 小时供应冷、热饮用水。</li>
        <li>饮水机用水需要在微信中充值水卡后扫码使用，知识库参考口径为 100 元可使用一年多，具体以入校办理通知为准。</li>
      </ul>`
  },
  {
    keys: ["洗澡间", "洗浴", "洗澡", "独立卫浴", "独卫", "公共澡堂", "澡堂", "浴室", "洗衣房", "洗衣机", "烘干机", "自助洗衣", "扫码洗衣"],
    priorityKeys: ["洗澡间", "洗浴", "洗澡", "独立卫浴", "独卫", "公共澡堂", "澡堂", "洗衣房", "洗衣机", "烘干机"],
    title: "学校洗澡和洗衣方便吗？",
    text: `
      <ul>
        <li><strong>洗浴：</strong>东公寓套间自带独立卫浴；西校区配有公共澡堂，价格实惠。</li>
        <li><strong>洗衣：</strong>宿舍楼每层设有自助洗衣机和烘干机，扫码即可使用。</li>
      </ul>`
  },
  {
    keys: ["校内超市", "校园超市", "学校超市", "超市", "买零食", "买日用品", "买文具", "水果店", "日常采购", "生活用品"],
    priorityKeys: ["校内超市", "校园超市", "学校超市", "超市", "买零食", "买日用品", "买文具", "水果店"],
    title: "学校里的超市方便吗？",
    text: `<p>东、西校区都有校园超市，零食、日用品和文具比较齐全；校门口还有水果店、奶茶店和打印店等配套，日常采购通常不需要跑远。</p>`
  },
  {
    keys: ["生病", "就医", "买药", "看病", "校医院", "头疼", "感冒", "问诊", "诊室", "药品", "三甲医院", "医院"],
    priorityKeys: ["生病", "就医", "买药", "看病", "校医院", "头疼", "感冒", "问诊", "三甲医院"],
    title: "在学校生病了去哪里看？",
    text: `<p>校内设有校医院，头疼、感冒等常见小病可以前往问诊，诊室药品价格较低，部分服务甚至免费；如需诊疗较重的疾病，可以乘坐公交前往市区三甲医院。</p>`
  },
  {
    keys: ["话费", "流量", "手机卡", "电话卡", "校园优惠电话卡", "校园WiFi", "校园wifi", "校园网络覆盖", "刷网课", "上网"],
    priorityKeys: ["话费", "流量", "手机卡", "电话卡", "校园优惠电话卡", "校园WiFi", "校园wifi"],
    title: "学校的话费、流量和网络怎么样？",
    text: `<p>开学期间通常会提供校园优惠电话卡。校内宿舍和教学楼覆盖校园 Wi-Fi，可以满足上课、自习和刷网课等日常网络需求；具体办卡套餐、校园网接入方式和资费以开学现场通知为准。</p>`
  },
  {
    keys: ["快递", "邮寄", "行李", "地址", "快递地址", "邮寄地址", "寄到学校", "东校区快递", "西校区快递"],
    priorityKeys: ["快递地址", "邮寄地址", "寄到学校", "东校区快递", "西校区快递"],
    title: "行李可以先寄到学校吗？",
    text: "可以。<strong>东校区</strong>填写河北省邯郸市邯山区学院北路 530 号邯郸学院东校区菜鸟驿站；<strong>西校区</strong>填写河北省邯郸市邯山区光明南大街 199 号邯郸学院西校区快递站。寄出前请再次核对录取校区。"
  },
  {
    keys: ["快递站", "菜鸟驿站", "驿站", "快递营业时间", "收快递", "取快递", "京东", "唯品会", "顺丰", "极兔", "邮政"],
    priorityKeys: ["快递站", "菜鸟驿站", "驿站", "快递营业时间", "收快递", "取快递"],
    title: "校内快递站在哪里？",
    text: `
      <ul>
        <li><strong>位置：</strong>校内快递站位于食堂旁边。</li>
        <li><strong>营业时间：</strong>往年为 9:00-20:00，具体以门店实际安排为准。</li>
        <li><strong>收件快递：</strong>京东、唯品会、顺丰、极兔、邮政。</li>
      </ul>`
  },
  {
    keys: ["火车站", "高铁站", "邯郸站", "邯郸东站", "高铁", "车站离学校", "车站多远"],
    priorityKeys: ["火车站", "高铁站", "邯郸站", "邯郸东站"],
    title: "火车站和高铁站离学校多远？",
    text: `
      <ul>
        <li><strong>邯郸站：</strong>距离学校约 12 分钟路程。</li>
        <li><strong>邯郸东站（高铁站）：</strong>距离学校约 15 分钟路程。</li>
      </ul>`
  },
  {
    keys: ["上课时间", "几点上课", "课程时间", "作息时间", "1.2节", "1、2节", "3.4节", "3、4节", "5.6节", "5、6节", "7.8节", "7、8节", "上午课", "下午课", "错峰上课"],
    priorityKeys: ["上课时间", "几点上课", "课程时间", "1.2节", "3.4节", "5.6节", "7.8节"],
    title: "每天几点上课？",
    text: `
      <p>学校采用错峰上课安排：</p>
      <ul>
        <li><strong>第 1、2 节：</strong>8:00-9:25。</li>
        <li><strong>第 3、4 节：</strong>9:45-11:10。</li>
        <li><strong>第 5、6 节：</strong>14:30-15:55。</li>
        <li><strong>第 7、8 节：</strong>16:15-17:40。</li>
      </ul>`
  },
  {
    keys: ["学校周围", "周围环境", "学校周边", "学校附近", "附近建筑", "周边建筑", "商场", "悦然广场", "赵一鸣", "好想来", "万达广场", "邯郸道", "美乐城"],
    priorityKeys: ["学校周围", "周围环境", "学校周边", "学校附近", "附近建筑", "周边建筑", "悦然广场", "万达广场", "邯郸道", "美乐城"],
    title: "学校周围有哪些生活场所？",
    text: `
      <ul>
        <li><strong>悦然广场：</strong>可吃饭、看电影、购买零食，距离学校约 2 公里。</li>
        <li><strong>赵一鸣零食店、好想来零食店：</strong>距离学校约 1 公里。</li>
        <li><strong>万达广场：</strong>距离学校约 4 公里。</li>
        <li><strong>邯郸道：</strong>距离学校约 6 公里。</li>
        <li><strong>美乐城：</strong>距离学校约 9 公里。</li>
      </ul>`
  },
  {
    keys: ["校内设施", "校园设施", "奶茶店", "幸运咖", "蜜雪冰城", "瑞幸", "咖啡", "健身房", "美食林", "超市", "打印店", "打印机", "打印", "彩印", "黑白打印"],
    priorityKeys: ["校内设施", "校园设施", "奶茶店", "幸运咖", "蜜雪冰城", "瑞幸", "健身房", "超市", "打印店", "打印机"],
    title: "校园内有哪些生活设施？",
    text: `
      <ul>
        <li><strong>饮品店：</strong>幸运咖位于美食林旁边；蜜雪冰城位于主校区、西校区餐厅一层；瑞幸咖啡位于西校区一层餐厅。</li>
        <li><strong>健身房：</strong>位于美食林商场。</li>
        <li><strong>超市：</strong>体育场旁边的美食林。</li>
        <li><strong>打印：</strong>湖对面一行街有打印店，宿舍楼下一层和教室一层也有打印机覆盖；黑白打印约 0.2 元/张，彩色打印约 0.5 元/张。</li>
      </ul>`
  },
  {
    keys: ["交通指南", "公交", "公交车", "公交线路", "怎么到学校", "到校路线", "自驾", "客运站", "汽车站", "邯大高速", "邯郸南立交", "校区通勤", "主校区到西校区", "前往市区", "去市区"],
    priorityKeys: ["交通指南", "自驾", "客运站", "汽车站", "邯大高速", "校区通勤", "主校区到西校区", "前往市区", "去市区"],
    title: "到校和校区通勤怎么走？",
    text: `
      <p><strong>到校路线：</strong></p>
      <ol>
        <li>乘火车到邯郸站：乘 45 路、24 路公交可到主校区；乘 57 路、33 路公交可到西校区。</li>
        <li>乘高铁到邯郸东站：乘 8 路、62 路公交可到主校区；乘 21 路公交可到西校区。</li>
        <li>乘长途汽车到邯郸汽车客运总站：换乘 45 路、24 路公交到主校区，乘 57 路前往西校区。</li>
        <li>自驾到校：走邯大高速，从邯郸南立交下高速，沿学院北路行驶即可抵达两校区。</li>
      </ol>
      <p><strong>校区与市区通勤：</strong></p>
      <ul>
        <li>主校区与西校区相距约 2 公里，校内有共享单车，单程约 5 分钟。</li>
        <li>两校区门口有多条公交线路直达新世纪、美乐城等核心商圈，车程约 15-30 分钟；周末可乘城际公交前往周边县城。</li>
      </ul>`
  },
  {
    keys: ["学分", "到梦空间", "毕业学分", "活动学分", "社团活动学分", "五个板块", "5分毕业"],
    priorityKeys: ["学分", "到梦空间", "毕业学分", "活动学分", "社团活动学分"],
    title: "活动学分有什么要求？",
    text: `<p>学校使用<strong>到梦空间</strong>记录活动学分，参加活动和社团活动可以获得学分。毕业要求累计达到 <strong>5 分</strong>，共分为五个板块，每个板块各需获得 1 分。</p>`
  },
  {
    keys: ["团员", "团组织", "团组织关系", "团组织转接", "智慧团建", "团河北省委", "团员证", "转接介绍信", "团员档案", "线上转接", "线下转接"],
    priorityKeys: ["团员", "团组织", "团组织关系", "团组织转接", "智慧团建", "团员证", "团员档案"],
    title: "团组织关系怎么转接？",
    text: `
      <p><strong>线上转接（智慧团建）：</strong></p>
      <ul>
        <li>账号：身份证号。</li>
        <li>初始密码：身份证号后八位。</li>
        <li>申请转入路径：团河北省委 → 邯郸市 → 邯郸学院团委 → 对应二级学院团总支。</li>
      </ul>
      <p><strong>线下转接：</strong></p>
      <p>报到后，由各学院团委统一组织集中办理纸质团员档案接收；按照辅导员通知提交团员证和转接介绍信即可。</p>`
  },
  {
    keys: ["入伍", "参军", "应征入伍", "保留入学资格", "入伍保留资格", "退伍", "入伍通知书", "入伍材料"],
    priorityKeys: ["入伍", "参军", "应征入伍", "保留入学资格", "退伍", "入伍通知书"],
    title: "应征入伍如何保留入学资格？",
    text: `
      <p><strong>需要准备以下材料：</strong></p>
      <ol>
        <li>《应征入伍普通高等学校录取新生保留入学资格申请表》一式两份。</li>
        <li>入伍通知书复印件。</li>
        <li>录取通知书原件及复印件。</li>
        <li>身份证复印件。</li>
      </ol>
      <p><strong>保留资格时限为退伍后两年内，逾期视为自动放弃入学资格。</strong></p>`
  },
  { keys: ["学费", "费用", "多少钱", "住宿费"], title: "入学费用怎么准备？", text: "师范及经管文史类学费参考为<strong>4,600 元/年</strong>，普通理工类 5,000 元/年，艺术类 8,000 元/年，中外合作专业 18,000 元/年；住宿费约 800 元/年。最终以学校缴费通知为准。" },
  {
    keys: ["门禁", "请假", "外出", "留宿", "周末", "报备", "不归", "半封闭", "智慧邯院"],
    priorityKeys: ["门禁", "请假", "外出", "留宿", "周末", "报备", "不归", "半封闭", "智慧邯院"],
    title: "门禁和请假有什么要求？",
    text: `
      <p><strong>学校实行半封闭式管理：</strong></p>
      <ul>
        <li>周一至周五不可在校外留宿，宿舍门禁时间为 <strong>23:00</strong>。</li>
        <li>申请周末外出时，报备结束时间不可超过门禁时间。</li>
        <li>周末不在宿舍住宿，需要联系辅导员请假。</li>
        <li>请假和周末外出报备均在<strong>智慧邯院 APP</strong>中办理。</li>
      </ul>`
  },
  {
    keys: ["校园卡", "一卡通", "饭卡", "水卡", "充值", "刷脸", "微信缴费", "饮水机扫码", "校园卡使用"],
    priorityKeys: ["校园卡", "一卡通", "饭卡", "水卡", "充值", "刷脸"],
    title: "校园卡怎么使用和充值？",
    text: `
      <p><strong>校园一卡通：</strong>在食堂可以刷脸使用。</p>
      <p><strong>水卡使用：</strong>水卡需要单独充值，可通过微信缴费。</p>
      <p><strong>充值方式：</strong></p>
      <ul>
        <li>水卡充值：每层宿舍都有饮水机，可直接扫码充值。</li>
        <li>饭卡充值：饭卡可关联微信或银行卡，也支持微信、支付宝。</li>
      </ul>`
  },
  {
    keys: ["食堂", "学校食堂", "食堂攻略", "吃饭", "就餐", "菜品", "早餐", "午餐", "正餐", "就餐大厅", "东公寓村", "西校区食堂", "食品安全", "后厨", "餐具消毒", "卫生检查", "5-12元", "消费方式", "食堂刷脸", "窗口付款", "就餐高峰", "错峰就餐", "免费直饮水", "免费汤", "必吃窗口", "大盘鸡面", "肠粉", "烤鸭拌饭", "鸭腿拌饭", "杂粮拌面", "麻辣烫", "家常菜", "麻辣香锅", "肯德基", "云婆小炒", "番茄肥牛锅", "手工水饺"],
    priorityKeys: ["食堂", "学校食堂", "食堂攻略", "菜品", "早餐", "午餐", "正餐", "就餐大厅", "食品安全", "就餐高峰", "错峰就餐", "必吃窗口"],
    title: "邯郸学院食堂怎么样？",
    text: `
      <p><strong>校区分布与食品安全</strong></p>
      <ul>
        <li>东公寓村、西校区各有一栋双层 A 级标准化食堂，合计 4 个独立学生就餐大厅，全校共有 2600 多个就餐座位。</li>
        <li>后厨全程监控、透明可视；食材每日新鲜采购，餐具统一高温消毒，并定期公示卫生检查报告。</li>
      </ul>
      <p><strong>菜品与价格</strong></p>
      <ul>
        <li>菜品覆盖南北风味，适配不同地区新生的口味。</li>
        <li>早餐有现蒸包子、现拉拉面、豆浆油条、杂粮粥、鸡蛋饼、蒸饺和馄饨等。</li>
        <li>正餐有麻辣烫、鸡公煲、盖饭、干锅香锅、小碗家常菜、饺子馄饨等。</li>
        <li>整体价格实惠，日常人均约 <strong>5-12 元</strong>即可吃饱吃好。</li>
      </ul>
      <p><strong>消费方式</strong></p>
      <ul>
        <li>优先绑定校园一卡通，可使用刷脸快速支付。</li>
        <li>不想刷脸，也可以使用微信或支付宝在窗口扫码付款，全程无需随身携带现金。</li>
      </ul>
      <p><strong>错峰与便民提示</strong></p>
      <ul>
        <li>每日中午 12:00、傍晚 18:00 是下课就餐高峰，排队人数较多。</li>
        <li>建议在 11:30 或 12:30、17:30 或 18:30 错峰就餐，通常无需长时间排队。</li>
        <li>食堂每层配有免费直饮水台，各窗口旁通常设有免费例汤。</li>
      </ul>
      <p><strong>推荐窗口</strong></p>
      <ul>
        <li><strong>东公寓食堂一层：</strong>山西运城大盘鸡面、广式肠粉、烤鸭拌饭。</li>
        <li><strong>东公寓食堂二层：</strong>卤香鸭腿拌饭、特色杂粮拌面。</li>
        <li><strong>西校区食堂一层：</strong>味爱特麻辣烫、湘见自选家常菜、麻辣香锅、校内肯德基门店。</li>
        <li><strong>西校区食堂二层：</strong>云婆小炒、番茄肥牛锅、手工水饺。</li>
      </ul>`
  },
  {
    keys: ["学生会", "社团", "纳新", "招新", "社团活动", "报名参加", "选举", "晚自习宣传", "进群了解"],
    priorityKeys: ["学生会", "社团", "纳新", "招新"],
    title: "学生会和社团怎么参加？",
    text: `
      <p><strong>学生会：</strong>通过报名参加，通过选举产生。</p>
      <p><strong>社团：</strong>刚开始会利用晚自习时间到各班走访宣传，有兴趣可以进群了解。刚开始错过也没有关系，后续还会有社团纳新时间。</p>`
  },
  {
    keys: ["助学金", "奖学金", "国家奖学金", "国家助学金", "勤工俭学", "建档立卡", "低保", "帮扶", "生源地助学贷款", "助学贷款", "学生资助", "资助政策"],
    priorityKeys: ["助学金", "奖学金", "勤工俭学", "建档立卡", "低保", "生源地助学贷款", "助学贷款", "学生资助"],
    title: "助学金和奖学金怎么申请？",
    text: `
      <p>学校提供多种奖助与学生资助渠道：</p>
      <ul>
        <li>学校设有助学金，可按要求申请；发放时间不确定，具体以所在学院通知为准。</li>
        <li>国家奖学金、国家助学金和校内勤工俭学的申请条件及时间，以学校和学院当年通知为准。</li>
        <li>建档立卡、低保学生可关注相应的帮扶政策。</li>
        <li>需要办理生源地助学贷款的学生，请提前了解办理流程及所需材料。</li>
      </ul>`
  },
  {
    keys: ["转专业", "换专业", "更换专业", "跨专业", "综评考生", "综评录取", "综合评价录取", "专业调整"],
    priorityKeys: ["转专业", "换专业", "更换专业", "综评考生", "综评录取", "综合评价录取"],
    title: "可以转专业吗？",
    text: `<p>学校允许符合条件的学生申请转专业，但<strong>难度较大</strong>，需要满足多项条件，而且各院系的具体要求可能不同。</p><p><strong>综评考生不可转专业。</strong></p>`
  },
  {
    keys: ["军训", "军训安排", "军训时间", "军训多久", "军训几天", "汇演", "防晒", "水壶", "清凉贴"],
    priorityKeys: ["军训", "军训安排", "军训时间", "军训多久", "军训几天"],
    title: "军训怎么安排？",
    text: `
      <p><strong>军训安排：</strong></p>
      <ul>
        <li>预计军训 14 天左右。</li>
        <li>当前知识库记录的时间为 <strong>2027 年 3 月 1 日</strong>，具体日期以学校和辅导员最新通知为准。</li>
        <li>军训最后会有汇演。</li>
      </ul>
      <p><strong>军训建议：</strong></p>
      <ul>
        <li>准备 SPF50+ 防晒霜。</li>
        <li>准备约 1L 的大水壶。</li>
        <li>准备清凉贴。</li>
      </ul>`
  }
];

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const answerPanel = document.querySelector(".answer-panel");
const answerTitle = document.querySelector("#answer-title");
const answerText = document.querySelector(".answer-text");
let typingSequence = 0;
let typingTimer;

function stopTyping() {
  typingSequence += 1;
  window.clearTimeout(typingTimer);
  answerText.classList.remove("is-typing");
}

function typeAnswer(html) {
  stopTyping();
  answerText.innerHTML = html;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sequence = typingSequence;
  const textNodes = [];
  const walker = document.createTreeWalker(answerText, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim()) continue;
    textNodes.push({ node, characters: [...node.nodeValue] });
    node.nodeValue = "";
  }

  const media = [...answerText.querySelectorAll(".answer-media")];
  media.forEach(item => item.classList.add("typing-pending"));
  answerText.classList.add("is-typing");

  let nodeIndex = 0;
  let characterIndex = 0;

  function typeNextCharacter() {
    if (sequence !== typingSequence) return;

    if (nodeIndex >= textNodes.length) {
      answerText.classList.remove("is-typing");
      media.forEach(item => item.classList.remove("typing-pending"));
      return;
    }

    const current = textNodes[nodeIndex];
    const character = current.characters[characterIndex];
    current.node.nodeValue += character;
    characterIndex += 1;

    if (characterIndex >= current.characters.length) {
      nodeIndex += 1;
      characterIndex = 0;
    }

    const delay = /[。！？；：\n]/.test(character) ? 85 : /[，、]/.test(character) ? 45 : 18;
    typingTimer = window.setTimeout(typeNextCharacter, delay);
  }

  typeNextCharacter();
}

function renderColleges(campus) {
  const list = document.querySelector("#college-list");
  list.innerHTML = colleges[campus].map((college, index) => `
    <article class="college-item">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${college[0]}</h3>
      <p>${college[1]}</p>
    </article>`).join("");
}

function openAnswer(question) {
  const normalized = question.trim();
  const match = answers.map(item => {
    const keywordScore = item.keys.filter(key => normalized.includes(key)).length;
    const priorityScore = (item.priorityKeys || []).filter(key => normalized.includes(key)).length * (item.priorityWeight || 100);
    return { item, score: keywordScore + priorityScore };
  })
    .sort((a, b) => b.score - a.score)[0];
  const result = match && match.score > 0 ? match.item : {
    title: normalized || "我可以帮你查什么？",
    text: "知识库里暂时没有匹配到准确答案。你可以换个更具体的问法，或联系招生办、辅导员和对应二级学院确认。"
  };
  answerTitle.textContent = result.title;
  const answerHtml = result.text.trim().startsWith("<") ? result.text : `<p>${result.text}</p>`;
  typeAnswer(answerHtml);
  answerPanel.classList.add("open");
  answerPanel.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector(".answer-close").focus();
}

function closeAnswer() {
  stopTyping();
  answerPanel.classList.remove("open");
  answerPanel.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelector(".hero-search").addEventListener("submit", event => {
  event.preventDefault();
  openAnswer(document.querySelector("#question-input").value);
});

document.querySelectorAll("[data-question]").forEach(button => {
  button.addEventListener("click", () => openAnswer(button.dataset.question));
});

document.querySelector(".answer-close").addEventListener("click", closeAnswer);
document.querySelector(".answer-backdrop").addEventListener("click", closeAnswer);
document.addEventListener("keydown", event => { if (event.key === "Escape") closeAnswer(); });

document.querySelectorAll("[data-fee]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-fee]").forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", item === button ? "true" : "false");
    });
    document.querySelector("#fee-number").textContent = Number(button.dataset.fee).toLocaleString("zh-CN");
  });
});

document.querySelectorAll("[data-campus]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-campus]").forEach(item => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", item === button ? "true" : "false");
    });
    renderColleges(button.dataset.campus);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  document.body.classList.toggle("nav-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
  mobileNav.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
  if (window.lucide) lucide.createIcons();
});

mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mobileNav.classList.remove("open");
  document.body.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
  mobileNav.setAttribute("aria-hidden", "true");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add("visible"); });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".desktop-nav a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-30% 0px -60%", threshold: 0 });
document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 36), { passive: true });

renderColleges("east");
if (window.lucide) lucide.createIcons();
