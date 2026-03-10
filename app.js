/**
 * OphthalTox Demo版本 - 使用模拟数据的展示版本
 * 适用于GitHub Pages静态部署
 */

// 模拟药物数据
const MOCK_DRUGS = [
    { chinese_name: '阿柏西普', count: 5234 },
    { chinese_name: '雷珠单抗', count: 4892 },
    { chinese_name: '贝伐珠单抗', count: 3654 },
    { chinese_name: '康柏西普', count: 2341 },
    { chinese_name: '地塞米松', count: 1987 },
    { chinese_name: '氟轻松', count: 1543 },
    { chinese_name: '曲安奈德', count: 1432 },
    { chinese_name: '布林佐胺', count: 1234 },
    { chinese_name: '噻吗洛尔', count: 1098 },
    { chinese_name: '拉坦前列素', count: 987 }
];

// 模拟查询结果数据
const MOCK_RESULTS = {
    '阿柏西普': {
        drug: '阿柏西普',
        case_count: 5234,
        signal_scores: {
            prr: { value: 3.45, significant: true, ci_lower: 3.12, ci_upper: 3.78 },
            ror: { value: 3.67, significant: true, ci_lower: 3.21, ci_upper: 4.13 },
            bcpnn: { value: 2.89, significant: true, ci_lower: 2.45, ci_upper: 3.33 },
            risk_level: '高风险'
        },
        top_events: [
            { event_name: '眼内炎', count: 234 },
            { event_name: '视网膜脱落', count: 189 },
            { event_name: '眼压升高', count: 156 },
            { event_name: '玻璃体出血', count: 143 },
            { event_name: '白内障', count: 98 }
        ],
        clinical_recommendations: [
            '建议在注射前严格消毒，预防眼内炎发生',
            '对于高风险患者，考虑替代治疗方案',
            '定期监测眼压变化，特别是在首次注射后',
            '如出现视力突然下降，应立即就医检查'
        ]
    },
    '雷珠单抗': {
        drug: '雷珠单抗',
        case_count: 4892,
        signal_scores: {
            prr: { value: 2.89, significant: true, ci_lower: 2.56, ci_upper: 3.22 },
            ror: { value: 3.12, significant: true, ci_lower: 2.78, ci_upper: 3.46 },
            bcpnn: { value: 2.34, significant: true, ci_lower: 1.98, ci_upper: 2.70 },
            risk_level: '高风险'
        },
        top_events: [
            { event_name: '眼内炎', count: 198 },
            { event_name: '视网膜脱落', count: 167 },
            { event_name: '眼压升高', count: 134 },
            { event_name: '玻璃体出血', count: 112 },
            { event_name: '白内障', count: 87 }
        ],
        clinical_recommendations: [
            '标准操作规程下，严重不良反应发生率较低',
            '建议建立患者随访制度',
            '注意监测心血管事件风险'
        ]
    },
    'default': {
        drug: '示例药物',
        case_count: 1234,
        signal_scores: {
            prr: { value: 1.89, significant: false, ci_lower: 1.56, ci_upper: 2.22 },
            ror: { value: 2.01, significant: true, ci_lower: 1.68, ci_upper: 2.34 },
            bcpnn: { value: 1.67, significant: false, ci_lower: 1.34, ci_upper: 2.00 },
            risk_level: '中等风险'
        },
        top_events: [
            { event_name: '眼部刺激', count: 89 },
            { event_name: '视力模糊', count: 67 },
            { event_name: '眼痛', count: 54 },
            { event_name: '结膜充血', count: 43 },
            { event_name: '眼干', count: 32 }
        ],
        clinical_recommendations: [
            '建议按照说明书使用',
            '如症状持续，请咨询医生',
            '定期复查评估治疗效果'
        ]
    }
};

// DOM 元素
const drugSelect = document.getElementById('drugSelect');
const queryBtn = document.getElementById('queryBtn');
const loadingState = document.getElementById('loadingState');
const resultContainer = document.getElementById('resultContainer');
const langSwitcher = document.getElementById('langSwitcher');

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    // 初始化语言系统
    loadSavedLanguage();
    setupLanguageSwitcher();

    // 加载药物列表（模拟数据）
    loadDrugsMock();

    // 设置事件监听器
    setupEventListeners();
});

/**
 * 设置事件监听器
 */
function setupEventListeners() {
    queryBtn.addEventListener('click', handleQueryMock);

    // 键盘快捷键
    drugSelect.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleQueryMock();
        }
    });
}

/**
 * 设置语言切换器
 */
function setupLanguageSwitcher() {
    langSwitcher.addEventListener('click', (e) => {
        if (e.target.classList.contains('lang-option')) {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
        }
    });
}

/**
 * 加载药物列表（模拟数据）
 */
function loadDrugsMock() {
    // 模拟网络延迟
    setTimeout(() => {
        populateDrugSelect(MOCK_DRUGS);
    }, 500);
}

/**
 * 填充药物选择下拉框
 */
function populateDrugSelect(drugs) {
    drugSelect.innerHTML = `<option value="">${t('query.selectPlaceholder')}</option>`;

    // 按中文名称排序
    drugs.sort((a, b) => a.chinese_name.localeCompare(b.chinese_name, 'zh'));

    drugs.forEach(drug => {
        const option = document.createElement('option');
        option.value = drug.chinese_name;
        option.textContent = `${drug.chinese_name} (${drug.count}例)`;
        drugSelect.appendChild(option);
    });
}

/**
 * 处理查询请求（模拟数据）
 */
function handleQueryMock() {
    const drugName = drugSelect.value;

    if (!drugName) {
        alert(t('error.selectDrug'));
        return;
    }

    // 显示加载状态
    showLoading();

    // 模拟网络延迟和数据处理
    setTimeout(() => {
        // 获取模拟结果
        const mockData = MOCK_RESULTS[drugName] || MOCK_RESULTS['default'];

        // 更新药物名称
        const resultData = {
            ...mockData,
            drug: drugName
        };

        displayResults(resultData);
        hideLoading();
    }, 1500);
}

/**
 * 显示加载状态
 */
function showLoading() {
    queryBtn.disabled = true;
    loadingState.classList.remove('hidden');
    resultContainer.classList.add('hidden');
}

/**
 * 隐藏加载状态
 */
function hideLoading() {
    queryBtn.disabled = false;
    loadingState.classList.add('hidden');
}

/**
 * 显示查询结果
 */
function displayResults(data) {
    resultContainer.classList.remove('hidden');
    resultContainer.innerHTML = generateResultsHTML(data);

    // 平滑滚动到结果区域
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * 生成结果 HTML
 */
function generateResultsHTML(data) {
    const { drug, case_count, signal_scores, top_events, clinical_recommendations } = data;

    return `
        ${generateRiskLevelHTML(signal_scores.risk_level, case_count)}
        ${generateSignalScoresHTML(signal_scores)}
        ${generateTopEventsHTML(top_events)}
        ${generateRecommendationsHTML(clinical_recommendations)}
    `;
}

/**
 * 生成风险等级 HTML
 */
function generateRiskLevelHTML(riskLevel, caseCount) {
    const riskConfig = {
        '高风险': { class: 'high', icon: '⚠️', text: t('risk.high') },
        '中等风险': { class: 'medium', icon: '⚡', text: t('risk.medium') },
        '低风险': { class: 'low', icon: '✓', text: t('risk.low') },
        '无信号': { class: 'none', icon: '○', text: t('risk.none') }
    };

    const config = riskConfig[riskLevel] || riskConfig['无信号'];

    return `
        <div class="risk-level">
            <div class="risk-badge ${config.class}">${config.icon} ${config.text}</div>
            <div class="risk-info">
                <h4>${t('result.cases')}: ${caseCount} 例</h4>
                <p>${t('result.basedOn')}</p>
            </div>
        </div>
    `;
}

/**
 * 生成信号评分 HTML
 */
function generateSignalScoresHTML(scores) {
    const algorithms = [
        { key: 'prr', name: t('algo.prr'), full: t('algo.prrFull') },
        { key: 'ror', name: t('algo.ror'), full: t('algo.rorFull') },
        { key: 'bcpnn', name: t('algo.bcpnn'), full: t('algo.bcpnnFull') }
    ];

    const scoresHTML = algorithms.map(algo => {
        const score = scores[algo.key];
        const isSignificant = score.significant;
        const ci = score.ci_lower && score.ci_upper
            ? `${t('algo.ci')}: ${score.ci_lower.toFixed(2)}-${score.ci_upper.toFixed(2)}`
            : '';

        return `
            <div class="score-card ${isSignificant ? 'significant' : ''}">
                <div class="algorithm">${algo.name}</div>
                <div class="value">${score.value.toFixed(2)}</div>
                ${ci ? `<div class="ci">${ci}</div>` : ''}
            </div>
        `;
    }).join('');

    return `
        <div class="signal-scores">
            ${scoresHTML}
        </div>
    `;
}

/**
 * 生成 Top 不良事件 HTML
 */
function generateTopEventsHTML(events) {
    if (!events || events.length === 0) {
        return `
            <div class="events-section">
                <h3>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    ${t('events.title')}
                </h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">${t('result.noData')}</p>
            </div>
        `;
    }

    const eventsList = events.map(event => `
        <li class="event-item">
            <span class="event-name">${event.event_name}</span>
            <span class="event-count">${event.count} ${t('events.cases')}</span>
        </li>
    `).join('');

    return `
        <div class="events-section">
            <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                ${t('events.title')}
            </h3>
            <ul class="event-list">
                ${eventsList}
            </ul>
        </div>
    `;
}

/**
 * 生成临床建议 HTML
 */
function generateRecommendationsHTML(recommendations) {
    if (!recommendations || recommendations.length === 0) {
        return '';
    }

    const recommendationsList = recommendations.map(rec => `
        <li class="recommendation-item">${rec}</li>
    `).join('');

    return `
        <div class="recommendations-section">
            <h3>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                ${t('recommendations.title')}
            </h3>
            <ul class="recommendation-list">
                ${recommendationsList}
            </ul>
        </div>
    `;
}

/**
 * 显示错误信息
 */
function showError(message) {
    resultContainer.classList.remove('hidden');
    resultContainer.innerHTML = `
        <div class="events-section">
            <h3 style="color: var(--risk-high);">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 8v4m0 4h.01"/>
                </svg>
                ${t('error.title')}
            </h3>
            <p style="color: var(--text-secondary); font-size: 0.9rem;">${message}</p>
        </div>
    `;
}

/**
 * 平滑滚动到锚点
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
