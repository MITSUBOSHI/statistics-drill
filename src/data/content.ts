export type Quiz = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  terms: { term: string; definition: string }[];
};

export const quiz: Quiz = {
  question: "母平均 μ、母標準偏差 σ の母集団から独立に同じ分布に従う標本を取る。n を大きくすると、標本平均の標本分布はどう変化する？",
  options: ["期待値は μ のまま、標準誤差が小さくなる", "期待値も標準誤差も大きくなる", "期待値が必ず0に近づく", "分布の形が必ず一様になる"],
  answerIndex: 0,
  explanation: "この前提では E[x̄]=μ、SE(x̄)=σ/√n です。したがって n が増えても期待値は μ のまま、標準誤差は小さくなります。",
  terms: [
    { term: "母集団・標本", definition: "母集団は調べたい対象全体、標本はそこから実際に取り出して観測する一部です。" },
    { term: "標本平均の標本分布", definition: "同じ大きさの標本を何度も取り、それぞれの標本平均を並べたときにできる確率分布です。" },
    { term: "標準誤差", definition: "標本を取り直すたびに推定量がどの程度ばらつくかを表す標準偏差です。" },
  ],
};

export type RoadmapStep = {
  title: string;
  desc: string;
  current?: boolean;
};

export const roadmapSteps: RoadmapStep[] = [
  { title: "記述統計とデータ収集", desc: "データを正しく要約し、相関と因果を区別する", current: true },
  { title: "確率・確率分布", desc: "確率変数と主要な分布を扱う" },
  { title: "標本分布", desc: "標本平均と標準誤差、中心極限定理を理解する" },
  { title: "推定・仮説検定", desc: "前提、誤り、効果量とともに判断する" },
  { title: "回帰・実験計画", desc: "関係をモデル化し、結果を診断する" },
  { title: "準1級への発展", desc: "尤度、漸近理論、多変量・時系列・GLMへ進む" },
];
