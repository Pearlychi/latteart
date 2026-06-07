// ==========================================
// 1. 十大熱門拉花資料庫
// ==========================================
const patternsData = [
    {
        id: "classic-heart",
        name: "經典單心 (Classic Heart)",
        difficulty: "easy",
        difficultyText: "新手啟航",
        desc: "拉花的起點，訓練注奶定位、流量控制與收尾切線，是所有圖案的根基。",
        img: "assets/heart.png",
        videoUrl: "https://www.youtube.com/embed/20HxMMSqRyg",
        foamThickness: "🥛 偏厚 (1.2 - 1.5 cm)",
        stretchingTime: "長進氣 (5 - 6 秒)",
        mnemonic: "高處融合五分滿，杯嘴貼面大流量。定點推入小白圓，抬高拉細切下去。",
        steps: [
            "高處均勻注奶融合，建立乾淨的濃縮咖啡底色至半杯滿。",
            "將鋼杯貼近咖啡杯中心點，加大流量，此時白色奶泡會在表面浮現圓形。",
            "保持平穩倒出，待圓形擴大至目標大小。",
            "收尾時，將鋼杯抬高並減小流量，由後向前畫一條直線切過圓心，形成心形尖端。"
        ],
        proTip: "切心收尾時一定要抬高鋼杯、拉細流速，如果低處粗流直接切過去，心形會被沖散變形。"
    },
    {
        id: "stacked-hearts",
        name: "多重疊心 (Stacked Hearts)",
        difficulty: "easy",
        difficultyText: "新手啟航",
        desc: "在同一直線上推入多個心型，考驗斷水與手部前推的爆發力與收放節奏。",
        img: "assets/stacked_hearts.png",
        videoUrl: "https://www.youtube.com/embed/yd3Xqk0I7IY",
        foamThickness: "🥛 偏厚 (1.2 - 1.5 cm)",
        stretchingTime: "長進氣 (5 - 6 秒)",
        mnemonic: "融合少許留空間，後側推入大圓盤。斷水移步再推心，抬高一線切到底。",
        steps: [
            "融合至四分滿，鋼杯貼近咖啡杯後側，推入第一個大奶泡球。",
            "輕微抬起鋼杯斷水，往前移一點，再次貼近推入第二個較小的奶泡球，將第一個往前推。",
            "重複動作推入第三個更小的球（依杯口大小而定）。",
            "最後抬高鋼杯，一細線由後往前一口氣切過所有心型。"
        ],
        proTip: "推心時鋼杯杯嘴要像在親吻咖啡表面一樣近，每一次推入都要有「往前送」的推力。"
    },
    {
        id: "teddy-bear",
        name: "小熊雕花 (Teddy Bear Etching)",
        difficulty: "easy",
        difficultyText: "新手啟航",
        desc: "利用雙圓奶泡為底，搭配巧克力醬與雕花針勾勒出超萌小熊，新手極易上手的創意拉花。",
        img: "assets/teddy_bear.png",
        videoUrl: "https://www.youtube.com/embed/F9lS7N1R098",
        foamThickness: "🥛 偏厚 (1.2 - 1.5 cm)",
        stretchingTime: "長進氣 (5 - 6 秒)",
        mnemonic: "中央注入圓畫布，兩旁輕點耳生成。勾針點墨畫五官，香濃巧醬繪腮紅。",
        steps: [
            "在杯中央拉出一個對稱的大白色圓形（身體/頭部部）。",
            "在圓的兩側上方，用小流速點出兩個小圓點，作為小熊的耳朵。",
            "拿雕花針沾取杯緣的咖啡油脂，在白色大圓上點出眼睛、鼻子與嘴巴的輪廓。",
            "可用少許巧克力醬畫出紅潤的腮紅或眼睛細節。"
        ],
        proTip: "奶泡不能太薄，否則巧克力醬與雕花針畫上去時會直接沉下去，起不到畫布作用。"
    },
    {
        id: "classic-tulip",
        name: "經典鬱金香 (Classic Tulip)",
        difficulty: "medium",
        difficultyText: "高手進階",
        desc: "利用「分段堆疊」的技巧，將多層白色花瓣層層包覆，視覺效果高雅飽滿。",
        img: "assets/tulip.png",
        videoUrl: "https://www.youtube.com/embed/V18qR4H9-oQ",
        foamThickness: "🥛 中等 (1.0 - 1.2 cm)",
        stretchingTime: "中進氣 (3 - 4 秒)",
        mnemonic: "融合過半底打好，後側壓入大瓣苞。斷水前移套疊中，抬高拉細穿花梗。",
        steps: [
            "均勻融合至五分滿，貼近後側注入第一個白色葉瓣，使其呈半月形包覆。",
            "斷水，將鋼杯移至前半部，注入第二瓣並推入第一瓣的懷抱中。",
            "依序往杯口方向推入第三瓣、第四瓣，形成層層包疊的花瓣結構。",
            "抬高鋼杯，細流切線從後往前切過中央，收出花梗。"
        ],
        proTip: "每一瓣之間的「斷水」要乾淨俐落，且注入新瓣時要確實「壓推」前一瓣，花瓣才會開得漂亮。"
    },
    {
        id: "romantic-rose",
        name: "浪漫玫瑰花 (Romantic Rose)",
        difficulty: "medium",
        difficultyText: "高手進階",
        desc: "利用多個半月形葉片交錯環繞堆疊，並在收尾時繞外圈收合，做出一朵在杯中綻放的立體玫瑰。",
        img: "assets/rose.png",
        videoUrl: "https://www.youtube.com/embed/5-bIuhHoxe0",
        foamThickness: "🥛 中等 (1.0 - 1.2 cm)",
        stretchingTime: "中進氣 (3 - 4 秒)",
        mnemonic: "融合半滿中心下，左右交錯推月瓣。花蕾心聚中央裡，外圍環描綻芬芳。",
        steps: [
            "融合至五分滿，在杯子中央左右搖擺注入一個扁平的半月形底瓣。",
            "斷水後，在底瓣的左右兩側，分別注入另外兩個交錯的半月瓣，形成層層包覆的外側花瓣。",
            "在最核心推入一個精細的微型心型作為玫瑰花蕾。",
            "抬高鋼杯、拉細水流，沿著外圍花瓣的邊緣輕畫一圈，收束出整朵花綻放的動態。"
        ],
        proTip: "玫瑰花瓣需要乾淨的層次，因此每一次倒瓣的停頓點要乾淨，且最後一圈的環形收線要維持極細，否則會把花瓣沖垮。"
    },
    {
        id: "rosetta",
        name: "蕨葉 / 羅塞塔 (Rosetta)",
        difficulty: "medium",
        difficultyText: "高手進階",
        desc: "拉花的「王后」，藉由手腕極具規律的左右甩動，拉出如樹葉或羽毛般的細緻線條。",
        img: "assets/rosetta.png",
        videoUrl: "https://www.youtube.com/embed/rZ3oX7_m05s",
        foamThickness: "🥛 偏薄 (0.5 - 0.8 cm)",
        stretchingTime: "短進氣 (1 - 2 秒)",
        mnemonic: "手腕規律輕搖擺，邊搖邊退線條開。杯前停留注小點，抬高切回梗自來。",
        steps: [
            "融合至半杯滿，鋼杯壓低至咖啡杯後側，手腕開始輕快且有節奏地左右搖擺。",
            "當白色波浪條紋浮現並穩定時，一邊搖擺一邊將鋼杯緩慢往後退。",
            "退到杯前緣時，在原處稍微停留，注入一個白色奶泡點作為頂端心型。",
            "抬高鋼杯、拉細流速，一口氣由前往後切回起點，拉出葉梗。"
        ],
        proTip: "搖擺是手腕左右晃動，而非整隻手臂晃。奶泡一定要偏薄、流動性高，條紋才甩得開。"
    },
    {
        id: "dreamy-unicorn",
        name: "夢幻獨角獸 (Dreamy Unicorn)",
        difficulty: "hard",
        difficultyText: "大師創意",
        desc: "大師級的經典作品。結合了 Rosetta 的擺幅作為鬃毛、推心手法作為馬頭，並拉出極細線條作為獨角，非常夢幻。",
        img: "assets/unicorn.png",
        videoUrl: "https://www.youtube.com/embed/Z5wQ3U0X674",
        foamThickness: "🥛 偏薄 (0.5 - 0.8 cm)",
        stretchingTime: "短進氣 (1 - 2 秒)",
        mnemonic: "左晃翅膀當鬃毛，右點大心化馬頭。細流拖拽勾雙耳，長獨角出神韻足。",
        steps: [
            "融合至半杯滿，在杯子右半側以中等流量搖擺甩出一片 Rosetta（作為獨角獸的鬃毛）。",
            "斷水後，在 Rosetta 的左側，以大流量貼近注入一個飽滿的奶泡圓形（作為頭部與臉部基底）。",
            "利用收尾細線往左上方拖曳出獨角獸的耳朵與長長的額前獨角。",
            "最後用雕花針輕輕勾勒出獨角獸的眼睛與嘴部線條。"
        ],
        proTip: "獨角獸的鬃毛（擺動葉片）需要非常高流動性的奶泡，而頭部的推心需要集中，因此倒奶速度必須前快後慢、起伏有致。"
    },
    {
        id: "elegant-swan",
        name: "優雅天鵝 (Elegant Swan)",
        difficulty: "hard",
        difficultyText: "大師創意",
        desc: "拉花大師的必備技術。左側搖擺出羽毛（身體），右側畫出天鵝頸，頂端推心（頭部），考驗細膩度。",
        img: "assets/swan.png",
        videoUrl: "https://www.youtube.com/embed/MhK7q7hO-3c",
        foamThickness: "🥛 偏薄 (0.5 - 0.8 cm)",
        stretchingTime: "短進氣 (1 - 2 秒)",
        mnemonic: "左搖翅膀鋪羽翼，右下拖線做腹肌。右上拉頸畫S形，頂推單心作頭依。",
        steps: [
            "融合至半杯滿，在杯子偏左側搖擺甩出一片 Rosetta（作為天鵝翅膀與身體）。",
            "收尾時不往前切，而是將鋼杯往右下方拖曳出一條流暢細線（作為天鵝腹部與頸部起點）。",
            "將鋼杯往右上拉起一條優美的 S 形曲線，作為天鵝頸部。",
            "在頸部頂端貼近推入一個微型單心（天鵝頭部），隨後順著頸部拖曳收尾。"
        ],
        proTip: "天鵝頸部線條要流暢、不能抖，這需要極度穩定的控流技術，奶泡如果太厚頸部會變得很肥大。"
    },
    {
        id: "double-swans",
        name: "對稱雙天鵝 (Double Swans)",
        difficulty: "hard",
        difficultyText: "大師創意",
        desc: "在同一個咖啡杯內拉出左右對稱、含情脈脈的兩隻天鵝，極度考驗構圖與出奶量分配。",
        img: "assets/double_swans.png",
        videoUrl: "https://www.youtube.com/embed/KixQ4_M_f8U",
        foamThickness: "🥛 偏薄 (0.5 - 0.8 cm)",
        stretchingTime: "短進氣 (1 - 2 秒)",
        mnemonic: "融合稍淺防溢流，左右精準各半分。先拉左天鵝展翅，迅速對稱畫右身。",
        steps: [
            "融合需要稍微偏少，因為兩隻天鵝的奶泡量較大，避免溢出。",
            "在左半部以較快速度拉出一隻天鵝的翅膀、頸部與頭部，流量需克制。",
            "迅速將鋼杯移至右半部，以完全對稱的角度與路徑拉出第二隻天鵝。",
            "兩隻天鵝的頭部心型在杯子正上方交會，收線。"
        ],
        proTip: "第二隻天鵝拉花時杯子已經接近九分滿，操作空間變小，必須更注意流速不可過大。"
    },
    {
        id: "cat-3d",
        name: "立體貓咪 (3D Cat Latte Art)",
        difficulty: "hard",
        difficultyText: "大師創意",
        desc: "利用極長進氣打出的厚實乾奶泡，在咖啡上像雕塑一樣堆疊出貓咪形狀，萌度爆表！",
        img: "assets/cat3d.png",
        videoUrl: "https://www.youtube.com/embed/xL8GZ1t295o",
        foamThickness: "☁️ 極厚硬 (2.0 cm+)",
        stretchingTime: "極長進氣 (8 - 10 秒)",
        mnemonic: "進氣打成乾泡綿，圓匙挖球堆頭臉。塑形爪耳小尾巴，雕針點睛畫線描。",
        steps: [
            "正常融合倒入拿鐵至八分滿，此時表面會有一層均勻奶泡。",
            "用圓匙挖取鋼杯底部的硬質厚奶泡，在杯中央堆出一顆圓球（貓咪頭部）與小半圓（爪子）。",
            "用匙尖塑形出兩隻尖尖的耳朵與立體小尾巴。",
            "用雕花針沾取濃縮咖啡液或巧克力醬，在立體奶泡上細細畫出貓咪的五官、斑紋與肉球。"
        ],
        proTip: "打奶泡時蒸汽管要故意長時間進氣，直到鋼杯內大部分都是蓬鬆偏硬的乾泡，才有支撐力。"
    }
];

// ==========================================
// 2. 初始化與 Tab 切換渲染
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderPatterns("all");
    initTabs();
    initModal();
    initSteamingSimulator();
    initRhythmTimer();
    initDiagnoseEngine();
});

// 渲染拉花卡片
function renderPatterns(filterDifficulty) {
    const grid = document.getElementById("patterns-grid");
    grid.innerHTML = "";

    const filtered = filterDifficulty === "all" 
        ? patternsData 
        : patternsData.filter(p => p.difficulty === filterDifficulty);

    filtered.forEach(pattern => {
        const card = document.createElement("div");
        card.className = "pattern-card";
        card.setAttribute("data-id", pattern.id);
        
        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${pattern.img}" alt="${pattern.name}">
                <span class="card-difficulty-badge ${pattern.difficulty}">${pattern.difficultyText}</span>
            </div>
            <div class="card-body">
                <h3>${pattern.name}</h3>
                <p>${pattern.desc}</p>
                <div class="card-footer-info">
                    <span><i class="fa-solid fa-layer-group"></i> ${pattern.foamThickness.split(' ')[0]} 奶泡</span>
                    <span><i class="fa-solid fa-arrow-pointer"></i> 點擊解鎖教學</span>
                </div>
            </div>
        `;
        
        // 點擊打開彈出視窗
        card.addEventListener("click", () => openPatternModal(pattern.id));
        grid.appendChild(card);
    });
}

// 難度分類 Tabs 監聽
function initTabs() {
    const tabBtns = document.querySelectorAll(".tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const diff = btn.getAttribute("data-difficulty");
            renderPatterns(diff);
        });
    });
}

// ==========================================
// 3. 拉花詳情 Modal 邏輯
// ==========================================
let activeModalIframe = null;

function initModal() {
    const modal = document.getElementById("pattern-modal");
    const closeBtn = document.querySelector(".close-modal");
    
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
        if (activeModalIframe) activeModalIframe.src = ""; // 停止播放影片
    });

    // 點擊外部關閉
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
            if (activeModalIframe) activeModalIframe.src = "";
        }
    });
}

function openPatternModal(id) {
    const pattern = patternsData.find(p => p.id === id);
    if (!pattern) return;

    const modal = document.getElementById("pattern-modal");
    activeModalIframe = document.getElementById("modal-iframe");
    
    // 填充資料
    activeModalIframe.src = pattern.videoUrl;

    // 解析 YouTube 影片 ID 並設定備用直接觀看連結
    const rawVideoId = pattern.videoUrl.split('/').pop().split('?')[0];
    const backupLink = document.getElementById("modal-backup-link");
    if (backupLink) {
        backupLink.href = `https://www.youtube.com/watch?v=${rawVideoId}`;
    }

    // 設定 Bilibili 搜尋連結，自動帶入拉花圖案名稱的中文部分
    const cleanPatternName = pattern.name.split(' (')[0];
    const bilibiliLink = document.getElementById("modal-bilibili-link");
    if (bilibiliLink) {
        bilibiliLink.href = `https://search.bilibili.com/all?keyword=${encodeURIComponent("咖啡拉花 " + cleanPatternName)}`;
    }
    
    document.getElementById("modal-pattern-title").innerText = pattern.name;
    
    const badge = document.getElementById("modal-badge");
    badge.innerText = pattern.difficultyText;
    badge.className = `badge ${pattern.difficulty}`;
    
    document.getElementById("modal-foam-thickness").innerText = pattern.foamThickness;
    document.getElementById("modal-stretching-time").innerText = pattern.stretchingTime;
    
    // 渲染口訣
    document.getElementById("modal-mnemonic-text").innerText = pattern.mnemonic || "無口訣資料";

    // 渲染步驟為視覺化 Timeline
    const stepsContainer = document.getElementById("modal-steps-container");
    stepsContainer.innerHTML = "";
    
    const stepIcons = [
        "fa-solid fa-water",           // 步驟1
        "fa-solid fa-compress",        // 步驟2
        "fa-solid fa-circle-nodes",    // 步驟3
        "fa-solid fa-wand-magic-sparkles" // 步驟4
    ];

    pattern.steps.forEach((step, idx) => {
        const card = document.createElement("div");
        card.className = "visual-step-card";
        
        const iconClass = stepIcons[idx] || "fa-solid fa-arrow-right-long";
        
        card.innerHTML = `
            <div class="step-badge-circle">
                <span class="step-badge-num">${idx + 1}</span>
                <i class="${iconClass} step-badge-icon"></i>
            </div>
            <div class="step-card-content">
                <p>${step}</p>
            </div>
        `;
        stepsContainer.appendChild(card);
    });
    
    document.getElementById("modal-pro-tip-text").innerText = pattern.proTip;
    
    modal.style.display = "flex";
}

// ==========================================
// 4. 打奶泡黃金定位模擬器邏輯 (Canvas & Web Audio)
// ==========================================
let audioCtx = null;
let noiseNode = null;
let stretchingFilter = null;
let rollingFilter = null;
let humFilter = null;
let stretchingGain = null;
let rollingGain = null;
let splattingGain = null;
let humGain = null;
let isAudioRunning = false;

function initSteamingSimulator() {
    const canvas = document.getElementById("steaming-canvas");
    const ctx = canvas.getContext("2d");
    const tiltSlider = document.getElementById("tilt-slider");
    const depthSlider = document.getElementById("depth-slider");
    const tiltVal = document.getElementById("tilt-val");
    const depthVal = document.getElementById("depth-val");
    const btnAudio = document.getElementById("btn-audio-toggle");

    // 蒸汽棒定位參數 (鋼杯 260x260, 中心為 130, 130)
    // 預設將其放置在黃金偏心點 185, 175 (右下象限)
    let wand = {
        x: 185,
        y: 175,
        radius: 12,
        isDragging: false
    };

    // 粒子系統，用於繪製水流漩渦
    const particles = [];
    const numParticles = 80;
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            angle: Math.random() * Math.PI * 2,
            radius: Math.random() * 100 + 10,
            size: Math.random() * 2.5 + 0.5,
            alpha: Math.random() * 0.5 + 0.3,
            color: '#FFFFFF'
        });
    }

    // 監聽滑桿
    tiltSlider.addEventListener("input", (e) => {
        tiltVal.innerText = `${e.target.value}°`;
        updateAudioEngine();
    });

    depthSlider.addEventListener("input", (e) => {
        const cm = (e.target.value / 10).toFixed(1);
        depthVal.innerText = `${cm} cm`;
        updateAudioEngine();
    });

    // 觸控與滑鼠拖曳蒸汽棒
    canvas.addEventListener("mousedown", onStartDrag);
    canvas.addEventListener("mousemove", onDrag);
    canvas.addEventListener("mouseup", onEndDrag);
    canvas.addEventListener("mouseleave", onEndDrag);

    canvas.addEventListener("touchstart", (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        const rect = canvas.getBoundingClientRect();
        onStartDrag({
            clientX: touch.clientX,
            clientY: touch.clientY,
            target: canvas
        });
    });

    canvas.addEventListener("touchmove", (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        onDrag({
            clientX: touch.clientX,
            clientY: touch.clientY,
            target: canvas
        });
    });

    canvas.addEventListener("touchend", onEndDrag);

    function onStartDrag(e) {
        const rect = canvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        
        // 判斷是否點在蒸汽棒圓點上
        const dist = Math.hypot(clickX - wand.x, clickY - wand.y);
        if (dist < wand.radius + 15) {
            wand.isDragging = true;
        }
    }

    function onDrag(e) {
        if (!wand.isDragging) return;
        const rect = canvas.getBoundingClientRect();
        const dragX = e.clientX - rect.left;
        const dragY = e.clientY - rect.top;

        // 限制蒸汽棒拖曳在鋼杯圓弧內 (半徑 110 內)
        const distFromCenter = Math.hypot(dragX - 130, dragY - 130);
        if (distFromCenter < 110) {
            wand.x = dragX;
            wand.y = dragY;
        } else {
            // 沿邊界貼齊
            const angle = Math.atan2(dragY - 130, dragX - 130);
            wand.x = 130 + Math.cos(angle) * 109;
            wand.y = 130 + Math.sin(angle) * 109;
        }
        updateAudioEngine();
    }

    function onEndDrag() {
        wand.isDragging = false;
    }

    // 聲音按鈕開關
    btnAudio.addEventListener("click", () => {
        if (!isAudioRunning) {
            isAudioRunning = true; // 先設為 true，確保 updateAudioEngine 內部的 if 條件能通過！
            startAudioEngine();
            btnAudio.innerHTML = `<i class="fa-solid fa-volume-xmark"></i> 關閉模擬聲效`;
            btnAudio.classList.add("active");
        } else {
            isAudioRunning = false;
            stopAudioEngine();
            btnAudio.innerHTML = `<i class="fa-solid fa-volume-high"></i> 啟動模擬聲效 (Web Audio)`;
            btnAudio.classList.remove("active");
        }
    });

    // ------------------------------------------
    // Web Audio API 音效合成引擎
    // ------------------------------------------
    function startAudioEngine() {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // 1. 產生白噪音 Buffer
        const bufferSize = audioCtx.sampleRate * 2;
        const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }

        noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        // 2. 建立濾波器與 Gain 節點
        // 進氣撕紙聲濾波器 (Highpass filter, 模擬細高頻空氣摩擦)
        stretchingFilter = audioCtx.createBiquadFilter();
        stretchingFilter.type = 'highpass';
        stretchingFilter.frequency.value = 2500; // 降低至 2500Hz，使高頻沙沙撕紙聲在普通喇叭中清晰可見

        stretchingGain = audioCtx.createGain();
        stretchingGain.gain.value = 0;

        // 融合旋轉聲濾波器 (Lowpass filter, 模擬厚水流與低音漩渦)
        rollingFilter = audioCtx.createBiquadFilter();
        rollingFilter.type = 'bandpass';
        rollingFilter.frequency.value = 400;
        rollingFilter.Q.value = 1.0;

        rollingGain = audioCtx.createGain();
        rollingGain.gain.value = 0;

        // 噴濺聲增益節點 (太淺時的亂氣流噪音)
        splattingGain = audioCtx.createGain();
        splattingGain.gain.value = 0;

        // 蒸氣嗡嗡聲 (低頻正弦波，模擬蒸氣鍋爐底噪)
        const osc = audioCtx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = 85; // 85Hz 嗡嗡聲

        humGain = audioCtx.createGain();
        humGain.gain.value = 0.002; // 大幅削弱「嗚嗚嗚」的正弦波音量，作為極微弱的背景機器底噪

        // 3. 連接節點
        noiseNode.connect(stretchingFilter);
        stretchingFilter.connect(stretchingGain);
        stretchingGain.connect(audioCtx.destination);

        noiseNode.connect(rollingFilter);
        rollingFilter.connect(rollingGain);
        rollingGain.connect(audioCtx.destination);

        noiseNode.connect(splattingGain);
        splattingGain.connect(audioCtx.destination);

        osc.connect(humGain);
        humGain.connect(audioCtx.destination);

        // 啟動發聲
        noiseNode.start();
        osc.start();

        updateAudioEngine();
    }

    function stopAudioEngine() {
        if (noiseNode) {
            try {
                noiseNode.stop();
            } catch(e){}
            noiseNode = null;
        }
        if (audioCtx) {
            audioCtx.close();
            audioCtx = null;
        }
    }

    // 根據物理引數動態更新聲音增益與頻率
    function updateAudioEngine() {
        const tilt = parseFloat(tiltSlider.value);
        const depth = parseFloat(depthSlider.value) / 10; // 轉為 cm

        // 計算蒸汽棒偏心率 (與鋼杯几何中心 130, 130 的距離)
        const dist = Math.hypot(wand.x - 130, wand.y - 130);
        // 黃金偏心距離大約在 50px - 90px 之間
        const isOffCenter = (dist >= 45 && dist <= 95);
        // 判斷是否在右下或左下象限 (4-5點鐘 或 7-8點鐘)
        const angle = Math.atan2(wand.y - 130, wand.x - 130) * 180 / Math.PI;
        // 4-5點鐘約 30°~90°，7-8點鐘約 90°~150°，統整底半圓範圍大約 20° 到 160°
        const isInCorrectQuadrant = (angle > 15 && angle < 165);

        const isSteamingPositionCorrect = isOffCenter && isInCorrectQuadrant;
        const isTiltCorrect = (tilt >= 15 && tilt <= 30);

        // 診斷面板 DOM
        const simFeedback = document.getElementById("sim-feedback");
        const fbIcon = document.getElementById("feedback-icon-class");
        const fbTitle = document.getElementById("feedback-title");
        const fbDesc = document.getElementById("feedback-desc");

        // 預設重置狀態
        let state = 'warning';
        let title = '';
        let desc = '';
        
        let stretchVol = 0;
        let rollVol = 0;
        let splatVol = 0;
        let humVol = 0.002; // 背景嗡嗡聲維持極低，防止喧賓奪主

        // ------------------------------------------
        // 狀態決策引擎與音量合成參數計算
        // ------------------------------------------
        if (depth < 0.2) {
            // 狀態一：太淺 (噴濺)
            state = 'danger';
            title = '❌ 蒸汽棒太淺 (水花飛濺)';
            desc = '蒸汽棒尖端已高於液面或太貼近表面！牛奶正產生巨大的粗氣泡並劇烈飛濺，請迅速調深蒸汽棒。';
            splatVol = 0.5;
            stretchVol = 0.1;
        } else if (depth > 2.6) {
            // 狀態二：太深 (無氣流，僅加熱)
            state = 'danger';
            title = '❌ 蒸汽棒插太深 (無空氣吸入)';
            desc = '蒸汽管插得太深，完全聽不到進氣聲，這只會加熱牛奶而無法產生 any 奶泡。請往上微拉鋼杯。';
            humVol = 0.015; // 太深時稍微增加嗡嗡聲，但仍維持在舒適範圍
            if (rollingFilter) rollingFilter.frequency.value = 180; // 低頻低沉水滾聲
            rollVol = 0.05;
        } else {
            // 處於可操作的奶泡深度 (0.2cm - 2.5cm)
            if (!isSteamingPositionCorrect) {
                // 狀態三：蒸汽棒位置不對 (通常是放中央或太貼杯壁)
                state = 'warning';
                title = '⚠️ 蒸汽棒定位錯誤 (無法形成漩渦)';
                desc = '蒸汽棒過於接近正中心或太貼近杯壁。牛奶無法形成環狀漩渦，只會上下翻滾產生消不掉的粗泡。請將圓點拖曳至下半圓的黃金偏心區。';
                
                // 放中央會產生悶悶的啵啵聲
                if (dist < 30) {
                    rollVol = 0.15;
                    if (rollingFilter) {
                        rollingFilter.frequency.value = 250;
                        rollingFilter.Q.value = 0.5; // 無序的雜亂流動
                    }
                } else {
                    // 貼杯壁產生刺耳的金屬摩擦聲
                    splatVol = 0.15;
                }
                
                // 仍可有些微進氣聲
                if (depth >= 0.4 && depth <= 1.0) {
                    stretchVol = 0.08;
                }
            } else if (!isTiltCorrect) {
                // 狀態四：蒸汽棒位置對，但鋼杯沒傾斜
                state = 'warning';
                title = '⚠️ 鋼杯頃斜度不足 (漩渦力道微弱)';
                desc = '蒸汽棒位置正確，但鋼杯太過水平。切線噴射力道被水平表面張力抵消，漩渦無法高速運轉。請將鋼杯傾斜 15 - 30 度。';
                rollVol = 0.08;
                if (depth >= 0.4 && depth <= 1.0) {
                    stretchVol = 0.12; // 仍有撕紙聲，但融合不良
                }
            } else {
                // 狀態五：黃金組合！(位置、角度皆正確)
                if (depth >= 0.4 && depth <= 1.0) {
                    // 黃金進氣打發階段 (Stretching)
                    state = 'success';
                    title = '✨ 黃金進氣打發中！(Stretching)';
                    desc = '完美！您正處於最佳進氣點。聽到規律的「tse-tse」撕紙聲了嗎？牛奶體積正在均勻膨脹並產生微奶泡，請維持此深度 2-5 秒。';
                    
                    stretchVol = 0.28; // 清脆明亮的撕紙聲最大
                    rollVol = 0.1;     // 伴隨背景微弱漩渦聲
                    if (stretchingFilter) stretchingFilter.frequency.value = 6200;
                } else if (depth > 1.0 && depth <= 2.2) {
                    // 黃金融合階段 (Rolling)
                    state = 'success';
                    title = '✨ 完美漩渦融合中！(Rolling)';
                    desc = '太棒了！蒸汽棒沉入水面下，撕紙聲消失，高速漩渦正將剛才的氣泡打碎並均勻融合。鋼杯手摸微燙（約62°C）即可關閉蒸汽。';
                    
                    rollVol = 0.35;    // 水流高速漩渦融合聲最大
                    stretchVol = 0.01; // 撕紙聲消失
                    if (rollingFilter) {
                        rollingFilter.frequency.value = 450 + (tilt * 2); // 隨傾角增加頻率變高
                        rollingFilter.Q.value = 2.5; // 非常集中的漩渦流動
                    }
                } else {
                    // 深度在臨界點 (2.2 - 2.5 cm)，雖無漩渦但也沒大錯
                    state = 'warning';
                    title = '⚠️ 稍微偏深 (融合效能降低)';
                    desc = '蒸汽棒位置對了，但插入稍微偏深。牛奶在旋轉但無法有效消泡，請鋼杯稍微往下移一點點。';
                    rollVol = 0.15;
                }
            }
        }

        // 套用樣式到診斷面板
        simFeedback.className = `feedback-panel ${state}`;
        if (state === 'success') {
            fbIcon.className = "fa-solid fa-circle-check";
            // 粒子顏色變白色發亮
            particles.forEach(p => p.color = '#FFFFFF');
        } else if (state === 'warning') {
            fbIcon.className = "fa-solid fa-triangle-exclamation";
            particles.forEach(p => p.color = '#FFF3E0'); // 帶點微黃雜質
        } else {
            fbIcon.className = "fa-solid fa-circle-xmark";
            particles.forEach(p => p.color = '#FFEBEE'); // 帶點紅代表危險
        }
        fbTitle.innerText = title;
        fbDesc.innerText = desc;

        // 連動 Web Audio gain 節點 (平滑過渡，避免 click 雜音)
        if (isAudioRunning && audioCtx) {
            const now = audioCtx.currentTime;
            
            // 動態且極其顯著地調整濾波器頻率，使手勢移動聽起來變化劇烈！
            if (rollingFilter) {
                // 漩渦融合聲：頻率隨偏心距離與傾斜角度動態升高，越黃金漩渦越集中，範圍在 350Hz - 700Hz 之間
                const targetFreq = 350 + (dist * 3) + (tilt * 4);
                rollingFilter.frequency.setTargetAtTime(targetFreq, now, 0.1);
                
                // Q 值越高，音調的共振越明顯，有明顯的漩渦感；如果偏心錯誤，聲音會變得散亂粗糙 (Q 值極低)
                const targetQ = isOffCenter ? 4.0 : 0.6;
                rollingFilter.Q.setTargetAtTime(targetQ, now, 0.1);
            }

            if (stretchingFilter) {
                // 進氣撕紙聲：降低頻率範圍至 2500Hz - 3500Hz 左右，使沙沙聲更清亮
                const targetStretchFreq = 2500 + (10 - depth * 10) * 80;
                stretchingFilter.frequency.setTargetAtTime(targetStretchFreq, now, 0.1);
            }

            stretchingGain.gain.setTargetAtTime(stretchVol, now, 0.1);
            rollingGain.gain.setTargetAtTime(rollVol, now, 0.1);
            splattingGain.gain.setTargetAtTime(splatVol, now, 0.1);
            humGain.gain.setTargetAtTime(humVol, now, 0.1);
        }
    }

    // ------------------------------------------
    // Canvas 動態渲染循環
    // ------------------------------------------
    let animationFrameId = null;

    function renderLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const cx = 130;
        const cy = 130;

        // 1. 繪製鋼杯本體 (外圓邊界)
        ctx.beginPath();
        ctx.arc(cx, cy, 115, 0, Math.PI * 2);
        ctx.fillStyle = '#EFE6DC'; // 鋼杯杯緣不鏽鋼微灰色
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#D2C3B4';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(cx, cy, 110, 0, Math.PI * 2);
        ctx.fillStyle = '#C49A7E'; // 銅金屬/木質底色液體背景
        ctx.fill();

        // 2. 繪製拿鐵咖啡液底面
        ctx.beginPath();
        ctx.arc(cx, cy, 108, 0, Math.PI * 2);
        ctx.fillStyle = '#5C3D2E'; // espresso 濃郁底色
        ctx.fill();

        // 3. 取得物理狀態，決定漩渦中心與旋轉速度
        const tilt = parseFloat(tiltSlider.value);
        const depth = parseFloat(depthSlider.value) / 10;
        const dist = Math.hypot(wand.x - cx, wand.y - cy);
        
        const isOffCenter = (dist >= 45 && dist <= 95);
        const angleToCenter = Math.atan2(wand.y - cy, wand.x - cx) * 180 / Math.PI;
        const isInCorrectQuadrant = (angleToCenter > 15 && angleToCenter < 165);

        const isSteamingPositionCorrect = isOffCenter && isInCorrectQuadrant;
        const isTiltCorrect = (tilt >= 15 && tilt <= 30);

        let vortexSpeed = 0;
        let isVortexActive = false;
        let isBubblingActive = false;
        let isSplattingActive = false;

        // 判斷運動模式
        if (depth < 0.2) {
            isSplattingActive = true;
            vortexSpeed = 0.02;
        } else if (depth > 2.6) {
            vortexSpeed = 0.005; // 太深，水流極慢
        } else {
            if (isSteamingPositionCorrect && isTiltCorrect) {
                isVortexActive = true;
                // 正常運作：頃斜度越大、且深度合理時漩渦越快
                vortexSpeed = 0.04 + (tilt * 0.002);
                if (depth >= 0.4 && depth <= 1.0) {
                    vortexSpeed *= 0.8; // 進氣期速度稍微被阻力降低
                }
            } else if (isSteamingPositionCorrect && !isTiltCorrect) {
                isVortexActive = true;
                vortexSpeed = 0.015; // 頃斜不足，漩渦慢
            } else {
                // 位置不對，只會翻騰
                isBubblingActive = true;
                vortexSpeed = 0.008;
            }
        }

        // 4. 更新並繪製粒子 (漩渦/亂流)
        // 漩渦圓心以蒸汽管尖端為軸心
        const vx = isVortexActive ? wand.x : cx;
        const vy = isVortexActive ? wand.y : cy;

        particles.forEach(p => {
            if (isVortexActive) {
                // 圍繞蒸汽棒漩渦圓心做螺旋向心旋轉
                p.angle += vortexSpeed * (120 / (p.radius + 20)); // 外圍轉速慢，內圍轉速快
                
                // 動態描繪粒子
                const x = vx + Math.cos(p.angle) * p.radius;
                const y = vy + Math.sin(p.angle) * p.radius;

                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha;
                ctx.fill();
            } else if (isBubblingActive) {
                // 亂流模式：粒子做雜亂的擺動，並在正中產生大圓圈
                p.angle += vortexSpeed;
                p.radius += Math.sin(p.angle * 5) * 0.5;
                if (p.radius > 100) p.radius = 10;

                const x = cx + Math.cos(p.angle) * p.radius;
                const y = cy + Math.sin(p.angle) * p.radius;

                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = p.alpha * 0.6;
                ctx.fill();
            } else if (isSplattingActive) {
                // 噴濺模式：粒子劇烈抖動並向外發散
                p.angle += Math.random() * 0.4 - 0.2;
                p.radius += Math.random() * 12 - 5;
                if (p.radius > 105) p.radius = Math.random() * 20;

                const x = wand.x + Math.cos(p.angle) * p.radius;
                const y = wand.y + Math.sin(p.angle) * p.radius;

                ctx.beginPath();
                ctx.arc(x, y, p.size * 1.5, 0, Math.PI * 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.globalAlpha = Math.random() * 0.8;
                ctx.fill();
            } else {
                // 平靜/太深模式：粒子幾乎靜止，做微弱抖動
                p.angle += vortexSpeed;
                const x = cx + Math.cos(p.angle) * p.radius;
                const y = cy + Math.sin(p.angle) * p.radius;

                ctx.beginPath();
                ctx.arc(x, y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = '#FFFFFF';
                ctx.globalAlpha = p.alpha * 0.4;
                ctx.fill();
            }
        });

        // 重置全域 Alpha
        ctx.globalAlpha = 1.0;

        // 如果是錯誤定位，隨機畫出一些粗大氣泡
        if (isBubblingActive && Math.random() < 0.08) {
            ctx.beginPath();
            ctx.arc(cx + Math.random() * 80 - 40, cy + Math.random() * 80 - 40, Math.random() * 12 + 4, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(255,255,255,0.4)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        // 5. 繪製蒸汽棒金屬臂與噴嘴
        // 蒸汽管臂 (從右上角 260, 0 延伸進來)
        ctx.beginPath();
        ctx.moveTo(260, 0);
        ctx.lineTo(wand.x, wand.y);
        ctx.strokeStyle = '#90A4AE'; // 金屬銀灰
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(260, 0);
        ctx.lineTo(wand.x, wand.y);
        ctx.strokeStyle = '#CFD8DC'; // 金屬反光亮線
        ctx.lineWidth = 3;
        ctx.stroke();

        // 蒸汽棒噴嘴圓頭
        ctx.beginPath();
        ctx.arc(wand.x, wand.y, wand.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#37474F'; // 噴嘴黑色橡膠防燙套
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ECEFF1';
        ctx.stroke();

        // 蒸汽孔中心反光
        ctx.beginPath();
        ctx.arc(wand.x, wand.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ECEFF1';
        ctx.fill();

        // 繪製黃金定位輔助線 (當拖曳時，在 4 點鐘與 8 點鐘象限虛線提示)
        if (wand.isDragging) {
            ctx.beginPath();
            ctx.arc(cx, cy, 70, 0.1 * Math.PI, 0.9 * Math.PI); // 繪製半徑為 70 的下半圓弧虛線
            ctx.strokeStyle = 'rgba(255, 235, 59, 0.4)'; // 亮黃色虛線
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 6]);
            ctx.stroke();
            ctx.setLineDash([]); // 還原

            // 畫出右下黃金中心點標示
            ctx.beginPath();
            ctx.arc(cx + 50, cy + 45, 6, 0, Math.PI*2);
            ctx.fillStyle = 'rgba(255, 235, 59, 0.7)';
            ctx.fill();
        }

        animationFrameId = requestAnimationFrame(renderLoop);
    }

    renderLoop();
}

// ==========================================
// 5. 拉花練習節奏計時器
// ==========================================
let timerInterval = null;
let timerRunning = false;
let currentStage = 'idle'; // idle, mixing, pouring, cutting
let timeTotal = 0;
let timeElapsed = 0;

// 計時器節奏預設值 (單位：秒)
const timerPresets = {
    thin: { mixing: 8, pouring: 10, cutting: 2 },   // Rosetta, Swan (薄奶泡，融合時間長)
    medium: { mixing: 6, pouring: 12, cutting: 2 }, // Tulip (中奶泡)
    thick: { mixing: 5, pouring: 10, cutting: 2 }   // Heart (厚奶泡)
};

let activePreset = 'thin';

function initRhythmTimer() {
    const btnStart = document.getElementById("btn-timer-start");
    const btnReset = document.getElementById("btn-timer-reset");
    const timerText = document.getElementById("timer-time");
    const timerStageTxt = document.getElementById("timer-stage");
    const presetBtns = document.querySelectorAll(".preset-btn");

    const flow1 = document.getElementById("flow-stage-1");
    const flow2 = document.getElementById("flow-stage-2");
    const flow3 = document.getElementById("flow-stage-3");

    presetBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            if (timerRunning) return; // 運行中不能切換 preset
            presetBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activePreset = btn.getAttribute("data-preset");
            resetTimer();
        });
    });

    btnStart.addEventListener("click", () => {
        if (!timerRunning) {
            startTimer();
        } else {
            pauseTimer();
        }
    });

    btnReset.addEventListener("click", resetTimer);

    function startTimer() {
        timerRunning = true;
        btnStart.innerHTML = `<i class="fa-solid fa-pause"></i> 暫停練習`;
        btnStart.classList.remove("btn-primary");
        btnStart.classList.add("btn-secondary");

        const config = timerPresets[activePreset];
        timeTotal = config.mixing + config.pouring + config.cutting;

        timerInterval = setInterval(() => {
            timeElapsed += 0.1;
            
            // 判斷當前處於哪個階段
            let stage = 'mixing';
            let stageTxt = '高處均勻融合...';
            let activeFlow = flow1;
            let percent = 0;

            if (timeElapsed <= config.mixing) {
                stage = 'mixing';
                stageTxt = '① 融合中，拉高鋼杯';
                activeFlow = flow1;
                percent = (timeElapsed / config.mixing);
            } else if (timeElapsed <= (config.mixing + config.pouring)) {
                stage = 'pouring';
                stageTxt = '② 貼近杯口，甩動/推疊圖案';
                activeFlow = flow2;
                percent = ((timeElapsed - config.mixing) / config.pouring);
                
                // 切換到 pouring 階段時，播放一聲嗶聲提示
                if (Math.abs(timeElapsed - config.mixing - 0.1) < 0.05) {
                    playBeep(600, 0.15); // 600Hz 嗶一聲
                }
            } else if (timeElapsed < timeTotal) {
                stage = 'cutting';
                stageTxt = '③ 抬高杯嘴，往前切線收尾';
                activeFlow = flow3;
                percent = ((timeElapsed - config.mixing - config.pouring) / config.cutting);

                if (Math.abs(timeElapsed - config.mixing - config.pouring - 0.1) < 0.05) {
                    playBeep(850, 0.25); // 高音短嗶一聲
                }
            } else {
                // 計時結束
                clearInterval(timerInterval);
                timerRunning = false;
                playBeep(520, 0.4); // 結束鈴聲
                resetTimer();
                timerStageTxt.innerText = '練習完成！✨';
                return;
            }

            // 更新圓環進度條 (圓半徑 100, 週長 = 2 * PI * 100 = 628.318)
            const circle = document.getElementById("progress-ring-circle");
            const strokeDashOffset = 628.318 - (percent * 628.318);
            circle.style.strokeDashoffset = strokeDashOffset;

            // 高亮 flow step
            flow1.classList.remove("active");
            flow2.classList.remove("active");
            flow3.classList.remove("active");
            activeFlow.classList.add("active");

            // 更新文字與秒數
            timerStageTxt.innerText = stageTxt;
            timerText.innerText = (timeTotal - timeElapsed).toFixed(1) + " 秒";

        }, 100);
    }

    function pauseTimer() {
        clearInterval(timerInterval);
        timerRunning = false;
        btnStart.innerHTML = `<i class="fa-solid fa-play"></i> 恢復練習`;
        btnStart.classList.remove("btn-secondary");
        btnStart.classList.add("btn-primary");
    }

    function resetTimer() {
        clearInterval(timerInterval);
        timerRunning = false;
        timeElapsed = 0;
        
        btnStart.innerHTML = `<i class="fa-solid fa-play"></i> 開始練習`;
        btnStart.classList.remove("btn-secondary");
        btnStart.classList.add("btn-primary");
        
        timerStageTxt.innerText = '準備練習';
        timerText.innerText = '00.0';

        const circle = document.getElementById("progress-ring-circle");
        circle.style.strokeDashoffset = 628.318; // 滿圓

        flow1.classList.remove("active");
        flow2.classList.remove("active");
        flow3.classList.remove("active");
    }

    // 發出提示嗶聲
    function playBeep(freq, duration) {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            
            osc.connect(gain);
            gain.connect(ctx.destination);
            
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            // 音量線性淡出，防止斷音爆音
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch(e) {}
    }
}

// ==========================================
// 6. 常見失敗診斷室引擎
// ==========================================
const diagnoseDatabase = {
    "foam-too-thick": {
        title: "奶泡過厚 (卡布奇諾狀態)",
        cause: "進氣（Stretching）階段持續時間太長，或者是蒸汽管放得太淺，引入了過多且粗大的空氣，且後續沒有讓漩渦均勻滾動（Rolling）消泡。",
        compareBad: "❌ 失敗特徵：泡棉厚硬像棉花糖，表面有大量粗大氣泡，沒有光澤。倒入時只會是一大坨黏稠白泡泡卡在杯面，圖案無法向外推移。",
        compareGood: "✅ 職人對照：表面如濕油漆（Wet paint）般光滑有反光，無肉眼可見氣泡。流動性極佳，能順暢推開花瓣。",
        solutions: [
            "減少蒸汽管處在水面的進氣時間。一般拉花只需要 2 - 4 秒的進氣，聽到 3-4 次撕紙聲就足夠了。",
            "進氣完成後，立即將鋼杯往上抬高 1 公分，讓蒸汽棒完全沒入液面下，形成漩渦（Whirlpool）進行融合。",
            "在鋼杯倒入牛奶前，在桌上用力輕敲鋼杯，並持續旋轉鋼杯，使表面氣泡破碎並讓液體保持「濕油漆」的光亮稠度。"
        ],
        tip: "較厚的奶泡流動性差，只會倒出一大坨黏稠的白泡泡在杯面中央，無法向四周散開成漂亮的花瓣。"
    },
    "foam-too-thin": {
        title: "奶泡過薄 (完全無奶泡或泡量不足)",
        cause: "進氣（Stretching）時蒸汽棒放得太深，或者是進氣時間過短，完全沒有把空氣帶進牛奶中。牛奶只被加熱了而沒有被打發。",
        compareBad: "❌ 失敗特徵：水感強烈，幾乎看不到白奶泡。倒下去時奶泡直接穿透咖啡油脂下沉，表面只剩黃白混濁的髒污感。",
        compareGood: "✅ 職人對照：液體有明顯乳脂厚度，體積膨脹約 20% - 30%，注奶時奶泡能輕盈浮在 Crema 表面成型。",
        solutions: [
            "打奶泡一開始時，蒸汽棒尖端必須貼在表面下約 0.5 公分處，聽到規律的「tse-tse」撕紙聲。",
            "不要一開始就把蒸汽棒插得很深，必須在牛奶還是冰冷的時候（40°C 以下）完成氣體吸入。",
            "牛奶體積應明顯膨脹約 20% - 30%。如果體積完全沒變，代表您完全沒有完成進氣。"
        ],
        tip: "太稀的牛奶沒有結構浮力，倒下去會直接穿透咖啡油脂（Crema）沉入杯底，表面只會留下一片髒兮兮的白色花紋。"
    },
    "foam-no-flow": {
        title: "奶泡沉澱與流動性喪失",
        cause: "打完奶泡後在鋼杯裡靜置了太久，沒有保持旋轉整奶（Grooming）。奶泡與液態牛奶會快速分層，造成奶泡浮在上層，牛奶沉在下層。",
        compareBad: "❌ 失敗特徵：牛奶與奶泡在鋼杯中分層。先倒出來的都是水稀的熱牛奶，最後快滿杯時才突然掉下一坨生硬的厚奶泡。",
        compareGood: "✅ 職人對照：液體呈現極為均勻的乳糜狀（Emulsified），晃杯時會沿杯壁流暢旋轉，倒出的每一滴都保持亮面稠度。",
        solutions: [
            "打完奶泡後，蒸汽管關閉。抹乾淨後，**立刻開始旋轉晃動鋼杯**，不可靜置超過 5 秒。",
            "晃杯時要讓牛奶撞擊杯壁旋轉，維持「亮面 wet paint」質感。如果已經分層，可以在桌上重敲幾下再大力搖晃使其重新融合。"
        ],
        tip: "拉花時的第一注下去非常重要，若沒晃均勻，前幾秒倒下去的只有底部的熱牛奶（無法拉花），最後一秒才會突然掉下一坨厚奶泡。"
    },
    "pattern-asymmetry": {
        title: "圖案偏斜、不對稱",
        cause: "咖啡杯與鋼杯沒有保持在一條直線上。可能是倒牛奶時鋼杯左右傾斜、注奶角度歪斜，或是咖啡杯手把方向影響了您的手腕姿勢。",
        compareBad: "❌ 失敗特徵：圖案歪斜或大小不一。通常是注奶時鋼杯與杯子中軸線未對齊，或是傾斜咖啡杯時手腕被迫歪斜。",
        compareGood: "✅ 職人對照：圖案中軸線完美對齊杯子中心，左右兩側花瓣或葉面擺幅完全對稱，構圖平衡。",
        solutions: [
            "注奶時，鋼杯的嘴、咖啡杯的中心點、以及咖啡杯對側必須呈現**三點一線**的直線對齊。",
            "左右手要協調，左手拿咖啡杯傾斜 30 度迎合鋼杯，右手拿鋼杯垂直倒入，不能歪斜手腕。",
            "新手練習時，建議將咖啡杯的手把朝向自己身體方向，以避免手把在側邊時手腕被迫歪斜。"
        ],
        tip: "拉花是非常對稱的圖案，倒奶時的流量衝擊力像水流一樣，稍微偏一點，回流的力道就會把整朵花推歪。"
    },
    "no-contrast": {
        title: "圖案模糊、無對比度",
        cause: "融合（Mixing）階段做得不好。可能是高處融合時倒得太粗、攪動了油脂，或者是拉花下點時鋼杯拿得不夠低，牛奶直接砸進去把濃縮咖啡底色沖爛。",
        compareBad: "❌ 失敗特徵：白色花瓣邊緣混濁發黃，沒有清晰的界線，圖案像是被融化混在咖啡液裡。",
        compareGood: "✅ 職人對照：白色奶泡與深褐色咖啡油脂邊界銳利、黑白分明，花瓣與背景呈現高對比度。",
        solutions: [
            "前半杯的融合要「拉高鋼杯 (大約 10 公分)、流速要細而穩定」，且要繞圈倒入，維持深褐色的 Crema 畫布不被破壞。",
            "開始拉花圖案時，鋼杯必須**壓得極低**，杯嘴幾乎貼到咖啡液面上，並在此時瞬間加大流速，利用奶泡的浮力讓它飄在表面。"
        ],
        tip: "沒有對比的圖案會呈現黃黃白白的污漬感。高處細流融合、低處粗流拉花，是維持強烈褐白對比的唯一鐵律。"
    },
    "cut-fail": {
        title: "收尾切線變形 (心型變長條)",
        cause: "在拉花最後一步收梗切心時，鋼杯高度沒有抬高、流速沒有拉細，直接以大流量劃過圖案，導致水流直接把已經拉好的圖案拖曳撕裂開來。",
        compareBad: "❌ 失敗特徵：收尾切心時鋼杯沒有抬高或流速未減，粗水流直接把已經拉好的圖案劃開、撕裂變形。",
        compareGood: "✅ 職人對照：切線極細、銳利且乾淨，僅在花瓣中央留下一條精細的花梗，不破壞兩側對稱性。",
        solutions: [
            "當圖案拉好，準備切線收尾的前 0.5 秒，先**收小流量（拉細水流）**。",
            "同時將鋼杯**往上抬高約 5 - 8 公分**，利用細而高的拋物線流，輕巧地穿過圖案中心劃過去。",
            "切線時速度要乾淨俐落，不要猶豫晃動。"
        ],
        tip: "粗流切線像洪水，細流切線像畫筆。只有細細的牛奶流，才能切出一條銳利、不破壞花瓣的葉梗或心尖。"
    }
};

function initDiagnoseEngine() {
    const select = document.getElementById("diagnose-select");
    const resultPanel = document.getElementById("diagnose-result");
    const title = document.getElementById("result-title");
    const cause = document.getElementById("result-cause");
    const solutionsList = document.getElementById("result-solutions-list");
    const proTip = document.getElementById("result-pro-tip");
    const compBad = document.getElementById("comp-bad-desc");
    const compGood = document.getElementById("comp-good-desc");

    select.addEventListener("change", (e) => {
        const key = e.target.value;
        const data = diagnoseDatabase[key];
        if (!data) return;

        // 填充資料
        title.innerText = data.title;
        cause.innerText = data.cause;
        proTip.innerText = data.tip;
        compBad.innerText = data.compareBad || "";
        compGood.innerText = data.compareGood || "";

        solutionsList.innerHTML = "";
        data.solutions.forEach(sol => {
            const li = document.createElement("li");
            li.innerText = sol;
            solutionsList.appendChild(li);
        });

        // 顯示面板
        resultPanel.classList.remove("hidden");
        // 平滑滾動到診斷結果
        resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}
