// Βιογραφικό σημείωμα Προέδρου, ομαδοποιημένο ανά ενότητα.
// The Greek text is the source; English and Chinese are translations. Institution
// names marked "review" in the README should be checked against their official forms.
import type { Lang } from '../i18n';

type CV = { heading: string; items: string[] }[];

const el: CV = [
  {
    heading: 'Σπουδές',
    items: [
      'Πτυχιούχος Στρατιωτικής Ιατρικής Σχολής',
      'Πτυχιούχος Νομικής Σχολής Αριστοτελείου Πανεπιστημίου',
    ],
  },
  {
    heading: 'Ακαδημαϊκή και δημόσια σταδιοδρομία',
    items: [
      'Γενικός Γραμματέας Υπουργείου Παιδείας και Θρησκευμάτων',
      'Καθηγητής Δερματολογίας Δημοκριτείου Πανεπιστημίου',
      'Καθηγητής Πανεπιστημίου Νέας Υόρκης',
      'Καθηγητής Αισθητικής Ιατρικής Πανεπιστημίου Camerino',
      'Καθηγητής Σχολής Αξιωματικών Νοσηλευτικής',
      'Καθηγητής Εθνικής Σχολής Δημόσιας Διοίκησης',
      'Αντιπρύτανης Δημοκριτείου Πανεπιστημίου',
      'Υφηγητής Αριστοτελείου Πανεπιστημίου',
      'Διευθυντής Δερματολογικής Κλινικής 401 Γ.Σ.Ν.Α.',
    ],
  },
  {
    heading: 'Προεδρίες',
    items: [
      'Πρόεδρος Ελληνικής Ακαδημίας Ιαματικής Ιατρικής',
      'Πρόεδρος Παγκόσμιας Ακαδημίας Κινεζικής και Συμπληρωματικής Ιατρικής',
      'Πρόεδρος Εθνικής Επιτροπής Διά Βίου Μάθησης',
      'Πρόεδρος Ελληνικού Συνδέσμου Τουρισμού Υγείας',
      'Πρόεδρος Οργανισμού Τουριστικής Εκπαίδευσης και Κατάρτισης',
      'Πρόεδρος Επιτροπής Προστασίας Ιαματικών Φυσικών Πόρων',
      'Πρόεδρος Εταιρείας Ιατρικής Αισθητικής Laser',
      'Πρόεδρος Επιτροπής Ερευνών Δημοκριτείου Πανεπιστημίου',
      'Πρόεδρος Μ.Π.Σ. Δημοκριτείου Πανεπιστημίου «Υγιεινή & Ασφάλεια Εργασίας»',
    ],
  },
  {
    heading: 'Αντιπροεδρίες',
    items: [
      'Αντιπρόεδρος Ελ. Εταιρείας Γονιδιωματικής & Μοριακής Ιατρικής & Έρευνας',
      'Αντιπρόεδρος Β΄ Παγκόσμιου Ιπποκράτειου Ινστιτούτου Ιατρών',
      'Αντιπρόεδρος Ελληνικού Συνδέσμου Ιατρικού Τουρισμού',
      'Αντιπρόεδρος Επιτροπής Ιατρικού Τουρισμού Ινστ. Επιστ. Ερευνών ΠΙΣ',
    ],
  },
  {
    heading: 'Επίτιμες προεδρίες',
    items: [
      'Επίτιμος Πρόεδρος Εταιρείας Ιατρικής Αισθητικής',
      'Επίτιμος Πρόεδρος Ελληνικής Ιπποκρατικής Ομοιοπαθητικής Ιατρικής',
      'Επίτιμος Πρόεδρος Ελληνικής Ακαδημίας Αντιγήρανσης',
      'Επίτιμος Πρόεδρος Ομοιοπαθητικής Εταιρείας Β. Ελλάδος',
    ],
  },
  {
    heading: 'Επιστημονικό και συγγραφικό έργο',
    items: [
      'Συγγραφέας 12 επιστημονικών βιβλίων',
      'Μέλος Διοικητικού Συμβουλίου I.H.T.C.',
      'Συντονιστής e-learning Ιαματικής Ιατρικής – ΕΚΠΑ',
      'Επιστημονικός Συνεργάτης Μ.Π.Σ. Μοριακής Εφαρμοσμένης Φυσιολογίας – ΕΚΠΑ',
      'Επιστημονικός Σύμβουλος WHO, FEMTEC & ΚΕΔΕ',
      'Εκλεγμένο Μέλος Ακαδημίας Επιστημών Ν. Υόρκης & Αθηναϊκής Λέσχης',
      'Επίτιμο Μέλος Αντικαρκινικού Δερματολογικού Ινστιτούτου Νέας Υόρκης',
      'Editor περιοδικού Ιατρική Εκπαίδευση και Coeditor του JDSO',
    ],
  },
  {
    heading: 'Δημοσιογραφία',
    items: [
      'Δημοσιογράφος Deal News – Tourism Insider',
      'Επίτιμο Μέλος Ένωσης Δημοσιογράφων',
      'Μέλος Ένωσης Ανταποκριτών Ελληνικού Τύπου Εξωτερικού',
    ],
  },
  {
    heading: 'Οικογένεια',
    items: [
      'Έγγαμος με την Υποναύαρχο Π.Ν. Κουσκούκη – Καλάντζη Ευαγγελία',
      'Υιός, Αλέξανδρος – Ευστράτιος, Βιολόγος, MSc, Διδάκτωρ 2 Ιατρικών Σχολών ΕΚΠΑ και ΔΠΘ',
      'Υιός, Μάριος – Νικόλαος, Οικονομολόγος MSc, MBA Διδάκτωρ Παντείου Πανεπιστημίου',
    ],
  },
];

const en: CV = [
  {
    heading: 'Education',
    items: [
      'Graduate of the Military Medical School',
      'Graduate of the School of Law, Aristotle University of Thessaloniki',
    ],
  },
  {
    heading: 'Academic and public career',
    items: [
      'Secretary-General, Ministry of Education and Religious Affairs',
      'Professor of Dermatology, Democritus University of Thrace',
      'Professor, University of New York',
      'Professor of Aesthetic Medicine, University of Camerino',
      'Professor, School of Nursing Officers',
      'Professor, National School of Public Administration',
      'Vice-Rector, Democritus University of Thrace',
      'Docent (Yfigitis), Aristotle University of Thessaloniki',
      'Director, Dermatology Clinic, 401 General Military Hospital of Athens',
    ],
  },
  {
    heading: 'Presidencies',
    items: [
      'President, Hellenic Academy of Thermal Medicine',
      'President, Global Academy of Chinese and Complementary Medicine',
      'President, National Committee for Lifelong Learning',
      'President, Hellenic Association of Health Tourism',
      'President, Organisation for Tourism Education and Training',
      'President, Committee for the Protection of Natural Healing Resources',
      'President, Society of Medical Aesthetics & Laser',
      'President, Research Committee, Democritus University of Thrace',
      'Director, Postgraduate Programme “Occupational Health & Safety”, Democritus University of Thrace',
    ],
  },
  {
    heading: 'Vice-presidencies',
    items: [
      'Vice-President, Hellenic Society of Genomic & Molecular Medicine & Research',
      'Second Vice-President, World Hippocratic Institute of Physicians',
      'Vice-President, Hellenic Association of Medical Tourism',
      'Vice-President, Medical Tourism Committee, Institute of Scientific Research of the Panhellenic Medical Association',
    ],
  },
  {
    heading: 'Honorary presidencies',
    items: [
      'Honorary President, Society of Medical Aesthetics',
      'Honorary President, Hellenic Hippocratic Homeopathic Medicine',
      'Honorary President, Hellenic Academy of Anti-Ageing',
      'Honorary President, Homeopathic Society of Northern Greece',
    ],
  },
  {
    heading: 'Scientific and published work',
    items: [
      'Author of 12 scientific books',
      'Board Member, I.H.T.C.',
      'E-learning Coordinator in Thermal Medicine – National and Kapodistrian University of Athens',
      'Scientific Associate, Postgraduate Programme in Molecular Applied Physiology – National and Kapodistrian University of Athens',
      'Scientific Advisor to the WHO, FEMTEC & KEDE (Central Union of Municipalities of Greece)',
      'Elected Member of the New York Academy of Sciences & the Athens Club',
      'Honorary Member, Anticancer Dermatology Institute of New York',
      'Editor of the journal Medical Education and Co-editor of JDSO',
    ],
  },
  {
    heading: 'Journalism',
    items: [
      'Journalist, Deal News – Tourism Insider',
      'Honorary Member, Union of Journalists',
      'Member, Union of Greek Press Correspondents Abroad',
    ],
  },
  {
    heading: 'Family',
    items: [
      'Married to Rear Admiral (Hellenic Navy) Evangelia Kouskouki-Kalantzi',
      'Son, Alexandros-Efstratios: biologist, MSc, PhD from two medical schools (National and Kapodistrian University of Athens and Democritus University of Thrace)',
      'Son, Marios-Nikolaos: economist, MSc, MBA, PhD from Panteion University',
    ],
  },
];

const zh: CV = [
  {
    heading: '教育背景',
    items: ['毕业于军事医学院', '毕业于塞萨洛尼基亚里士多德大学法学院'],
  },
  {
    heading: '学术与公职经历',
    items: [
      '希腊教育与宗教事务部秘书长',
      '色雷斯德谟克利特大学皮肤病学教授',
      '纽约大学教授',
      '意大利卡梅里诺大学美容医学教授',
      '护理军官学校教授',
      '希腊国家公共行政学院教授',
      '色雷斯德谟克利特大学副校长',
      '塞萨洛尼基亚里士多德大学讲师（Docent）',
      '雅典第401陆军总医院皮肤科主任',
    ],
  },
  {
    heading: '主席及会长职务',
    items: [
      '希腊温泉医学学院院长',
      '全球中医与补充医学学院院长',
      '希腊国家终身学习委员会主席',
      '希腊健康旅游协会会长',
      '旅游教育与培训组织主席',
      '天然疗养资源保护委员会主席',
      '医学美容与激光学会会长',
      '色雷斯德谟克利特大学研究委员会主席',
      '色雷斯德谟克利特大学“职业卫生与安全”硕士项目主任',
    ],
  },
  {
    heading: '副主席及副会长职务',
    items: [
      '希腊基因组与分子医学及研究学会副会长',
      '世界希波克拉底医师研究院第二副院长',
      '希腊医疗旅游协会副会长',
      '全希腊医师协会科学研究所医疗旅游委员会副主席',
    ],
  },
  {
    heading: '名誉职务',
    items: [
      '医学美容学会名誉会长',
      '希腊希波克拉底顺势疗法医学会名誉会长',
      '希腊抗衰老学院名誉院长',
      '希腊北部顺势疗法学会名誉会长',
    ],
  },
  {
    heading: '学术与著述',
    items: [
      '出版学术著作12部',
      'I.H.T.C. 理事会成员',
      '雅典国立卡波迪斯特里亚大学温泉医学在线教育协调人',
      '雅典国立卡波迪斯特里亚大学分子应用生理学硕士项目科研合作者',
      '世界卫生组织（WHO）、FEMTEC 及希腊市镇中央联盟（KEDE）科学顾问',
      '纽约科学院及雅典俱乐部当选会员',
      '纽约皮肤癌防治研究所荣誉会员',
      '《医学教育》期刊编辑、JDSO 联合编辑',
    ],
  },
  {
    heading: '新闻工作',
    items: ['Deal News – Tourism Insider 记者', '记者联合会荣誉会员', '希腊海外记者联合会会员'],
  },
  {
    heading: '家庭',
    items: [
      '配偶：希腊海军少将埃万耶利娅·库斯库基-卡兰齐',
      '儿子：亚历山德罗斯-埃夫斯特拉蒂奥斯，生物学家，理学硕士，雅典国立卡波迪斯特里亚大学与色雷斯德谟克利特大学两所医学院博士',
      '儿子：马里奥斯-尼古拉奥斯，经济学家，理学硕士、工商管理硕士，潘迪翁大学博士',
    ],
  },
];

export const cv: Record<Lang, CV> = { el, en, zh };
