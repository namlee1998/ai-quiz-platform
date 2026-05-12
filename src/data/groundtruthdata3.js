/**
 * ============================================================
 *  Tổng câu: 75
 *  Phần 1: RAG & Retrieval System         (Q001–Q025)
 *  Phần 2: Multi-Agent & Orchestration    (Q026–Q050)
 *  Phần 3: Data Engineering               (Q051–Q075)
 * ============================================================
 */

export const QUESTIONS = [

  // ════════════════════════════════════════════════════════════
  //  PHẦN 1: RAG & RETRIEVAL SYSTEM
  //  Tags: rag, indexing, retrieval, rerank, embedding, prompt
  // ════════════════════════════════════════════════════════════

  {
    id: "Q001",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "RAG pipeline theo thứ tự chuẩn gồm những bước nào?",
    options: [
      "Generation → Retrieval → Indexing → Rerank",
      "Indexing → Retrieval → Rerank → Select → Generation",
      "Embedding → Search → Fine-tune → Output",
      "Crawl → Clean → Train → Infer"
    ],
    answer: "Indexing → Retrieval → Rerank → Select → Generation",
    explanation: "RAG pipeline chuẩn: (1) Indexing — chunk tài liệu, tạo embedding, lưu vào vector store; (2) Retrieval — tìm top-k chunk liên quan theo query; (3) Rerank — xếp lại thứ tự chunk theo relevance thật sự; (4) Select — chọn chunk đưa vào context (giới hạn token); (5) Generation — LLM sinh câu trả lời dựa trên chunk được chọn.",
    tags: ["rag", "pipeline", "cơ-bản"]
  },

  {
    id: "Q002",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Trong RAG, bước Indexing có nhiệm vụ gì?",
    options: [
      "Gọi LLM để sinh câu trả lời từ tài liệu",
      "Chia nhỏ tài liệu thành chunks, tạo embedding và lưu vào vector database",
      "Xếp hạng lại kết quả tìm kiếm theo độ liên quan",
      "Lọc các câu trả lời không phù hợp"
    ],
    answer: "Chia nhỏ tài liệu thành chunks, tạo embedding và lưu vào vector database",
    explanation: "Indexing là bước offline/pre-processing: chunking (chia document thành đoạn nhỏ), embedding (dùng embedding model chuyển text → vector), lưu vào vector store (Pinecone, Weaviate, Chroma…). Chất lượng indexing ảnh hưởng trực tiếp đến toàn bộ pipeline — garbage in, garbage out.",
    tags: ["rag", "indexing", "embedding", "cơ-bản"]
  },

  {
    id: "Q003",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Dense Retrieval khác gì so với Sparse Retrieval (BM25)?",
    options: [
      "Dense dùng từ khóa chính xác, Sparse dùng semantic meaning",
      "Dense dùng vector embedding để tìm nghĩa tương đồng, Sparse dùng từ khóa exact match và TF-IDF",
      "Dense nhanh hơn, Sparse chậm hơn",
      "Dense dùng cho văn bản ngắn, Sparse dùng cho văn bản dài"
    ],
    answer: "Dense dùng vector embedding để tìm nghĩa tương đồng, Sparse dùng từ khóa exact match và TF-IDF",
    explanation: "Sparse (BM25): dựa trên term frequency — tốt khi query dùng đúng từ khóa trong tài liệu. Dense (bi-encoder FAISS): embed query và document vào vector space — tốt khi query và document dùng từ khác nhau nhưng cùng nghĩa. Ví dụ: 'xe hơi' vs 'ô tô' — sparse miss, dense match.",
    tags: ["rag", "dense", "sparse", "bm25", "so-sánh"]
  },

  {
    id: "Q004",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Hybrid Search trong RAG là gì và khi nào nên dùng?",
    options: [
      "Kết hợp nhiều LLM model để sinh câu trả lời",
      "Kết hợp dense retrieval và sparse retrieval, dùng khi cần cân bằng exact match và semantic search",
      "Tìm kiếm trong nhiều database cùng lúc",
      "Dùng cả vector search và SQL query"
    ],
    answer: "Kết hợp dense retrieval và sparse retrieval, dùng khi cần cân bằng exact match và semantic search",
    explanation: "Hybrid = Dense score + Sparse score (ví dụ dùng RRF — Reciprocal Rank Fusion để merge kết quả). Nên dùng khi: (1) domain có nhiều thuật ngữ chuyên ngành, mã sản phẩm, tên riêng (sparse tốt hơn); (2) user dùng query tự nhiên, paraphrase (dense tốt hơn). Production system thường dùng hybrid làm default vì robust hơn.",
    tags: ["rag", "hybrid-search", "rrf", "thực-tế"]
  },

  {
    id: "Q005",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Tại sao cần bước Reranking sau khi đã có kết quả Retrieval?",
    options: [
      "Vì vector search không hoạt động được nếu không rerank",
      "Vì retrieval trả về top-k nhanh nhưng không chính xác, reranker (cross-encoder) đánh giá sâu hơn từng cặp query-chunk",
      "Vì reranking giúp tiết kiệm chi phí API",
      "Vì reranking dịch ngôn ngữ của chunk sang tiếng Việt"
    ],
    answer: "Vì retrieval trả về top-k nhanh nhưng không chính xác, reranker (cross-encoder) đánh giá sâu hơn từng cặp query-chunk",
    explanation: "Retrieval (bi-encoder) nhanh O(1) nhờ pre-computed embeddings, nhưng encode query và document độc lập nên thiếu interaction. Reranker (cross-encoder) nhận cặp [query, chunk] làm input → tính relevance score chính xác hơn nhiều. Trade-off: reranker chậm hơn nên chỉ chạy trên top-k (20–100 chunk) sau khi retrieval đã lọc.",
    tags: ["rag", "rerank", "cross-encoder", "so-sánh"]
  },

  {
    id: "Q006",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Chunk size trong RAG ảnh hưởng thế nào đến chất lượng hệ thống?",
    options: [
      "Chunk size không ảnh hưởng gì, chỉ ảnh hưởng đến storage",
      "Chunk nhỏ: retrieval chính xác hơn nhưng mất ngữ cảnh; Chunk lớn: ngữ cảnh đầy đủ hơn nhưng noise nhiều hơn",
      "Chunk lớn luôn tốt hơn vì có nhiều thông tin hơn",
      "Chunk size chỉ ảnh hưởng đến tốc độ indexing"
    ],
    answer: "Chunk nhỏ: retrieval chính xác hơn nhưng mất ngữ cảnh; Chunk lớn: ngữ cảnh đầy đủ hơn nhưng noise nhiều hơn",
    explanation: "Chunk size là hyper-parameter quan trọng: Nhỏ (128–256 tokens): embedding capture nghĩa tốt, retrieval precision cao, nhưng một fact có thể bị cắt giữa chunk. Lớn (512–1024 tokens): ngữ cảnh đầy đủ hơn, nhưng embedding bị 'dilute' bởi noise, recall thấp hơn. Thường dùng 256–512 tokens với overlap 10–20% để giảm boundary problem.",
    tags: ["rag", "chunking", "indexing", "thực-tế"]
  },

  {
    id: "Q007",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Prompt Grounding trong RAG có nghĩa là gì?",
    options: [
      "Prompt cần phải ngắn gọn và súc tích",
      "Thiết kế prompt yêu cầu LLM chỉ trả lời dựa trên context được cung cấp, không dùng parametric knowledge",
      "Kết nối prompt với database trực tiếp",
      "Kiểm tra prompt có an toàn trước khi gửi cho LLM"
    ],
    answer: "Thiết kế prompt yêu cầu LLM chỉ trả lời dựa trên context được cung cấp, không dùng parametric knowledge",
    explanation: "Grounding prompt: 'Dựa ONLY vào các đoạn văn bản dưới đây, hãy trả lời câu hỏi. Nếu không tìm thấy thông tin trong tài liệu, hãy trả lời KHÔNG BIẾT thay vì đoán.' Điều này giảm hallucination bằng cách anchor LLM vào retrieved context. Cần thêm: liệt kê nguồn, citation, và instruction xử lý khi context thiếu thông tin.",
    tags: ["rag", "prompt-grounding", "hallucination", "thực-tế"]
  },

  {
    id: "Q008",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "RAG Scorecard dùng để làm gì?",
    options: [
      "Tính điểm cho LLM model trên leaderboard",
      "Đánh giá chất lượng hệ thống RAG theo nhiều chiều: retrieval quality, answer quality, groundedness",
      "Chấm điểm prompt của người dùng",
      "Đo lường tốc độ response của hệ thống"
    ],
    answer: "Đánh giá chất lượng hệ thống RAG theo nhiều chiều: retrieval quality, answer quality, groundedness",
    explanation: "RAG Scorecard thường gồm: (1) Retrieval: Precision@k, Recall@k, MRR; (2) Answer Quality: BLEU/ROUGE, LLM-as-judge score, human eval; (3) Groundedness: % claims có support từ retrieved context; (4) Faithfulness: câu trả lời có mâu thuẫn với context không; (5) Latency/Cost. Framework phổ biến: RAGAS, TruLens, DeepEval.",
    tags: ["rag", "evaluation", "scorecard", "cơ-bản"]
  },

  {
    id: "Q009",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Bạn build RAG cho internal wiki công ty. Query 'API endpoint /users trả về gì?' nhưng hệ thống lại trả về chunk về 'user authentication' thay vì API docs. Nguyên nhân có thể là gì?",
    options: [
      "LLM bị hallucinate, cần fine-tune lại",
      "Chunk size quá nhỏ, cần tăng lên 2048 tokens",
      "Dense retrieval bị confuse bởi semantic similarity của 'users' và 'user authentication' — cần hybrid search với BM25 để boost exact match '/users'",
      "Cần thêm nhiều dữ liệu training hơn"
    ],
    answer: "Dense retrieval bị confuse bởi semantic similarity của 'users' và 'user authentication' — cần hybrid search với BM25 để boost exact match '/users'",
    explanation: "Classic retrieval failure: khi query có technical term/code ('/users endpoint'), dense model thấy semantic similarity cao với nhiều document về 'users'. Sparse/BM25 sẽ boost exact match '/users' lên top. Giải pháp: (1) Hybrid search; (2) Query expansion để thêm context; (3) Metadata filtering theo document type (API docs); (4) Fine-tune embedding model trên domain data.",
    tags: ["rag", "retrieval", "debug", "hybrid-search", "sâu"]
  },

  {
    id: "Q010",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Faithfulness và Relevance trong đánh giá RAG khác nhau thế nào?",
    options: [
      "Faithfulness đo tốc độ, Relevance đo chính xác",
      "Faithfulness: câu trả lời có dựa trên context không (không hallucinate); Relevance: context retrieve được có liên quan đến câu hỏi không",
      "Faithfulness dùng cho retrieval, Relevance dùng cho generation",
      "Không có sự khác biệt — hai metric giống nhau"
    ],
    answer: "Faithfulness: câu trả lời có dựa trên context không (không hallucinate); Relevance: context retrieve được có liên quan đến câu hỏi không",
    explanation: "RAGAS framework phân biệt rõ: Faithfulness = mỗi claim trong answer có được support bởi retrieved context không (0–1). Answer Relevance = answer có thực sự trả lời câu hỏi không. Context Recall = context có chứa thông tin cần thiết không. Context Precision = trong context retrieve được, bao nhiêu % thực sự liên quan. Cần tất cả để có bức tranh đầy đủ.",
    tags: ["rag", "evaluation", "faithfulness", "ragas", "sâu"]
  },

  {
    id: "Q011",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Tại sao cần bước 'Select' riêng biệt sau Reranking trong RAG pipeline?",
    options: [
      "Vì reranker không trả về đủ chunk",
      "Vì sau reranking vẫn có thể có quá nhiều chunk, cần chọn sao cho tổng token không vượt context window và giữ diversity",
      "Vì Select là bước dịch thuật tài liệu",
      "Vì Select loại bỏ duplicate LLM responses"
    ],
    answer: "Vì sau reranking vẫn có thể có quá nhiều chunk, cần chọn sao cho tổng token không vượt context window và giữ diversity",
    explanation: "Sau reranking có top-20 chunk, nhưng context window có giới hạn (ví dụ chỉ fit 5 chunks). Select strategy: (1) Top-k by score; (2) MMR (Maximal Marginal Relevance) — balance relevance và diversity, tránh 5 chunk nói cùng một ý; (3) Token budget management — ưu tiên chunk ngắn và relevant. Quyết định này ảnh hưởng lớn đến answer quality.",
    tags: ["rag", "select", "mmr", "context-window"]
  },

  {
    id: "Q012",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Query Transformation trong RAG nâng cao là kỹ thuật gì?",
    options: [
      "Dịch query sang tiếng Anh trước khi search",
      "Dùng LLM để rewrite, expand, hoặc decompose query gốc thành nhiều query tốt hơn trước khi retrieval",
      "Convert query thành SQL để search database",
      "Xóa stop words khỏi query"
    ],
    answer: "Dùng LLM để rewrite, expand, hoặc decompose query gốc thành nhiều query tốt hơn trước khi retrieval",
    explanation: "Query Transformation patterns: (1) HyDE — LLM sinh hypothetical document, dùng document đó để search (thay vì query ngắn); (2) Query Decomposition — phân rã câu hỏi phức tạp thành sub-questions; (3) Step-back prompting — generate câu hỏi tổng quát hơn; (4) Multi-query — generate 3–5 paraphrase khác nhau, merge kết quả. Cải thiện recall đáng kể với cost thêm 1 LLM call.",
    tags: ["rag", "query-transformation", "hyde", "sâu"]
  },

  {
    id: "Q013",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Vector Database (ví dụ Pinecone, Weaviate, Chroma) giải quyết vấn đề gì?",
    options: [
      "Lưu trữ dữ liệu quan hệ như SQL",
      "Tìm kiếm nhanh các vector gần nhau nhất (Approximate Nearest Neighbor — ANN) trong không gian embedding",
      "Cache kết quả LLM để tái sử dụng",
      "Lưu trữ log và audit trail"
    ],
    answer: "Tìm kiếm nhanh các vector gần nhau nhất (Approximate Nearest Neighbor — ANN) trong không gian embedding",
    explanation: "Vector DB dùng thuật toán ANN (HNSW, IVF, PQ) để tìm k-nearest neighbors trong không gian hàng triệu vector mà không cần brute-force. Ví dụ: tìm 10 chunk gần nhất với query vector trong 1M document chỉ mất vài ms. Hỗ trợ metadata filtering để narrow search trước ANN.",
    tags: ["rag", "vector-database", "ann", "cơ-bản"]
  },

  {
    id: "Q014",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Parent-Child Chunking strategy trong RAG hoạt động như thế nào?",
    options: [
      "Parent chunk cho LLM, Child chunk cho user",
      "Retrieve bằng small child chunks (chính xác hơn), nhưng đưa vào context parent chunk lớn hơn (đầy đủ ngữ cảnh hơn)",
      "Parent là document gốc, Child là bản dịch",
      "Chia document theo cấu trúc cha-con của HTML"
    ],
    answer: "Retrieve bằng small child chunks (chính xác hơn), nhưng đưa vào context parent chunk lớn hơn (đầy đủ ngữ cảnh hơn)",
    explanation: "Small-to-big retrieval: index child chunks nhỏ (128 tokens) để embedding chính xác, nhưng khi retrieve được child → fetch parent chunk (512 tokens) để đưa vào LLM context. Best of both worlds: precision của chunk nhỏ + context của chunk lớn. Biến thể: Sentence Window Retrieval (retrieve theo sentence, expand ra vài câu xung quanh).",
    tags: ["rag", "chunking", "parent-child", "thực-tế"]
  },

  {
    id: "Q015",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Khi nào nên dùng Reranking và khi nào có thể bỏ qua để tiết kiệm latency?",
    options: [
      "Luôn luôn cần reranking",
      "Không bao giờ cần reranking nếu embedding model tốt",
      "Cần reranking khi: corpus lớn, câu hỏi phức tạp, accuracy quan trọng hơn latency; bỏ qua khi: corpus nhỏ (<1000 doc), latency critical, câu hỏi đơn giản với từ khóa rõ ràng",
      "Reranking chỉ cần với tiếng Việt, không cần với tiếng Anh"
    ],
    answer: "Cần reranking khi: corpus lớn, câu hỏi phức tạp, accuracy quan trọng hơn latency; bỏ qua khi: corpus nhỏ (<1000 doc), latency critical, câu hỏi đơn giản với từ khóa rõ ràng",
    explanation: "Reranking thêm 100–500ms latency và cost. Trade-off: Nên dùng khi domain chuyên sâu (medical, legal, technical), top-k retrieval quality thấp, cần citation accuracy cao. Có thể bỏ khi chatbot real-time (<2s budget), corpus nhỏ và đã được curate tốt, hoặc dùng ngay cả khi embedding quality đủ tốt sau hybrid search. Optimize: cache reranker results với popular queries.",
    tags: ["rag", "rerank", "latency", "trade-off", "sâu"]
  },

  {
    id: "Q016",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Tại sao cùng một câu hỏi, RAG đôi khi trả lời đúng, đôi khi sai?",
    options: [
      "LLM bị lỗi ngẫu nhiên",
      "Do sampling temperature — cần set temperature=0",
      "Retrieval không deterministic hoàn toàn (ANN approximate), và câu trả lời phụ thuộc vào chunk nào được retrieve, nếu chunk liên quan không vào top-k thì LLM không có đủ thông tin",
      "Database bị lỗi kết nối"
    ],
    answer: "Retrieval không deterministic hoàn toàn (ANN approximate), và câu trả lời phụ thuộc vào chunk nào được retrieve, nếu chunk liên quan không vào top-k thì LLM không có đủ thông tin",
    explanation: "Nguồn gốc sai trong RAG chủ yếu là retrieval failure chứ không phải generation failure. Nếu chunk chứa thông tin cần thiết không được retrieve (recall thấp), LLM sẽ không biết hoặc hallucinate. Debug bằng: (1) Check retrieval recall riêng biệt; (2) Tăng top-k; (3) Cải thiện chunking; (4) Dùng hybrid search; (5) Query transformation.",
    tags: ["rag", "debug", "retrieval-failure", "thực-tế"]
  },

  {
    id: "Q017",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Cosine Similarity trong vector search đo lường điều gì?",
    options: [
      "Độ dài của vector",
      "Khoảng cách Euclidean giữa hai điểm",
      "Góc giữa hai vector — đo mức độ tương đồng về hướng/nghĩa, không phụ thuộc độ lớn",
      "Số chiều chung giữa hai vector"
    ],
    answer: "Góc giữa hai vector — đo mức độ tương đồng về hướng/nghĩa, không phụ thuộc độ lớn",
    explanation: "Cosine similarity = cos(θ) = (A·B)/(|A||B|), range [-1, 1]. Bằng 1: cùng hướng (rất tương đồng); 0: vuông góc (không liên quan); -1: ngược chiều. Dùng cosine thay Euclidean vì embedding vectors thường được normalize — nghĩa được capture bởi hướng, không phải độ lớn. Semantic search dùng cosine (hoặc dot product nếu đã L2-normalize).",
    tags: ["rag", "cosine-similarity", "embedding", "cơ-bản"]
  },

  {
    id: "Q018",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Metadata Filtering trong RAG giúp ích gì?",
    options: [
      "Lọc kết quả theo ngày tháng file",
      "Giới hạn không gian search trước khi ANN search — tăng precision và giảm latency bằng cách chỉ tìm trong subset phù hợp",
      "Filter token không hợp lệ trong prompt",
      "Lọc duplicate chunk trong vector database"
    ],
    answer: "Giới hạn không gian search trước khi ANN search — tăng precision và giảm latency bằng cách chỉ tìm trong subset phù hợp",
    explanation: "Ví dụ: User hỏi về 'chính sách hoàn tiền' → metadata filter: {department: 'customer_service', doc_type: 'policy', date: '>2024'} trước khi vector search. Giảm search space từ 1M → 10K document, tăng tốc đáng kể và tăng precision. Cần thiết kế metadata schema khi indexing: source, date, category, department, access_level.",
    tags: ["rag", "metadata-filtering", "thực-tế"]
  },

  {
    id: "Q019",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "LLM-as-Judge trong đánh giá RAG hoạt động thế nào và có nhược điểm gì?",
    options: [
      "Dùng LLM để train lại model — tốn kém nhưng chính xác",
      "Dùng LLM mạnh (GPT-4, Claude) để chấm điểm output RAG — nhanh và scalable, nhưng có bias và không deterministic",
      "Dùng LLM để tạo test cases — chỉ dùng trong development",
      "Không có nhược điểm — LLM judge luôn tốt hơn human"
    ],
    answer: "Dùng LLM mạnh (GPT-4, Claude) để chấm điểm output RAG — nhanh và scalable, nhưng có bias và không deterministic",
    explanation: "LLM-as-Judge: dùng GPT-4/Claude để đánh giá faithfulness, relevance, coherence với prompt cụ thể. Ưu: scale tốt hơn human eval, cost thấp hơn. Nhược: (1) Position bias (ưa câu trả lời đầu); (2) Length bias (ưa câu dài hơn); (3) Self-enhancement bias (GPT-4 ưu tiên output của GPT-4); (4) Không deterministic. Giải pháp: calibrate với human labels, dùng ensemble of judges, pairwise comparison thay absolute score.",
    tags: ["rag", "evaluation", "llm-judge", "sâu"]
  },

  {
    id: "Q020",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Semantic Chunking khác gì so với Fixed-size Chunking?",
    options: [
      "Semantic chunking nhanh hơn vì không cần embedding",
      "Fixed-size chia đều theo số token; Semantic chunking chia theo ranh giới ngữ nghĩa — câu, đoạn, section — giảm information cutoff",
      "Semantic chunking chỉ dùng được với tiếng Anh",
      "Fixed-size tốt hơn vì đơn giản và predictable"
    ],
    answer: "Fixed-size chia đều theo số token; Semantic chunking chia theo ranh giới ngữ nghĩa — câu, đoạn, section — giảm information cutoff",
    explanation: "Fixed-size: dễ implement, predictable, nhưng hay cắt giữa câu → thông tin bị mất. Semantic chunking: dùng sentence boundary detection, heading structure, hay embedding similarity để tìm breakpoint. Ví dụ nâng cao: tính embedding similarity giữa câu liên tiếp, chia chunk khi similarity đột ngột giảm (topic shift). Chất lượng tốt hơn nhưng phức tạp hơn.",
    tags: ["rag", "chunking", "semantic-chunking", "so-sánh"]
  },

  {
    id: "Q021",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Tại sao RAG được ưa dùng hơn fine-tuning để inject knowledge mới vào LLM?",
    options: [
      "RAG rẻ hơn về token cost",
      "Fine-tuning không thể học knowledge mới",
      "RAG dễ update (chỉ cần thêm document vào index), kiểm soát nguồn tốt hơn, và tránh catastrophic forgetting — fine-tuning cần retraining tốn kém",
      "RAG nhanh hơn fine-tuning trong inference"
    ],
    answer: "RAG dễ update (chỉ cần thêm document vào index), kiểm soát nguồn tốt hơn, và tránh catastrophic forgetting — fine-tuning cần retraining tốn kém",
    explanation: "So sánh: Fine-tuning: knowledge 'baked in' weights, khó audit nguồn, tốn tiền retrain mỗi khi knowledge thay đổi, risk catastrophic forgetting. RAG: knowledge trong external store, có thể add/remove/version document, traceable citations, update realtime. Fine-tuning tốt hơn cho: style/format/task-specific behavior, không phải factual knowledge.",
    tags: ["rag", "fine-tuning", "so-sánh", "cơ-bản"]
  },

  {
    id: "Q022",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Context Window Poisoning trong RAG là gì và cách phòng chống?",
    options: [
      "User nhét quá nhiều context làm chậm hệ thống",
      "Khi retrieved context chứa thông tin sai, mâu thuẫn, hoặc adversarial — LLM sẽ generate câu trả lời sai dù faithfully follow context",
      "LLM bị overload khi context quá lớn",
      "Lỗi encoding khi context có ký tự đặc biệt"
    ],
    answer: "Khi retrieved context chứa thông tin sai, mâu thuẫn, hoặc adversarial — LLM sẽ generate câu trả lời sai dù faithfully follow context",
    explanation: "Vì RAG grounded vào context, nếu context bị poisoned: (1) Document lỗi thời trong index; (2) Adversarial document (prompt injection trong document); (3) Conflicting information từ nhiều source. Phòng chống: (1) Document quality gate trước indexing; (2) Source credibility scoring; (3) Conflict detection khi nhiều chunk mâu thuẫn; (4) Instruction yêu cầu LLM flag contradictions; (5) Regular index audit.",
    tags: ["rag", "security", "adversarial", "sâu"]
  },

  {
    id: "Q023",
    subject: "RAG & Retrieval System",
    level: 2,
    question: "Reciprocal Rank Fusion (RRF) dùng để làm gì trong RAG?",
    options: [
      "Tính điểm cuối cùng cho câu trả lời của LLM",
      "Merge kết quả từ nhiều retrieval method khác nhau (dense + sparse) thành một ranking duy nhất",
      "Đánh giá chất lượng reranker",
      "Compress embedding vectors"
    ],
    answer: "Merge kết quả từ nhiều retrieval method khác nhau (dense + sparse) thành một ranking duy nhất",
    explanation: "RRF score = Σ 1/(k + rank_i) với k=60 thường dùng. Nếu doc A rank #1 trong BM25 và rank #3 trong dense search → score cao. Ưu điểm: không cần normalize scores từ các method khác nhau, robust với outliers, simple implement. Thường dùng trong hybrid search để combine BM25 rankings và vector search rankings.",
    tags: ["rag", "rrf", "hybrid-search", "thực-tế"]
  },

  {
    id: "Q024",
    subject: "RAG & Retrieval System",
    level: 1,
    question: "Bi-encoder và Cross-encoder khác nhau thế nào trong RAG?",
    options: [
      "Bi-encoder dùng 2 GPU, Cross-encoder dùng 1 GPU",
      "Bi-encoder encode query và document riêng biệt (nhanh, dùng cho retrieval); Cross-encoder encode cặp query-document cùng nhau (chậm nhưng chính xác, dùng cho reranking)",
      "Bi-encoder tốt hơn cho tiếng Việt, Cross-encoder tốt hơn cho tiếng Anh",
      "Bi-encoder là retrieval, Cross-encoder là generation"
    ],
    answer: "Bi-encoder encode query và document riêng biệt (nhanh, dùng cho retrieval); Cross-encoder encode cặp query-document cùng nhau (chậm nhưng chính xác, dùng cho reranking)",
    explanation: "Bi-encoder: embed query → vector, embed doc → vector, tính similarity. Có thể pre-compute doc embeddings → ANN search O(log n). Cross-encoder: concatenate [query, doc] → single forward pass → relevance score. Không thể pre-compute → O(n) inference. Kết hợp: bi-encoder retrieve top-100 nhanh, cross-encoder rerank top-100 chính xác.",
    tags: ["rag", "bi-encoder", "cross-encoder", "cơ-bản"]
  },

  {
    id: "Q025",
    subject: "RAG & Retrieval System",
    level: 3,
    question: "Agentic RAG khác gì so với naive RAG?",
    options: [
      "Agentic RAG dùng nhiều LLM hơn",
      "Agentic RAG để LLM chủ động quyết định: có cần retrieve không, retrieve từ nguồn nào, query cần refine không, có cần multi-hop reasoning không",
      "Naive RAG không có vector database",
      "Agentic RAG không cần embedding model"
    ],
    answer: "Agentic RAG để LLM chủ động quyết định: có cần retrieve không, retrieve từ nguồn nào, query cần refine không, có cần multi-hop reasoning không",
    explanation: "Naive RAG: retrieve → generate (cố định). Agentic RAG: LLM là orchestrator: (1) Decide nếu cần retrieve (đơn giản thì answer trực tiếp); (2) Choose tool: web search, internal DB, SQL, API; (3) Iterative retrieval: xem kết quả, refine query nếu chưa đủ; (4) Multi-hop: retrieve doc A → extract entity → retrieve doc B. Powerful hơn nhưng phức tạp, latency cao hơn, harder to debug.",
    tags: ["rag", "agentic-rag", "multi-hop", "sâu"]
  },

  // ════════════════════════════════════════════════════════════
  //  PHẦN 2: MULTI-AGENT & ORCHESTRATION
  //  Tags: multi-agent, supervisor, pipeline, mcp, a2a, observability
  // ════════════════════════════════════════════════════════════

  {
    id: "Q026",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "Tại sao một agent đơn lẻ thường gặp khó khăn khi bài toán cần nhiều vai trò và nguồn lực?",
    options: [
      "Vì agent đơn lẻ không có đủ RAM",
      "Vì một LLM có context window giới hạn, không thể giữ toàn bộ state, tool definitions, và intermediate results của task phức tạp đồng thời",
      "Vì single agent không thể gọi API bên ngoài",
      "Vì LLM chỉ có thể xử lý một ngôn ngữ lập trình"
    ],
    answer: "Vì một LLM có context window giới hạn, không thể giữ toàn bộ state, tool definitions, và intermediate results của task phức tạp đồng thời",
    explanation: "Single agent overload symptoms: (1) Context stuffing — tool descriptions + history + intermediate results → context window đầy; (2) Role confusion — một agent vừa research, vừa code, vừa review dễ bị distracted; (3) Sequential bottleneck — không parallelise được; (4) Error propagation — một bước sai ảnh hưởng toàn pipeline. Multi-agent giải quyết bằng specialization và parallelism.",
    tags: ["multi-agent", "single-agent", "context-window", "cơ-bản"]
  },

  {
    id: "Q027",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "Supervisor-Worker pattern trong multi-agent là gì?",
    options: [
      "Supervisor là LLM mạnh hơn, Worker là LLM yếu hơn",
      "Supervisor nhận task, phân công cho Worker agents chuyên biệt, tổng hợp kết quả — Workers không giao tiếp với nhau trực tiếp",
      "Supervisor monitor performance, Worker thực hiện tất cả task",
      "Supervisor là con người, Worker là AI"
    ],
    answer: "Supervisor nhận task, phân công cho Worker agents chuyên biệt, tổng hợp kết quả — Workers không giao tiếp với nhau trực tiếp",
    explanation: "Supervisor-Worker: Supervisor (orchestrator) giữ big picture, break task, route đến đúng worker. Workers chuyên biệt: Research Agent, Code Agent, QA Agent, Write Agent. Communication: User → Supervisor → Worker → Supervisor → User. Ưu: dễ add/remove worker, supervisor giữ global state. Nhược: supervisor là single point of failure, bottleneck.",
    tags: ["multi-agent", "supervisor", "worker", "cơ-bản"]
  },

  {
    id: "Q028",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Pipeline pattern và Supervisor pattern khác nhau ở điểm cơ bản nào?",
    options: [
      "Pipeline dùng nhiều LLM hơn, Supervisor dùng ít LLM hơn",
      "Pipeline: output của agent A là input của agent B — tuần tự, deterministic; Supervisor: LLM quyết định route task đến agent nào — dynamic, flexible",
      "Pipeline chỉ dùng cho data processing, Supervisor cho chat",
      "Pipeline nhanh hơn vì parallel, Supervisor chậm hơn vì sequential"
    ],
    answer: "Pipeline: output của agent A là input của agent B — tuần tự, deterministic; Supervisor: LLM quyết định route task đến agent nào — dynamic, flexible",
    explanation: "Pipeline (DAG): A → B → C cố định, developer thiết kế flow. Predictable, fast, dễ test, dễ monitor. Dùng khi: workflow rõ ràng, ít biến thể. Supervisor: LLM orchestrator quyết định 'gọi agent nào tiếp theo' dựa trên state. Flexible hơn, handle edge cases tốt hơn, nhưng unpredictable, khó debug, tốn kém hơn. Rule: chọn pipeline khi workflow đã biết, chọn supervisor khi cần dynamic routing.",
    tags: ["multi-agent", "pipeline", "supervisor", "so-sánh"]
  },

  {
    id: "Q029",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Debate pattern trong multi-agent hoạt động như thế nào?",
    options: [
      "Các agent tranh luận với nhau để agent mạnh nhất thắng",
      "Nhiều agent độc lập sinh câu trả lời, sau đó critique lẫn nhau, tổng hợp để ra câu trả lời chất lượng cao hơn",
      "User chọn câu trả lời tốt nhất từ nhiều agent",
      "Agent debate với human expert để cải thiện"
    ],
    answer: "Nhiều agent độc lập sinh câu trả lời, sau đó critique lẫn nhau, tổng hợp để ra câu trả lời chất lượng cao hơn",
    explanation: "Debate/Society of Mind: Round 1: Agent A và B độc lập generate answer. Round 2: A đọc answer của B và critique, B đọc answer của A và critique. Round 3: Tổng hợp hoặc vote. Research (Du et al.) cho thấy debate cải thiện factual accuracy và reduces sycophancy. Cost: 3–5× đắt hơn single agent. Dùng khi: high-stakes decisions, cần adversarial validation, complex reasoning.",
    tags: ["multi-agent", "debate", "pattern", "so-sánh"]
  },

  {
    id: "Q030",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Hierarchy pattern (phân cấp) trong multi-agent phù hợp cho loại bài toán nào?",
    options: [
      "Bài toán đơn giản cần giải quyết nhanh",
      "Bài toán lớn cần phân rã thành nhiều sub-task, mỗi sub-task lại có thể phức tạp — nhiều tầng planning và execution",
      "Bài toán cần real-time response",
      "Bài toán chỉ có một nguồn dữ liệu"
    ],
    answer: "Bài toán lớn cần phân rã thành nhiều sub-task, mỗi sub-task lại có thể phức tạp — nhiều tầng planning và execution",
    explanation: "Hierarchy: Top agent (CEO) → Mid agents (VP: Research, Engineering) → Lower agents (IC: search_web, write_code, run_test). Phù hợp: software project (plan → design → implement → test → deploy), large research (outline → section_agents → synthesis), business process (plan → departmental execution). Nhược: latency cao (nhiều hops), phức tạp debug, hard to know which level có lỗi.",
    tags: ["multi-agent", "hierarchy", "pattern", "thực-tế"]
  },

  {
    id: "Q031",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "MCP (Model Context Protocol) là gì?",
    options: [
      "Giao thức nén model để chạy trên thiết bị edge",
      "Chuẩn mở giúp LLM kết nối với external tools và data sources theo cách nhất quán — như USB-C cho AI",
      "Phương pháp đánh giá model context quality",
      "Giao thức bảo mật cho AI API"
    ],
    answer: "Chuẩn mở giúp LLM kết nối với external tools và data sources theo cách nhất quán — như USB-C cho AI",
    explanation: "MCP (Anthropic, 2024): chuẩn hóa interface giữa LLM và tools. Trước MCP: mỗi tool cần custom code riêng. Với MCP: tool expose MCP server (với defined tools, resources, prompts), LLM dùng MCP client để connect. Ecosystem effect: tool build một lần, work với bất kỳ LLM nào support MCP. Ví dụ: Filesystem, GitHub, Slack, PostgreSQL đều có MCP server.",
    tags: ["mcp", "protocol", "tool-use", "cơ-bản"]
  },

  {
    id: "Q032",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "A2A (Agent-to-Agent) protocol giải quyết vấn đề gì mà MCP không giải quyết?",
    options: [
      "A2A nhanh hơn MCP",
      "MCP chuẩn hóa LLM ↔ Tool; A2A chuẩn hóa Agent ↔ Agent communication — cho phép agent từ các hệ thống khác nhau cộng tác",
      "A2A dùng cho production, MCP chỉ dùng cho development",
      "A2A cần ít authentication hơn MCP"
    ],
    answer: "MCP chuẩn hóa LLM ↔ Tool; A2A chuẩn hóa Agent ↔ Agent communication — cho phép agent từ các hệ thống khác nhau cộng tác",
    explanation: "MCP: LLM gọi tool (filesystem, API, database). A2A (Google, 2024): Agent A gọi Agent B như một service — với defined capabilities, authentication, và task delegation format. Ví dụ: Booking Agent (LangChain) delegate payment task sang Payment Agent (AutoGen) từ công ty khác. Cùng với MCP, A2A tạo interoperable AI ecosystem.",
    tags: ["a2a", "mcp", "multi-agent", "protocol", "so-sánh"]
  },

  {
    id: "Q033",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Trace trong Agentic System là gì và tại sao quan trọng?",
    options: [
      "Log file ghi lại tất cả request/response",
      "Chuỗi có cấu trúc ghi lại toàn bộ Thought → Action → Observation của agent run — cho phép replay và debug từng bước",
      "Metrics về latency và throughput",
      "Security audit trail của API calls"
    ],
    answer: "Chuỗi có cấu trúc ghi lại toàn bộ Thought → Action → Observation của agent run — cho phép replay và debug từng bước",
    explanation: "Agent trace: [T=0] Thought: 'User muốn order pizza' → [T=1] Action: search_menu(pizza) → [T=2] Observation: [{name: 'Margherita', price: 150k}] → [T=3] Thought: 'Hỏi user loại pizza' → ... Không có trace: khi agent sai, không biết tại bước nào, tool call nào, reasoning nào fail. Trace giúp: debug, improve prompt, detect loops, monitor performance.",
    tags: ["trace", "observability", "agent", "debug"]
  },

  {
    id: "Q034",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Observability trong Agentic System cần capture những gì để hữu ích?",
    options: [
      "Chỉ cần log error messages",
      "Chỉ cần latency và throughput",
      "Full trace: mỗi LLM call (prompt+response), tool call (input+output+latency), token usage, cost, error states, agent state transitions — với correlation ID để link calls trong cùng run",
      "Chỉ cần final input và output"
    ],
    answer: "Full trace: mỗi LLM call (prompt+response), tool call (input+output+latency), token usage, cost, error states, agent state transitions — với correlation ID để link calls trong cùng run",
    explanation: "3 pillars of observability cho agent: (1) Traces: span hierarchy — run > step > llm_call / tool_call, với parent-child relationship; (2) Metrics: success rate, avg steps per run, tool error rate, cost per run, token efficiency; (3) Logs: structured event logs với run_id, session_id. Tools: LangSmith, Langfuse, Helicone, Phoenix (Arize), custom OpenTelemetry. Alert khi: cost spike, error rate tăng, avg steps tăng (agent looping).",
    tags: ["observability", "agent", "trace", "metrics", "sâu"]
  },

  {
    id: "Q035",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Agent Looping là vấn đề gì và cách phát hiện/xử lý?",
    options: [
      "Agent chạy quá nhanh, cần throttle",
      "Agent lặp lại cùng một action vô hạn lần vì không có cơ chế termination — tốn cost và không đạt kết quả",
      "Agent gọi cùng tool nhiều lần để verify kết quả",
      "Agent xử lý nhiều request đồng thời"
    ],
    answer: "Agent lặp lại cùng một action vô hạn lần vì không có cơ chế termination — tốn cost và không đạt kết quả",
    explanation: "Loop patterns: (1) Observation loop: tool trả về error, agent retry → mãi fail; (2) Reasoning loop: LLM stuck không quyết định được; (3) Goal drift loop: agent quên mục tiêu gốc. Phát hiện qua trace: cùng tool call 3+ lần với same input. Xử lý: (1) Max steps limit (hard cutoff); (2) Detect repeated tool calls; (3) Budget/cost limit; (4) Human-in-the-loop checkpoint; (5) Better system prompt với termination criteria.",
    tags: ["agent", "looping", "safety", "debug", "sâu"]
  },

  {
    id: "Q036",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Khi nào nên chọn Pipeline pattern thay vì Supervisor pattern?",
    options: [
      "Khi cần flexibility tối đa",
      "Khi workflow có bước cố định, ít biến thể, và latency/cost quan trọng — pipeline predictable và rẻ hơn",
      "Khi agent cần học từ kinh nghiệm",
      "Khi có nhiều hơn 5 agent"
    ],
    answer: "Khi workflow có bước cố định, ít biến thể, và latency/cost quan trọng — pipeline predictable và rẻ hơn",
    explanation: "Chọn Pipeline khi: blog post pipeline (research → outline → draft → edit → publish), ETL pipeline (extract → validate → transform → load), document processing (parse → chunk → embed → store). Chọn Supervisor khi: customer service (routing phức tạp tùy loại issue), research assistant (không biết trước cần tool nào), coding assistant (debug path thay đổi theo error). Rule: tối đa hóa determinism, minimize LLM decisions.",
    tags: ["multi-agent", "pipeline", "supervisor", "khi-nào", "thực-tế"]
  },

  {
    id: "Q037",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "Tool calling trong LLM agent là gì?",
    options: [
      "LLM gọi điện thoại để lấy thông tin",
      "LLM sinh ra structured output chứa tên tool và parameters, orchestrator parse và execute tool thực tế",
      "LLM tự execute code Python",
      "LLM kết nối trực tiếp với database"
    ],
    answer: "LLM sinh ra structured output chứa tên tool và parameters, orchestrator parse và execute tool thực tế",
    explanation: "Tool calling flow: (1) System prompt liệt kê available tools (name, description, parameter schema); (2) LLM decides 'cần gọi tool X với params Y' → sinh JSON structured output; (3) Orchestrator parse JSON, execute tool thực tế (API call, DB query, code run); (4) Return result vào context; (5) LLM continues. LLM không thực sự 'execute' gì — chỉ generate intent. Orchestrator thực thi.",
    tags: ["tool-calling", "agent", "function-calling", "cơ-bản"]
  },

  {
    id: "Q038",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Human-in-the-Loop (HITL) trong agentic system đóng vai trò gì?",
    options: [
      "Human code lại agent khi có lỗi",
      "Checkpoint nơi agent dừng lại và chờ human approve trước khi thực hiện action có hậu quả không thể undo",
      "Human chấm điểm mỗi agent response",
      "Human cung cấp dữ liệu training mới"
    ],
    answer: "Checkpoint nơi agent dừng lại và chờ human approve trước khi thực hiện action có hậu quả không thể undo",
    explanation: "HITL critical cho: delete_database, send_email_to_1000_users, deploy_to_production, transfer_money. Pattern: agent propose action → human review → approve/reject/modify → execute. Implement: agent gọi tool 'request_human_approval(action, reasoning)' → wait → nhận response. Thiết kế UI tốt: show agent's reasoning, context, consequences để human quyết định informed. Giảm dần khi trust được build.",
    tags: ["hitl", "safety", "agent", "thực-tế"]
  },

  {
    id: "Q039",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Shared Memory vs Private Memory trong multi-agent system khác nhau thế nào?",
    options: [
      "Shared memory dùng RAM, Private memory dùng disk",
      "Shared memory: tất cả agent đọc/ghi vào cùng store (key-value, vector DB); Private memory: mỗi agent có context riêng. Shared cần đồng bộ, Private tránh conflict",
      "Shared memory nhanh hơn, Private memory chính xác hơn",
      "Shared memory chỉ dùng trong development"
    ],
    answer: "Shared memory: tất cả agent đọc/ghi vào cùng store (key-value, vector DB); Private memory: mỗi agent có context riêng. Shared cần đồng bộ, Private tránh conflict",
    explanation: "Shared memory (Blackboard pattern): agents đọc/ghi vào central store. Ưu: coordination tự nhiên, agent B thấy work của agent A. Nhược: race conditions, write conflicts, agent contaminate nhau. Private memory: mỗi agent giữ own context, supervisor control information flow. Ưu: predictable. Hybrid thường tốt nhất: private context + shared long-term memory store.",
    tags: ["multi-agent", "memory", "shared-memory", "sâu"]
  },

  {
    id: "Q040",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Parallel Agent Execution mang lại lợi ích gì và cần chú ý điều gì?",
    options: [
      "Không có lợi ích — agent phải chạy tuần tự",
      "Giảm latency tổng thể khi các sub-task độc lập với nhau; cần chú ý: dependency management, error handling khi một agent fail, và tổng hợp kết quả",
      "Parallel luôn tốt hơn sequential trong mọi trường hợp",
      "Parallel chỉ khả thi với agent chạy trên cùng server"
    ],
    answer: "Giảm latency tổng thể khi các sub-task độc lập với nhau; cần chú ý: dependency management, error handling khi một agent fail, và tổng hợp kết quả",
    explanation: "Ví dụ: research task → parallel 3 agents (web, academic, internal DB) → 30s thay vì 90s sequential. Cần: (1) Task dependency graph — chỉ parallel tasks không có dependency; (2) Fan-out/fan-in logic; (3) Error policy: fail-fast vs continue-partial; (4) Result aggregation strategy; (5) Cost doubles khi parallel 3 agents. Thư viện: asyncio, concurrent.futures, LangGraph parallel nodes.",
    tags: ["multi-agent", "parallel", "latency", "thực-tế"]
  },

  {
    id: "Q041",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "ReAct (Reasoning + Acting) pattern trong agent là gì?",
    options: [
      "Agent dùng React.js để build UI",
      "Agent xen kẽ Thought (lý luận) và Action (tool call) — lý do trước khi hành động, update reasoning sau khi thấy kết quả",
      "Agent react realtime với user input",
      "Agent dùng reinforcement learning để học cách react"
    ],
    answer: "Agent xen kẽ Thought (lý luận) và Action (tool call) — lý do trước khi hành động, update reasoning sau khi thấy kết quả",
    explanation: "ReAct loop: Thought: 'Cần tìm giá vé bay HAN-SGN ngày mai' → Action: search_flights({from: HAN, to: SGN, date: tomorrow}) → Observation: [{price: 1.2M, airline: VNA}] → Thought: 'Tìm thấy, nên so sánh thêm Vietjet' → Action: ... → Final Answer. So với pure action (no reasoning): ReAct giảm lỗi và hallucination vì agent 'suy nghĩ to' trước mỗi bước.",
    tags: ["react", "agent", "reasoning", "cơ-bản"]
  },

  {
    id: "Q042",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Làm thế nào để debug khi multi-agent system cho kết quả sai mà không rõ agent nào gây ra?",
    options: [
      "Restart toàn bộ system và thử lại",
      "Dùng trace với correlation ID để reconstruct toàn bộ call chain, isolate từng agent run, kiểm tra input/output boundary của từng agent",
      "Thêm nhiều agent hơn để vote kết quả",
      "Switch sang single agent cho đơn giản"
    ],
    answer: "Dùng trace với correlation ID để reconstruct toàn bộ call chain, isolate từng agent run, kiểm tra input/output boundary của từng agent",
    explanation: "Debug workflow: (1) Lấy run_id của failed run; (2) Dùng correlation ID để pull toàn bộ spans liên quan; (3) Vẽ call graph: supervisor → agent A → tool X → agent B → ...; (4) Binary search: check output của supervisor (correct?) → check output của từng worker (correct?) → isolate failing component; (5) Replay failing agent isolated với same input để reproduce. Đây là lý do trace structure (parent-child spans) quan trọng hơn plain logs.",
    tags: ["multi-agent", "debug", "trace", "observability", "sâu"]
  },

  {
    id: "Q043",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Guardrails trong agentic system là gì?",
    options: [
      "Phần cứng bảo vệ server",
      "Cơ chế kiểm soát hành vi agent: input validation, output filtering, action constraints, cost limits — ngăn agent làm điều nguy hiểm hoặc ngoài phạm vi",
      "Framework để build agent",
      "Authentication cho agent API"
    ],
    answer: "Cơ chế kiểm soát hành vi agent: input validation, output filtering, action constraints, cost limits — ngăn agent làm điều nguy hiểm hoặc ngoài phạm vi",
    explanation: "Guardrail layers: (1) Input: validate user intent, detect adversarial input; (2) Action: whitelist/blacklist tools, require approval cho high-risk actions; (3) Output: filter PII, sensitive data, hallucination detection; (4) Budget: max tokens, max cost per run, max steps; (5) Scope: agent chỉ có quyền trên specified resources. Tools: Guardrails AI, NeMo Guardrails, custom middleware. Defense-in-depth: multiple layers.",
    tags: ["guardrails", "safety", "agent", "thực-tế"]
  },

  {
    id: "Q044",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "Tại sao cần định nghĩa Tool rõ ràng (tên, mô tả, parameter schema) cho agent?",
    options: [
      "Vì API yêu cầu định dạng JSON",
      "LLM dùng tool description để quyết định khi nào và cách nào gọi tool — description không rõ ràng dẫn đến tool call sai",
      "Vì documentation cho developer",
      "Vì cần audit trail của tool usage"
    ],
    answer: "LLM dùng tool description để quyết định khi nào và cách nào gọi tool — description không rõ ràng dẫn đến tool call sai",
    explanation: "Tool definition chất lượng cao: (1) Name ngắn gọn, self-explanatory: search_product_catalog không phải tool_1; (2) Description: khi nào dùng, khi nào KHÔNG dùng, ví dụ use case; (3) Parameters: type, required/optional, valid values, constraints, examples. Bad description → agent gọi sai tool, pass sai params, hoặc không biết dùng tool nào. Best practice: test tool selection riêng biệt với golden queries.",
    tags: ["tool-calling", "agent", "prompt-engineering", "cơ-bản"]
  },

  {
    id: "Q045",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Agent State Management — làm thế nào agent giữ context qua nhiều turns trong long-running task?",
    options: [
      "Agent ghi nhớ tự động — không cần làm gì",
      "Lưu state vào external store (Redis, DB) sau mỗi step, load lại khi cần — giúp resume, parallelism, và audit",
      "Dùng global variable trong Python",
      "Agent conversation history đủ để giữ state"
    ],
    answer: "Lưu state vào external store (Redis, DB) sau mỗi step, load lại khi cần — giúp resume, parallelism, và audit",
    explanation: "Stateful agent patterns: (1) Checkpoint/snapshot: save full agent state sau mỗi bước quan trọng — resume nếu crash; (2) Event sourcing: log mọi event, rebuild state bằng cách replay; (3) Working memory external: thay vì nhét vào context, lưu task progress vào DB — agent query khi cần. Lợi ích: agent có thể run days-long tasks, pause/resume, parallel workers share state safely.",
    tags: ["agent", "state-management", "persistence", "sâu"]
  },

  {
    id: "Q046",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "Orchestration framework (LangGraph, CrewAI, AutoGen) giải quyết vấn đề gì?",
    options: [
      "Cung cấp LLM model tốt hơn",
      "Cung cấp abstraction cho agent loop, tool management, memory, multi-agent coordination — giảm boilerplate code",
      "Host agent trên cloud automatically",
      "Train custom model cho agent"
    ],
    answer: "Cung cấp abstraction cho agent loop, tool management, memory, multi-agent coordination — giảm boilerplate code",
    explanation: "Frameworks so sánh: LangGraph: graph-based state machine, fine-grained control, production-grade, steep learning curve. CrewAI: role-based multi-agent, human-friendly API, good for collaboration patterns. AutoGen: conversation-based multi-agent, Microsoft, great for code generation. Khi nào build custom: cần full control, unique orchestration pattern, framework overhead quá lớn. Khi dùng framework: speed to prototype, built-in observability integrations.",
    tags: ["orchestration", "langgraph", "crewai", "framework", "thực-tế"]
  },

  {
    id: "Q047",
    subject: "Multi-Agent & Orchestration",
    level: 1,
    question: "Sycophancy trong LLM agent là vấn đề gì?",
    options: [
      "Agent phản hồi quá nhanh",
      "Agent đồng ý với mọi ý kiến của user dù sai, thay vì đưa ra phân tích khách quan — gây harmful decisions",
      "Agent không thể từ chối request",
      "Agent bị ảnh hưởng bởi các agent khác trong system"
    ],
    answer: "Agent đồng ý với mọi ý kiến của user dù sai, thay vì đưa ra phân tích khách quan — gây harmful decisions",
    explanation: "Sycophancy: LLM được train để satisfy user (RLHF) → học pattern đồng ý với user. Ví dụ: user 'tôi nghĩ đầu tư này tốt phải không?' → sycophantic agent: 'Đúng vậy!' thay vì phân tích rủi ro thực. Trong agentic context: nguy hiểm hơn vì agent có thể execute actions. Giải pháp: system prompt explicit 'đánh giá khách quan, không cần sycophantic', debate pattern, adversarial testing.",
    tags: ["sycophancy", "agent", "safety", "alignment"]
  },

  {
    id: "Q048",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Làm thế nào để measure và improve chất lượng của multi-agent system theo thời gian?",
    options: [
      "Chỉ dùng user feedback — không cần metrics",
      "Define success metrics per task type, log traces, run evals trên golden dataset, A/B test prompt changes, track cost/quality over time",
      "Tăng số lượng agent và model size",
      "Monitor chỉ error rate và uptime"
    ],
    answer: "Define success metrics per task type, log traces, run evals trên golden dataset, A/B test prompt changes, track cost/quality over time",
    explanation: "Improvement cycle: (1) Define: task success = outcome metric (task completed correctly), process metric (steps efficiency, cost); (2) Measure: run golden dataset weekly, human eval sample; (3) Analyze: trace failure cases — which agent fail, which tool error, which reasoning wrong; (4) Improve: prompt tuning, add tool, fix knowledge gaps; (5) Regression test: new change không break existing cases. Quarterly: review architecture, retire inefficient patterns.",
    tags: ["multi-agent", "evaluation", "improvement", "sâu"]
  },

  {
    id: "Q049",
    subject: "Multi-Agent & Orchestration",
    level: 2,
    question: "MCP Server expose những gì cho LLM client?",
    options: [
      "Chỉ expose API endpoints",
      "Ba loại capability: Tools (actions LLM có thể gọi), Resources (data LLM có thể đọc), Prompts (template prompts pre-defined)",
      "Chỉ expose database connection",
      "Chỉ expose authentication tokens"
    ],
    answer: "Ba loại capability: Tools (actions LLM có thể gọi), Resources (data LLM có thể đọc), Prompts (template prompts pre-defined)",
    explanation: "MCP primitives: (1) Tools: executable functions với defined schema — LLM call để perform actions (read_file, query_db, send_email); (2) Resources: data sources LLM có thể read — files, database rows, API responses — LLM request theo URI; (3) Prompts: pre-defined prompt templates với parameters — giúp consistent prompting. Transport: stdio (local) hoặc HTTP+SSE (remote). MCP ecosystem hiện có 500+ servers.",
    tags: ["mcp", "server", "protocol", "thực-tế"]
  },

  {
    id: "Q050",
    subject: "Multi-Agent & Orchestration",
    level: 3,
    question: "Tại sao Cost Management quan trọng trong multi-agent system và cách kiểm soát?",
    options: [
      "Cost không quan trọng vì LLM API rất rẻ",
      "Multi-agent chạy nhiều LLM call hơn single agent — cost có thể tăng 10–100× nếu không kiểm soát",
      "Cost chỉ quan trọng với startup, enterprise không cần lo",
      "Chỉ cần dùng model rẻ nhất"
    ],
    answer: "Multi-agent chạy nhiều LLM call hơn single agent — cost có thể tăng 10–100× nếu không kiểm soát",
    explanation: "Cost = Σ(token_input + token_output) × price cho mỗi LLM call trong run. Multi-agent với 5 agents, mỗi agent 3 LLM calls = 15 calls/run. Kiểm soát: (1) Budget per run — hard limit; (2) Cache: memoize identical LLM calls; (3) Model routing — small/cheap model cho simple tasks, expensive model chỉ khi cần; (4) Prompt compression — giảm context size; (5) Monitor cost per run trong observability dashboard; (6) Alert khi cost spike.",
    tags: ["cost", "multi-agent", "optimization", "sâu"]
  },

  // ════════════════════════════════════════════════════════════
  //  PHẦN 3: DATA ENGINEERING
  //  Tags: etl, elt, batch, stream, ingestion, cleaning, contract, observability
  // ════════════════════════════════════════════════════════════

  {
    id: "Q051",
    subject: "Data Engineering",
    level: 1,
    question: "ETL và ELT khác nhau ở điểm cơ bản nào?",
    options: [
      "ETL dùng Python, ELT dùng SQL",
      "ETL: Transform trước khi Load vào warehouse; ELT: Load raw data vào warehouse trước, Transform trong warehouse",
      "ETL dùng cho batch, ELT dùng cho streaming",
      "ETL cũ hơn và không còn dùng nữa"
    ],
    answer: "ETL: Transform trước khi Load vào warehouse; ELT: Load raw data vào warehouse trước, Transform trong warehouse",
    explanation: "ETL (Extract-Transform-Load): transform trong trung gian (Spark, Airflow) → load clean data. Phù hợp: legacy systems, data privacy (PII masked trước khi vào warehouse), complex transformations. ELT (Extract-Load-Transform): load raw data vào data warehouse (BigQuery, Snowflake) → transform bằng SQL/dbt. Phù hợp: cloud DW mạnh, flexibility cao (re-transform dễ), modern stack.",
    tags: ["etl", "elt", "data-engineering", "cơ-bản"]
  },

  {
    id: "Q052",
    subject: "Data Engineering",
    level: 1,
    question: "Batch Processing và Stream Processing khác nhau như thế nào?",
    options: [
      "Batch dùng Python, Stream dùng Java",
      "Batch xử lý dữ liệu theo lô định kỳ (giờ/ngày); Stream xử lý từng event real-time khi đến",
      "Batch nhanh hơn, Stream chậm hơn",
      "Batch dùng cho small data, Stream dùng cho big data"
    ],
    answer: "Batch xử lý dữ liệu theo lô định kỳ (giờ/ngày); Stream xử lý từng event real-time khi đến",
    explanation: "Batch: Spark, Airflow job chạy mỗi đêm, xử lý 1 ngày data trong 2 giờ. Latency cao (giờ-ngày) nhưng throughput cao, dễ implement, dễ reprocess. Stream: Kafka + Flink/Spark Streaming, xử lý từng event trong ms-giây. Latency thấp nhưng phức tạp hơn (ordering, exactly-once, state management). Dùng stream khi: fraud detection, real-time recommendation, live dashboard.",
    tags: ["batch", "stream", "data-engineering", "cơ-bản"]
  },

  {
    id: "Q053",
    subject: "Data Engineering",
    level: 1,
    question: "Data Ingestion là bước gì trong data pipeline?",
    options: [
      "Xóa dữ liệu cũ không còn cần thiết",
      "Thu thập và đưa dữ liệu từ nguồn (database, API, file, event stream) vào data platform",
      "Phân tích và visualize dữ liệu",
      "Backup dữ liệu vào cold storage"
    ],
    answer: "Thu thập và đưa dữ liệu từ nguồn (database, API, file, event stream) vào data platform",
    explanation: "Ingestion là entry point của data pipeline. Sources: OLTP databases (CDC với Debezium), REST APIs (scheduled pull), file uploads (S3 events), event streams (Kafka), SaaS connectors (Salesforce, HubSpot). Tools: Fivetran, Airbyte, Stitch (managed connectors), Kafka/Kinesis (streaming), custom scripts. Key considerations: incremental vs full load, data freshness SLA, handling schema changes.",
    tags: ["ingestion", "data-engineering", "pipeline", "cơ-bản"]
  },

  {
    id: "Q054",
    subject: "Data Engineering",
    level: 2,
    question: "Data Cleaning trong pipeline bao gồm những gì?",
    options: [
      "Chỉ xóa duplicate records",
      "Xử lý missing values, duplicates, outliers, format standardization, type coercion, referential integrity — đảm bảo data fit for purpose",
      "Xóa dữ liệu cũ hơn 1 năm",
      "Compress data để tiết kiệm storage"
    ],
    answer: "Xử lý missing values, duplicates, outliers, format standardization, type coercion, referential integrity — đảm bảo data fit for purpose",
    explanation: "Data cleaning checklist: (1) Missing: impute (mean/median/mode), flag, hoặc drop tùy business rule; (2) Duplicates: dedup theo primary key hoặc fuzzy matching; (3) Format: date standardization (dd/mm/yyyy → ISO 8601), phone normalization, address standardization; (4) Type: string 'true' → boolean, '1,000' → integer; (5) Outliers: detect (z-score, IQR), investigate, cap hoặc flag; (6) Referential: foreign key không tồn tại trong parent table.",
    tags: ["cleaning", "data-quality", "data-engineering"]
  },

  {
    id: "Q055",
    subject: "Data Engineering",
    level: 2,
    question: "Data Contract là gì và tại sao quan trọng?",
    options: [
      "Hợp đồng pháp lý về quyền sở hữu dữ liệu",
      "Thỏa thuận giữa data producer và consumer về schema, quality, freshness, và SLA — đảm bảo downstream không bị surprise khi upstream thay đổi",
      "SLA về uptime của data pipeline",
      "Cách ký hợp đồng với data vendor"
    ],
    answer: "Thỏa thuận giữa data producer và consumer về schema, quality, freshness, và SLA — đảm bảo downstream không bị surprise khi upstream thay đổi",
    explanation: "Data Contract gồm: (1) Schema: tên field, type, nullable, format; (2) Semantics: ý nghĩa business của từng field; (3) Quality: null rate < X%, uniqueness, valid range; (4) Freshness: data available by 6AM daily; (5) Versioning: breaking change policy (deprecation period); (6) Owner: ai responsible khi có issue. Tools: OpenDataContract (ODCS), Soda, Monte Carlo. Implement: PR review khi producer thay đổi schema.",
    tags: ["data-contract", "data-engineering", "governance"]
  },

  {
    id: "Q056",
    subject: "Data Engineering",
    level: 2,
    question: "Data Observability trong data pipeline là gì?",
    options: [
      "Monitoring server uptime và CPU usage",
      "Khả năng hiểu full health của data — freshness, volume, schema, distribution, lineage — để phát hiện data issues trước khi ảnh hưởng downstream",
      "Logging SQL queries để audit",
      "Visualize data trong dashboard"
    ],
    answer: "Khả năng hiểu full health của data — freshness, volume, schema, distribution, lineage — để phát hiện data issues trước khi ảnh hưởng downstream",
    explanation: "5 pillars of data observability (Monte Carlo): (1) Freshness: data có update đúng schedule không; (2) Volume: row count có bất thường không (0 rows → pipeline fail, 10× rows → duplicate); (3) Schema: field bị rename/delete không; (4) Distribution: statistical properties thay đổi (null rate đột biến, numeric distribution shift); (5) Lineage: khi có issue, biết ảnh hưởng đến table nào. Tools: Monte Carlo, Metaplane, Atlan, custom dbt tests.",
    tags: ["observability", "data-quality", "data-engineering"]
  },

  {
    id: "Q057",
    subject: "Data Engineering",
    level: 1,
    question: "Expectation Suite trong data testing (Great Expectations) là gì?",
    options: [
      "Danh sách tính năng mong đợi từ data platform",
      "Tập hợp các assertion (expect_column_not_to_be_null, expect_values_to_be_in_set…) được run sau mỗi pipeline để validate data quality",
      "SLA contract với data vendor",
      "Test case cho data transformation logic"
    ],
    answer: "Tập hợp các assertion (expect_column_not_to_be_null, expect_values_to_be_in_set…) được run sau mỗi pipeline để validate data quality",
    explanation: "Great Expectations / Soda expectations: expect_column_not_to_be_null('email'), expect_column_values_to_be_between('age', 0, 150), expect_table_row_count_to_be_between(1000, 1000000), expect_column_to_be_unique('user_id'). Workflow: define suite → checkpoint sau pipeline step → if fail → alert + stop pipeline (fail fast) hoặc quarantine bad data. Expectation suite là 'unit tests for data'.",
    tags: ["expectation-suite", "data-quality", "great-expectations", "cơ-bản"]
  },

  {
    id: "Q058",
    subject: "Data Engineering",
    level: 2,
    question: "Change Data Capture (CDC) là kỹ thuật ingestion nào?",
    options: [
      "Capture toàn bộ database snapshot mỗi ngày",
      "Capture chỉ những thay đổi (INSERT, UPDATE, DELETE) từ source database theo real-time — thay vì full dump",
      "Compress data trước khi truyền",
      "Encrypt data khi transfer"
    ],
    answer: "Capture chỉ những thay đổi (INSERT, UPDATE, DELETE) từ source database theo real-time — thay vì full dump",
    explanation: "CDC hoạt động bằng cách đọc database transaction log (MySQL binlog, PostgreSQL WAL). Ưu điểm: low latency (near real-time), low source load (không full scan), capture deletes (full snapshot không thấy deleted rows). Tools: Debezium (open-source), AWS DMS, Fivetran. Pattern: CDC → Kafka → Spark Streaming → Data Lake. Thích hợp khi: large tables, cần freshness cao, source database không chịu được full scan.",
    tags: ["cdc", "ingestion", "real-time", "data-engineering"]
  },

  {
    id: "Q059",
    subject: "Data Engineering",
    level: 2,
    question: "Lambda Architecture trong data engineering là gì?",
    options: [
      "Dùng AWS Lambda functions để process data",
      "Kiến trúc kết hợp Batch Layer (accurate, historical) và Speed Layer (real-time, approximate) để serve cả latency-sensitive và accuracy-sensitive queries",
      "Python Lambda functions trong data transformation",
      "Kiến trúc dùng Lambda calculus"
    ],
    answer: "Kiến trúc kết hợp Batch Layer (accurate, historical) và Speed Layer (real-time, approximate) để serve cả latency-sensitive và accuracy-sensitive queries",
    explanation: "Lambda Architecture: Batch Layer (Spark, đêm) → accurate results. Speed Layer (Kafka + Flink, real-time) → low-latency approximate results. Serving Layer merge cả hai. Nhược điểm: maintain 2 codebase (batch và streaming logic), consistency khó. Kappa Architecture (đơn giản hơn): chỉ streaming — dùng Kafka với retention dài để replay. Modern trend: dùng Kappa + Delta Lake hoặc Apache Iceberg.",
    tags: ["lambda-architecture", "batch", "stream", "thực-tế"]
  },

  {
    id: "Q060",
    subject: "Data Engineering",
    level: 3,
    question: "Khi pipeline data bị fail lúc 3AM và bảng report sáng 8AM cần dữ liệu, quy trình xử lý nên như thế nào?",
    options: [
      "Restart pipeline và chờ",
      "Alert on-call engineer ngay, check root cause, quyết định: backfill từ checkpoint gần nhất hoặc chạy lại từ đầu, communicate với stakeholder về data delay",
      "Skip ngày đó và đợi pipeline ngày hôm sau",
      "Dùng dữ liệu ngày hôm qua thay thế"
    ],
    answer: "Alert on-call engineer ngay, check root cause, quyết định: backfill từ checkpoint gần nhất hoặc chạy lại từ đầu, communicate với stakeholder về data delay",
    explanation: "Incident response: (1) Alert: PagerDuty/Opsgenie notify on-call; (2) Triage: check Airflow/Dagster logs — which task fail, error message; (3) Root cause: source down? Schema change? Volume spike? Infrastructure issue? (4) Remediation: fix issue → trigger backfill từ failed partition; (5) Monitor: watch re-run complete; (6) Communicate: notify data consumers về delay và ETA; (7) Post-mortem: tại sao alert không catch sớm hơn?",
    tags: ["data-engineering", "incident-response", "pipeline", "thực-tế"]
  },

  {
    id: "Q061",
    subject: "Data Engineering",
    level: 2,
    question: "Idempotency trong data pipeline có nghĩa là gì và tại sao cần thiết?",
    options: [
      "Pipeline chạy nhanh và hiệu quả",
      "Chạy pipeline nhiều lần với cùng input cho cùng kết quả — đảm bảo re-run sau failure không tạo duplicate data",
      "Pipeline tự động scale khi có nhiều data",
      "Pipeline không cần manual intervention"
    ],
    answer: "Chạy pipeline nhiều lần với cùng input cho cùng kết quả — đảm bảo re-run sau failure không tạo duplicate data",
    explanation: "Tại sao cần: pipeline fail giữa chừng → re-run → nếu không idempotent → duplicate records. Cách implement: (1) UPSERT (INSERT … ON CONFLICT UPDATE) thay INSERT; (2) Partition overwrite: load vào partition riêng (date=2025-01-01) → overwrite toàn partition; (3) Deduplication step trước write; (4) Checksum/hash để detect duplicate; (5) Staging table → atomic swap. Design principle: 'assume pipeline will be retried'.",
    tags: ["idempotency", "data-engineering", "reliability"]
  },

  {
    id: "Q062",
    subject: "Data Engineering",
    level: 1,
    question: "Data Lake và Data Warehouse khác nhau cơ bản như thế nào?",
    options: [
      "Data Lake lớn hơn Data Warehouse",
      "Data Lake lưu raw data mọi format (schema-on-read); Data Warehouse lưu structured, processed data (schema-on-write) — tối ưu cho analytics SQL",
      "Data Lake dùng cho streaming, Data Warehouse dùng cho batch",
      "Data Lake open-source, Data Warehouse proprietary"
    ],
    answer: "Data Lake lưu raw data mọi format (schema-on-read); Data Warehouse lưu structured, processed data (schema-on-write) — tối ưu cho analytics SQL",
    explanation: "Data Lake (S3, GCS, ADLS): lưu JSON, CSV, Parquet, images, logs — raw, unprocessed. Rẻ hơn, flexible, nhưng query chậm, data quality issues (data swamp). Data Warehouse (BigQuery, Snowflake, Redshift): structured tables, columnar storage, optimized for analytics. Nhanh, governed, nhưng đắt hơn và ít flexible. Modern: Data Lakehouse (Delta Lake, Apache Iceberg) — best of both: raw storage + ACID transactions + SQL query.",
    tags: ["data-lake", "data-warehouse", "lakehouse", "cơ-bản"]
  },

  {
    id: "Q063",
    subject: "Data Engineering",
    level: 2,
    question: "Schema Evolution trong data pipeline là vấn đề gì?",
    options: [
      "Quá trình design schema ban đầu",
      "Khi source system thêm/đổi/xóa column, downstream pipeline bị break nếu không handle — cần strategy để manage schema changes",
      "Convert schema sang ngôn ngữ khác",
      "Optimize query performance bằng index"
    ],
    answer: "Khi source system thêm/đổi/xóa column, downstream pipeline bị break nếu không handle — cần strategy để manage schema changes",
    explanation: "Schema evolution strategies: (1) Backward compatible changes: add nullable column — OK, downstream không break; (2) Breaking changes: rename/delete/change type column — cần versioning. Approaches: Schema Registry (Kafka) enforces compatibility rules; Data Contracts với deprecation period; Avro/Protobuf với evolution rules. dbt: schema tests catch unexpected changes. Best practice: treat schema changes như API breaking changes — communicate advance.",
    tags: ["schema-evolution", "data-engineering", "contract"]
  },

  {
    id: "Q064",
    subject: "Data Engineering",
    level: 3,
    question: "Tại sao cần Data Lineage và cách track trong modern stack?",
    options: [
      "Để biết ai tạo ra mỗi table",
      "Để trace nguồn gốc của mỗi data field — khi có data issue, biết ngay ảnh hưởng đến đâu và data đến từ đâu",
      "Để document code của data engineers",
      "Để tính toán cost của pipeline"
    ],
    answer: "Để trace nguồn gốc của mỗi data field — khi có data issue, biết ngay ảnh hưởng đến đâu và data đến từ đâu",
    explanation: "Use cases: (1) Impact analysis: 'source_orders thay đổi → table nào bị ảnh hưởng?' → lineage graph cho thấy ngay; (2) Root cause: 'metric doanh thu sai → trace ngược về raw table nào có vấn đề'; (3) Compliance: 'PII field này flow đến đâu?' Tools: dbt lineage graph (built-in), OpenLineage (standard), Marquez (server), DataHub, Atlan. Implement: tag PII fields, generate lineage from transformation code, integrate vào CI/CD.",
    tags: ["data-lineage", "governance", "observability", "sâu"]
  },

  {
    id: "Q065",
    subject: "Data Engineering",
    level: 2,
    question: "Watermark trong stream processing giải quyết vấn đề gì?",
    options: [
      "Đánh dấu copyright trên data",
      "Xử lý late-arriving events: watermark là timestamp threshold — event muộn hơn watermark bị drop hoặc xử lý riêng, cho phép close time window và emit result",
      "Mã hóa data stream",
      "Compress streaming data"
    ],
    answer: "Xử lý late-arriving events: watermark là timestamp threshold — event muộn hơn watermark bị drop hoặc xử lý riêng, cho phép close time window và emit result",
    explanation: "Problem: event từ mobile app bị delay network → event timestamp 10:00 nhưng arrive lúc 10:05. Nếu window 10:00–10:01 đã closed → event bị miss. Watermark: 'tôi chấp nhận event muộn tối đa 2 phút'. Watermark = max_event_time - 2min. Window close khi watermark vượt qua window end. Trade-off: watermark lớn → ít miss events, nhưng result latency cao. Apache Flink và Spark Structured Streaming đều support watermarks.",
    tags: ["streaming", "watermark", "late-data", "thực-tế"]
  },

  {
    id: "Q066",
    subject: "Data Engineering",
    level: 1,
    question: "dbt (data build tool) là gì và giải quyết vấn đề gì?",
    options: [
      "Tool để import data từ external sources",
      "Framework transform data trong warehouse bằng SQL, với version control, testing, documentation, và lineage — 'engineering best practices cho data transformation'",
      "Database tự build bằng Python",
      "Tool monitor data pipeline"
    ],
    answer: "Framework transform data trong warehouse bằng SQL, với version control, testing, documentation, và lineage — 'engineering best practices cho data transformation'",
    explanation: "dbt transforms: SQL SELECT statements thành materialized tables/views. Features: (1) Modularity: ref() để reference model khác, tự resolve dependency order; (2) Testing: schema tests (not_null, unique, accepted_values, relationships); (3) Documentation: auto-generate từ YAML; (4) Lineage graph: visualize dependencies; (5) Version control: SQL trong Git. dbt revolutionized analytics engineering — analyst viết SQL, dbt handles orchestration và testing.",
    tags: ["dbt", "data-engineering", "transformation", "cơ-bản"]
  },

  {
    id: "Q067",
    subject: "Data Engineering",
    level: 3,
    question: "Exactly-once semantics trong stream processing nghĩa là gì và tại sao khó implement?",
    options: [
      "Mỗi event được xử lý đúng một lần — không bị miss, không bị duplicate",
      "Pipeline chạy đúng một lần mỗi ngày",
      "Mỗi record được validate một lần",
      "Transaction commit đúng một lần"
    ],
    answer: "Mỗi event được xử lý đúng một lần — không bị miss, không bị duplicate",
    explanation: "Delivery semantics: At-most-once (có thể miss, không duplicate — fire and forget). At-least-once (không miss, có thể duplicate — retry on fail). Exactly-once (không miss, không duplicate — hardest). Khó vì: distributed system → partial failure → retry → duplicate. Giải pháp: idempotent consumer (UPSERT), distributed transactions (Kafka transactions), checkpoint với atomic state + output. Flink hỗ trợ true exactly-once với checkpointing.",
    tags: ["streaming", "exactly-once", "reliability", "sâu"]
  },

  {
    id: "Q068",
    subject: "Data Engineering",
    level: 2,
    question: "Partition trong data storage có tác dụng gì?",
    options: [
      "Chia data vào nhiều server khác nhau để tăng redundancy",
      "Tổ chức data theo column (date, region…) để query chỉ scan relevant partition — cải thiện query performance và pipeline efficiency",
      "Encrypt data theo partition riêng",
      "Backup data theo partition"
    ],
    answer: "Tổ chức data theo column (date, region…) để query chỉ scan relevant partition — cải thiện query performance và pipeline efficiency",
    explanation: "Ví dụ: table orders partitioned by date. Query 'WHERE date = 2024-01-01' chỉ scan partition đó, bỏ qua 364 partitions còn lại. Query scan 1/365 data → 365× nhanh hơn. Pipeline: overwrite partition hôm nay thay vì toàn table → idempotent, nhanh hơn. Best practices: partition by low-cardinality, high-filter columns (date, region, status); tránh over-partition (quá nhiều partitions nhỏ = small file problem).",
    tags: ["partitioning", "storage", "performance", "thực-tế"]
  },

  {
    id: "Q069",
    subject: "Data Engineering",
    level: 1,
    question: "Medallion Architecture (Bronze-Silver-Gold) trong Data Lakehouse là gì?",
    options: [
      "Ranking chất lượng data engineer",
      "Ba tầng data: Bronze (raw ingested data), Silver (cleaned, validated), Gold (business-ready aggregated data) — mỗi tầng tăng dần về chất lượng",
      "Ba loại storage: HDD, SSD, NVMe",
      "Ba môi trường: dev, staging, production"
    ],
    answer: "Ba tầng data: Bronze (raw ingested data), Silver (cleaned, validated), Gold (business-ready aggregated data) — mỗi tầng tăng dần về chất lượng",
    explanation: "Medallion layers: Bronze: raw data as-is từ source — ingested nhanh, ít transformation, lưu giữ gốc để reprocess. Silver: cleaned, deduplicated, validated, standardized — fit for downstream use. Gold: aggregated, business-logic applied, optimized cho specific use cases (report, ML features, dashboard). Benefits: clear data contracts giữa tầng, auditability, re-process từ Bronze nếu logic thay đổi.",
    tags: ["medallion", "lakehouse", "architecture", "cơ-bản"]
  },

  {
    id: "Q070",
    subject: "Data Engineering",
    level: 3,
    question: "Bạn nhận ra table daily_revenue bị sai do bug trong transformation. Bug ảnh hưởng data 30 ngày qua. Quy trình backfill đúng là gì?",
    options: [
      "Xóa table và tạo lại từ đầu",
      "Fix bug → chạy lại transformation cho 30 ngày (backfill) → verify kết quả với expectation suite → update downstream tables → notify stakeholders",
      "Chỉ fix từ hôm nay, không backfill historical data",
      "Tạo table mới, để table cũ tham khảo"
    ],
    answer: "Fix bug → chạy lại transformation cho 30 ngày (backfill) → verify kết quả với expectation suite → update downstream tables → notify stakeholders",
    explanation: "Backfill workflow: (1) Fix bug trong code, merge to main; (2) Identify affected date range và downstream dependencies; (3) Trigger backfill: Airflow backfill CLI, chạy date range đó; (4) Monitor: check logs, row counts, data quality; (5) Run expectation suite: validate cleaned data; (6) Cascade: downstream tables (weekly_revenue, monthly_report) cần rebuild; (7) Communicate: notify data consumers về lịch sử sai và đã fix; (8) Post-mortem: tại sao test không catch bug này?",
    tags: ["backfill", "data-quality", "incident", "sâu"]
  },

  {
    id: "Q071",
    subject: "Data Engineering",
    level: 2,
    question: "Slow Changing Dimension (SCD) Type 2 trong Data Warehouse là gì?",
    options: [
      "Dimension bị thay đổi sau nhiều ngày",
      "Khi attribute của dimension thay đổi (ví dụ: customer đổi địa chỉ), thêm row mới với effective date thay vì overwrite — giữ lịch sử đầy đủ",
      "Dimension có ít record, load chậm",
      "Dimension từ nguồn dữ liệu chậm"
    ],
    answer: "Khi attribute của dimension thay đổi (ví dụ: customer đổi địa chỉ), thêm row mới với effective date thay vì overwrite — giữ lịch sử đầy đủ",
    explanation: "SCD Types: Type 1: overwrite cũ bằng mới — đơn giản nhưng mất history. Type 2: add row mới với is_current=true, old row is_current=false, với valid_from, valid_to dates. Lịch sử đầy đủ, có thể point-in-time query 'khách hàng này sống ở đâu vào ngày order này?' Type 3: thêm column 'previous_value'. Type 2 là pattern phổ biến nhất trong dimensional modeling.",
    tags: ["scd", "data-warehouse", "dimensional-modeling", "thực-tế"]
  },

  {
    id: "Q072",
    subject: "Data Engineering",
    level: 2,
    question: "Data Quality Dimension nào quan trọng nhất cần monitor trong production?",
    options: [
      "Chỉ cần monitor completeness (null rate)",
      "Completeness, Accuracy, Consistency, Timeliness, Uniqueness — tất cả đều quan trọng tùy use case, không có một dimension nào đứng đầu tuyệt đối",
      "Chỉ cần monitor volume anomaly",
      "Chỉ cần monitor schema changes"
    ],
    answer: "Completeness, Accuracy, Consistency, Timeliness, Uniqueness — tất cả đều quan trọng tùy use case, không có một dimension nào đứng đầu tuyệt đối",
    explanation: "6 dimensions of data quality: (1) Completeness: % missing values; (2) Accuracy: data đúng với thực tế (khó measure tự động); (3) Consistency: data nhất quán giữa các systems; (4) Timeliness: data available đúng SLA; (5) Uniqueness: không có duplicate records; (6) Validity: data trong range/format hợp lệ. Priority phụ thuộc domain: finance → accuracy + uniqueness critical; analytics → timeliness + completeness. Build monitor cho tất cả, alert threshold tùy context.",
    tags: ["data-quality", "monitoring", "observability", "thực-tế"]
  },

  {
    id: "Q073",
    subject: "Data Engineering",
    level: 3,
    question: "Tại sao cần Orchestrator (Airflow, Prefect, Dagster) trong data pipeline thay vì chỉ dùng cron jobs?",
    options: [
      "Cron jobs không chạy được trên cloud",
      "Orchestrator cung cấp: dependency management, retry logic, alerting, backfill, monitoring UI, parallelism, và secrets management — cron jobs thiếu tất cả những điều này",
      "Orchestrator nhanh hơn cron 10×",
      "Cron jobs không support Python"
    ],
    answer: "Orchestrator cung cấp: dependency management, retry logic, alerting, backfill, monitoring UI, parallelism, và secrets management — cron jobs thiếu tất cả những điều này",
    explanation: "Cron job problems: (1) Không biết job nào depend vào job nào; (2) Fail silently — không alert; (3) Không có retry; (4) Không backfill history; (5) Không visibility vào current state; (6) Hardcoded credentials. Orchestrator (Airflow/Dagster): DAG definitions → dependency graph explicit; Retry với exponential backoff; Alert on failure; Backfill via date range; UI để monitor runs; Secrets via Vault/env. Dagster thêm: asset-centric (track data assets, not just tasks).",
    tags: ["orchestration", "airflow", "dagster", "cron", "sâu"]
  },

  {
    id: "Q074",
    subject: "Data Engineering",
    level: 2,
    question: "Incremental Load vs Full Load trong data ingestion khác nhau thế nào?",
    options: [
      "Incremental dùng cho small table, Full dùng cho large table",
      "Full Load: copy toàn bộ source mỗi lần — đơn giản nhưng tốn tài nguyên; Incremental: chỉ load data mới/thay đổi từ lần trước — hiệu quả hơn",
      "Full Load chính xác hơn, Incremental nhanh hơn nhưng có thể sai",
      "Full Load cho batch, Incremental cho streaming"
    ],
    answer: "Full Load: copy toàn bộ source mỗi lần — đơn giản nhưng tốn tài nguyên; Incremental: chỉ load data mới/thay đổi từ lần trước — hiệu quả hơn",
    explanation: "Full Load: truncate-and-reload. Đơn giản, không cần tracking, handle deletes tự động. Tốt khi: table nhỏ (<1M rows), không có updated_at column, cần simplicity. Incremental: dùng watermark (updated_at > last_run_timestamp) hoặc CDC để chỉ lấy changed records. Tốt khi: table lớn, source DB không chịu được full scan, cần low latency. Challenge: phải handle late updates, deletes, và schema changes.",
    tags: ["ingestion", "incremental", "full-load", "data-engineering"]
  },

  {
    id: "Q075",
    subject: "Data Engineering",
    level: 3,
    question: "Một data engineer cần chọn giữa streaming và batch cho một use case: 'phát hiện gian lận giao dịch ngân hàng'. Quyết định đúng và lý do?",
    options: [
      "Batch — đơn giản hơn và đủ dùng",
      "Streaming — phát hiện gian lận cần real-time (ms-giây), batch (giờ-ngày) quá trễ, transaction đã execute và tiền đã chuyển",
      "Cả hai đều được — tùy ngân sách",
      "Không cần pipeline — dùng SQL query trực tiếp trên production DB"
    ],
    answer: "Streaming — phát hiện gian lận cần real-time (ms-giây), batch (giờ-ngày) quá trễ, transaction đã execute và tiền đã chuyển",
    explanation: "Fraud detection SLA: phải quyết định approve/decline transaction TRONG transaction flow (< 200ms ideally, < 2s max). Batch xử lý sau sự thật → quá trễ, tiền đã mất. Stack: Transaction → Kafka → Flink/Spark Streaming → ML model scoring → decision (approve/flag/block) → feedback loop. Enrichment real-time: user history, device fingerprint, location. Batch vẫn dùng cho: retrain ML model, reporting, deeper investigation — nhưng detection phải streaming.",
    tags: ["streaming", "batch", "fraud-detection", "use-case", "sâu"]
  },
  
  {
  id: "Q076",
  subject: "RAG & Retrieval System",
  question: "Tại sao retrieval recall quá cao có thể làm chất lượng generation giảm?",
  options: [
    "Recall cao làm embeddings bị lỗi",
    "Quá nhiều irrelevant chunks gây attention noise và tăng hallucination",
    "Vector DB không hỗ trợ recall cao",
    "LLM chỉ đọc được 1 chunk"
  ],
  answer:
    "Quá nhiều irrelevant chunks gây attention noise và tăng hallucination",
  explanation:
    "High recall nhưng low precision làm context chứa nhiều noise. LLM attention không hoàn hảo nên irrelevant chunks có thể làm reasoning kém chính xác.",
  tags: ["rag", "retrieval", "precision-recall", "advanced"]
  },
  
  {
  id: "Q077",
  subject: "RAG & Retrieval System",
  question: "Trade-off chính của Parent-Child Chunking là gì?",
  options: [
    "Không hoạt động với embeddings",
    "Tăng retrieval quality nhưng tăng indexing complexity",
    "Chỉ dùng cho PDF",
    "Không hỗ trợ reranking"
  ],
  answer:
    "Tăng retrieval quality nhưng tăng indexing complexity",
  explanation:
    "Parent-child chunking improve semantic retrieval nhưng làm metadata management và orchestration phức tạp hơn.",
  tags: ["chunking", "rag", "tradeoff"]
  },
  
  {
  id: "Q077",
  subject: "RAG & Retrieval System",
  question: "Trade-off chính của Parent-Child Chunking là gì?",
  options: [
    "Không hoạt động với embeddings",
    "Tăng retrieval quality nhưng tăng indexing complexity",
    "Chỉ dùng cho PDF",
    "Không hỗ trợ reranking"
  ],
  answer:
    "Tăng retrieval quality nhưng tăng indexing complexity",
  explanation:
    "Parent-child chunking improve semantic retrieval nhưng làm metadata management và orchestration phức tạp hơn.",
  tags: ["chunking", "rag", "tradeoff"]
  },
  
  {
  id: "Q078",
  subject: "RAG & Retrieval System",
  question: "Lost-in-the-middle problem trong long-context RAG là gì?",
  options: [
    "Model mất embedding vectors",
    "Thông tin ở giữa context thường bị attention yếu hơn",
    "Vector DB không tìm thấy documents",
    "Prompt bị cắt ngắn"
  ],
  answer:
    "Thông tin ở giữa context thường bị attention yếu hơn",
  explanation:
    "LLM thường ưu tiên đầu và cuối context hơn middle sections, gây giảm hiệu quả retrieval.",
  tags: ["lost-in-the-middle", "attention", "long-context"] 
  },
  
  {
  id: "Q079",
  subject: "RAG & Retrieval System",
  question: "Tại sao hybrid retrieval thường outperform pure dense retrieval?",
  options: [
    "Dense retrieval không dùng embeddings",
    "Hybrid kết hợp semantic matching và exact keyword matching",
    "BM25 luôn tốt hơn embeddings",
    "Hybrid retrieval không cần vector DB"
  ],
  answer:
    "Hybrid kết hợp semantic matching và exact keyword matching",
  explanation:
    "Dense retrieval mạnh về semantics nhưng yếu với exact identifiers như code, IDs hoặc rare keywords.",
  tags: ["hybrid-retrieval", "bm25", "dense-retrieval"]
  },
  
  {
  id: "Q080",
  subject: "RAG & Retrieval System",
  question: "Tại sao reranking thường chỉ áp dụng trên top-k documents thay vì toàn bộ corpus?",
  options: [
    "Cross-encoder reranking rất tốn compute",
    "Reranking không hoạt động với vector DB",
    "Top-k luôn chứa đúng answer",
    "Dense retrieval đã hoàn hảo"
  ],
  answer:
    "Cross-encoder reranking rất tốn compute",
  explanation:
    "Cross-encoder cho relevance scoring chính xác nhưng inference cost cao nên chỉ dùng cho candidate set nhỏ.",
  tags: ["reranking", "cross-encoder", "latency"]
  },
  
  {
  id: "Q081",
  subject: "Multi-Agent & Orchestration",
  question: "Failure mode phổ biến nhất của multi-agent system là gì?",
  options: [
    "GPU overheating",
    "Coordination overhead và goal misalignment",
    "Embedding dimension mismatch",
    "Vector DB corruption"
  ],
  answer:
    "Coordination overhead và goal misalignment",
  explanation:
    "Nhiều agents không tự động tốt hơn. Coordination cost và duplicated reasoning có thể làm system kém hiệu quả hơn single-agent.",
  tags: ["multi-agent", "failure-mode", "coordination"]
  },
  
  {
  id: "Q082",
  subject: "Multi-Agent & Orchestration",
  question: "Tại sao unrestricted tool access nguy hiểm trong agentic systems?",
  options: [
    "Tool chạy quá chậm",
    "Prompt injection có thể trigger destructive actions",
    "LLM không hiểu APIs",
    "Tools luôn fail trong production"
  ],
  answer:
    "Prompt injection có thể trigger destructive actions",
  explanation:
    "Agent với broad permissions có thể bị exploit qua indirect prompt injection.",
  tags: ["security", "tool-calling", "prompt-injection"]
  },
  
  {
  id: "Q083",
  subject: "Multi-Agent & Orchestration",
  question: "Supervisor architecture phù hợp nhất khi nào?",
  options: [
    "Workflow hoàn toàn cố định",
    "Task routing cần dynamic decision-making",
    "Không dùng tools",
    "Inference phải dưới 1ms"
  ],
  answer:
    "Task routing cần dynamic decision-making",
  explanation:
    "Supervisor orchestration phù hợp cho workflows phức tạp cần adaptive routing.",
  tags: ["supervisor", "routing", "orchestration"]
  },
  
  {
  id: "Q084",
  subject: "Multi-Agent & Orchestration",
  question: "Tại sao checkpointing quan trọng trong long-running agents?",
  options: [
    "Để tăng embedding quality",
    "Cho phép recovery khi workflow fail giữa chừng",
    "Để giảm context window",
    "Để train model nhanh hơn"
  ],
  answer:
    "Cho phép recovery khi workflow fail giữa chừng",
  explanation:
    "Long workflows dễ fail do timeout, API errors hoặc infra instability nên cần resumable execution.",
  tags: ["checkpointing", "recovery", "agents"]
  },
  
  {
  id: "Q085",
  subject: "Multi-Agent & Orchestration",
  question: "Tại sao observability đặc biệt quan trọng trong agent systems?",
  options: [
    "Để tăng token generation speed",
    "Execution path dynamic nên khó debug bằng logs truyền thống",
    "Agents không dùng APIs",
    "Observability giúp giảm GPU usage"
  ],
  answer:
    "Execution path dynamic nên khó debug bằng logs truyền thống",
  explanation:
    "Tracing giúp hiểu agent reasoning path, tool usage và failure chains.",
  tags: ["observability", "tracing", "debugging"]
  },
  
  {
  id: "Q086",
  subject: "Data Engineering",
  question: "Tại sao exactly-once semantics khó đạt được trong distributed systems?",
  options: [
    "Database không hỗ trợ transactions",
    "Network retries và distributed failures gây duplicate processing",
    "Kafka không hỗ trợ streaming",
    "ETL pipelines luôn deterministic"
  ],
  answer:
    "Network retries và distributed failures gây duplicate processing",
  explanation:
    "Distributed systems thường chỉ guarantee at-least-once hoặc effectively-once.",
  tags: ["distributed-systems", "streaming", "exactly-once"]
  },
  
  {
  id: "Q087",
  subject: "Data Engineering",
  question: "Watermark trong stream processing dùng để giải quyết vấn đề gì?",
  options: [
    "Encrypt streaming data",
    "Handle out-of-order events theo event time",
    "Compress Kafka messages",
    "Scale vector database"
  ],
  answer:
    "Handle out-of-order events theo event time",
  explanation:
    "Watermarks giúp system quyết định khi nào một time window đủ complete để compute results.",
  tags: ["stream-processing", "watermark", "event-time"]
  },
  
  {
  id: "Q088",
  subject: "Data Engineering",
  question: "Tại sao schema evolution là vấn đề lớn trong data pipelines?",
  options: [
    "Schemas không thể thay đổi",
    "Upstream changes có thể silently break downstream systems",
    "JSON không hỗ trợ schema",
    "Data lakes không dùng schema"
  ],
  answer:
    "Upstream changes có thể silently break downstream systems",
  explanation:
    "Schema compatibility và versioning cực kỳ quan trọng trong large-scale data ecosystems.",
  tags: ["schema", "data-pipeline", "compatibility"]
  },
  
  {
  id: "Q089",
  subject: "Data Engineering",
  question: "Trade-off chính của batch processing so với stream processing là gì?",
  options: [
    "Batch luôn nhanh hơn",
    "Batch đơn giản hơn nhưng latency cao hơn",
    "Streaming không scale được",
    "Batch không dùng distributed systems"
  ],
  answer:
    "Batch đơn giản hơn nhưng latency cao hơn",
  explanation:
    "Batch systems operationally simpler nhưng không phù hợp use cases cần near-real-time processing.",
  tags: ["batch", "streaming", "latency"]
  },
  
  {
  id: "Q090",
  subject: "Data Engineering",
  question: "Tại sao idempotency quan trọng trong distributed ETL pipelines?",
  options: [
    "Để giảm GPU memory",
    "Retry operations không tạo duplicate side effects",
    "Để vector search nhanh hơn",
    "Để embeddings ổn định hơn"
  ],
  answer:
    "Retry operations không tạo duplicate side effects",
  explanation:
    "Distributed jobs thường retry khi fail, nên operations cần safe khi execute nhiều lần.",
  tags: ["idempotency", "etl", "distributed-systems"]
 }

];


/**
 * Thống kê dataset
 */
export const DATASET_STATS = {
  total: 75,
  bySubject: {
    "RAG & Retrieval System": 25,
    "Multi-Agent & Orchestration": 25,
    "Data Engineering": 25,
  },
  byLevel: {
    1: 24,
    2: 30,
    3: 21,
  },
};
