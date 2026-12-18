window.portfolioProjects = {
  pump: {
    caseNumber: 'CASE 01 / 05',
    shortTitle: '泵体结构模型',
    backHref: '/portfolio/#projects',
    backLabel: '返回作品目录',
    kicker: '机械结构模型 · 第六届高教杯参赛作品',
    title: '泵体结构模型',
    subtitle: '按第六届高教杯赛题图纸完成零件三维建模与装配，准确还原泵体主体、管路接口与杠杆手柄空间关系。',
    summary: {
      role: '参赛建模 · 依据赛题二维图纸独立建模与装配',
      result: '完成 1 套完整泵体三维装配模型',
      status: '三维模型完成 · 读图建模与结构表达作品'
    },
    tools: ['SolidWorks', '二维读图建模', '装配约束校核'],
    meta: [
      { label: '作品类别', value: '机械结构模型' },
      { label: '作品背景', value: '第六届高教杯参赛作品' },
      { label: '展示重点', value: '泵体外形 · 接口 · 杠杆手柄' }
    ],
    cover: {
      src: '/portfolio/assets/workpump.png',
      alt: '泵体结构三维模型，含主体外形、接口与杠杆手柄',
      caption: '泵体结构模型 · 整体轴测视图',
      type: 'cad'
    },
    tourViews: [
      { src: '/portfolio/assets/workpump.png', label: '整体轴测', caption: '泵体结构模型 · 主体外形、接口与杠杆手柄', type: 'cad' }
    ],
    sections: [
      {
        id: 'content',
        label: '建模内容',
        title: '由主体、接口与操作杠杆组成的泵体装配',
        paragraphs: [
          '依据竞赛图纸完成泵体外壳、顶部压盖、侧面接口及铰接杠杆手柄的零件建模，在装配环境中建立配合约束，确保操作行程与接口方位准确。'
        ],
        items: [
          '泵体主体柱面与平面凸台的精确几何还原。',
          '侧向管接口与底部六角端盖的同轴与端面配合。',
          '铰接支座、销轴与杠杆手柄之间的传动装配关系。'
        ]
      }
    ],
    evidence: [
      { item: '竞赛图纸还原', detail: '对照第六届高教杯赛题二维工程图完成全套特征建模与装配配合。', basis: 'COMPETITION CAD' },
      { item: '结构表达清晰度', detail: '清晰呈现泵体主体、侧接口、顶部阀杆与杠杆操作机构的空间布局。', basis: 'CAD ASSEMBLY' }
    ],
    role: {
      title: '作品性质 · 参赛建模',
      text: '第六届高教杯参赛作品，按赛题图纸完成零件建模与装配；本页展示二维读图、三维建模与装配表达能力，不涉及原创结构设计。'
    },
    records: [
      {
        title: '作品边界与视图说明',
        body: '该作品为赛题读图三维建模训练与竞赛成果，目前整理保留 1 张整体轴测渲染视图用于作品集展示。'
      }
    ],
    gallery: [],
    previous: 'referenceVanePump',
    next: 'stag'
  },

  stag: {
    caseNumber: 'CASE 02 / 05',
    shortTitle: '独角仙机器人',
    backHref: '/portfolio/#projects',
    backLabel: '返回作品目录',
    kicker: '机器人机构 · 多零件结构还原',
    title: '独角仙机器人',
    subtitle: '依据公开图纸完成 55 个零件建模与双齿轮箱装配，通过透明视图呈现内部锥齿轮/圆柱齿轮传动与六足联动关系。',
    summary: {
      role: '结构还原建模 · 独立完成零件建模、子装配与工程图',
      result: '55 个零件 · 2 处子装配 · 6 张零件工程图',
      status: '三维总装完成 · 含正视总装与透明内部机构 2 个视角'
    },
    tools: ['SolidWorks', '齿轮箱子装配', '多足连杆约束', '零件工程图'],
    meta: [
      { label: '作品类别', value: '机器人机构模型' },
      { label: '模型规模', value: '55 零件 · 2 子装配 · 6 工程图' },
      { label: '展示重点', value: '双侧齿轮箱 · 六足连杆机构' }
    ],
    cover: {
      src: '/portfolio/assets/workstag01.png',
      alt: '独角仙机器人总装模型正视图，六足对称展开',
      caption: '独角仙机器人 · 正视总装视图',
      type: 'cad'
    },
    tourViews: [
      { src: '/portfolio/assets/workstag01.png', label: '正视总装', caption: '正视总装视图 · 对称六足框架与双电机布局', type: 'cad' },
      { src: '/portfolio/assets/workstag02.png', label: '内部机构', caption: '透明轴测视图 · 双侧齿轮箱与多足连杆传动关系', type: 'cad' }
    ],
    sections: [
      {
        id: 'assembly',
        label: '总装布局',
        title: '以双侧减速齿轮箱为核心驱动六足联动',
        paragraphs: [
          '模型包含左右对称布置的双驱动电机与两套减速齿轮箱，通过锥齿轮换向与多级直齿轮减速后驱动外侧三对仿生机械足协调摆动。'
        ],
        items: [
          '拆分齿轮箱与腿部机构两处子装配，降低 55 个零件的配合管理复杂度。',
          '核对锥齿轮啮合中心距、轴向定位以及多足连杆的运动包络空间。',
          '通过将外侧护板设为透明显示，直观检查内部齿轮啮合与销轴连接关系。'
        ],
        figure: {
          src: '/portfolio/assets/workstag02.png',
          alt: '独角仙机器人内部机构视图',
          caption: 'FIG 01 · 透明轴测机构视图（清晰展示齿轮啮合与六足连杆）',
          type: 'cad'
        }
      }
    ],
    evidence: [
      { item: '多零件装配管理', detail: '完成 55 个独立零件建模，组织为齿轮箱与腿部 2 处子装配并合拢总装。', basis: '55 PARTS / 2 SUB-ASM' },
      { item: '工程图输出', detail: '针对关键结构件输出 6 张零件工程图，训练规范视图与尺寸标注。', basis: '6 DRAWINGS' }
    ],
    role: {
      title: '作品性质 · 结构还原',
      text: '依据公开图纸完成 55 个零件的建模，含齿轮箱与腿部两处子装配，并输出 6 张零件工程图；本页展示复杂机构的结构还原与装配管理能力，不作为原创设计。'
    },
    records: [
      {
        title: '子装配拆解思路',
        body: '先独立约束左右双侧齿轮传动子装配，确保各级齿轮轴距与啮合相位无干涉，再接入机架底板与六足连杆子装配进行整体姿态校核。'
      }
    ],
    gallery: [
      { src: '/portfolio/assets/workstag02.png', alt: '独角仙机器人内部机构视图', caption: '机构视图 · 齿轮传动与多足连杆结构', wide: true }
    ],
    previous: 'pump',
    next: 'quadruped'
  },

  quadruped: {
    caseNumber: 'CASE 03 / 05',
    shortTitle: '四足爬行机器人',
    backHref: '/portfolio/#projects',
    backLabel: '返回作品目录',
    kicker: '机器人机构 · 连杆装配还原',
    title: '四足爬行机器人',
    subtitle: '依据公开图纸完成 15 个零件与 3 处装配建模，检查 X 形四足布局、机身框架与腿部关节连接关系。',
    summary: {
      role: '结构还原建模 · 零件建模、装配与工程图输出',
      result: '15 个零件 · 3 处装配 · 1 张零件工程图',
      status: '三维总装完成 · 含俯视总装与轴测连杆 2 个视角'
    },
    tools: ['SolidWorks', '连杆装配约束', '空间布局校核', '零件工程图'],
    meta: [
      { label: '作品类别', value: '机器人机构模型' },
      { label: '模型规模', value: '15 零件 · 3 处装配 · 1 工程图' },
      { label: '展示重点', value: '机身框架 · X 形四足连杆' }
    ],
    cover: {
      src: '/portfolio/assets/workquadruped01.png',
      alt: '四足爬行机器人总装模型俯视图，四腿 X 形展开',
      caption: '四足爬行机器人 · 俯视总装视图',
      type: 'cad'
    },
    tourViews: [
      { src: '/portfolio/assets/workquadruped01.png', label: '俯视总装', caption: '俯视总装视图 · 机身主体与 X 形四腿布局', type: 'cad' },
      { src: '/portfolio/assets/workquadruped02.png', label: '连杆轴测', caption: '轴测机构视图 · 腿部连杆层次与关节连接点', type: 'cad' }
    ],
    sections: [
      {
        id: 'layout',
        label: '机构布局',
        title: '机身主板与四组对称腿部连杆协同排布',
        paragraphs: [
          '围绕中央矩形机身主板对称布置四组多节腿部连杆，通过俯视与轴测双视角核对各关节铰接点位置、连杆厚度层叠顺序与极限摆动干涉。'
        ],
        items: [
          '核对机身主板定位孔、立柱与四组腿部支座的对称约束。',
          '梳理腿部大小臂连杆的层叠配合，避免运动过程中发生板件碰撞。',
          '输出 1 张代表性零件工程图，验证板类结构件的孔系尺寸表达。'
        ],
        figure: {
          src: '/portfolio/assets/workquadruped02.png',
          alt: '四足爬行机器人机构视图',
          caption: 'FIG 01 · 轴测连杆机构视图（清晰呈现关节连接层次）',
          type: 'cad'
        }
      }
    ],
    evidence: [
      { item: '零件与装配规模', detail: '完成 15 个零件建模与 3 处装配组合，形成完整 X 形四足爬行机构模型。', basis: '15 PARTS / 3 ASM' },
      { item: '工程图输出', detail: '输出 1 张零件工程图，检验特征轮廓与孔位标注规范。', basis: '1 DRAWING' }
    ],
    role: {
      title: '作品性质 · 结构还原',
      text: '依据公开图纸完成 15 个零件的建模与三处装配，并输出 1 张零件工程图；本页展示结构还原与连杆机构关系，不作为原创设计。'
    },
    records: [
      {
        title: '双视角校核目的',
        body: '俯视图用于直观检查四足 X 形展开的整体对称度与重心位置；轴测视图用于观察关节铰接处的板件层叠间隙与紧固件可达性。'
      }
    ],
    gallery: [
      { src: '/portfolio/assets/workquadruped02.png', alt: '四足爬行机器人机构视图', caption: '机构视图 · 腿部连杆层次与关节布局', wide: true }
    ],
    previous: 'stag',
    next: 'referenceWormReducer'
  },

  referenceWormReducer: {
    caseNumber: 'CASE 04 / 05',
    shortTitle: '蜗轮减速器',
    backHref: '/portfolio/#projects',
    backLabel: '返回作品目录',
    kicker: '齿轮传动 · 结构参考',
    title: '蜗轮减速器',
    subtitle: '通过整体轴测视图与爆炸视图学习减速器箱体、蜗轮轴系、轴承端盖与紧固件装配关系。',
    summary: {
      role: '结构分析与视图对照',
      result: '整体轴测装配视图 + 全拆解爆炸视图',
      status: '结构参考 · 箱体与轴系'
    },
    tools: ['结构参考研究', '爆炸视图拆解学习'],
    meta: [
      { label: '资料目录', value: '标记为第 9 届国赛' },
      { label: '展示内容', value: '整体装配 · 爆炸视图' },
      { label: '资料属性', value: '网络收集 · 非本人原创' }
    ],
    cover: {
      src: '/portfolio/assets/reference-models/worm-reducer9-overview.png',
      alt: '蜗轮减速器整体轴测装配视图，显示箱体、齿轮和轴端',
      caption: '蜗轮减速器 · 整体装配视图（参考资料）',
      type: 'cad'
    },
    tourViews: [
      { src: '/portfolio/assets/reference-models/worm-reducer9-overview.png', label: '整体装配', caption: '整体轴测装配视图 · 上下箱体、油标视窗与输出轴端', type: 'cad' },
      { src: '/portfolio/assets/reference-models/worm-reducer9-exploded.png', label: '爆炸视图', caption: '爆炸视图 · 齿轮、轴承、端盖、垫片与紧固件排布', type: 'cad' }
    ],
    sections: [
      {
        id: 'overview',
        label: '结构观察',
        title: '对照整体装配与爆炸视图学习经典箱体设计',
        paragraphs: [
          '整体视图呈现剖分式上下箱体、地脚螺栓底座、顶部窥视盖板及输入/输出轴端封盖布局；爆炸视图将轴承、轴系定位件、端盖与螺栓按装配轴线展开，适合作为机械设计课程与竞赛装拆学习参考。'
        ],
        figure: {
          src: '/portfolio/assets/reference-models/worm-reducer9-exploded.png',
          alt: '蜗轮减速器爆炸视图，齿轮、轴承、端盖与箱体分开展示',
          caption: 'FIG 01 · 爆炸拆解视图（传动轴系、轴承与端盖装配顺序参考）',
          type: 'cad'
        }
      }
    ],
    evidence: [
      { item: '轴系定位', detail: '沿输出轴找到轴承、端盖和垫片，再对照箱体两侧的安装位置。', basis: 'CAD VIEW' },
      { item: '学习关注点', detail: '重点参考剖分箱体定位、轴承端盖密封结构与标准紧固件布置。', basis: 'STUDY ARCHIVE' }
    ],
    role: {
      title: '模型来源',
      text: '资料目录标注为「第 9 届国赛」。这里使用已有模型研究蜗轮轴系的装配关系，模型来自网络收集的竞赛资料。'
    },
    records: [
      {
        title: '端盖装在哪里？',
        body: '从爆炸图两端向中间看，找出与轴承同轴的端盖，再回到总装图，分辨哪些端盖有轴伸出。'
      }
    ],
    gallery: [
      { src: '/portfolio/assets/reference-models/worm-reducer9-exploded.png', alt: '蜗轮减速器爆炸视图，齿轮、轴承、端盖与箱体分开展示', caption: '爆炸视图 · 传动部件与箱体结构', wide: true }
    ],
    previous: 'quadruped',
    next: 'referenceVanePump'
  },

  referenceVanePump: {
    caseNumber: 'CASE 05 / 05',
    shortTitle: '叶片泵内部结构',
    backHref: '/portfolio/#projects',
    backLabel: '返回作品目录',
    kicker: '泵类结构 · 结构参考',
    title: '叶片泵内部结构',
    subtitle: '通过透明壳体轴测视图与正视图观察转子、周向叶片槽与泵体流道之间的相对位置。',
    summary: {
      role: '结构分析与视图对照',
      result: '透明轴测视图 + 正视周向叶片布局视图',
      status: '结构参考 · 转子与叶片'
    },
    tools: ['结构参考研究', '透明剖视学习'],
    meta: [
      { label: '资料目录', value: '标记为第 6 届国赛 / 第一题叶片泵' },
      { label: '展示内容', value: '透明轴测 · 正视结构' },
      { label: '资料属性', value: '网络收集 · 非本人原创' }
    ],
    cover: {
      src: '/portfolio/assets/reference-models/vane-pump6-cutaway.png',
      alt: '叶片泵模型透明轴测视图，显示泵体内部转子与叶片',
      caption: '叶片泵 · 透明轴测视图（参考资料）',
      type: 'cad'
    },
    tourViews: [
      { src: '/portfolio/assets/reference-models/vane-pump6-cutaway.png', label: '透明轴测', caption: '透明轴测视图 · 壳体紧固螺栓与内部转子叶片腔', type: 'cad' },
      { src: '/portfolio/assets/reference-models/vane-pump6-front.png', label: '正视布局', caption: '正视透明结构图 · 转子中心、偏心腔与周向叶片分布', type: 'cad' }
    ],
    sections: [
      {
        id: 'internal',
        label: '内部观察',
        title: '透过透明泵壳查看转子与周向叶片排布',
        paragraphs: [
          '透明轴测与正视两张视图清晰展示了泵盖紧固螺栓、定子内腔、偏心转子以及沿圆周均布的叶片位置关系，便于直观理解叶片泵容积变化原理。'
        ],
        figure: {
          src: '/portfolio/assets/reference-models/vane-pump6-front.png',
          alt: '叶片泵正视透明结构图，显示转子中心与周向叶片布局',
          caption: 'FIG 01 · 正视透明结构图（转子中心与周向叶片分布）',
          type: 'cad'
        }
      }
    ],
    evidence: [
      { item: '叶片分布', detail: '对照正视图中的转子槽与叶片，观察不同位置的叶片伸出量。', basis: 'CAD VIEW' },
      { item: '学习关注点', detail: '重点参考液压元件的偏心定子腔、周向叶片导向槽与端盖螺栓紧固布局。', basis: 'STUDY ARCHIVE' }
    ],
    role: {
      title: '模型来源',
      text: '资料目录标注为「第 6 届国赛 / 第一题叶片泵」。这里使用已有模型研究叶片泵的内部结构，模型来自网络收集的竞赛资料。'
    },
    records: [
      {
        title: '为什么叶片伸出的长度不同？',
        body: '正视图中转子和定子内腔的中心有偏移。沿圆周看，叶片随间距变化在槽中滑动，相邻叶片之间的工作腔容积也随之改变。'
      }
    ],
    gallery: [
      { src: '/portfolio/assets/reference-models/vane-pump6-front.png', alt: '叶片泵正视透明结构图，显示转子中心与周向叶片布局', caption: '正视图 · 转子与叶片分布', wide: true }
    ],
    previous: 'referenceWormReducer',
    next: 'pump'
  }
};
