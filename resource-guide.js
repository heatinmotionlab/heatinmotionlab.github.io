const plans = {
  "comfort": [
    [
      "遮阴与室外热舒适",
      [
        "gis",
        "准备建筑、地形和土地覆盖"
      ],
      [
        "weather",
        "获取同期气象"
      ],
      [
        "thermal-metrics",
        "查找 MRT 和 UTCI 数据"
      ]
    ],
    [
      "遮阴与室外热舒适",
      [
        "simulation",
        "选择 SOLWEIG、ENVI-met 或 Ladybug"
      ],
      [
        "thermal-metrics",
        "计算 MRT 与 UTCI"
      ],
      [
        "weather",
        "用同期观测核对气象输入"
      ]
    ]
  ],
  "temperature": [
    [
      "城市地表温度与热浪",
      [
        "landsat",
        "获取 Landsat 地表温度"
      ],
      [
        "modis",
        "下载逐日 MODIS 地表温度"
      ],
      [
        "weather",
        "补充气象站与 ECOSTRESS"
      ]
    ],
    [
      "城市地表温度与热浪",
      [
        "landsat",
        "检查质量波段和云掩膜"
      ],
      [
        "gis",
        "按照地表覆盖分组比较"
      ],
      [
        "thermal-metrics",
        "区分地表温度与人体热应激指标"
      ]
    ]
  ],
  "exposure": [
    [
      "人群热暴露与出行",
      [
        "population",
        "获取人口普查与人口栅格"
      ],
      [
        "mobility",
        "查询客流、信令和骑行数据渠道"
      ],
      [
        "thermal-metrics",
        "获取与研究时段匹配的热环境指标"
      ]
    ],
    [
      "人群热暴露与出行",
      [
        "population",
        "确定静态人口暴露的分母"
      ],
      [
        "mobility",
        "为通勤分析选择同小时的聚合客流或 OD"
      ],
      [
        "thermal-metrics",
        "按实际需求选择热应激指标"
      ]
    ]
  ],
  "vision": [
    [
      "街景分析与视频识别",
      [
        "street-vision",
        "检查街景来源、许可和标注样本"
      ],
      [
        "gis",
        "获取道路和建筑用于空间匹配"
      ]
    ],
    [
      "街景分析与视频识别",
      [
        "street-vision",
        "按任务选择分割、检测或跟踪方法"
      ],
      [
        "gis",
        "将影像结果匹配到路段"
      ],
      [
        "mobility",
        "用独立客流或计数数据核对结果"
      ]
    ]
  ],
  "hazards": [
    [
      "洪涝与复合环境风险",
      [
        "hazards-health",
        "获取降水和空气质量产品"
      ],
      [
        "gis",
        "下载地形与土地覆盖"
      ],
      [
        "population",
        "获取人口分布"
      ]
    ],
    [
      "洪涝与复合环境风险",
      [
        "hazards-health",
        "确定事件时窗和变量口径"
      ],
      [
        "weather",
        "用站点观察核对气象背景"
      ],
      [
        "mobility",
        "查找受影响时段的出行数据"
      ]
    ]
  ]
};
const english = document.documentElement.lang === "en";
const englishTitles = {
  "comfort": "Street shade and outdoor thermal comfort",
  "temperature": "Urban surface temperature and heatwaves",
  "exposure": "Population heat exposure and mobility",
  "vision": "Street imagery and video analysis",
  "hazards": "Flooding and compound hazards"
};
const englishLinks = {
  "gis": [
    "Download buildings, terrain and land cover",
    "Join or align GIS layers for the analysis"
  ],
  "weather": [
    "Find weather observations and heat products",
    "Validate inputs against observations"
  ],
  "thermal-metrics": [
    "Find MRT and UTCI data",
    "Choose or calculate thermal comfort metrics"
  ],
  "simulation": [
    "Get microclimate models",
    "Compare SOLWEIG, ENVI-met and Ladybug"
  ],
  "landsat": [
    "Download Landsat surface temperature",
    "Check quality bands and cloud masks"
  ],
  "modis": [
    "Download daily MODIS surface temperature",
    "Compare daily surface temperature"
  ],
  "population": [
    "Find census and gridded population data",
    "Choose an exposure denominator"
  ],
  "mobility": [
    "Find passenger, mobile-network and cycling data",
    "Choose or validate aggregate mobility measures"
  ],
  "street-vision": [
    "Find imagery, licences and labelled data",
    "Choose segmentation, detection or tracking"
  ],
  "hazards-health": [
    "Find rainfall and air-quality datasets",
    "Define the event window and variable definitions"
  ]
};
const guide = document.querySelector("#resource-guide");
const form = guide.querySelector("form");
const fields = [...form.querySelectorAll("fieldset")];
const back = form.querySelector("[data-back]");
const result = guide.querySelector(".guide-result");
const title = result.querySelector("h3");
const list = result.querySelector("ol");
let step = 0;

function showStep(index, focus = true) {
  step = index;
  result.hidden = true;
  form.hidden = false;
  fields.forEach((field, position) => {
    field.hidden = position !== step;
    field.disabled = field.hidden;
  });
  back.hidden = step === 0;
  form.querySelector("[type=submit]").textContent = step === 0 ? (english ? "Continue" : "继续") : (english ? "Show recommendations" : "查看推荐资源");
  if (focus) (fields[step].querySelector(":checked") ?? fields[step].querySelector("input")).focus();
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (step === 0) {
    showStep(1);
    return;
  }
  const task = form.querySelector("[name=task]:checked").value;
  const stage = form.querySelector("[name=stage]:checked").value;
  const [heading, ...links] = plans[task][stage === "data" ? 0 : 1];
  title.textContent = english ? englishTitles[task] : heading;
  list.replaceChildren(...links.map(([id, label]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = english ? englishLinks[id][stage === "data" ? 0 : 1] : label;
    item.append(link);
    return item;
  }));
  form.hidden = true;
  result.hidden = false;
  title.focus();
});
back.addEventListener("click", () => showStep(0));
result.querySelector("[data-change]").addEventListener("click", () => showStep(0));
showStep(0, false);
guide.hidden = false;
