// parent = الثقافة الأم. url = رابط الملف
let SECTIONS = [
  { id: 'india', title: 'الثقافة الهندية', text: 'اليوغا والتنفس والشاكرات' },
  { id: 'yoga', parent: 'india', title: 'اليوغا', text: 'ممارسة تجمع الوضعيات والتنفس والتأمل.', items: [
    { type: 'video', title: 'درس للمبتدئين', url: '' } ] },
  { id: 'breath', parent: 'india', title: 'التنفس', text: 'تمارين التنفس (براناياما).', items: [
    { type: 'audio', title: 'تمرين موجّه', url: '' } ] },
  { id: 'chakra', parent: 'india', title: 'الشاكرات', text: 'سبعة مراكز للطاقة حسب التقليد اليوغي.', items: [
    { type: 'img', title: 'مخطط الشاكرات', url: '' } ] },
  { id: 'zodiac', title: 'الأبراج', text: 'الأبراج الاثنا عشر' },
  { id: 'signs', parent: 'zodiac', title: 'أسماء الأبراج', text: 'الحمل، الثور، الجوزاء، السرطان، الأسد، العذراء، الميزان، العقرب، القوس، الجدي، الدلو، الحوت.' },
  { id: 'freq', title: 'الترددات', text: 'أصوات للنوم والراحة والاسترخاء', items: [
    { type: 'audio', title: 'تردد النوم', url: '' },
    { type: 'audio', title: 'تردد الراحة', url: '' },
    { type: 'audio', title: 'تردد الاسترخاء', url: '' } ] }
];
