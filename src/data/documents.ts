// Documents shown in the embedded viewer.
// Every file lives in /public/documents as .docx. The original .doc and .docm
// files were converted to .docx with LibreOffice (macros removed) so a single
// in-browser renderer can display all of them. The files themselves are in Greek;
// only the titles and summaries below are translated.
import type { Lang } from '../i18n';

export type DocCategory = 'education' | 'studies' | 'institutional';

export const categories: DocCategory[] = ['education', 'studies', 'institutional'];

export const categoryLabels: Record<Lang, Record<DocCategory, string>> = {
  el: { education: 'Εκπαίδευση', studies: 'Μελέτες', institutional: 'Θεσμικά κείμενα' },
  en: { education: 'Education', studies: 'Studies', institutional: 'Institutional documents' },
  zh: { education: '教育培训', studies: '学术研究', institutional: '机构文件' },
};

interface DocText {
  title: string;
  summary: string;
  meta?: string;
}

export interface AcademyDocument {
  slug: string;
  category: DocCategory;
  file: string;
  text: Record<Lang, DocText>;
}

export const documents: AcademyDocument[] = [
  {
    slug: 'programma-spoudon-velonismou',
    category: 'education',
    file: '/documents/programma-spoudon-velonismou.docx',
    text: {
      el: {
        title: 'Μετεκπαιδευτικό Πρόγραμμα Σπουδών στον Βελονισμό',
        summary:
          'Στόχοι, αντικείμενο και δομή του προγράμματος για την απόκτηση τίτλου μετεκπαίδευσης στον βελονισμό, με έμφαση στην ασφάλεια και την ποιότητα.',
      },
      en: {
        title: 'Postgraduate Curriculum in Acupuncture',
        summary:
          'Aims, scope and structure of the programme leading to a postgraduate title in acupuncture, with an emphasis on safety and quality.',
      },
      zh: {
        title: '针灸进修课程大纲',
        summary: '针灸进修资格课程的目标、内容与结构，强调安全与质量。',
      },
    },
  },
  {
    slug: 'otovelonismos',
    category: 'education',
    file: '/documents/otovelonismos.docx',
    text: {
      el: {
        title: 'Ωτοβελονισμός — Γενικές παθήσεις',
        summary:
          'Τι είναι ο ωτοβελονισμός, η απεικόνιση του σώματος στο πτερύγιο του αυτιού και η διαγνωστική του προσέγγιση.',
      },
      en: {
        title: 'Auricular Acupuncture — General Conditions',
        summary:
          'What auricular acupuncture is, how the whole body is mapped onto the outer ear, and its diagnostic approach.',
      },
      zh: {
        title: '耳针疗法——常见病症',
        summary: '耳针疗法简介、人体在耳廓上的对应分布及其诊断方法。',
      },
    },
  },
  {
    slug: 'diapistefsi-kentron-velonismou',
    category: 'education',
    file: '/documents/diapistefsi-kentron-velonismou.docx',
    text: {
      el: {
        title: 'Αναγνώριση και διαπίστευση εκπαιδευτικών κέντρων βελονισμού',
        summary:
          'Οι προϋποθέσεις αναγνώρισης και διαπίστευσης εκπαιδευτικών κέντρων Συμπληρωματικής Ιατρικής και Βελονισμού.',
      },
      en: {
        title: 'Recognition and Accreditation of Acupuncture Training Centres',
        summary:
          'The requirements for recognising and accrediting training centres in Complementary Medicine and Acupuncture.',
      },
      zh: {
        title: '针灸培训机构的认可与资质认证',
        summary: '补充医学与针灸培训机构获得认可与资质认证所需满足的条件。',
      },
    },
  },
  {
    slug: 'archaia-elliniki-kineziki-iatriki',
    category: 'studies',
    file: '/documents/archaia-elliniki-kineziki-iatriki.docx',
    text: {
      el: {
        title: 'Αρχαία Ελληνική Ιατρική – Κινεζική Ιατρική: Σύγκριση και συσχέτιση',
        summary:
          'Από τα Ασκληπιεία και τον Ιπποκράτη έως τη θεωρία Γιν-Γιανγκ, τις πέντε κινήσεις και τους μεσημβρινούς.',
      },
      en: {
        title: 'Ancient Greek Medicine – Chinese Medicine: Comparison and Correlation',
        summary:
          'From the Asclepieia and Hippocrates to the theory of yin and yang, the five phases and the meridians.',
      },
      zh: {
        title: '古希腊医学与中医：比较与关联',
        summary: '从阿斯克勒庇俄斯神庙与希波克拉底，到阴阳、五行与经络理论。',
      },
    },
  },
  {
    slug: 'ippokratis-kitrinos-aftokratoras',
    category: 'studies',
    file: '/documents/ippokratis-kitrinos-aftokratoras.docx',
    text: {
      el: {
        title: 'Ο Ιπποκράτης συναντά τον Κίτρινο Αυτοκράτορα',
        summary:
          'Πραγματεία για τις ομοιότητες και διαφορές της Ιπποκρατικής Ιατρικής και της Παραδοσιακής Κινεζικής Ιατρικής.',
        meta: 'Αναστασία Δημητρίου · Ιούνιος 2017',
      },
      en: {
        title: 'Hippocrates Meets the Yellow Emperor',
        summary:
          'A treatise on the similarities and differences between Hippocratic Medicine and Traditional Chinese Medicine.',
        meta: 'Anastasia Dimitriou · June 2017',
      },
      zh: {
        title: '当希波克拉底遇见黄帝',
        summary: '论希波克拉底医学与传统中医的异同。',
        meta: '阿纳斯塔西娅·季米特里乌 · 2017年6月',
      },
    },
  },
  {
    slug: 'katastatiko',
    category: 'institutional',
    file: '/documents/katastatiko.docx',
    text: {
      el: {
        title: 'Καταστατικό της Ακαδημίας',
        summary: 'Επωνυμία, έδρα, σκοποί, μέσα, μέλη και λειτουργία του επιστημονικού σωματείου.',
      },
      en: {
        title: 'Statute of the Academy',
        summary: 'Name, seat, aims, means, membership and operation of the scientific society.',
      },
      zh: {
        title: '学院章程',
        summary: '本学术团体的名称、所在地、宗旨、实施途径、会员制度及运作方式。',
      },
    },
  },
  {
    slug: 'praktiko-genikis-syneleusis-2020',
    category: 'institutional',
    file: '/documents/praktiko-genikis-syneleusis-2020.docx',
    text: {
      el: {
        title: 'Πρακτικό Γενικής Συνέλευσης',
        summary: 'Εκλογή Προεδρείου και Διοικητικού Συμβουλίου, εγγραφή μελών και πρόγραμμα δράσεων.',
        meta: 'Καμένα Βούρλα · 11 Οκτωβρίου 2020',
      },
      en: {
        title: 'Minutes of the General Assembly',
        summary:
          'Election of the presiding committee and the Board of Directors, enrolment of members and programme of activities.',
        meta: 'Kamena Vourla · 11 October 2020',
      },
      zh: {
        title: '会员大会会议纪要',
        summary: '大会主席团与理事会选举、会员登记及活动计划。',
        meta: '卡梅纳沃尔拉 · 2020年10月11日',
      },
    },
  },
];
