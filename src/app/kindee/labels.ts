import { categories, meals, type Recipe } from './kindee'
import type { Lang } from './account-data'

export const labels = {
  th: {
    profile: 'โปรไฟล์ของฉัน', calendar: 'ปฏิทิน', reminder: 'แจ้งเตือน', today: 'วันนี้', ingredient: 'วัตถุดิบ', menu: 'เมนูหลัก', selectedLabel: 'ภาพฉลากที่เลือก',
    login: 'เข้าสู่ระบบ', signup: 'สร้างบัญชี', logout: 'ออกจากระบบ', email: 'อีเมล', password: 'รหัสผ่าน', passwordHelp: 'ใช้รหัสผ่านอย่างน้อย 10 ตัวอักษร', retry: 'ลองอีกครั้ง', loading: 'กำลังโหลดบัญชี…',
    loginFailed: 'เข้าสู่ระบบไม่ได้ โปรดตรวจสอบอีเมลและรหัสผ่าน หรือลองใหม่ในภายหลัง', signupFailed: 'สร้างบัญชีไม่ได้ หากมีบัญชีแล้วให้เข้าสู่ระบบ', unavailable: 'เชื่อมต่อหรือบันทึกไม่สำเร็จ โปรดลองอีกครั้ง', invalid: 'โปรดตรวจสอบข้อมูลที่กรอก', signedOut: 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่', missing: 'ไม่พบรายการนี้ กรุณาเปิดแอปใหม่',
    play: 'เล่นเพลง', audioBlocked: 'แตะเล่นเพลงเพื่ออนุญาตเสียงในเบราว์เซอร์', cameraUnavailable: 'เปิดกล้องไม่ได้ ตรวจสอบการอนุญาต หรือเลือกรูปจากอุปกรณ์', capture: 'ถ่ายภาพ', scanSaved: 'บันทึกจากฉลากลงตู้เย็นแล้ว โปรดตรวจสอบข้อมูล', scanReview: 'อ่านได้บางส่วน โปรดตรวจสอบและกรอกข้อมูลที่ขาด', scanDefault: 'อ่านฉลากไทย อังกฤษ และจีนบนอุปกรณ์นี้ โดยไม่อัปโหลดภาพ',
    history: 'ประวัติอาหาร', noHistory: 'ยังไม่มีประวัติอาหาร', addMeal: 'บันทึกมื้ออาหาร', mealName: 'ชื่ออาหารที่รับประทาน', mealDate: 'วันที่รับประทาน',
    cloud: 'ข้อมูลนี้บันทึกในบัญชีของคุณ', importOld: 'นำเข้าข้อมูลเดิมจากอุปกรณ์นี้', importPrompt: 'นำรายการและโปรไฟล์เดิมจากเบราว์เซอร์นี้เข้าบัญชีปัจจุบันหรือไม่? โปรไฟล์ที่บันทึกไว้ในบัญชีจะไม่ถูกทับ',
    kcal: 'กิโลแคลอรี', days: 'เหลือ {n} วัน', overdue: 'หมดอายุ {n} วัน', expiresToday: 'หมดอายุวันนี้', dateUnknown: 'ยังไม่ระบุวัน', lower: 'ต่ำกว่า P5', higher: 'สูงกว่า P95',
    categories: ['ผักและผลไม้', 'โปรตีน', 'คาร์โบไฮเดรต', 'ผลิตภัณฑ์นม', 'ไขมันดี'],
    meals: ['มื้อเช้า', 'มื้อกลางวัน', 'มื้อเย็น'], activity: ['น้อย', 'ปานกลาง', 'ค่อนข้างมาก', 'มาก'],
    groups: ['ข้าวและแป้ง', 'ผัก', 'ผลไม้', 'โปรตีน', 'ไขมัน'], allergens: ['นม', 'ไข่', 'ข้าวสาลี', 'ถั่วเหลือง', 'ถั่วลิสง', 'ถั่วเปลือกแข็ง', 'ปลา', 'กุ้งและหอย', 'งา'],
    nutrition: ['โปรตีน (กรัม)', 'คาร์โบไฮเดรต (กรัม)', 'ไขมัน (กรัม)', 'น้ำตาล (กรัม)', 'โซเดียม (มก.)'],
  },
  en: {
    profile: 'My Profile', calendar: 'Calendar', reminder: 'Reminder', today: 'Today', ingredient: 'Ingredients', menu: 'Main menu', selectedLabel: 'Selected label image',
    login: 'Sign in', signup: 'Create account', logout: 'Sign out', email: 'Email', password: 'Password', passwordHelp: 'Use at least 10 characters', retry: 'Try again', loading: 'Loading your account…',
    loginFailed: 'Could not sign in. Check your email and password or try again later.', signupFailed: 'Could not create an account. If you already have one, sign in.', unavailable: 'Could not connect or save. Please try again.', invalid: 'Please check the information you entered.', signedOut: 'Your session ended. Please sign in again.', missing: 'This item was not found. Reopen the app to refresh your list.',
    play: 'Play music', audioBlocked: 'Tap Play music to allow sound in this browser.', cameraUnavailable: 'Could not open the camera. Check permissions or choose a photo from your device.', capture: 'Take photo', scanSaved: 'Saved to your fridge. Please check the scanned details.', scanReview: 'Some fields could not be read. Check and fill in the missing details.', scanDefault: 'Reads Thai, English, and Chinese labels on this device without uploading the image.',
    history: 'Meal history', noHistory: 'No meals logged yet', addMeal: 'Log meal', mealName: 'What you ate', mealDate: 'Date eaten',
    cloud: 'Your data is saved to your account.', importOld: 'Import older data from this device', importPrompt: 'Import the older items and profile from this browser into this account? Your existing account profile will not be overwritten.',
    kcal: 'kcal', days: '{n} days left', overdue: 'Expired {n} days ago', expiresToday: 'Expires today', dateUnknown: 'No date', lower: 'Below P5', higher: 'Above P95',
    categories, meals, activity: ['Low', 'Moderate', 'Fairly active', 'Very active'],
    groups: ['Grains and starches', 'Vegetables', 'Fruit', 'Protein', 'Fats'], allergens: ['Milk', 'Egg', 'Wheat', 'Soy', 'Peanut', 'Tree nuts', 'Fish', 'Shellfish', 'Sesame'],
    nutrition: ['Protein (g)', 'Carbohydrates (g)', 'Fat (g)', 'Sugars (g)', 'Sodium (mg)'],
  },
  zh: {
    profile: '我的资料', calendar: '日历', reminder: '提醒', today: '今天', ingredient: '食材', menu: '主菜单', selectedLabel: '已选择的标签图片',
    login: '登录', signup: '注册', logout: '退出登录', email: '电子邮箱', password: '密码', passwordHelp: '密码至少需要 10 个字符', retry: '重试', loading: '正在加载账户…',
    loginFailed: '无法登录，请检查邮箱和密码，或稍后重试。', signupFailed: '无法创建账户。如果已有账户，请直接登录。', unavailable: '连接或保存失败，请重试。', invalid: '请检查输入的信息。', signedOut: '登录已过期，请重新登录。', missing: '找不到此项目，请重新打开应用。',
    play: '播放音乐', audioBlocked: '请点击播放音乐，允许浏览器播放声音。', cameraUnavailable: '无法打开相机。请检查权限，或从设备中选择图片。', capture: '拍照', scanSaved: '已自动保存到冰箱，请核对识别信息。', scanReview: '部分字段未能识别，请核对并补填。', scanDefault: '在此设备上识别泰语、英语和中文标签，不上传图片。',
    history: '饮食记录', noHistory: '暂无饮食记录', addMeal: '记录饮食', mealName: '食用的食物', mealDate: '用餐日期',
    cloud: '数据已保存到您的账户。', importOld: '导入此设备上的旧数据', importPrompt: '将此浏览器中的旧食材和资料导入当前账户？已有账户资料不会被覆盖。',
    kcal: '千卡', days: '还剩 {n} 天', overdue: '已过期 {n} 天', expiresToday: '今天到期', dateUnknown: '未注明日期', lower: '低于 P5', higher: '高于 P95',
    categories: ['蔬菜和水果', '蛋白质', '碳水化合物', '乳制品', '健康脂肪'],
    meals: ['早餐', '午餐', '晚餐'], activity: ['较少', '适中', '较多', '很多'],
    groups: ['谷物和淀粉', '蔬菜', '水果', '蛋白质', '脂肪'], allergens: ['牛奶', '鸡蛋', '小麦', '大豆', '花生', '坚果', '鱼', '甲壳类和贝类', '芝麻'],
    nutrition: ['蛋白质（克）', '碳水化合物（克）', '脂肪（克）', '糖（克）', '钠（毫克）'],
  },
}

const recipes: Record<string, Record<'en' | 'zh', [string, string[], string[]]>> = {
  oats: {
    en: ['Banana oat bowl', ['40 g oats', '1 banana', '½ cup mixed berries', '200 ml water'], ['Simmer the oats in water for 5–7 minutes, stirring until creamy.', 'Slice the banana, rinse the berries, and arrange them over the oats.']],
    zh: ['香蕉燕麦碗', ['燕麦 40 克', '香蕉 1 根', '混合莓果半杯', '清水 200 毫升'], ['燕麦加水小火煮 5–7 分钟，搅拌至浓稠。', '香蕉切片，莓果洗净，铺在燕麦上。']],
  },
  banana: {
    en: ['Banana and berry bowl', ['1 banana', '½ cup mixed berries'], ['Rinse the berries and peel and slice the banana.', 'Arrange in a bowl and serve.']],
    zh: ['香蕉莓果碗', ['香蕉 1 根', '混合莓果半杯'], ['洗净莓果，香蕉去皮切片。', '装碗即可食用。']],
  },
  chicken: {
    en: ['Grilled chicken and greens', ['120 g chicken breast', '1 cup cooked brown rice', '1 cup broccoli and carrots', '1 tsp olive oil', 'A pinch of salt'], ['Grill the chicken in oil until the center reaches 74 °C, then rest and slice.', 'Blanch the vegetables and serve with rice and chicken.']],
    zh: ['烤鸡蔬菜糙米饭', ['鸡胸肉 120 克', '熟糙米饭 1 杯', '西兰花和胡萝卜 1 杯', '橄榄油 1 茶匙', '少许盐'], ['用油烤鸡胸肉至中心达到 74 °C，静置后切片。', '焯熟蔬菜，与糙米饭和鸡肉一起装盘。']],
  },
  veg: {
    en: ['Brown rice and greens', ['1 cup cooked brown rice', '½ cup broccoli', '½ cup carrots'], ['Wash and chop the vegetables.', 'Blanch the vegetables and serve with warm brown rice.']],
    zh: ['糙米饭配蔬菜', ['熟糙米饭 1 杯', '西兰花半杯', '胡萝卜半杯'], ['将蔬菜洗净并切好。', '焯熟蔬菜，搭配热糙米饭。']],
  },
  rice: {
    en: ['Garden vegetable fried rice', ['1 cup cooked brown rice', '½ cup broccoli', '½ cup carrots', '1 tsp olive oil', 'A pinch of salt'], ['Chop and sauté the vegetables until tender.', 'Add the rice, stir until hot, and season with salt.']],
    zh: ['田园蔬菜炒饭', ['熟糙米饭 1 杯', '西兰花半杯', '胡萝卜半杯', '橄榄油 1 茶匙', '少许盐'], ['蔬菜切好后用油炒至变软。', '加入糙米饭炒热，用盐调味。']],
  },
  soup: {
    en: ['Carrot and broccoli soup', ['1 cup carrots', '1 cup broccoli', '2 cups water', 'A pinch of salt'], ['Wash and chop the vegetables.', 'Simmer the carrots and broccoli until tender, then season and serve.']],
    zh: ['胡萝卜西兰花汤', ['胡萝卜 1 杯', '西兰花 1 杯', '清水 2 杯', '少许盐'], ['将蔬菜洗净并切好。', '煮至胡萝卜和西兰花软熟，调味后盛出。']],
  },
}

export function localRecipe(recipe: Recipe, lang: Lang) {
  if (lang === 'th') return recipe
  const [title, ingredients, steps] = recipes[recipe.id][lang]
  return { ...recipe, title, ingredients, steps }
}
