/**
 * ============================================================
 * FULL AI ENGINEERING QUESTION BANK
 * ============================================================
 * Days:
 * - Day 11: AI Safety & Governance
 * - Day 12: Deployment & Production
 * - Day 13: Observability & Monitoring
 * - Day 14: Evaluation Engineering
 * ============================================================
 */

export const QUESTIONS = [

  // ============================================================
  // DAY 11–13 BASIC
  // ============================================================

  {
    id: "Q001",
    subject: "Infra & Deployment",
    level: 1,
    question: "Tại sao Docker quan trọng khi đưa AI system từ localhost lên production?",
    options: [
      "Vì Docker giúp train model nhanh hơn",
      "Vì Docker đóng gói môi trường giúp app chạy giống nhau ở mọi nơi",
      "Vì Docker thay thế hoàn toàn cloud",
      "Vì Docker giúp tăng accuracy của model"
    ],
    answer: "Vì Docker đóng gói môi trường giúp app chạy giống nhau ở mọi nơi",
    explanation: "Docker containerization giúp đóng gói dependency và runtime thành môi trường thống nhất.",
    tags: ["docker", "deployment"]
  },

  {
    id: "Q002",
    subject: "Scaling & Reliability",
    level: 2,
    question: "Tại sao kiến trúc stateful gây khó khăn khi scaling hệ thống AI?",
    options: [
      "Vì mỗi server giữ state riêng trong RAM",
      "Vì stateful không hỗ trợ API",
      "Vì stateful không dùng được Redis",
      "Vì stateful luôn chậm hơn"
    ],
    answer: "Vì mỗi server giữ state riêng trong RAM",
    explanation: "Stateful architecture gây khó khăn cho autoscaling và load balancing.",
    tags: ["stateful", "scaling"]
  },

  {
    id: "Q003",
    subject: "RAG Pipeline",
    level: 1,
    question: "RAG pipeline cơ bản gồm những bước nào?",
    options: [
      "Index → Retrieval → Rerank → Generation",
      "Training → Deployment → Scaling",
      "ETL → Fine-tune → Evaluate",
      "Chunk → Deploy → API"
    ],
    answer: "Index → Retrieval → Rerank → Generation",
    explanation: "RAG pipeline chuẩn gồm indexing, retrieval, reranking và generation.",
    tags: ["rag", "pipeline"]
  },

  {
    id: "Q004",
    subject: "Retrieval",
    level: 2,
    question: "Dense retrieval khác sparse retrieval ở điểm nào?",
    options: [
      "Dense dùng semantic embedding",
      "Dense không dùng vector",
      "Sparse luôn chính xác hơn",
      "Dense chỉ dùng cho tiếng Anh"
    ],
    answer: "Dense dùng semantic embedding",
    explanation: "Dense retrieval dùng embedding vector để hiểu semantic meaning.",
    tags: ["dense", "sparse"]
  },

  {
    id: "Q005",
    subject: "Prompt Grounding",
    level: 2,
    question: "Prompt grounding giúp giảm vấn đề gì trong LLM?",
    options: [
      "GPU overheating",
      "Hallucination",
      "Tokenization error",
      "Overfitting"
    ],
    answer: "Hallucination",
    explanation: "Grounding ép model dựa vào context thật thay vì tự bịa.",
    tags: ["grounding", "hallucination"]
  },

  {
    id: "Q006",
    subject: "Agent System",
    level: 1,
    question: "Single-agent limitation là gì?",
    options: [
      "Một agent không thể dùng API",
      "Một LLM xử lý task phức tạp thường hoạt động kém hiệu quả",
      "Single-agent không deploy được",
      "Single-agent không hỗ trợ prompt"
    ],
    answer: "Một LLM xử lý task phức tạp thường hoạt động kém hiệu quả",
    explanation: "Single-agent thường gặp context overload và thiếu specialization.",
    tags: ["agent", "multi-agent"]
  },

  {
    id: "Q007",
    subject: "Agent Orchestration",
    level: 2,
    question: "Supervisor-worker pattern hoạt động như thế nào?",
    options: [
      "Supervisor phân task cho worker",
      "Worker điều khiển supervisor",
      "Mọi worker tự hoạt động độc lập",
      "Tất cả dùng chung prompt"
    ],
    answer: "Supervisor phân task cho worker",
    explanation: "Supervisor-worker pattern chia hệ thống thành coordinator và specialist agents.",
    tags: ["supervisor", "multi-agent"]
  },

  {
    id: "Q008",
    subject: "LangGraph",
    level: 2,
    question: "LangGraph thường được dùng để làm gì?",
    options: [
      "Train foundation model",
      "Define orchestration graph cho multi-agent",
      "Generate embedding",
      "Thay vector DB"
    ],
    answer: "Define orchestration graph cho multi-agent",
    explanation: "LangGraph mô hình hóa workflow agent dạng graph/state machine.",
    tags: ["langgraph", "workflow"]
  },

  {
    id: "Q009",
    subject: "MCP",
    level: 2,
    question: "MCP có vai trò gì?",
    options: [
      "Chuẩn hóa tool calling",
      "Fine-tune model",
      "Mã hóa dữ liệu",
      "Train embedding"
    ],
    answer: "Chuẩn hóa tool calling",
    explanation: "MCP chuẩn hóa kết nối giữa LLM và external tools.",
    tags: ["mcp", "tool-calling"]
  },

  {
    id: "Q010",
    subject: "AI Safety",
    level: 1,
    question: "Guardrails dùng để làm gì?",
    options: [
      "Tăng tốc inference",
      "Kiểm soát hành vi model",
      "Giảm VRAM",
      "Train model"
    ],
    answer: "Kiểm soát hành vi model",
    explanation: "Guardrails giúp lọc input/output và giảm unsafe behavior.",
    tags: ["guardrails", "safety"]
  },

  {
    id: "Q011",
    subject: "Prompt Injection",
    level: 2,
    question: "Prompt injection là gì?",
    options: [
      "Tấn công GPU",
      "Chèn prompt độc hại để thao túng model",
      "Memory leak",
      "Overfitting"
    ],
    answer: "Chèn prompt độc hại để thao túng model",
    explanation: "Prompt injection cố bypass system instruction.",
    tags: ["security", "prompt-injection"]
  },

  {
    id: "Q012",
    subject: "Defense in Depth",
    level: 2,
    question: "Defense in depth nghĩa là gì?",
    options: [
      "Dùng nhiều lớp bảo vệ",
      "Dùng nhiều GPU",
      "Tăng context window",
      "Dùng nhiều model"
    ],
    answer: "Dùng nhiều lớp bảo vệ",
    explanation: "Defense in depth giảm single point of failure.",
    tags: ["security", "guardrails"]
  },

  {
    id: "Q013",
    subject: "Input Guardrail",
    level: 2,
    question: "Injection detection thuộc loại guardrail nào?",
    options: [
      "Input guardrail",
      "Output guardrail",
      "Database guardrail",
      "GPU guardrail"
    ],
    answer: "Input guardrail",
    explanation: "Injection detection lọc prompt trước khi vào model.",
    tags: ["guardrails", "security"]
  },

  {
    id: "Q014",
    subject: "Output Guardrail",
    level: 2,
    question: "Grounding check dùng để làm gì?",
    options: [
      "Kiểm tra hallucination",
      "Kiểm tra GPU",
      "Kiểm tra API latency",
      "Kiểm tra authentication"
    ],
    answer: "Kiểm tra hallucination",
    explanation: "Grounding check xác định output có dựa trên source/context hay không.",
    tags: ["grounding", "hallucination"]
  },

  {
    id: "Q015",
    subject: "Deployment",
    level: 1,
    question: "Dev → Production gap thường đến từ đâu?",
    options: [
      "Dependency, secrets và networking",
      "GPU yếu",
      "Embedding dimension",
      "Context window"
    ],
    answer: "Dependency, secrets và networking",
    explanation: "Production có nhiều complexity hơn local environment.",
    tags: ["deployment", "production"]
  },

  {
    id: "Q016",
    subject: "Docker",
    level: 2,
    question: "Tại sao Docker image nhỏ lại quan trọng?",
    options: [
      "Giảm cold start",
      "Tăng accuracy",
      "Giảm hallucination",
      "Tăng embedding quality"
    ],
    answer: "Giảm cold start",
    explanation: "Large image gây chậm CI/CD và deployment.",
    tags: ["docker", "cold-start"]
  },

  {
    id: "Q017",
    subject: "API Gateway",
    level: 1,
    question: "API Gateway thường xử lý gì?",
    options: [
      "Authentication và rate limiting",
      "Fine-tuning",
      "Embedding generation",
      "Dataset labeling"
    ],
    answer: "Authentication và rate limiting",
    explanation: "Gateway bảo vệ backend và kiểm soát traffic.",
    tags: ["gateway", "auth"]
  },

  {
    id: "Q018",
    subject: "Observability",
    level: 1,
    question: "3 pillars of observability gồm gì?",
    options: [
      "Logs, Metrics, Traces",
      "CPU, RAM, GPU",
      "Latency, Accuracy, Cost",
      "Train, Eval, Deploy"
    ],
    answer: "Logs, Metrics, Traces",
    explanation: "Đây là nền tảng observability hiện đại.",
    tags: ["observability"]
  },

  {
    id: "Q019",
    subject: "Latency",
    level: 2,
    question: "Tại sao P99 quan trọng hơn average latency?",
    options: [
      "P99 phản ánh tail latency",
      "P99 luôn nhỏ hơn average",
      "Average không dùng cho AI",
      "P99 giúp train model"
    ],
    answer: "P99 phản ánh tail latency",
    explanation: "Average có thể che giấu trải nghiệm rất tệ của một nhóm user.",
    tags: ["latency", "p99"]
  },

  {
    id: "Q020",
    subject: "SLO/SLA",
    level: 2,
    question: "SLO khác SLA như thế nào?",
    options: [
      "SLO là internal target, SLA là customer commitment",
      "SLO dùng cho AI",
      "SLA là logging system",
      "Không khác nhau"
    ],
    answer: "SLO là internal target, SLA là customer commitment",
    explanation: "SLA thường liên quan business/legal impact.",
    tags: ["slo", "sla"]
  },

  {
    id: "Q021",
    subject: "Logging",
    level: 2,
    question: "Tại sao không nên log toàn bộ dữ liệu lên monitoring system?",
    options: [
      "Rất tốn chi phí và overload system",
      "Logs không hỗ trợ AI",
      "Redis không đọc được log",
      "Docker không hỗ trợ logging"
    ],
    answer: "Rất tốn chi phí và overload system",
    explanation: "Monitoring nên tập trung vào metric quan trọng.",
    tags: ["logging", "monitoring"]
  },

  {
    id: "Q022",
    subject: "Incident Response",
    level: 2,
    question: "Tại sao AI system cần incident drill?",
    options: [
      "Để phản ứng nhanh khi có sự cố",
      "Để tăng accuracy",
      "Để giảm token cost",
      "Để tăng context window"
    ],
    answer: "Để phản ứng nhanh khi có sự cố",
    explanation: "Production AI system cần runbook và incident workflow.",
    tags: ["incident-response", "production"]
  },

  {
    id: "Q023",
    subject: "Metrics",
    level: 2,
    question: "Tại sao cần measurable metrics?",
    options: [
      "Để đánh giá chất lượng rõ ràng",
      "Để tăng GPU speed",
      "Để thay logging",
      "Để giảm VRAM"
    ],
    answer: "Để đánh giá chất lượng rõ ràng",
    explanation: "AI product cần objective measurement.",
    tags: ["metrics", "evaluation"]
  },

  {
    id: "Q024",
    subject: "Business Perspective",
    level: 1,
    question: "Manager thường quan tâm điều gì nhất?",
    options: [
      "Cost và user experience",
      "Embedding dimension",
      "GPU type",
      "Context window"
    ],
    answer: "Cost và user experience",
    explanation: "Business perspective tập trung vào ROI và UX.",
    tags: ["business", "product"]
  },

  // ============================================================
  // ADVANCED DAY 11–13
  // ============================================================

  {
    id: "Q025",
    subject: "Guardrails",
    level: 3,
    question: "Tại sao guardrails là mandatory thay vì optional?",
    options: [
      "Capability tăng kéo theo attack surface tăng",
      "Guardrails tăng benchmark",
      "Guardrails thay authentication",
      "Guardrails tăng VRAM"
    ],
    answer: "Capability tăng kéo theo attack surface tăng",
    explanation: "LLM càng mạnh càng dễ bị abuse nếu không có safety layer.",
    tags: ["guardrails", "security"]
  },

  {
    id: "Q026",
    subject: "Defense in Depth",
    level: 3,
    question: "Tại sao chỉ dùng một moderation layer là nguy hiểm?",
    options: [
      "Single layer có thể bị bypass",
      "Moderation làm tăng latency",
      "LLM không cần filtering",
      "Moderation không hỗ trợ API"
    ],
    answer: "Single layer có thể bị bypass",
    explanation: "Defense in depth giảm single point of failure.",
    tags: ["defense-in-depth", "security"]
  },

  {
    id: "Q027",
    subject: "HITL",
    level: 3,
    question: "Khi nào AI agent cần human approval?",
    options: [
      "Khi action có irreversible consequence",
      "Khi inference nhanh",
      "Khi context lớn",
      "Khi embedding nhỏ"
    ],
    answer: "Khi action có irreversible consequence",
    explanation: "High-risk actions cần HITL workflow.",
    tags: ["hitl", "risk"]
  },

  {
    id: "Q028",
    subject: "Transparency UX",
    level: 3,
    question: "Tại sao confidence indicator quan trọng?",
    options: [
      "Giúp user hiểu giới hạn model",
      "Giảm VRAM",
      "Tăng embedding quality",
      "Tăng throughput"
    ],
    answer: "Giúp user hiểu giới hạn model",
    explanation: "Transparency tăng trust và calibration.",
    tags: ["ux", "trust"]
  },

  {
    id: "Q029",
    subject: "Red Teaming",
    level: 3,
    question: "Mục tiêu chính của red teaming là gì?",
    options: [
      "Tìm lỗ hổng trước attacker thật",
      "Tăng benchmark score",
      "Giảm latency",
      "Tăng accuracy"
    ],
    answer: "Tìm lỗ hổng trước attacker thật",
    explanation: "Red teaming giúp phát hiện jailbreak và unsafe behavior.",
    tags: ["red-team", "security"]
  },

  {
    id: "Q030",
    subject: "Production",
    level: 3,
    question: "Tại sao localhost thường khác production?",
    options: [
      "Production có scaling, secrets và networking complexity",
      "GPU production yếu hơn",
      "Docker không hỗ trợ production",
      "Localhost luôn nhanh hơn"
    ],
    answer: "Production có scaling, secrets và networking complexity",
    explanation: "Production environment phức tạp hơn nhiều.",
    tags: ["production", "deployment"]
  },

  {
    id: "Q031",
    subject: "Serverless",
    level: 3,
    question: "Trade-off lớn nhất của serverless AI inference là gì?",
    options: [
      "Cold start latency",
      "Không scale được",
      "Không hỗ trợ Docker",
      "Không hỗ trợ API"
    ],
    answer: "Cold start latency",
    explanation: "Cold start gây latency spike.",
    tags: ["serverless", "latency"]
  },

  {
    id: "Q032",
    subject: "Rate Limiting",
    level: 3,
    question: "Tại sao rate limiting đặc biệt quan trọng với LLM API?",
    options: [
      "Token abuse gây financial damage",
      "Embedding cần rate limit",
      "GPU không hỗ trợ parallel",
      "Docker yêu cầu rate limit"
    ],
    answer: "Token abuse gây financial damage",
    explanation: "LLM inference cost scale theo token usage.",
    tags: ["rate-limit", "cost"]
  },

  {
    id: "Q033",
    subject: "Latency",
    level: 3,
    question: "Tại sao average latency gây hiểu lầm?",
    options: [
      "Che giấu tail latency",
      "Average luôn sai",
      "Average không dùng cho AI",
      "Average luôn lớn hơn P99"
    ],
    answer: "Che giấu tail latency",
    explanation: "Tail latency quyết định worst-case experience.",
    tags: ["latency", "p99"]
  },

  {
    id: "Q034",
    subject: "Tracing",
    level: 3,
    question: "Tại sao correlation ID quan trọng?",
    options: [
      "Trace request xuyên nhiều service",
      "Tăng embedding quality",
      "Giảm VRAM",
      "Tăng throughput"
    ],
    answer: "Trace request xuyên nhiều service",
    explanation: "Distributed AI pipeline cần end-to-end tracing.",
    tags: ["tracing", "distributed"]
  },

  {
    id: "Q035",
    subject: "PII Protection",
    level: 3,
    question: "Tại sao PII sanitization quan trọng?",
    options: [
      "Logs có thể chứa sensitive data",
      "Logs làm giảm GPU speed",
      "Observability không hỗ trợ text",
      "Docker không hỗ trợ encryption"
    ],
    answer: "Logs có thể chứa sensitive data",
    explanation: "AI systems thường xử lý private information.",
    tags: ["privacy", "logging"]
  },

  // ============================================================
  // DAY 14 BASIC
  // ============================================================

  {
    id: "Q036",
    subject: "Evaluation",
    level: 1,
    question: "Tại sao evaluation được xem là engineering discipline?",
    options: [
      "Cần measurable metrics và benchmark",
      "Chỉ dựa intuition",
      "Không cần data",
      "Không cần automation"
    ],
    answer: "Cần measurable metrics và benchmark",
    explanation: "Evaluation hiện đại cần objective measurement.",
    tags: ["evaluation", "benchmark"]
  },

  {
    id: "Q037",
    subject: "Benchmark",
    level: 2,
    question: "Golden dataset dùng để làm gì?",
    options: [
      "Ground truth evaluation",
      "Train embedding",
      "Store logs",
      "Deploy API"
    ],
    answer: "Ground truth evaluation",
    explanation: "Golden dataset chứa answer chuẩn.",
    tags: ["benchmark", "golden-dataset"]
  },

  {
    id: "Q038",
    subject: "Sampling Strategy",
    level: 2,
    question: "Tại sao benchmark cần edge cases?",
    options: [
      "Để phản ánh real-world distribution",
      "Để tăng latency",
      "Để giảm accuracy",
      "Để giảm dataset size"
    ],
    answer: "Để phản ánh real-world distribution",
    explanation: "Happy-path only benchmark tạo illusion về quality.",
    tags: ["edge-case", "benchmark"]
  },

  {
    id: "Q039",
    subject: "LLM-as-Judge",
    level: 2,
    question: "LLM-as-Judge dùng để làm gì?",
    options: [
      "Tự động đánh giá output",
      "Train foundation model",
      "Generate embedding",
      "Deploy Docker"
    ],
    answer: "Tự động đánh giá output",
    explanation: "LLM-as-Judge giúp automated evaluation.",
    tags: ["llm-as-judge"]
  },

  {
    id: "Q040",
    subject: "Rubric",
    level: 2,
    question: "Tại sao LLM-as-Judge cần rubric rõ ràng?",
    options: [
      "Đảm bảo consistency",
      "Giảm VRAM",
      "Tăng context window",
      "Thay benchmark"
    ],
    answer: "Đảm bảo consistency",
    explanation: "Rubric chuẩn hóa evaluation criteria.",
    tags: ["rubric", "evaluation"]
  },

  {
    id: "Q041",
    subject: "RAGAS",
    level: 2,
    question: "Faithfulness trong RAGAS đo điều gì?",
    options: [
      "Output grounded vào context",
      "GPU speed",
      "Latency",
      "Chunk size"
    ],
    answer: "Output grounded vào context",
    explanation: "Faithfulness giúp phát hiện hallucination.",
    tags: ["ragas", "faithfulness"]
  },

  {
    id: "Q042",
    subject: "RAGAS",
    level: 2,
    question: "Context recall phản ánh điều gì?",
    options: [
      "Retriever có lấy đủ thông tin không",
      "GPU utilization",
      "Prompt length",
      "Training epoch"
    ],
    answer: "Retriever có lấy đủ thông tin không",
    explanation: "Recall đo khả năng retrieve đủ context.",
    tags: ["ragas", "retrieval"]
  },

  {
    id: "Q043",
    subject: "RAGAS",
    level: 2,
    question: "Context precision dùng để đo gì?",
    options: [
      "Mức độ context liên quan",
      "GPU speed",
      "Prompt size",
      "Token usage"
    ],
    answer: "Mức độ context liên quan",
    explanation: "Precision đo retrieval noise.",
    tags: ["ragas", "precision"]
  },

  {
    id: "Q044",
    subject: "Failure Analysis",
    level: 2,
    question: "Failure analysis nhằm mục đích gì?",
    options: [
      "Tìm root cause để cải thiện hệ thống",
      "Tăng token usage",
      "Giảm benchmark",
      "Thay logging"
    ],
    answer: "Tìm root cause để cải thiện hệ thống",
    explanation: "Failure analysis là nền tảng continuous improvement.",
    tags: ["failure-analysis"]
  },

  // ============================================================
  // DAY 14 ADVANCED
  // ============================================================

  {
    id: "Q045",
    subject: "Evaluation Strategy",
    level: 3,
    question: "Answer relevancy cao nhưng user vẫn mất trust. Metric nào đang fail?",
    options: [
      "Faithfulness",
      "Latency",
      "Embedding dimension",
      "Context window"
    ],
    answer: "Faithfulness",
    explanation: "Relevant answer chưa chắc grounded vào source.",
    tags: ["faithfulness", "hallucination"]
  },

  {
    id: "Q046",
    subject: "Benchmark Design",
    level: 3,
    question: "Tại sao happy-path benchmark nguy hiểm?",
    options: [
      "Không phản ánh real-world distribution",
      "Tăng latency",
      "Giảm VRAM",
      "Làm benchmark nhỏ"
    ],
    answer: "Không phản ánh real-world distribution",
    explanation: "Benchmark thiếu edge cases tạo illusion về quality.",
    tags: ["benchmark", "distribution"]
  },

  {
    id: "Q047",
    subject: "LLM-as-Judge",
    level: 3,
    question: "Rủi ro lớn nhất khi dùng cùng model để generate và judge?",
    options: [
      "Bias tự củng cố",
      "Latency giảm",
      "Embedding mismatch",
      "GPU overflow"
    ],
    answer: "Bias tự củng cố",
    explanation: "Generator và judge có thể share cùng failure pattern.",
    tags: ["bias", "llm-as-judge"]
  },

  {
    id: "Q048",
    subject: "Human Evaluation",
    level: 3,
    question: "Khi nào human evaluation vẫn bắt buộc?",
    options: [
      "Khi cần đánh giá nuance và UX",
      "Khi GPU yếu",
      "Khi context nhỏ",
      "Khi dùng open-source model"
    ],
    answer: "Khi cần đánh giá nuance và UX",
    explanation: "Automated metric khó capture subjective quality.",
    tags: ["human-eval", "ux"]
  },

  {
    id: "Q049",
    subject: "Failure Diagnosis",
    level: 3,
    question: "Recall cao nhưng answer quality thấp. Root cause hợp lý nhất?",
    options: [
      "Generation hoặc reranking xử lý kém",
      "GPU yếu",
      "Embedding dimension lớn",
      "Chunk size luôn sai"
    ],
    answer: "Generation hoặc reranking xử lý kém",
    explanation: "Recall cao chưa đảm bảo generation tốt.",
    tags: ["retrieval", "reranking"]
  },

  {
    id: "Q050",
    subject: "Metric Misalignment",
    level: 3,
    question: "Điều gì xảy ra khi optimize quá mạnh cho benchmark?",
    options: [
      "Overfit benchmark nhưng UX thực tế kém",
      "Latency luôn giảm",
      "GPU usage giảm",
      "Context precision tăng"
    ],
    answer: "Overfit benchmark nhưng UX thực tế kém",
    explanation: "Benchmark optimization không đồng nghĩa product success.",
    tags: ["benchmark", "metric-gaming"]
  },

  {
    id: "Q051",
    subject: "Evaluation Philosophy",
    level: 3,
    question: "Tại sao evaluation thường khó hơn model building?",
    options: [
      "Khó định nghĩa đúng 'good output'",
      "Evaluation cần GPU mạnh hơn",
      "Evaluation không automate được",
      "Framework chưa hỗ trợ"
    ],
    answer: "Khó định nghĩa đúng 'good output'",
    explanation: "AI quality phụ thuộc business context và human expectation.",
    tags: ["evaluation", "product"]
  }

];

export default QUESTIONS;