// 菜谱数据：每道菜使用唯一 ID，图片路径为相对于网站首页的地址。
// 新增或修改数据会自动更新首页和详情页。烹饪时间系参考，图片为 AI 生成示意。
const recipes = {
    "tomato": {
        "name": "番茄炒蛋",
        "category": "炒",
        "image": "images/tomato.webp",
        "description": "酸甜开胃，简单易学的经典家常菜",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "番茄：2个（约300克）",
            "鸡蛋：3个",
            "食用油：15毫升",
            "盐：2克",
            "小葱：1根"
        ],
        "steps": [
            "番茄洗净切块，鸡蛋打入碗中搅散，小葱切碎。",
            "中火热锅，加入10毫升食用油。",
            "倒入蛋液，轻轻翻炒至凝固后盛出。",
            "加入剩余5毫升油，中火翻炒番茄约3分钟，直到变软出汁。",
            "倒回鸡蛋，加入盐，翻炒均匀至鸡蛋完全熟透，撒上葱花即可。"
        ],
        "tips": "鸡蛋凝固后不要长时间翻炒，否则容易变老。"
    },
    "cucumber": {
        "name": "凉拌黄瓜",
        "category": "凉拌",
        "image": "images/cucumber.webp",
        "description": "清爽脆嫩，不用开火的简单凉菜",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "黄瓜：2根（约300克）",
            "大蒜：2瓣",
            "生抽：15毫升",
            "香醋：10毫升",
            "香油：5毫升",
            "白糖：2克"
        ],
        "steps": [
            "黄瓜彻底洗净，用刀背轻轻拍裂，再切成小段。",
            "大蒜切碎，加入生抽、香醋、香油和白糖，搅拌均匀。",
            "将调好的料汁倒入黄瓜中，拌匀后静置3分钟即可。"
        ],
        "tips": "凉拌菜要使用干净的刀具和砧板，避免接触生肉。"
    },
    "egg": {
        "name": "葱花蒸蛋",
        "category": "蒸",
        "image": "images/egg.webp",
        "description": "口感嫩滑，掌握水量就能轻松完成",
        "time": "20分钟 · 1人份 · 新手",
        "ingredients": [
            "鸡蛋：2个",
            "温水：150毫升",
            "盐：1克",
            "生抽：5毫升",
            "小葱：1根"
        ],
        "steps": [
            "将鸡蛋打入碗中，加入盐并搅拌均匀。",
            "加入150毫升温水，搅匀后撇去表面浮沫。",
            "蒸锅烧开水，放入蛋液，盖上耐热盘子，中小火蒸约10至15分钟，直至中心完全凝固。",
            "关火，小心取出蒸蛋，加入生抽并撒上葱花。"
        ],
        "tips": "不要使用大火猛蒸，否则蒸蛋容易出现蜂窝状小孔。"
    },
    "noodles": {
        "name": "阳春面",
        "category": "煮",
        "image": "images/noodles.webp",
        "description": "简单鲜香，适合新手的一碗家常面",
        "time": "12分钟 · 1人份 · 新手",
        "ingredients": [
            "细挂面：100克",
            "生抽：15毫升",
            "香油：5毫升",
            "小葱：1根",
            "饮用水：800毫升（煮面用）"
        ],
        "steps": [
            "将小葱洗净切碎，放入面碗中。",
            "在面碗中加入生抽和香油。",
            "锅中加入800毫升水，水开后放入挂面，按照包装标注的时间煮熟。",
            "在碗中加入约250毫升热面汤，再捞入面条并搅拌均匀。"
        ],
        "tips": "煮面时轻轻搅动，防止面条粘在一起或粘锅。"
    },
    "friedEgg": {
        "name": "香煎鸡蛋",
        "category": "煎",
        "image": "images/fried-egg.webp",
        "description": "外香里嫩，简单易学的早餐搭配",
        "time": "5分钟 · 1人份 · 新手",
        "ingredients": [
            "鸡蛋：2个",
            "食用油：5毫升",
            "盐：1克",
            "小葱：半根"
        ],
        "steps": [
            "平底锅开中小火，倒入5毫升食用油。",
            "轻轻打入鸡蛋，转小火慢煎。",
            "待蛋白凝固后轻轻翻面，煎至蛋黄完全凝固。",
            "撒上盐和葱花，关火盛出。"
        ],
        "tips": "全程使用中小火，避免鸡蛋底部煎焦。"
    },
    "cornRibSoup": {
        "name": "玉米排骨汤",
        "category": "炖",
        "image": "images/corn-rib-soup.webp",
        "description": "汤汁鲜甜，简单暖胃的家常炖汤",
        "time": "65分钟 · 2人份 · 新手",
        "ingredients": [
            "排骨：400克",
            "玉米：1根",
            "胡萝卜：1根",
            "生姜：3片",
            "盐：3克",
            "清水：1200毫升",
            "小葱：1根"
        ],
        "steps": [
            "玉米切段，胡萝卜切块，生姜切片。",
            "排骨冷水下锅，煮开后撇去浮沫，捞出沥水。",
            "另起一锅，加入排骨、生姜和1200毫升清水。",
            "大火煮开后转小火，炖煮约30分钟。",
            "加入玉米和胡萝卜，继续炖煮约20分钟，直至排骨熟透软烂。",
            "加入盐调味，撒上葱花即可。"
        ],
        "tips": "炖汤时保持小火微沸，烹饪时间根据排骨大小和软烂程度调整。"
    },
    "braisedWings": {
        "name": "红烧鸡翅",
        "category": "红烧",
        "image": "images/braised-wings.webp",
        "description": "色泽红亮，鲜香入味的经典家常菜",
        "time": "30分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡翅中：6个",
            "生抽：15毫升",
            "老抽：5毫升",
            "白糖：5克",
            "生姜：3片",
            "食用油：10毫升",
            "清水：250毫升",
            "小葱：1根"
        ],
        "steps": [
            "用厨房纸吸干鸡翅表面的水分，生姜切片。",
            "锅中加入食用油，中小火将鸡翅两面煎至金黄。",
            "加入生姜、生抽、老抽和白糖，轻轻翻炒。",
            "倒入250毫升清水，盖上锅盖，中小火焖煮约20分钟。",
            "确认鸡翅完全熟透后，开盖转中火收汁。",
            "待酱汁浓稠并裹住鸡翅后关火，撒上葱花。"
        ],
        "tips": "收汁时注意观察并轻轻翻动鸡翅，避免酱汁烧干粘锅。烹饪时间可根据鸡翅大小调整。"
    },
    "potatoShreds": {
        "name": "醋溜土豆丝",
        "category": "炒",
        "image": "images/dishes/potatoShreds.webp",
        "description": "酸香爽脆的快手素菜",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "土豆300克",
            "青椒30克",
            "食用油10毫升",
            "米醋15毫升",
            "盐2克",
            "大蒜2瓣"
        ],
        "steps": [
            "土豆去皮切细丝，泡清水5分钟后沥干，青椒切丝，大蒜切碎",
            "中火热锅加油，下蒜末炒香",
            "加入土豆丝和青椒，中大火翻炒3至4分钟",
            "加盐和米醋翻炒约30秒，土豆丝熟透即可"
        ],
        "tips": "土豆丝切得粗细一致，洗掉淀粉更不易粘锅"
    },
    "pepperPork": {
        "name": "青椒肉丝",
        "category": "炒",
        "image": "images/dishes/pepperPork.webp",
        "description": "鲜香下饭的肉丝小炒",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "猪里脊200克",
            "青椒150克",
            "生抽15毫升",
            "淀粉5克",
            "食用油15毫升",
            "大蒜2瓣"
        ],
        "steps": [
            "肉切丝，加5毫升生抽和淀粉拌匀腌5分钟",
            "青椒去籽切丝，蒜切碎",
            "中火加10毫升油炒肉丝至变色且熟透，盛出",
            "余油炒蒜和青椒2分钟，倒回肉丝与剩余生抽翻匀"
        ],
        "tips": "肉丝不要切太厚，炒时及时翻动"
    },
    "garlicBroccoli": {
        "name": "蒜蓉西兰花",
        "category": "炒",
        "image": "images/dishes/garlicBroccoli.webp",
        "description": "蒜香清爽，步骤简单",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "西兰花300克",
            "大蒜3瓣",
            "食用油10毫升",
            "盐2克",
            "清水1000毫升"
        ],
        "steps": [
            "西兰花掰小朵洗净，蒜切末",
            "水烧开后下西兰花焯约1分钟，捞出沥干",
            "中火加油炒香蒜末",
            "放西兰花翻炒2分钟，加盐炒至熟透"
        ],
        "tips": "花朵不要太大，焯水后沥干再下锅"
    },
    "bokChoy": {
        "name": "清炒小白菜",
        "category": "炒",
        "image": "images/dishes/bokChoy.webp",
        "description": "清脆鲜嫩的家常青菜",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "小白菜300克",
            "大蒜2瓣",
            "食用油10毫升",
            "盐2克"
        ],
        "steps": [
            "小白菜逐叶洗净沥水，菜梗切段",
            "中火热锅加油和蒜末",
            "先下较厚菜梗翻炒约1分钟，再放叶子",
            "中大火炒至叶片变软、菜梗熟透，加盐即可"
        ],
        "tips": "菜洗完尽量控干水分，避免油溅"
    },
    "pepperEgg": {
        "name": "青椒炒蛋",
        "category": "炒",
        "image": "images/dishes/pepperEgg.webp",
        "description": "微香清甜，适合新手",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡蛋3个",
            "青椒150克",
            "食用油15毫升",
            "盐2克"
        ],
        "steps": [
            "青椒去籽切丝，鸡蛋打散加1克盐",
            "锅中加10毫升油，中火炒蛋至凝固后盛出",
            "加余油炒青椒2至3分钟",
            "倒回鸡蛋，加剩余盐，炒至蛋熟透"
        ],
        "tips": "青椒可选不辣的品种"
    },
    "woodEarEgg": {
        "name": "木耳炒鸡蛋",
        "category": "炒",
        "image": "images/dishes/woodEarEgg.webp",
        "description": "木耳脆嫩，鸡蛋鲜香",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "干木耳10克",
            "鸡蛋3个",
            "小葱1根",
            "食用油15毫升",
            "盐2克",
            "生抽5毫升"
        ],
        "steps": [
            "按包装说明用清水泡发木耳，洗净并撕小朵",
            "烧水将木耳煮熟后充分沥干，鸡蛋打散",
            "中火加10毫升油炒蛋至凝固盛出",
            "加余油炒木耳和葱花，倒回鸡蛋，加盐和生抽炒熟"
        ],
        "tips": "木耳不要长时间室温泡发，也要充分控水"
    },
    "carrotPork": {
        "name": "胡萝卜炒肉片",
        "category": "炒",
        "image": "images/dishes/carrotPork.webp",
        "description": "颜色明亮，鲜甜下饭",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "猪里脊180克",
            "胡萝卜200克",
            "生抽15毫升",
            "淀粉5克",
            "食用油15毫升"
        ],
        "steps": [
            "肉切薄片，加5毫升生抽和淀粉腌5分钟，胡萝卜切薄片",
            "中火加10毫升油炒肉片至熟透盛出",
            "加余油炒胡萝卜，添30毫升水加盖焖2分钟",
            "倒回肉片加剩余生抽，炒匀"
        ],
        "tips": "胡萝卜切得薄，变软更快"
    },
    "kingMushroomPork": {
        "name": "杏鲍菇炒肉",
        "category": "炒",
        "image": "images/dishes/kingMushroomPork.webp",
        "description": "鲜香多汁的简易小炒",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "杏鲍菇250克",
            "猪里脊180克",
            "生抽15毫升",
            "蚝油5毫升",
            "食用油15毫升"
        ],
        "steps": [
            "杏鲍菇切条，猪肉切薄片",
            "中火加10毫升油炒肉至熟透，盛出",
            "余油放杏鲍菇炒4至5分钟至变软",
            "倒回肉片，加生抽和蚝油炒匀"
        ],
        "tips": "杏鲍菇先炒出水分再调味"
    },
    "chiveEgg": {
        "name": "韭菜炒蛋",
        "category": "炒",
        "image": "images/dishes/chiveEgg.webp",
        "description": "葱香浓郁的经典家常菜",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "韭菜150克",
            "鸡蛋3个",
            "食用油15毫升",
            "盐2克"
        ],
        "steps": [
            "韭菜洗净控水切段，鸡蛋打散加1克盐",
            "中火加10毫升油炒蛋至凝固盛出",
            "余油炒韭菜约1分钟",
            "倒回鸡蛋，加余盐，翻炒至鸡蛋熟透"
        ],
        "tips": "韭菜易熟，避免长时间炒"
    },
    "celeryTofu": {
        "name": "芹菜香干",
        "category": "炒",
        "image": "images/dishes/celeryTofu.webp",
        "description": "清香脆嫩，豆香十足",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "芹菜200克",
            "香干150克",
            "大蒜2瓣",
            "食用油10毫升",
            "生抽10毫升",
            "盐1克"
        ],
        "steps": [
            "芹菜去叶洗净切段，香干切条，蒜切碎",
            "中火加油炒蒜",
            "先炒香干1分钟，再放芹菜翻炒3分钟",
            "加生抽和盐，炒至芹菜熟透"
        ],
        "tips": "芹菜较粗时可先短暂焯水"
    },
    "cabbage": {
        "name": "手撕包菜",
        "category": "炒",
        "image": "images/dishes/cabbage.webp",
        "description": "脆嫩酸香的快手小炒",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "包菜300克",
            "大蒜3瓣",
            "食用油10毫升",
            "生抽10毫升",
            "米醋10毫升",
            "盐1克"
        ],
        "steps": [
            "包菜撕成小片，洗净沥干，蒜切片",
            "中火加油炒香蒜片",
            "放包菜中大火翻炒3至4分钟至变软熟透",
            "加生抽、醋和盐快速炒匀"
        ],
        "tips": "用手撕成大小相近的小片，口感更一致"
    },
    "beansPork": {
        "name": "豆角炒肉",
        "category": "炒",
        "image": "images/dishes/beansPork.webp",
        "description": "软嫩豆角配鲜香肉片",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "四季豆250克",
            "猪里脊180克",
            "大蒜2瓣",
            "生抽15毫升",
            "食用油15毫升"
        ],
        "steps": [
            "四季豆去筋洗净切段，肉切薄片",
            "豆角先在沸水中煮至熟软，捞出沥干",
            "中火加油炒蒜和肉片至肉熟透",
            "加豆角、生抽和少量水，翻炒并加盖焖至豆角完全熟透"
        ],
        "tips": "豆角必须煮透，不要只追求脆感"
    },
    "shrimpEgg": {
        "name": "虾仁炒蛋",
        "category": "炒",
        "image": "images/dishes/shrimpEgg.webp",
        "description": "蛋香与鲜虾的组合",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "虾仁150克",
            "鸡蛋3个",
            "食用油15毫升",
            "盐2克",
            "小葱1根"
        ],
        "steps": [
            "虾仁解冻沥干，鸡蛋打散加盐，葱切碎",
            "中火加5毫升油炒虾仁至完全熟透盛出",
            "加余油倒蛋液，待边缘凝固轻推",
            "加入虾仁和葱花，炒至蛋液完全凝固"
        ],
        "tips": "虾仁不要长时间翻炒，熟透后及时盛出"
    },
    "onionBeef": {
        "name": "洋葱炒牛肉",
        "category": "炒",
        "image": "images/dishes/onionBeef.webp",
        "description": "甜香洋葱搭配嫩牛肉",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "牛肉180克",
            "洋葱150克",
            "生抽15毫升",
            "淀粉5克",
            "食用油15毫升"
        ],
        "steps": [
            "牛肉逆纹切薄片，拌5毫升生抽与淀粉腌5分钟",
            "洋葱切丝",
            "中火加10毫升油炒牛肉至全熟盛出",
            "余油炒洋葱3分钟，倒回牛肉与剩余生抽翻匀"
        ],
        "tips": "逆纹切薄片有助于入口软嫩"
    },
    "scapesPork": {
        "name": "蒜苔炒肉",
        "category": "炒",
        "image": "images/dishes/scapesPork.webp",
        "description": "清香爽口的家常下饭菜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "蒜苔250克",
            "猪里脊180克",
            "大蒜2瓣",
            "生抽15毫升",
            "食用油15毫升"
        ],
        "steps": [
            "蒜苔去老根切段，猪肉切丝",
            "中火加油炒蒜和肉丝至全熟盛出",
            "放蒜苔加30毫升水，炒至熟透",
            "倒回肉丝，加生抽快速翻匀"
        ],
        "tips": "较老的蒜苔要去掉硬根"
    },
    "zucchiniEgg": {
        "name": "西葫芦炒蛋",
        "category": "炒",
        "image": "images/dishes/zucchiniEgg.webp",
        "description": "清甜西葫芦配嫩鸡蛋",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "西葫芦250克",
            "鸡蛋3个",
            "食用油15毫升",
            "盐2克"
        ],
        "steps": [
            "西葫芦洗净切薄片，鸡蛋打散",
            "中火加10毫升油炒鸡蛋至凝固盛出",
            "余油炒西葫芦3至4分钟至熟透",
            "倒回鸡蛋加盐炒匀"
        ],
        "tips": "西葫芦本身水分多，不必额外加很多水"
    },
    "homeTofu": {
        "name": "家常炒豆腐",
        "category": "炒",
        "image": "images/dishes/homeTofu.webp",
        "description": "金黄豆腐与彩椒的家常组合",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "北豆腐300克",
            "青椒50克",
            "红椒30克",
            "生抽15毫升",
            "食用油15毫升",
            "清水50毫升"
        ],
        "steps": [
            "豆腐控水切小方块，彩椒切块",
            "不粘锅中火加油煎豆腐至两面金黄",
            "放彩椒炒1分钟，加生抽和清水",
            "小火焖3分钟至食材热透，轻翻装盘"
        ],
        "tips": "豆腐少翻动，防止碎掉"
    },
    "oysterLettuce": {
        "name": "蚝油生菜",
        "category": "炒",
        "image": "images/dishes/oysterLettuce.webp",
        "description": "清甜生菜配简单蚝油汁",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "生菜300克",
            "大蒜2瓣",
            "蚝油15毫升",
            "食用油8毫升",
            "清水30毫升"
        ],
        "steps": [
            "生菜逐叶洗净，蒜切末",
            "中火加油炒香蒜",
            "放生菜快速翻炒至叶片变软",
            "加入蚝油和清水翻匀至熟"
        ],
        "tips": "蚝油有咸味，先调味再决定是否加盐"
    },
    "waterSpinach": {
        "name": "清炒空心菜",
        "category": "炒",
        "image": "images/dishes/waterSpinach.webp",
        "description": "蒜香清鲜的绿叶菜",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "空心菜300克",
            "大蒜3瓣",
            "食用油10毫升",
            "盐2克"
        ],
        "steps": [
            "去掉老梗，洗净控水，将茎和叶分开",
            "中火加油炒蒜末",
            "先下茎炒1分钟，再加入叶子",
            "中大火翻炒至熟透，加盐出锅"
        ],
        "tips": "茎叶分开放，熟度更均匀"
    },
    "shiitakeGreens": {
        "name": "香菇炒青菜",
        "category": "炒",
        "image": "images/dishes/shiitakeGreens.webp",
        "description": "鲜香香菇搭配绿叶菜",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "鲜香菇150克",
            "小白菜200克",
            "大蒜2瓣",
            "食用油10毫升",
            "生抽10毫升"
        ],
        "steps": [
            "香菇洗净切片，小白菜洗净分段",
            "中火加油炒香菇3分钟至出汁",
            "加菜梗和蒜炒1分钟，再加叶子",
            "倒生抽炒至全部熟透"
        ],
        "tips": "先炒香菇，口感与香气更充分"
    },
    "kungPaoChicken": {
        "name": "宫保鸡丁",
        "category": "炒",
        "image": "images/dishes/kungPaoChicken.webp",
        "description": "酸甜微辣的家常简化版",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡胸肉250克",
            "熟花生30克",
            "大葱40克",
            "生抽15毫升",
            "米醋10毫升",
            "白糖5克",
            "淀粉5克",
            "食用油15毫升",
            "干辣椒1个"
        ],
        "steps": [
            "鸡肉切丁，拌5毫升生抽和淀粉腌5分钟，葱切段",
            "将余下生抽、醋、糖与30毫升水混合成汁",
            "中火加油炒鸡丁至熟透，加入葱和辣椒",
            "倒调味汁炒浓，加入熟花生翻匀"
        ],
        "tips": "新手可省略辣椒，花生最后放更脆"
    },
    "tomatoCauliflower": {
        "name": "番茄炒花菜",
        "category": "炒",
        "image": "images/dishes/tomatoCauliflower.webp",
        "description": "酸甜番茄汁包裹花菜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "花菜300克",
            "番茄200克",
            "食用油10毫升",
            "盐2克",
            "大蒜2瓣"
        ],
        "steps": [
            "花菜分小朵洗净，番茄切块，蒜切末",
            "花菜沸水焯3分钟，沥干",
            "中火加油炒蒜与番茄至软出汁",
            "加入花菜和盐，翻炒至熟透"
        ],
        "tips": "焯水能缩短炒制时间"
    },
    "bellPepperChicken": {
        "name": "彩椒炒鸡胸肉",
        "category": "炒",
        "image": "images/dishes/bellPepperChicken.webp",
        "description": "鲜嫩鸡丁与缤纷彩椒",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡胸肉250克",
            "彩椒200克",
            "生抽15毫升",
            "淀粉5克",
            "食用油15毫升"
        ],
        "steps": [
            "鸡肉切小丁，拌5毫升生抽和淀粉，彩椒切丁",
            "中火加10毫升油炒鸡丁至熟透盛出",
            "余油炒彩椒2分钟",
            "倒回鸡丁和剩余生抽，快速翻匀"
        ],
        "tips": "鸡肉切小且大小一致，减少熟度不均"
    },
    "sweetSourLotus": {
        "name": "糖醋莲藕",
        "category": "炒",
        "image": "images/dishes/sweetSourLotus.webp",
        "description": "酸甜脆嫩的莲藕片",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "莲藕300克",
            "米醋15毫升",
            "白糖8克",
            "盐1克",
            "食用油10毫升"
        ],
        "steps": [
            "莲藕去皮切薄片，清水冲洗",
            "米醋、糖、盐和30毫升水调成汁",
            "中火加油，下藕片翻炒3分钟",
            "倒汁继续炒到藕片熟透、汁均匀"
        ],
        "tips": "藕片切薄些，容易入味"
    },
    "garlicEggplant": {
        "name": "蒜蓉蒸茄子",
        "category": "蒸",
        "image": "images/dishes/garlicEggplant.webp",
        "description": "软嫩茄子淋上蒜香料汁",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "茄子300克",
            "大蒜3瓣",
            "生抽15毫升",
            "香醋5毫升",
            "香油5毫升",
            "小葱1根"
        ],
        "steps": [
            "茄子洗净切成长条，平铺在耐热盘",
            "蒸锅水开后蒸10至12分钟至茄子软透",
            "蒜切末与生抽、醋、香油搅匀",
            "关火取盘淋料汁，撒葱花"
        ],
        "tips": "蒸熟后筷子能轻松穿过茄子"
    },
    "steamedBass": {
        "name": "清蒸鲈鱼",
        "category": "蒸",
        "image": "images/dishes/steamedBass.webp",
        "description": "鲜嫩鱼肉搭配葱姜",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "处理好的鲈鱼1条约450克",
            "生姜10克",
            "小葱2根",
            "蒸鱼豉油15毫升",
            "食用油10毫升"
        ],
        "steps": [
            "鱼擦干水分，去残余鱼鳞，鱼身划浅刀，盘底铺姜葱",
            "水烧开后放鱼，中火蒸约10至12分钟，确认鱼肉完全熟透",
            "关火取鱼，倒掉盘中部分水分，铺新鲜葱丝",
            "锅中油热后关火，小心淋在葱丝上再淋豉油"
        ],
        "tips": "蒸鱼时间随大小调整，小心鱼刺"
    },
    "mushroomChickenSteam": {
        "name": "香菇蒸鸡",
        "category": "蒸",
        "image": "images/dishes/mushroomChickenSteam.webp",
        "description": "香菇鲜味渗入软嫩鸡肉",
        "time": "35分钟 · 2人份 · 新手",
        "ingredients": [
            "去骨鸡腿肉300克",
            "鲜香菇150克",
            "生抽15毫升",
            "生姜5克",
            "淀粉5克",
            "食用油5毫升"
        ],
        "steps": [
            "鸡肉切小块，香菇切片，姜切丝",
            "鸡块加生抽、姜、淀粉和油拌匀腌10分钟",
            "加入香菇拌匀并平铺耐热盘",
            "水开后中火蒸约18至22分钟，确认鸡肉完全熟透"
        ],
        "tips": "肉块不要堆得太厚，以免受热不均"
    },
    "vermicelliShrimp": {
        "name": "蒜蓉粉丝蒸虾",
        "category": "蒸",
        "image": "images/dishes/vermicelliShrimp.webp",
        "description": "粉丝吸收鲜虾与蒜蓉香味",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "鲜虾250克",
            "干粉丝50克",
            "大蒜4瓣",
            "生抽15毫升",
            "食用油8毫升",
            "小葱1根"
        ],
        "steps": [
            "粉丝按包装泡软剪短，虾去虾线后沥干",
            "粉丝铺底，虾平铺在上面",
            "中火用油炒香蒜末，加生抽并铺在虾上",
            "沸水入锅蒸8至10分钟，确认虾完全熟透，撒葱花"
        ],
        "tips": "虾大小不同，蒸制时间需要调整"
    },
    "mincedTofuSteam": {
        "name": "肉末蒸豆腐",
        "category": "蒸",
        "image": "images/dishes/mincedTofuSteam.webp",
        "description": "软嫩豆腐搭配咸香肉末",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "嫩豆腐300克",
            "猪肉末150克",
            "生抽15毫升",
            "淀粉5克",
            "小葱1根",
            "香油5毫升"
        ],
        "steps": [
            "豆腐切厚片放耐热盘，肉末拌生抽和淀粉",
            "均匀铺肉末在豆腐上",
            "蒸锅水开后中火蒸约15分钟至肉末完全熟透",
            "取出淋香油并撒葱花"
        ],
        "tips": "肉末铺薄一点，受热更均匀"
    },
    "pumpkinCustard": {
        "name": "南瓜蒸蛋",
        "category": "蒸",
        "image": "images/dishes/pumpkinCustard.webp",
        "description": "南瓜清甜与蒸蛋嫩滑结合",
        "time": "35分钟 · 1人份 · 新手",
        "ingredients": [
            "小贝贝南瓜1个约350克",
            "鸡蛋1个",
            "温水70毫升",
            "盐1克"
        ],
        "steps": [
            "南瓜洗净切掉顶部，挖去籽瓤",
            "水开后先蒸空南瓜12分钟至内壁开始变软",
            "鸡蛋加温水和盐打匀，倒入南瓜至七分满",
            "继续中小火蒸约12至15分钟，至蛋羹中心完全凝固且南瓜熟透"
        ],
        "tips": "南瓜大小影响时间，不要将蛋液装太满"
    },
    "steamedPumpkin": {
        "name": "清蒸南瓜",
        "category": "蒸",
        "image": "images/dishes/steamedPumpkin.webp",
        "description": "南瓜本身的软糯清甜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "南瓜400克",
            "清水1000毫升"
        ],
        "steps": [
            "南瓜洗净去籽，切成约2厘米厚片",
            "耐热盘平铺南瓜片",
            "蒸锅水开后放入，中火蒸约12至15分钟",
            "用筷子确认软透后关火取出"
        ],
        "tips": "不同品种南瓜的熟制时间不同"
    },
    "garlicNapa": {
        "name": "蒜蓉蒸娃娃菜",
        "category": "蒸",
        "image": "images/dishes/garlicNapa.webp",
        "description": "软嫩清甜的简易蒸菜",
        "time": "18分钟 · 2人份 · 新手",
        "ingredients": [
            "娃娃菜300克",
            "大蒜3瓣",
            "生抽15毫升",
            "食用油8毫升"
        ],
        "steps": [
            "娃娃菜洗净切长条，平铺盘中",
            "蒜切末，用油中小火炒香",
            "蒜末和生抽均匀铺在菜上",
            "沸水入锅蒸约10分钟至菜梗熟软"
        ],
        "tips": "菜梗较厚可以切得更细"
    },
    "blackBeanRibs": {
        "name": "豉汁蒸排骨",
        "category": "蒸",
        "image": "images/dishes/blackBeanRibs.webp",
        "description": "豉香浓郁的嫩排骨",
        "time": "40分钟 · 2人份 · 新手",
        "ingredients": [
            "斩小块排骨350克",
            "豆豉10克",
            "生抽10毫升",
            "淀粉5克",
            "大蒜2瓣",
            "食用油5毫升"
        ],
        "steps": [
            "排骨沥干，豆豉和蒜切碎",
            "与生抽、淀粉、油拌匀腌10分钟",
            "排骨平铺浅盘，沸水入锅蒸25分钟左右",
            "检查排骨完全熟透且肉质软嫩后关火"
        ],
        "tips": "排骨小块薄铺，时间要随块大小调整"
    },
    "steamedSweetPotato": {
        "name": "蒸红薯",
        "category": "蒸",
        "image": "images/dishes/steamedSweetPotato.webp",
        "description": "软糯自然甜的简单主食",
        "time": "30分钟 · 2人份 · 新手",
        "ingredients": [
            "红薯400克",
            "清水1000毫升"
        ],
        "steps": [
            "红薯洗净并切成均匀大块",
            "蒸锅烧开水，放红薯",
            "中火蒸20至25分钟",
            "筷子能轻松穿透中心即可"
        ],
        "tips": "大块需要更久，切小块更省时"
    },
    "steamedBroccoli": {
        "name": "清蒸西兰花",
        "category": "蒸",
        "image": "images/dishes/steamedBroccoli.webp",
        "description": "原味清香的简单蒸蔬菜",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "西兰花300克",
            "盐1克",
            "香油5毫升"
        ],
        "steps": [
            "西兰花掰成小朵，洗净粗茎切片",
            "蒸锅水开后将西兰花放入浅盘",
            "中火蒸约5至7分钟至熟",
            "拌盐与香油即可"
        ],
        "tips": "花朵大小相近更容易同时熟"
    },
    "cornPorkPatty": {
        "name": "玉米蒸肉饼",
        "category": "蒸",
        "image": "images/dishes/cornPorkPatty.webp",
        "description": "玉米清甜搭配鲜嫩肉饼",
        "time": "30分钟 · 2人份 · 新手",
        "ingredients": [
            "猪肉末250克",
            "玉米粒80克",
            "生抽15毫升",
            "淀粉5克",
            "清水20毫升",
            "小葱1根"
        ],
        "steps": [
            "肉末与生抽、淀粉和清水搅匀",
            "拌入玉米粒，铺成约1.5厘米厚饼",
            "水开后中火蒸约15至20分钟至肉饼中心完全熟透",
            "撒葱花装盘"
        ],
        "tips": "肉饼厚度一致，中心更容易熟透"
    },
    "quailMushroomSteam": {
        "name": "香菇蒸鹌鹑蛋",
        "category": "蒸",
        "image": "images/dishes/quailMushroomSteam.webp",
        "description": "一口一个的小巧蒸菜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "鲜香菇8朵",
            "鹌鹑蛋8个",
            "生抽10毫升",
            "小葱1根"
        ],
        "steps": [
            "香菇洗净去蒂，帽朝下排列在耐热盘",
            "每朵香菇中打入1个鹌鹑蛋",
            "水开后中火蒸8至10分钟，直至蛋液完全凝固",
            "撒葱花并淋少量生抽"
        ],
        "tips": "选帽较深的香菇，摆放稳定"
    },
    "steamedPotato": {
        "name": "蒸土豆",
        "category": "蒸",
        "image": "images/dishes/steamedPotato.webp",
        "description": "绵软土豆做法零难度",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "土豆400克",
            "盐1克",
            "小葱1根"
        ],
        "steps": [
            "土豆去皮洗净切成约3厘米块",
            "水烧开后放入蒸锅",
            "中火蒸15至20分钟至筷子轻松穿过",
            "撒盐和葱花，趁热食用"
        ],
        "tips": "不要食用发绿或明显发芽的土豆"
    },
    "seaweedEggSoup": {
        "name": "紫菜蛋花汤",
        "category": "煮",
        "image": "images/dishes/seaweedEggSoup.webp",
        "description": "鲜香清汤中的柔软蛋花",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "干紫菜5克",
            "鸡蛋2个",
            "清水600毫升",
            "盐2克",
            "香油5毫升",
            "小葱1根"
        ],
        "steps": [
            "紫菜按包装说明清洗，鸡蛋打散，葱切碎",
            "锅中水烧开，加入紫菜煮1分钟",
            "保持微沸，缓慢淋蛋液并煮至蛋花完全凝固",
            "加盐、香油、葱花关火"
        ],
        "tips": "蛋液沿锅边慢慢淋，蛋花会更细"
    },
    "tomatoEggSoup": {
        "name": "番茄鸡蛋汤",
        "category": "煮",
        "image": "images/dishes/tomatoEggSoup.webp",
        "description": "酸甜番茄与鲜嫩蛋花",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "番茄250克",
            "鸡蛋2个",
            "水600毫升",
            "食用油5毫升",
            "盐2克"
        ],
        "steps": [
            "番茄洗净切小块，鸡蛋打散",
            "中火加油炒番茄约2分钟至出汁",
            "加水烧开并煮3分钟，慢淋蛋液",
            "待蛋花全部凝固后加盐即可"
        ],
        "tips": "番茄先炒软，汤更鲜甜"
    },
    "greensTofuSoup": {
        "name": "青菜豆腐汤",
        "category": "煮",
        "image": "images/dishes/greensTofuSoup.webp",
        "description": "清淡鲜美的快手汤",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "小白菜150克",
            "嫩豆腐200克",
            "水600毫升",
            "盐2克",
            "香油5毫升"
        ],
        "steps": [
            "青菜逐叶洗净切段，豆腐切小块",
            "水烧开后加入豆腐，中火煮3分钟",
            "放菜梗，再放叶子煮至熟透",
            "盐与香油调味"
        ],
        "tips": "豆腐入锅后轻轻搅动"
    },
    "tomatoEggNoodles": {
        "name": "番茄鸡蛋面",
        "category": "煮",
        "image": "images/dishes/tomatoEggNoodles.webp",
        "description": "番茄汤底浓郁的家常面",
        "time": "15分钟 · 1人份 · 新手",
        "ingredients": [
            "挂面100克",
            "番茄200克",
            "鸡蛋1个",
            "食用油5毫升",
            "水500毫升",
            "盐2克"
        ],
        "steps": [
            "番茄切小块，鸡蛋打散",
            "中火加油炒番茄出汁，加水烧开",
            "下挂面按包装时间煮熟",
            "最后淋入蛋液，煮至完全凝固，加盐"
        ],
        "tips": "面条下锅后轻轻搅散"
    },
    "milletPorridge": {
        "name": "小米粥",
        "category": "煮",
        "image": "images/dishes/milletPorridge.webp",
        "description": "软糯米香的简单早餐",
        "time": "30分钟 · 2人份 · 新手",
        "ingredients": [
            "小米60克",
            "清水800毫升"
        ],
        "steps": [
            "小米用清水冲洗两遍并沥干",
            "锅中加水烧开，再下小米搅匀",
            "转小火煮约25分钟，中途搅动防粘",
            "米粒开花、粥变浓稠即可"
        ],
        "tips": "锅盖留缝，小火防止溢锅"
    },
    "boiledCorn": {
        "name": "水煮玉米",
        "category": "煮",
        "image": "images/dishes/boiledCorn.webp",
        "description": "原味甜玉米，轻松煮熟",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "甜玉米2根",
            "清水1200毫升"
        ],
        "steps": [
            "玉米去外皮与须，洗净切成两段",
            "放锅加水没过玉米，开大火",
            "水开后转中火煮约12至15分钟",
            "玉米粒熟透后关火捞出"
        ],
        "tips": "老玉米比甜玉米需要更长时间"
    },
    "boiledEgg": {
        "name": "水煮鸡蛋",
        "category": "煮",
        "image": "images/dishes/boiledEgg.webp",
        "description": "学会控制水煮时间",
        "time": "12分钟 · 1人份 · 新手",
        "ingredients": [
            "鸡蛋2个",
            "清水800毫升"
        ],
        "steps": [
            "鸡蛋放锅中，加冷水没过蛋面",
            "中火加热至水开",
            "保持微沸煮约9至10分钟",
            "关火后将鸡蛋放入干净冷水冷却，剥壳"
        ],
        "tips": "不要让鸡蛋长时间在剧烈沸腾的水中碰撞"
    },
    "shrimpWonton": {
        "name": "鲜虾馄饨",
        "category": "煮",
        "image": "images/dishes/shrimpWonton.webp",
        "description": "简单煮馄饨的清鲜汤底",
        "time": "15分钟 · 1人份 · 新手",
        "ingredients": [
            "冷冻鲜虾馄饨150克",
            "水700毫升",
            "小葱1根",
            "紫菜3克",
            "生抽5毫升"
        ],
        "steps": [
            "按包装说明准备馄饨，葱洗净切碎",
            "锅中水烧开，下馄饨轻轻推散",
            "按包装时间煮至馄饨皮和馅完全熟透",
            "碗中放葱、紫菜、生抽，盛入馄饨和热汤"
        ],
        "tips": "浮起来不一定表示内馅已熟，遵循包装说明"
    },
    "spinachVermicelliSoup": {
        "name": "菠菜粉丝汤",
        "category": "煮",
        "image": "images/dishes/spinachVermicelliSoup.webp",
        "description": "清爽菠菜和柔软粉丝",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "菠菜150克",
            "干粉丝50克",
            "水600毫升",
            "盐2克",
            "香油5毫升"
        ],
        "steps": [
            "粉丝按包装泡软，菠菜洗净切段",
            "另烧水焯菠菜约1分钟并捞出",
            "汤锅烧开水，加粉丝煮至熟软",
            "加菠菜煮透，盐和香油调味"
        ],
        "tips": "粉丝容易吸水，汤不够可补热水"
    },
    "greensEggNoodles": {
        "name": "小青菜鸡蛋面",
        "category": "煮",
        "image": "images/dishes/greensEggNoodles.webp",
        "description": "鲜香简单的一碗鸡蛋面",
        "time": "15分钟 · 1人份 · 新手",
        "ingredients": [
            "挂面100克",
            "小青菜80克",
            "鸡蛋1个",
            "水600毫升",
            "生抽10毫升",
            "香油5毫升"
        ],
        "steps": [
            "小青菜洗净，碗中放生抽与香油",
            "水烧开后放挂面，按包装时间煮",
            "加入青菜和打入的鸡蛋，煮至青菜和鸡蛋熟透",
            "面碗加热汤，再盛入面条与鸡蛋"
        ],
        "tips": "蛋液可打散后下锅，更易判断凝固状态"
    },
    "mushroomSoup": {
        "name": "菌菇汤",
        "category": "煮",
        "image": "images/dishes/mushroomSoup.webp",
        "description": "鲜香菌菇熬出的清汤",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "鲜香菇100克",
            "金针菇100克",
            "白玉菇100克",
            "清水700毫升",
            "盐2克",
            "小葱1根"
        ],
        "steps": [
            "菌菇去根洗净，香菇切片",
            "水烧开后加入香菇和白玉菇",
            "中火煮8分钟，再下金针菇继续煮5分钟左右至所有菌菇熟透",
            "加盐撒葱花"
        ],
        "tips": "只用正规渠道购买的可食用菌菇"
    },
    "boiledShrimp": {
        "name": "白灼虾",
        "category": "煮",
        "image": "images/dishes/boiledShrimp.webp",
        "description": "鲜虾原味配简单蘸料",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "鲜虾300克",
            "姜5克",
            "水1000毫升",
            "生抽15毫升",
            "香醋5毫升"
        ],
        "steps": [
            "虾去虾线沥干，姜切片",
            "水烧开加入姜片",
            "下虾，中火煮至虾肉完全不透明且熟透",
            "捞出，生抽与醋调成蘸料"
        ],
        "tips": "根据虾大小调整煮制时间"
    },
    "boiledEdamame": {
        "name": "水煮毛豆",
        "category": "煮",
        "image": "images/dishes/boiledEdamame.webp",
        "description": "咸鲜入味的家常小食",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "带壳毛豆300克",
            "水1000毫升",
            "盐4克",
            "八角1个"
        ],
        "steps": [
            "毛豆充分洗净，可剪掉两端少许",
            "锅中加水、盐和八角烧开",
            "下毛豆保持中火煮约15分钟至豆粒完全熟软",
            "沥干放凉后食用"
        ],
        "tips": "豆类必须煮透，外壳不食用"
    },
    "pumpkinMillet": {
        "name": "南瓜小米粥",
        "category": "煮",
        "image": "images/dishes/pumpkinMillet.webp",
        "description": "软糯南瓜与温暖米香",
        "time": "35分钟 · 2人份 · 新手",
        "ingredients": [
            "南瓜200克",
            "小米60克",
            "水800毫升"
        ],
        "steps": [
            "南瓜去皮籽切小丁，小米冲洗",
            "锅中水开下小米与南瓜",
            "小火煮约25至30分钟，定时搅拌",
            "南瓜软烂，小米熟透后关火"
        ],
        "tips": "南瓜自带甜味，无需额外加糖"
    },
    "scallionPancake": {
        "name": "葱花鸡蛋饼",
        "category": "煎",
        "image": "images/dishes/scallionPancake.webp",
        "description": "薄软鲜香的早餐蛋饼",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡蛋2个",
            "面粉50克",
            "水80毫升",
            "小葱2根",
            "盐1克",
            "食用油10毫升"
        ],
        "steps": [
            "鸡蛋、面粉、水和盐搅成无干粉面糊，加入葱花",
            "不粘锅中小火加少量油",
            "倒一半面糊转动锅摊薄",
            "底面定型后翻面，两面完全熟透，重复煎另一张"
        ],
        "tips": "火太大会让饼边焦硬"
    },
    "panTofu": {
        "name": "香煎豆腐",
        "category": "煎",
        "image": "images/dishes/panTofu.webp",
        "description": "外皮金黄内里软嫩",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "北豆腐300克",
            "食用油15毫升",
            "生抽15毫升",
            "小葱1根"
        ],
        "steps": [
            "豆腐控干切成1厘米厚片",
            "平底锅中火加油，平铺豆腐",
            "每面煎约3至4分钟至金黄并热透",
            "淋生抽撒葱花"
        ],
        "tips": "一面定型后再翻面，防止豆腐碎裂"
    },
    "potatoPancake": {
        "name": "土豆丝饼",
        "category": "煎",
        "image": "images/dishes/potatoPancake.webp",
        "description": "金黄香脆的家常小饼",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "土豆250克",
            "鸡蛋1个",
            "面粉30克",
            "盐2克",
            "食用油15毫升"
        ],
        "steps": [
            "土豆去皮擦成细丝，加入鸡蛋、面粉和盐拌匀",
            "不粘锅中小火加油，分小份摊成薄饼",
            "煎约3至4分钟，底面定型后翻面",
            "继续煎至两面金黄，土豆与蛋液完全熟透"
        ],
        "tips": "摊薄且大小一致，容易煎透"
    },
    "panChickenBreast": {
        "name": "香煎鸡胸肉",
        "category": "煎",
        "image": "images/dishes/panChickenBreast.webp",
        "description": "简单调味的香嫩鸡肉",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡胸肉250克",
            "生抽10毫升",
            "盐1克",
            "食用油10毫升"
        ],
        "steps": [
            "鸡胸肉切成约1厘米薄片，拌生抽和盐腌5分钟",
            "平底锅中火加油，鸡肉平铺",
            "每面煎约3至4分钟，再转小火盖锅焖至中心完全熟透",
            "关火静置片刻切片"
        ],
        "tips": "厚薄一致，不使用接触过生肉的盘子盛熟肉"
    },
    "panSalmon": {
        "name": "香煎三文鱼",
        "category": "煎",
        "image": "images/dishes/panSalmon.webp",
        "description": "鲜香鱼肉，简单两面煎",
        "time": "15分钟 · 1人份 · 新手",
        "ingredients": [
            "三文鱼排180克",
            "盐1克",
            "食用油5毫升",
            "柠檬1片"
        ],
        "steps": [
            "鱼排擦干，去可见鱼刺，撒盐",
            "平底锅中火加油，鱼皮面朝下煎约3至4分钟",
            "翻面转中小火煎至鱼肉完全熟透",
            "盛盘挤少量柠檬汁"
        ],
        "tips": "鱼排厚度影响时间，避免频繁翻面"
    },
    "panMantou": {
        "name": "香煎馒头片",
        "category": "煎",
        "image": "images/dishes/panMantou.webp",
        "description": "外脆内软的快捷早餐",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "熟馒头2个",
            "鸡蛋1个",
            "食用油10毫升"
        ],
        "steps": [
            "馒头切约1厘米厚片，鸡蛋打散",
            "每片薄薄裹上蛋液",
            "平底锅中小火加油，放馒头片",
            "两面煎至金黄且蛋液完全凝固"
        ],
        "tips": "蛋液不要浸泡太久，馒头会过软"
    },
    "panEggplant": {
        "name": "香煎茄子",
        "category": "煎",
        "image": "images/dishes/panEggplant.webp",
        "description": "柔软茄子搭配蒜香酱汁",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "茄子300克",
            "生抽15毫升",
            "大蒜2瓣",
            "食用油15毫升",
            "清水30毫升"
        ],
        "steps": [
            "茄子洗净切约1厘米圆片，蒜切末",
            "不粘锅中小火加油平铺茄子",
            "两面分别煎软后加水盖锅焖至熟透",
            "加生抽和蒜末翻匀"
        ],
        "tips": "茄子吸油，用不粘锅可减少额外加油"
    },
    "cornPancake": {
        "name": "香煎玉米饼",
        "category": "煎",
        "image": "images/dishes/cornPancake.webp",
        "description": "玉米香甜、外层金黄",
        "time": "18分钟 · 2人份 · 新手",
        "ingredients": [
            "熟玉米粒180克",
            "鸡蛋1个",
            "面粉40克",
            "水30毫升",
            "食用油10毫升",
            "盐1克"
        ],
        "steps": [
            "将玉米粒、鸡蛋、面粉、水和盐混匀",
            "中小火热不粘锅加油",
            "用勺分次摊成小饼，煎至底面定型后翻面",
            "继续煎到两面金黄且内部完全熟透"
        ],
        "tips": "小饼做薄些，不容易外焦内生"
    },
    "panChickenThigh": {
        "name": "香煎鸡腿肉",
        "category": "煎",
        "image": "images/dishes/panChickenThigh.webp",
        "description": "金黄香嫩的去骨鸡腿",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "去骨鸡腿肉300克",
            "生抽15毫升",
            "食用油8毫升",
            "生姜5克"
        ],
        "steps": [
            "鸡腿肉切成均匀薄块，加生抽和姜丝腌5分钟",
            "锅中火加油，鸡肉皮面朝下煎约5分钟",
            "翻面，中小火加盖焖煎至最厚处完全熟透",
            "开盖稍煎去多余水分后装盘"
        ],
        "tips": "鸡皮面煎定型后再翻，避免粘锅"
    },
    "coldTomato": {
        "name": "凉拌番茄",
        "category": "凉拌",
        "image": "images/dishes/coldTomato.webp",
        "description": "酸甜多汁的一道简单凉菜",
        "time": "8分钟 · 2人份 · 新手",
        "ingredients": [
            "番茄300克",
            "白糖8克"
        ],
        "steps": [
            "番茄充分洗净后沥干",
            "用干净刀具切成均匀小块",
            "撒白糖轻拌",
            "静置3分钟即可"
        ],
        "tips": "使用干净的凉菜砧板，并及时食用"
    },
    "coldWoodEar": {
        "name": "凉拌木耳",
        "category": "凉拌",
        "image": "images/dishes/coldWoodEar.webp",
        "description": "酸香爽口的木耳凉菜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "干木耳10克",
            "大蒜2瓣",
            "生抽15毫升",
            "香醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "木耳按包装泡发洗净撕小朵",
            "沸水煮至木耳熟透后捞出，放凉沥干",
            "蒜切末，与生抽、醋、香油调成汁",
            "倒入木耳拌匀即可"
        ],
        "tips": "泡发不要长时间置于室温，处理好的木耳尽快食用"
    },
    "coldKelp": {
        "name": "凉拌海带丝",
        "category": "凉拌",
        "image": "images/dishes/coldKelp.webp",
        "description": "清脆海带与酸香调味",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "可食用泡发海带丝250克",
            "大蒜2瓣",
            "米醋15毫升",
            "生抽10毫升",
            "香油5毫升"
        ],
        "steps": [
            "海带丝按包装要求清洗、去盐",
            "沸水煮熟并沥干放凉",
            "蒜末与醋、生抽、香油搅匀",
            "海带丝和料汁拌匀"
        ],
        "tips": "不同海带产品预处理方法不同，按包装操作"
    },
    "coldTofu": {
        "name": "凉拌豆腐",
        "category": "凉拌",
        "image": "images/dishes/coldTofu.webp",
        "description": "清嫩豆腐搭配小葱酱汁",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "适合即食的嫩豆腐300克",
            "小葱1根",
            "生抽15毫升",
            "香油5毫升"
        ],
        "steps": [
            "确认豆腐包装标注适合即食，按说明处理",
            "用干净刀具切块摆盘",
            "小葱洗净切碎，生抽与香油调匀",
            "倒料汁撒葱花"
        ],
        "tips": "非即食豆腐须按包装要求充分加热"
    },
    "coldPotatoShreds": {
        "name": "凉拌土豆丝",
        "category": "凉拌",
        "image": "images/dishes/coldPotatoShreds.webp",
        "description": "爽脆酸香的凉拌小菜",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "土豆300克",
            "大蒜2瓣",
            "米醋15毫升",
            "生抽10毫升",
            "香油5毫升"
        ],
        "steps": [
            "土豆去皮切细丝，用清水冲去多余淀粉",
            "沸水煮至土豆丝完全熟透后捞出放凉",
            "蒜切碎，与醋、生抽及香油调汁",
            "土豆丝沥水后拌匀"
        ],
        "tips": "土豆丝要先煮熟，再凉拌调味"
    },
    "coldSpinach": {
        "name": "凉拌菠菜",
        "category": "凉拌",
        "image": "images/dishes/coldSpinach.webp",
        "description": "菠菜与芝麻香的简单凉菜",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "菠菜250克",
            "大蒜2瓣",
            "生抽10毫升",
            "香醋10毫升",
            "香油5毫升",
            "熟芝麻5克"
        ],
        "steps": [
            "菠菜摘洗干净，切段",
            "沸水煮至完全熟透，捞出放凉并沥水",
            "蒜切末与生抽、醋、香油混合",
            "拌菠菜后撒熟芝麻"
        ],
        "tips": "菠菜沥水后再拌料，不容易冲淡味道"
    },
    "coldLotus": {
        "name": "凉拌藕片",
        "category": "凉拌",
        "image": "images/dishes/coldLotus.webp",
        "description": "酸脆莲藕片的简单做法",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "莲藕300克",
            "米醋15毫升",
            "生抽10毫升",
            "白糖3克",
            "香油5毫升"
        ],
        "steps": [
            "莲藕去皮切薄片并冲洗",
            "沸水煮至莲藕熟透，捞出沥干放凉",
            "醋、生抽、糖与香油调匀",
            "加入藕片拌好"
        ],
        "tips": "藕片厚度一致比较容易同时熟"
    },
    "coldSprouts": {
        "name": "凉拌豆芽",
        "category": "凉拌",
        "image": "images/dishes/coldSprouts.webp",
        "description": "清爽豆芽配蒜香料汁",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "绿豆芽250克",
            "大蒜2瓣",
            "生抽10毫升",
            "米醋15毫升",
            "香油5毫升"
        ],
        "steps": [
            "豆芽洗净去掉不新鲜部分",
            "沸水煮至豆芽完全熟透",
            "捞出沥干放凉",
            "加蒜末、生抽、醋和香油拌匀"
        ],
        "tips": "豆芽不要生拌，先充分加热"
    },
    "coldBroccoli": {
        "name": "凉拌西兰花",
        "category": "凉拌",
        "image": "images/dishes/coldBroccoli.webp",
        "description": "颜色清新，蒜香清爽",
        "time": "15分钟 · 2人份 · 新手",
        "ingredients": [
            "西兰花300克",
            "大蒜2瓣",
            "生抽10毫升",
            "米醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "西兰花掰小朵洗净，粗茎切片",
            "沸水煮至西兰花熟透",
            "捞出沥水放凉",
            "加蒜末和全部调味料拌匀"
        ],
        "tips": "小朵大小均匀，调味更一致"
    },
    "coldZucchini": {
        "name": "凉拌西葫芦",
        "category": "凉拌",
        "image": "images/dishes/coldZucchini.webp",
        "description": "清甜瓜丝与淡淡酸香",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "西葫芦300克",
            "大蒜2瓣",
            "生抽10毫升",
            "米醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "西葫芦洗净切细丝，若发现明显苦味则不要食用",
            "沸水煮至熟透，捞出放凉沥水",
            "蒜末与调味料调汁",
            "拌匀即可"
        ],
        "tips": "不要为了爽脆而使用发苦的瓜"
    },
    "coldChicken": {
        "name": "凉拌鸡丝",
        "category": "凉拌",
        "image": "images/dishes/coldChicken.webp",
        "description": "鲜香鸡丝配清爽黄瓜",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡胸肉250克",
            "黄瓜100克",
            "生姜5克",
            "生抽15毫升",
            "米醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "鸡胸肉加姜和水煮至中心完全熟透，捞出放凉",
            "用干净刀板将洗净黄瓜切丝",
            "鸡肉撕成细丝",
            "加黄瓜、生抽、醋与香油拌匀"
        ],
        "tips": "处理熟鸡肉与黄瓜的用具要和生肉分开"
    },
    "coldYuba": {
        "name": "凉拌腐竹",
        "category": "凉拌",
        "image": "images/dishes/coldYuba.webp",
        "description": "豆香腐竹配清脆黄瓜",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "干腐竹60克",
            "黄瓜100克",
            "大蒜2瓣",
            "生抽15毫升",
            "香醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "腐竹按包装泡软切段，沸水煮熟后捞出放凉",
            "黄瓜洗净切条",
            "蒜切末拌生抽、醋、香油",
            "腐竹和黄瓜拌料汁即可"
        ],
        "tips": "腐竹泡发及加热按包装要求，及时食用"
    },
    "coldCeltuce": {
        "name": "凉拌莴笋丝",
        "category": "凉拌",
        "image": "images/dishes/coldCeltuce.webp",
        "description": "清脆莴笋与简单酸鲜味",
        "time": "12分钟 · 2人份 · 新手",
        "ingredients": [
            "莴笋300克",
            "大蒜2瓣",
            "生抽10毫升",
            "米醋10毫升",
            "香油5毫升"
        ],
        "steps": [
            "莴笋去皮洗净切细丝",
            "沸水煮至熟透后沥干放凉",
            "蒜切末，与调味料拌匀",
            "淋在莴笋丝上轻拌"
        ],
        "tips": "厚皮与老筋要削干净"
    },
    "centuryEggTofu": {
        "name": "凉拌皮蛋豆腐",
        "category": "凉拌",
        "image": "images/dishes/centuryEggTofu.webp",
        "description": "豆腐嫩滑，皮蛋咸香",
        "time": "10分钟 · 2人份 · 新手",
        "ingredients": [
            "标注可即食的嫩豆腐300克",
            "皮蛋2个",
            "生抽15毫升",
            "香醋5毫升",
            "香油5毫升",
            "小葱1根"
        ],
        "steps": [
            "按豆腐包装说明处理并切块",
            "正规渠道购买的皮蛋去壳切小块",
            "皮蛋与豆腐摆盘",
            "生抽、香醋、香油调汁后淋上，撒葱花"
        ],
        "tips": "选包装完好的食材，拌好尽快食用"
    },
    "tomatoBeefStew": {
        "name": "番茄炖牛腩",
        "category": "炖",
        "image": "images/dishes/tomatoBeefStew.webp",
        "description": "番茄酸甜与软烂牛肉",
        "time": "90分钟 · 2人份 · 新手",
        "ingredients": [
            "牛腩350克",
            "番茄300克",
            "生姜8克",
            "生抽15毫升",
            "食用油10毫升",
            "水900毫升",
            "盐1克"
        ],
        "steps": [
            "牛腩切小块，冷水入锅煮开撇沫后捞出",
            "番茄切块，锅中加油炒姜和番茄至出汁",
            "加牛腩、生抽和水烧开",
            "小火加盖炖约65至75分钟至牛肉完全熟透软烂",
            "加盐调味"
        ],
        "tips": "牛腩大小和部位影响炖制时间，水不足时补热水"
    },
    "potatoChickenStew": {
        "name": "土豆炖鸡块",
        "category": "炖",
        "image": "images/dishes/potatoChickenStew.webp",
        "description": "土豆软糯，鸡肉鲜香",
        "time": "40分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡腿块350克",
            "土豆300克",
            "生姜5克",
            "生抽15毫升",
            "食用油10毫升",
            "水500毫升"
        ],
        "steps": [
            "土豆去皮切块，鸡块吸干水分",
            "中火加油炒姜与鸡块至表面变色",
            "加生抽和水煮开，转小火炖15分钟",
            "放土豆炖15分钟左右，确认鸡肉熟透且土豆软烂"
        ],
        "tips": "土豆不要过早下锅，以免完全煮碎"
    },
    "winterMelonRibSoup": {
        "name": "冬瓜排骨汤",
        "category": "炖",
        "image": "images/dishes/winterMelonRibSoup.webp",
        "description": "清甜冬瓜搭配鲜香排骨",
        "time": "65分钟 · 2人份 · 新手",
        "ingredients": [
            "排骨350克",
            "冬瓜350克",
            "生姜5克",
            "水1200毫升",
            "盐3克"
        ],
        "steps": [
            "排骨冷水下锅煮开撇沫，捞出",
            "冬瓜去皮去瓤切厚块",
            "排骨、姜和水烧开转小火炖35分钟",
            "加冬瓜再炖15至20分钟至排骨熟透软嫩、冬瓜透明软熟",
            "加盐"
        ],
        "tips": "冬瓜后放，保持块形"
    },
    "yamChickenSoup": {
        "name": "山药鸡汤",
        "category": "炖",
        "image": "images/dishes/yamChickenSoup.webp",
        "description": "山药绵软，汤汁鲜美",
        "time": "65分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡腿块350克",
            "山药250克",
            "生姜5克",
            "水1200毫升",
            "盐3克"
        ],
        "steps": [
            "鸡块冷水煮开撇沫捞出",
            "山药戴手套去皮切段，姜切片",
            "鸡块和姜加水烧开转小火炖35分钟",
            "加山药再炖20分钟左右，确认鸡肉与山药完全熟透",
            "加盐即可"
        ],
        "tips": "处理山药可戴手套，避免皮肤不适"
    },
    "radishBeefStew": {
        "name": "萝卜炖牛肉",
        "category": "炖",
        "image": "images/dishes/radishBeefStew.webp",
        "description": "萝卜吸收鲜香肉汤",
        "time": "90分钟 · 2人份 · 新手",
        "ingredients": [
            "牛腩350克",
            "白萝卜350克",
            "生姜8克",
            "生抽10毫升",
            "水1200毫升",
            "盐2克"
        ],
        "steps": [
            "牛肉切块，冷水煮开撇沫",
            "白萝卜去皮切块",
            "牛肉、姜、生抽和水烧开后小火炖约60分钟",
            "加入萝卜再炖20分钟左右至牛肉熟透软烂",
            "加盐"
        ],
        "tips": "萝卜后放更容易保留形状"
    },
    "napaTofuStew": {
        "name": "白菜炖豆腐",
        "category": "炖",
        "image": "images/dishes/napaTofuStew.webp",
        "description": "一锅简单软嫩素菜",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "大白菜350克",
            "北豆腐250克",
            "大蒜2瓣",
            "生抽15毫升",
            "食用油8毫升",
            "水350毫升"
        ],
        "steps": [
            "白菜逐叶洗净切段，豆腐切块",
            "中火加油炒蒜和菜梗2分钟",
            "加菜叶、豆腐、生抽及水烧开",
            "转小火炖约12分钟至菜梗熟软、豆腐热透"
        ],
        "tips": "白菜水分较多，不必一次加过多水"
    },
    "shiitakeChickenSoup": {
        "name": "香菇炖鸡汤",
        "category": "炖",
        "image": "images/dishes/shiitakeChickenSoup.webp",
        "description": "香菇鲜味与鸡汤浓香",
        "time": "65分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡腿块350克",
            "鲜香菇180克",
            "生姜5克",
            "水1200毫升",
            "盐3克"
        ],
        "steps": [
            "鸡块冷水下锅煮开撇沫捞出",
            "香菇清洗切块，姜切片",
            "鸡块、香菇、姜加水烧开",
            "小火炖约45至55分钟至鸡肉完全熟透、软嫩",
            "加盐调味"
        ],
        "tips": "保持微沸即可，水少时补热水"
    },
    "lotusRibSoup": {
        "name": "莲藕排骨汤",
        "category": "炖",
        "image": "images/dishes/lotusRibSoup.webp",
        "description": "藕香清甜、排骨软嫩",
        "time": "75分钟 · 2人份 · 新手",
        "ingredients": [
            "排骨350克",
            "莲藕350克",
            "生姜5克",
            "水1200毫升",
            "盐3克"
        ],
        "steps": [
            "排骨冷水煮开撇沫后捞出",
            "莲藕去皮洗净切厚块",
            "排骨、莲藕、姜加水烧开",
            "转小火炖约60分钟至排骨完全熟透软嫩且莲藕熟软",
            "关火加盐"
        ],
        "tips": "选适合炖汤的粉藕更绵软"
    },
    "tomatoTofuStew": {
        "name": "番茄炖豆腐",
        "category": "炖",
        "image": "images/dishes/tomatoTofuStew.webp",
        "description": "酸甜汤汁裹住柔嫩豆腐",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "番茄300克",
            "嫩豆腐250克",
            "大蒜2瓣",
            "食用油8毫升",
            "水200毫升",
            "盐2克"
        ],
        "steps": [
            "番茄切块，豆腐切厚块，蒜切末",
            "中火加油炒番茄和蒜至出汁",
            "加水与豆腐烧开",
            "小火炖约8分钟至豆腐热透，加盐调味"
        ],
        "tips": "用锅铲轻推豆腐，不要用力翻炒"
    },
    "braisedPork": {
        "name": "红烧肉",
        "category": "红烧",
        "image": "images/dishes/braisedPork.webp",
        "description": "酱香软糯的家常红烧肉",
        "time": "75分钟 · 2人份 · 新手",
        "ingredients": [
            "五花肉350克",
            "生抽15毫升",
            "老抽5毫升",
            "白糖8克",
            "生姜8克",
            "水700毫升",
            "食用油5毫升"
        ],
        "steps": [
            "五花肉切均匀小块，冷水煮开撇沫捞出沥干",
            "锅中少量油中火煸炒肉块，加入姜片",
            "加生抽、老抽、糖和水煮开",
            "转小火炖约55至60分钟至肉熟透软烂",
            "开盖中火收浓汤汁"
        ],
        "tips": "无需高温炒糖色，新手用老抽调色即可"
    },
    "braisedRibs": {
        "name": "红烧排骨",
        "category": "红烧",
        "image": "images/dishes/braisedRibs.webp",
        "description": "浓郁酱汁与鲜嫩排骨",
        "time": "50分钟 · 2人份 · 新手",
        "ingredients": [
            "排骨400克",
            "生抽15毫升",
            "老抽5毫升",
            "白糖5克",
            "生姜5克",
            "水600毫升",
            "食用油10毫升"
        ],
        "steps": [
            "排骨冷水下锅煮开撇沫捞出沥水",
            "中火加油炒姜和排骨",
            "加生抽、老抽、糖和水煮开",
            "转小火炖约35分钟，确认排骨完全熟透且肉质软嫩",
            "开盖转中火收汁"
        ],
        "tips": "排骨大小不同，需要适当延长炖煮"
    },
    "braisedEggplant": {
        "name": "红烧茄子",
        "category": "红烧",
        "image": "images/dishes/braisedEggplant.webp",
        "description": "咸鲜软糯的红烧素菜",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "茄子300克",
            "蒜3瓣",
            "生抽15毫升",
            "老抽3毫升",
            "白糖3克",
            "食用油15毫升",
            "水100毫升"
        ],
        "steps": [
            "茄子切块，蒜切末",
            "中火加油将茄子煎软",
            "加入蒜、生抽、老抽、糖和水",
            "小火加盖焖约6分钟至茄子软透，开盖收汁"
        ],
        "tips": "用不粘锅少油煎软也能做红烧茄子"
    },
    "braisedTofu": {
        "name": "红烧豆腐",
        "category": "红烧",
        "image": "images/dishes/braisedTofu.webp",
        "description": "金黄豆腐吸收浓香酱汁",
        "time": "20分钟 · 2人份 · 新手",
        "ingredients": [
            "北豆腐300克",
            "生抽15毫升",
            "老抽3毫升",
            "食用油10毫升",
            "水120毫升",
            "小葱1根"
        ],
        "steps": [
            "豆腐控水切小块",
            "中火加油煎至两面金黄",
            "加生抽、老抽与水，小火焖约6分钟至热透",
            "开盖收汁，撒葱花"
        ],
        "tips": "豆腐先煎定型再加汁更不易碎"
    },
    "braisedPotato": {
        "name": "红烧土豆",
        "category": "红烧",
        "image": "images/dishes/braisedPotato.webp",
        "description": "软糯土豆包裹鲜香酱汁",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "土豆350克",
            "生抽15毫升",
            "老抽3毫升",
            "白糖3克",
            "食用油10毫升",
            "水250毫升"
        ],
        "steps": [
            "土豆去皮切2厘米块",
            "中火加油炒土豆约2分钟",
            "加生抽、老抽、糖和水烧开",
            "转小火焖12至15分钟至土豆熟软",
            "开盖收浓酱汁"
        ],
        "tips": "土豆大小均匀更易同时煮软"
    },
    "braisedDrumsticks": {
        "name": "红烧鸡腿",
        "category": "红烧",
        "image": "images/dishes/braisedDrumsticks.webp",
        "description": "酱香入味的家常鸡腿",
        "time": "40分钟 · 2人份 · 新手",
        "ingredients": [
            "鸡小腿4只约400克",
            "生抽15毫升",
            "老抽5毫升",
            "白糖5克",
            "姜8克",
            "食用油10毫升",
            "水450毫升"
        ],
        "steps": [
            "鸡腿擦干，姜切片",
            "中火加油将鸡腿两面煎至浅金色",
            "加入姜、酱油、糖和水煮开",
            "小火加盖煮约25至30分钟至鸡腿最厚处完全熟透",
            "开盖收汁"
        ],
        "tips": "较大的鸡腿需要更久，不能只看表面颜色"
    },
    "braisedFish": {
        "name": "红烧鱼块",
        "category": "红烧",
        "image": "images/dishes/braisedFish.webp",
        "description": "鱼块鲜香且酱汁浓郁",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "去骨鱼块300克",
            "生抽15毫升",
            "老抽3毫升",
            "姜5克",
            "食用油10毫升",
            "水180毫升",
            "小葱1根"
        ],
        "steps": [
            "鱼块吸干水分，检查残余鱼刺，姜切丝",
            "中火油热后小心放鱼块煎定型",
            "放姜、酱油和水，加盖小火煮约8至12分钟至鱼肉完全熟透",
            "开盖收汁，撒葱花"
        ],
        "tips": "鱼块熟后容易碎，少翻动并留意鱼刺"
    },
    "braisedWinterMelon": {
        "name": "红烧冬瓜",
        "category": "红烧",
        "image": "images/dishes/braisedWinterMelon.webp",
        "description": "清甜冬瓜吸收红烧酱汁",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "冬瓜400克",
            "大蒜2瓣",
            "生抽15毫升",
            "老抽3毫升",
            "食用油8毫升",
            "水150毫升"
        ],
        "steps": [
            "冬瓜去皮瓤切厚块，蒜切末",
            "中火加油炒香蒜，放冬瓜略煎",
            "倒生抽、老抽和水煮开",
            "小火焖约12分钟至冬瓜软透，开盖收汁"
        ],
        "tips": "冬瓜本身会出水，避免放太多水"
    },
    "braisedQuailEggs": {
        "name": "红烧鹌鹑蛋",
        "category": "红烧",
        "image": "images/dishes/braisedQuailEggs.webp",
        "description": "小巧鹌鹑蛋裹住咸甜酱汁",
        "time": "25分钟 · 2人份 · 新手",
        "ingredients": [
            "鹌鹑蛋12个",
            "生抽15毫升",
            "老抽3毫升",
            "白糖3克",
            "食用油5毫升",
            "水200毫升"
        ],
        "steps": [
            "鹌鹑蛋冷水下锅，水开后煮约5至7分钟至完全熟透",
            "冷却后剥壳",
            "锅中加油、鹌鹑蛋、生抽、老抽、糖、水煮开",
            "小火炖约8分钟后开盖收汁"
        ],
        "tips": "煮蛋时不要剧烈沸腾，减少蛋壳破裂"
    }
};
