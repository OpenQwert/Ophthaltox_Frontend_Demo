/**
 * OphthalTox - 多语言支持
 * 支持中文（zh-CN）和英文（en-US）
 */

const translations = {
    'zh-CN': {
        // 导航栏
        'nav.features': '功能',
        'nav.about': '关于',
        'nav.apiDocs': 'API文档',

        // Hero 区域
        'hero.title1': '眼科药物安全性',
        'hero.title2': '实时监测平台',
        'hero.description': '基于 FDA FAERS 真实世界数据，识别眼科药物的安全性信号。<br>支持 PRR、ROR、BCPNN 三种算法并行检测，响应时间 <2 秒。',
        'hero.stat1': '1300万+',
        'hero.stat1Label': 'FAERS报告',
        'hero.stat2': '50,000+',
        'hero.stat2Label': '眼科患者',
        'hero.stat3': '3种',
        'hero.stat3Label': '检测算法',

        // 查询卡片
        'query.title': '药物安全性查询',
        'query.subtitle': '输入眼科药物名称，查看不良反应信号',
        'query.selectLabel': '选择药物',
        'query.selectPlaceholder': '请选择药物',
        'query.button': '查询分析',
        'query.loading': '正在分析数据...',

        // 结果展示
        'result.cases': '报告病例数',
        'result.basedOn': '基于眼科患者数据的分析结果',
        'result.noData': '暂无数据',

        // 风险等级
        'risk.high': '高风险',
        'risk.medium': '中等风险',
        'risk.low': '低风险',
        'risk.none': '无信号',

        // 算法名称
        'algo.prr': 'PRR',
        'algo.prrFull': 'Proportional Reporting Ratio',
        'algo.ror': 'ROR',
        'algo.rorFull': 'Reporting Odds Ratio',
        'algo.bcpnn': 'BCPNN',
        'algo.bcpnnFull': 'Bayesian Confidence Propagation',
        'algo.ci': '95% CI',

        // 不良事件
        'events.title': 'Top 不良事件',
        'events.cases': '例',

        // 临床建议
        'recommendations.title': '临床建议',

        // 错误信息
        'error.selectDrug': '请先选择药物',
        'error.loadFailed': '加载药物列表失败',
        'error.noConnection': '无法连接到服务器',
        'error.queryFailed': '查询失败，请稍后重试',
        'error.title': '错误',

        // 功能特性
        'features.title': '核心功能',
        'features.subtitle': '专业的眼科药物安全性监测解决方案',

        'features.1.title': '实时信号检测',
        'features.1.desc': '基于 PRR、ROR、BCPNN 三种算法并行计算，快速识别安全性信号',

        'features.2.title': '眼科特异性分析',
        'features.2.desc': '仅纳入眼科患者数据，提高检测准确率和临床相关性',

        'features.3.title': '快速响应',
        'features.3.desc': '优化的数据库查询和算法实现，查询响应时间 <2 秒',

        'features.4.title': '临床决策支持',
        'features.4.desc': '自动生成临床用药建议，辅助医生做出更安全的治疗决策',

        'features.5.title': '全面的药物覆盖',
        'features.5.desc': '支持抗VEGF、糖皮质激素、非甾体抗炎药、青光眼药物等',

        'features.6.title': '详细的风险评估',
        'features.6.desc': '提供置信区间、风险等级和 Top 5 不良事件排名',

        // 关于
        'about.title': '关于 OphthalTox',
        'about.p1': 'OphthalTox-MVP 是一个专注于眼科药物不良反应监测的实时分析系统，通过分析 FDA 不良事件报告系统（FAERS）中超过 1300 万份报告，识别眼科药物的安全性信号。',
        'about.p2': '本系统采用眼科特异性分析策略，四格表仅纳入眼科患者而非全部患者，显著提高了检测准确率。支持多种眼科药物，包括抗VEGF药物、糖皮质激素、非甾体抗炎药、青光眼药物等。',
        'about.disclaimer': '免责声明：',

        // 页脚
        'footer.tagline': '眼科药物安全性监测',
        'footer.resources': '资源',
        'footer.relatedProjects': '相关项目',
        'footer.copyright': '基于 FDA FAERS 数据 (2004-2024)',

        // Demo 相关
        'demo.badge': '演示版本 - 使用模拟数据',
        'demo.notice': '📌 注意：当前为演示版本，使用模拟数据展示界面功能。完整版本需要部署后端服务。',
        'demo.warning': '本系统仅供参考，不能替代专业医疗建议。',
        'demo.footerMark': '演示版',
    },

    'en-US': {
        // Navigation
        'nav.features': 'Features',
        'nav.about': 'About',
        'nav.apiDocs': 'API Docs',

        // Hero Section
        'hero.title1': 'Ophthalmic Drug Safety',
        'hero.title2': 'Real-time Monitoring Platform',
        'hero.description': 'Identify ophthalmic drug safety signals based on FDA FAERS real-world data.<br>Supports PRR, ROR, BCPNN parallel detection with response time < 2 seconds.',
        'hero.stat1': '13M+',
        'hero.stat1Label': 'FAERS Reports',
        'hero.stat2': '50K+',
        'hero.stat2Label': 'Ophthalmic Patients',
        'hero.stat3': '3',
        'hero.stat3Label': 'Detection Algorithms',

        // Query Card
        'query.title': 'Drug Safety Query',
        'query.subtitle': 'Enter ophthalmic drug name to view adverse reaction signals',
        'query.selectLabel': 'Select Drug',
        'query.selectPlaceholder': 'Please select a drug',
        'query.button': 'Analyze',
        'query.loading': 'Analyzing data...',

        // Results Display
        'result.cases': 'Reported Cases',
        'result.basedOn': 'Based on ophthalmic patient data analysis',
        'result.noData': 'No data available',

        // Risk Levels
        'risk.high': 'High Risk',
        'risk.medium': 'Medium Risk',
        'risk.low': 'Low Risk',
        'risk.none': 'No Signal',

        // Algorithm Names
        'algo.prr': 'PRR',
        'algo.prrFull': 'Proportional Reporting Ratio',
        'algo.ror': 'ROR',
        'algo.rorFull': 'Reporting Odds Ratio',
        'algo.bcpnn': 'BCPNN',
        'algo.bcpnnFull': 'Bayesian Confidence Propagation',
        'algo.ci': '95% CI',

        // Adverse Events
        'events.title': 'Top Adverse Events',
        'events.cases': 'cases',

        // Clinical Recommendations
        'recommendations.title': 'Clinical Recommendations',

        // Error Messages
        'error.selectDrug': 'Please select a drug first',
        'error.loadFailed': 'Failed to load drug list',
        'error.noConnection': 'Cannot connect to server',
        'error.queryFailed': 'Query failed, please try again later',
        'error.title': 'Error',

        // Features
        'features.title': 'Core Features',
        'features.subtitle': 'Professional ophthalmic drug safety monitoring solution',

        'features.1.title': 'Real-time Signal Detection',
        'features.1.desc': 'Parallel computing using PRR, ROR, BCPNN algorithms for rapid safety signal identification',

        'features.2.title': 'Ophthalmic Specific Analysis',
        'features.2.desc': 'Only include ophthalmic patient data to improve detection accuracy and clinical relevance',

        'features.3.title': 'Fast Response',
        'features.3.desc': 'Optimized database queries and algorithms with response time < 2 seconds',

        'features.4.title': 'Clinical Decision Support',
        'features.4.desc': 'Automatically generate clinical medication recommendations to assist safer treatment decisions',

        'features.5.title': 'Comprehensive Drug Coverage',
        'features.5.desc': 'Support anti-VEGF, corticosteroids, NSAIDs, glaucoma drugs, and more',

        'features.6.title': 'Detailed Risk Assessment',
        'features.6.desc': 'Provide confidence intervals, risk levels, and Top 5 adverse events ranking',

        // About
        'about.title': 'About OphthalTox',
        'about.p1': 'OphthalTox-MVP is a real-time analysis system focused on ophthalmic drug adverse reaction monitoring. By analyzing over 13 million reports from the FDA Adverse Event Reporting System (FAERS), it identifies safety signals for ophthalmic drugs.',
        'about.p2': 'This system adopts an ophthalmic-specific analysis strategy. The contingency table only includes ophthalmic patients rather than all patients, significantly improving detection accuracy. It supports various ophthalmic drugs, including anti-VEGF drugs, corticosteroids, NSAIDs, glaucoma drugs, and more.',
        'about.disclaimer': 'Disclaimer:',

        // Footer
        'footer.tagline': 'Ophthalmic Drug Safety Monitoring',
        'footer.resources': 'Resources',
        'footer.relatedProjects': 'Related Projects',
        'footer.copyright': 'Based on FDA FAERS Data (2004-2024)',

        // Demo Related
        'demo.badge': 'Demo Version - Simulated Data',
        'demo.notice': '📌 Note: This is a demo version with simulated data for interface demonstration only. Full version requires backend deployment.',
        'demo.warning': 'This system is for demonstration purposes only and cannot replace professional medical advice.',
        'demo.footerMark': 'Demo Version',
    }
};

// 当前语言 - 默认英文（主导界面）
let currentLanguage = 'en-US';

/**
 * 获取翻译文本
 */
function t(key) {
    return translations[currentLanguage][key] || key;
}

/**
 * 切换语言
 */
function setLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('ophthaltox-language', lang);
        updatePageLanguage();
    }
}

/**
 * 获取当前语言
 */
function getLanguage() {
    return currentLanguage;
}

/**
 * 从 localStorage 加载语言设置
 */
function loadSavedLanguage() {
    const saved = localStorage.getItem('ophthaltox-language');
    if (saved && translations[saved]) {
        currentLanguage = saved;
    } else {
        // 检测浏览器语言
        const browserLang = navigator.language || navigator.userLanguage;
        if (browserLang.startsWith('zh')) {
            currentLanguage = 'zh-CN';
        } else {
            currentLanguage = 'en-US';
        }
    }
    return currentLanguage;
}

/**
 * 更新页面语言
 */
function updatePageLanguage() {
    // 更新所有带有 data-i18n 属性的元素
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key);

        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = translation;
        } else {
            element.innerHTML = translation;
        }
    });

    // 更新语言切换器状态
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.lang === currentLanguage) {
            option.classList.add('active');
        }
    });
}
