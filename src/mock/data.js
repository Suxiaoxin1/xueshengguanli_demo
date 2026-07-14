export const configList = [
  { id: 1, name: 'banner1', value: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=university%20campus%20building%20modern%20architecture%20blue%20sky&image_size=landscape_16_9' },
  { id: 2, name: 'banner2', value: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=students%20studying%20in%20library%20bright%20modern&image_size=landscape_16_9' },
  { id: 3, name: 'banner3', value: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=graduation%20ceremony%20happy%20students%20celebration&image_size=landscape_16_9' }
]

export const dictionaryMap = {
  kecheng_types: [
    { codeIndex: 1, indexName: '必修课' },
    { codeIndex: 2, indexName: '选修课' },
    { codeIndex: 3, indexName: '实验课' }
  ],
  news_types: [
    { codeIndex: 1, indexName: '通知公告' },
    { codeIndex: 2, indexName: '活动公告' },
    { codeIndex: 3, indexName: '考试公告' }
  ],
  sex_types: [
    { codeIndex: 1, indexName: '男' },
    { codeIndex: 2, indexName: '女' }
  ],
  banji_types: [
    { codeIndex: 1, indexName: '计算机1班' },
    { codeIndex: 2, indexName: '计算机2班' },
    { codeIndex: 3, indexName: '数学1班' },
    { codeIndex: 4, indexName: '英语1班' }
  ],
  qingjia_types: [
    { codeIndex: 1, indexName: '事假' },
    { codeIndex: 2, indexName: '病假' },
    { codeIndex: 3, indexName: '其他' }
  ],
  shenhe_types: [
    { codeIndex: 1, indexName: '待审核' },
    { codeIndex: 2, indexName: '已通过' },
    { codeIndex: 3, indexName: '已拒绝' }
  ]
}

export const jiaoshiList = [
  { id: 1, jiaoshiUuidNumber: 'T2024001', jiaoshiName: '张伟', jiaoshiPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20teacher%20portrait%20professional%20asian&image_size=square', jiaoshiPhone: '13800001001', jiaoshiEmail: 'zhangwei@edu.cn', sexTypes: 1, jiaoshiContent: '高级讲师，主讲数据结构与算法，教学经验丰富。' },
  { id: 2, jiaoshiUuidNumber: 'T2024002', jiaoshiName: '李芳', jiaoshiPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20teacher%20portrait%20professional%20asian&image_size=square', jiaoshiPhone: '13800001002', jiaoshiEmail: 'lifang@edu.cn', sexTypes: 2, jiaoshiContent: '副教授，主讲高等数学，教学效果优秀。' },
  { id: 3, jiaoshiUuidNumber: 'T2024003', jiaoshiName: '王强', jiaoshiPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20professor%20portrait%20professional&image_size=square', jiaoshiPhone: '13800001003', jiaoshiEmail: 'wangqiang@edu.cn', sexTypes: 1, jiaoshiContent: '教授，主讲计算机网络，学术成果显著。' },
  { id: 4, jiaoshiUuidNumber: 'T2024004', jiaoshiName: '赵敏', jiaoshiPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20teacher%20smiling%20professional&image_size=square', jiaoshiPhone: '13800001004', jiaoshiEmail: 'zhaomin@edu.cn', sexTypes: 2, jiaoshiContent: '讲师，主讲大学英语，深受学生好评。' }
]

export const kechengList = [
  { id: 1, kechengName: '数据结构与算法', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=computer%20science%20algorithm%20course%20book&image_size=square', kechengTypes: 1, banjiTypes: 1, shangkeTime: '08:00', xiakeshijian: '09:40', jiaoshiId: 1, kechengContent: '<p>本课程系统讲解常见数据结构（链表、栈、队列、树、图等）和经典算法（排序、搜索、动态规划等）。</p>' },
  { id: 2, kechengName: '高等数学', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mathematics%20calculus%20course%20book&image_size=square', kechengTypes: 1, banjiTypes: 3, shangkeTime: '10:00', xiakeshijian: '11:40', jiaoshiId: 2, kechengContent: '<p>本课程讲授一元函数微积分、多元函数微积分、级数与常微分方程等内容。</p>' },
  { id: 3, kechengName: '计算机网络', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=computer%20networking%20course&image_size=square', kechengTypes: 1, banjiTypes: 2, shangkeTime: '14:00', xiakeshijian: '15:40', jiaoshiId: 3, kechengContent: '<p>本课程涵盖OSI七层模型、TCP/IP协议族、网络安全与网络编程等内容。</p>' },
  { id: 4, kechengName: '大学英语', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=english%20language%20learning%20book&image_size=square', kechengTypes: 2, banjiTypes: 4, shangkeTime: '16:00', xiakeshijian: '17:40', jiaoshiId: 4, kechengContent: '<p>本课程注重英语听、说、读、写、译综合能力的培养。</p>' },
  { id: 5, kechengName: '程序设计实验', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=programming%20lab%20experiment&image_size=square', kechengTypes: 3, banjiTypes: 1, shangkeTime: '08:00', xiakeshijian: '11:40', jiaoshiId: 1, kechengContent: '<p>本课程通过上机实践，巩固C/Java语言程序设计能力。</p>' },
  { id: 6, kechengName: '线性代数', kechengPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=linear%20algebra%20mathematics%20book&image_size=square', kechengTypes: 2, banjiTypes: 3, shangkeTime: '10:00', xiakeshijian: '11:40', jiaoshiId: 2, kechengContent: '<p>本课程讲授矩阵理论、向量空间、线性变换和特征值等基本概念。</p>' }
]

export const newsList = [
  { id: 1, newsName: '2024年秋季学期开学通知', newsPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=school%20opening%20announcement%20notice&image_size=square', newsTypes: 1, insertTime: '2024-09-01 08:00:00', newsContent: '<p>各位同学：</p><p>2024年秋季学期将于9月2日正式开学，请同学们按时返校注册。</p><p>教务处</p>' },
  { id: 2, newsName: '校园文化艺术节活动通知', newsPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=campus%20cultural%20art%20festival%20poster&image_size=square', newsTypes: 2, insertTime: '2024-09-15 10:00:00', newsContent: '<p>第十二届校园文化艺术节将于10月15日-20日举办，欢迎同学们积极参与。</p>' },
  { id: 3, newsName: '期末考试安排公告', newsPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=exam%20schedule%20notice&image_size=square', newsTypes: 3, insertTime: '2024-12-01 09:00:00', newsContent: '<p>2024年秋季学期期末考试将于12月20日-1月10日进行，请同学们做好复习准备。</p>' },
  { id: 4, newsName: '国庆节放假通知', newsPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=national%20day%20holiday%20announcement&image_size=square', newsTypes: 1, insertTime: '2024-09-25 08:00:00', newsContent: '<p>国庆节放假时间为10月1日-7日，共7天。10月8日正常上课。</p>' },
  { id: 5, newsName: '图书馆开放时间调整', newsPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=library%20building%20university&image_size=square', newsTypes: 1, insertTime: '2024-10-08 08:00:00', newsContent: '<p>考试月期间，图书馆开放时间延长至22:00。</p>' }
]

export const qingjiaList = [
  { id: 1, qingjiaName: '家中有事', qingjiaTypes: 1, qingjiaTianshu: 2, qingjiaTime: '2024-10-15', qingjiaContent: '因家中有急事需要回家处理，请假2天', yonghuId: 1, shenheTypes: 2, shenheContent: '同意' },
  { id: 2, qingjiaName: '身体不适', qingjiaTypes: 2, qingjiaTianshu: 1, qingjiaTime: '2024-10-20', qingjiaContent: '因感冒发烧需要休息一天', yonghuId: 2, shenheTypes: 2, shenheContent: '同意，注意休息' },
  { id: 3, qingjiaName: '参加比赛', qingjiaTypes: 3, qingjiaTianshu: 3, qingjiaTime: '2024-11-05', qingjiaContent: '代表学校参加省级程序设计竞赛', yonghuId: 1, shenheTypes: 1, shenheContent: '' },
  { id: 4, qingjiaName: '看病复查', qingjiaTypes: 2, qingjiaTianshu: 1, qingjiaTime: '2024-11-10', qingjiaContent: '需前往医院复查', yonghuId: 3, shenheTypes: 3, shenheContent: '请提供医院证明' }
]

export const xueshengchengjiList = [
  { id: 1, xueshengchengjiName: '数据结构期中考试', kechengId: 1, jiaoshiId: 1, xueshengchengjiChengji: 92, xueshengchengjiContent: '表现优秀，算法掌握扎实' },
  { id: 2, xueshengchengjiName: '高等数学期中考试', kechengId: 2, jiaoshiId: 2, xueshengchengjiChengji: 85, xueshengchengjiContent: '基础扎实，计算题需加强' },
  { id: 3, xueshengchengjiName: '计算机网络期中考试', kechengId: 3, jiaoshiId: 3, xueshengchengjiChengji: 78, xueshengchengjiContent: '网络协议部分掌握较好' },
  { id: 4, xueshengchengjiName: '大学英语期中考试', kechengId: 4, jiaoshiId: 4, xueshengchengjiChengji: 88, xueshengchengjiContent: '阅读理解能力优秀' },
  { id: 5, xueshengchengjiName: '数据结构期末考试', kechengId: 1, jiaoshiId: 1, xueshengchengjiChengji: 95, xueshengchengjiContent: '成绩突出，综合能力优秀' },
  { id: 6, xueshengchengjiName: '程序设计实验报告', kechengId: 5, jiaoshiId: 1, xueshengchengjiChengji: 90, xueshengchengjiContent: '实验报告规范，程序运行正确' }
]

export const yonghuList = [
  { id: 1, yonghuUuidNumber: 'S2024001', yonghuName: '陈明', yonghuPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20college%20student%20portrait%20friendly%20asian&image_size=square', yonghuPhone: '13900001001', yonghuEmail: 'chenming@student.edu.cn', sexTypes: 1, banjiTypes: 1, yonghuIdNumber: '110101200301010011', yonghuContent: '计算机1班学生，成绩优异' },
  { id: 2, yonghuUuidNumber: 'S2024002', yonghuName: '刘婷', yonghuPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20college%20student%20portrait%20friendly%20asian&image_size=square', yonghuPhone: '13900001002', yonghuEmail: 'liuting@student.edu.cn', sexTypes: 2, banjiTypes: 1, yonghuIdNumber: '110101200302020022', yonghuContent: '计算机1班学生，积极活跃' },
  { id: 3, yonghuUuidNumber: 'S2024003', yonghuName: '黄磊', yonghuPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=male%20student%20portrait%20smart%20asian&image_size=square', yonghuPhone: '13900001003', yonghuEmail: 'huanglei@student.edu.cn', sexTypes: 1, banjiTypes: 2, yonghuIdNumber: '110101200303030033', yonghuContent: '计算机2班学生，热爱编程' },
  { id: 4, yonghuUuidNumber: 'S2024004', yonghuName: '周颖', yonghuPhoto: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=female%20student%20portrait%20cheerful&image_size=square', yonghuPhone: '13900001004', yonghuEmail: 'zhouying@student.edu.cn', sexTypes: 2, banjiTypes: 3, yonghuIdNumber: '110101200304040044', yonghuContent: '数学1班学生，数学竞赛获奖' }
]

export function getDictLabel(type, codeIndex) {
  const list = dictionaryMap[type] || []
  const item = list.find(i => i.codeIndex === codeIndex)
  return item ? item.indexName : ''
}
