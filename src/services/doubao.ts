import { SpreadMode } from '../types';

const MODE_PROMPTS: Record<SpreadMode, string> = {
  basic: '请为"{keyword}"生成7-8个关联词语，返回JSON数组格式',
  reverse: '请为"{keyword}"生成反义词、对立面、反常识的7-8个词语，返回JSON数组格式',
  cross: '请将"{keyword}"与科技、艺术、自然等领域结合，生成7-8个创意词语，返回JSON数组格式',
  level: '请为"{keyword}"生成7-8个纵向深入或横向扩展的词语，返回JSON数组格式',
  converge: '请根据目标"{keyword}"，筛选最相关的10个关键词并聚类，返回JSON数组格式',
};

const MOCK_WORDS: Record<SpreadMode, Record<string, Array<{word: string; translation: string}>>> = {
  basic: {
    '咖啡': [
      { word: '拿铁', translation: 'Latte' },
      { word: '摩卡', translation: 'Mocha' },
      { word: '拉花', translation: 'Latte Art' },
      { word: '烘焙', translation: 'Roasting' },
      { word: '手冲', translation: 'Pour Over' },
      { word: '浓缩', translation: 'Espresso' },
      { word: '卡布奇诺', translation: 'Cappuccino' },
    ],
    '创意': [
      { word: '灵感', translation: 'Inspiration' },
      { word: '设计', translation: 'Design' },
      { word: '艺术', translation: 'Art' },
      { word: '想象', translation: 'Imagination' },
      { word: '突破', translation: 'Breakthrough' },
      { word: '新颖', translation: 'Novelty' },
      { word: '独特', translation: 'Unique' },
    ],
  },
  reverse: {
    '咖啡': [
      { word: '白开水', translation: 'Plain Water' },
      { word: '茶', translation: 'Tea' },
      { word: '可乐', translation: 'Cola' },
      { word: '果汁', translation: 'Juice' },
      { word: '睡眠', translation: 'Sleep' },
    ],
    '创意': [
      { word: '复制', translation: 'Copy' },
      { word: '模仿', translation: 'Imitate' },
      { word: '保守', translation: 'Conservative' },
      { word: '传统', translation: 'Traditional' },
      { word: '规矩', translation: 'Rules' },
    ],
  },
  cross: {
    '咖啡': [
      { word: '航天咖啡杯', translation: 'Space Coffee Cup' },
      { word: '火星种植', translation: 'Mars Planting' },
      { word: 'AI烘焙', translation: 'AI Roasting' },
      { word: 'VR咖啡馆', translation: 'VR Café' },
    ],
    '创意': [
      { word: '生物设计', translation: 'Bio Design' },
      { word: '量子思维', translation: 'Quantum Thinking' },
      { word: '情感AI', translation: 'Emotional AI' },
      { word: '元宇宙艺术', translation: 'Metaverse Art' },
    ],
  },
  level: {
    '咖啡': [
      { word: '单品咖啡', translation: 'Single Origin' },
      { word: '阿拉比卡', translation: 'Arabica' },
      { word: '埃塞俄比亚', translation: 'Ethiopian' },
      { word: '耶加雪菲', translation: 'Yirgacheffe' },
    ],
    '创意': [
      { word: '视觉创意', translation: 'Visual Creative' },
      { word: '平面设计', translation: 'Graphic Design' },
      { word: '品牌设计', translation: 'Brand Design' },
      { word: 'VI系统', translation: 'VI System' },
    ],
  },
  converge: {
    '咖啡': [
      { word: '精品咖啡', translation: 'Specialty Coffee' },
      { word: '第三空间', translation: 'Third Place' },
      { word: '生活方式', translation: 'Lifestyle' },
      { word: '社交场景', translation: 'Social Scene' },
    ],
    '创意': [
      { word: '品牌策划', translation: 'Brand Planning' },
      { word: '营销方案', translation: 'Marketing Plan' },
      { word: '传播策略', translation: 'Communication Strategy' },
    ],
  },
};

export const generateRelatedWords = async (
  keyword: string,
  mode: SpreadMode
): Promise<Array<{word: string; translation: string}>> => {
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  
  const mockData = MOCK_WORDS[mode][keyword];
  if (mockData) {
    return mockData;
  }
  
  const genericResponses: Record<SpreadMode, Array<{word: string; translation: string}>> = {
    basic: [
      { word: '创新', translation: 'Innovation' },
      { word: '灵感', translation: 'Inspiration' },
      { word: '探索', translation: 'Exploration' },
      { word: '突破', translation: 'Breakthrough' },
      { word: '融合', translation: 'Fusion' },
      { word: '转化', translation: 'Transformation' },
      { word: '跨界', translation: 'Crossover' },
      { word: '协同', translation: 'Synergy' },
    ],
    reverse: [
      { word: '复制', translation: 'Copy' },
      { word: '模仿', translation: 'Imitate' },
      { word: '保守', translation: 'Conservative' },
      { word: '传统', translation: 'Traditional' },
      { word: '规矩', translation: 'Rules' },
    ],
    cross: [
      { word: '融合', translation: 'Fusion' },
      { word: '碰撞', translation: 'Collision' },
      { word: '新生', translation: 'Newborn' },
      { word: '突破', translation: 'Breakthrough' },
    ],
    level: [
      { word: '深入', translation: 'Deepen' },
      { word: '扩展', translation: 'Expand' },
      { word: '细分', translation: 'Subdivide' },
      { word: '衍生', translation: 'Derive' },
    ],
    converge: [
      { word: '聚焦', translation: 'Focus' },
      { word: '提炼', translation: 'Extract' },
      { word: '整合', translation: 'Integrate' },
      { word: '优化', translation: 'Optimize' },
    ],
  };
  
  return genericResponses[mode];
};

export const generateImagePrompt = async (
  keyword: string
): Promise<{
  zh: string;
  en: string;
  details: {
    subject: string;
    style: string;
    lighting: string;
    material: string;
    composition: string;
    color: string;
    environment: string;
  };
}> => {
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
  
  const prompts: Record<string, any> = {
    咖啡: {
      zh: '精致的咖啡场景，手工冲泡的咖啡冒着热气，深邃的棕色调，温暖的光线洒在木质桌面上',
      en: 'An exquisite coffee scene, hand-brewed coffee steaming, deep brown tones, warm light spilling over wooden tabletop',
      details: {
        subject: '咖啡与咖啡杯',
        style: '写实摄影风格',
        lighting: '暖色调侧光',
        material: '陶瓷咖啡杯、原木桌面',
        composition: '中心构图',
        color: '棕色系、暖色调',
        environment: '温馨咖啡馆',
      },
    },
    创意: {
      zh: '充满想象力的创意场景，抽象的思维导图在空中漂浮，光芒四射，蓝色和金色的光芒交织',
      en: 'An imaginative creative scene, abstract mind maps floating in the air, radiating light, blue and gold intertwined',
      details: {
        subject: '创意思维',
        style: '抽象艺术风格',
        lighting: '霓虹光芒',
        material: '光效、数字元素',
        composition: '对称构图',
        color: '蓝色、金色',
        environment: '虚拟空间',
      },
    },
  };
  
  return prompts[keyword] || {
    zh: `${keyword}为主题的创意视觉场景，富有艺术感和想象力`,
    en: `Creative visual scene themed "${keyword}", artistic and imaginative`,
    details: {
      subject: keyword,
      style: '现代艺术风格',
      lighting: '自然光',
      material: '多样化材质',
      composition: '平衡构图',
      color: '协调配色',
      environment: '开放式空间',
    },
  };
};

export const generateSolution = async (
  keywords: string[]
): Promise<{
  title: string;
  theme: string;
  flow: string[];
  highlights: string[];
  materials: string[];
}> => {
  await new Promise(resolve => setTimeout(resolve, 1200));
  
  return {
    title: `基于"${keywords.join('、')}"的创意方案`,
    theme: '创新融合方案',
    flow: [
      '开场介绍与灵感导入',
      '核心概念阐述',
      '创意发散与讨论',
      '方案整合与优化',
      '成果展示与总结',
    ],
    highlights: [
      '独特的创意视角',
      '跨领域的思维碰撞',
      '可视化的呈现方式',
      '可落地的执行方案',
    ],
    materials: [
      '创意展示PPT',
      '思维导图打印件',
      '概念草图',
      '执行手册',
    ],
  };
};

export const getRelatedNews = async (
  keyword: string
): Promise<Array<{
  title: string;
  source: string;
  publishTime: string;
  url: string;
}>> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  return [
    {
      title: `${keyword}行业迎来新发展机遇`,
      source: '人民日报',
      publishTime: '2024-01-15',
      url: 'https://example.com/news/1',
    },
    {
      title: `专家解读${keyword}未来趋势`,
      source: '澎湃新闻',
      publishTime: '2024-01-10',
      url: 'https://example.com/news/2',
    },
    {
      title: `${keyword}创新案例分享`,
      source: '36氪',
      publishTime: '2024-01-08',
      url: 'https://example.com/news/3',
    },
  ];
};
