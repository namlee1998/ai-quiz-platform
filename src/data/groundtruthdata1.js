/**
 * ============================================================
 *  CON ĐƯỜNG BÁ CHỦ — GROUNDTRUTH DATA
 *  Version: 2.0
 *  Tổng câu: 75
 *  Phần 1: LLM & Cách Hoạt Động        (Q001–Q025)
 *  Phần 2: Building AI Product          (Q026–Q050)
 *  Phần 3: Hệ Thống AI & Agent         (Q051–Q075)
 * ============================================================
 */

export const QUESTIONS = [

  // ════════════════════════════════════════════════════════════
  //  PHẦN 1: LLM & CÁCH HOẠT ĐỘNG
  //  Tags: llm, transformer, token, attention, api-cost
  // ════════════════════════════════════════════════════════════

  {
    id: "Q001",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "LLM (Large Language Model) hoạt động theo nguyên lý cơ bản nào?",
    options: [
      "Tra cứu câu trả lời từ cơ sở dữ liệu có sẵn",
      "Dự đoán token tiếp theo dựa trên các token đã có",
      "Tìm kiếm trên internet và tổng hợp thông tin",
      "Sao chép văn bản từ tập dữ liệu huấn luyện"
    ],
    answer: "Dự đoán token tiếp theo dựa trên các token đã có",
    explanation: "LLM hoạt động theo cơ chế 'predict next token' — mô hình học phân phối xác suất của token tiếp theo dựa trên toàn bộ ngữ cảnh đứng trước. Đây là nền tảng của kiến trúc autoregressive như GPT.",
    tags: ["llm", "next-token", "cơ-bản"]
  },

  {
    id: "Q002",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "Token trong ngữ cảnh LLM là gì?",
    options: [
      "Một từ hoàn chỉnh trong tiếng Anh",
      "Một ký tự đơn lẻ",
      "Đơn vị văn bản cơ bản — có thể là từ, một phần từ, hoặc ký tự đặc biệt",
      "Một câu hoàn chỉnh"
    ],
    answer: "Đơn vị văn bản cơ bản — có thể là từ, một phần từ, hoặc ký tự đặc biệt",
    explanation: "Token là đơn vị xử lý cơ bản của LLM. Tokenizer chia văn bản thành các mảnh (subword units). Ví dụ: 'unhappy' có thể thành ['un', 'happy']. Trung bình 1 token ≈ 0.75 từ tiếng Anh, tiếng Việt thường tốn nhiều token hơn.",
    tags: ["token", "tokenizer", "cơ-bản"]
  },

  {
    id: "Q003",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "Context window của LLM là gì?",
    options: [
      "Kích thước màn hình hiển thị giao diện chat",
      "Số lượng người dùng có thể dùng đồng thời",
      "Lượng token tối đa mà mô hình có thể 'nhìn thấy' trong một lần xử lý",
      "Dung lượng bộ nhớ RAM của server"
    ],
    answer: "Lượng token tối đa mà mô hình có thể 'nhìn thấy' trong một lần xử lý",
    explanation: "Context window (cửa sổ ngữ cảnh) giới hạn tổng số token đầu vào + đầu ra trong một lần gọi API. Vượt quá giới hạn này, mô hình sẽ 'quên' các thông tin cũ nhất. Ví dụ: Claude có context window lên đến 200K token.",
    tags: ["context-window", "cơ-bản"]
  },

  {
    id: "Q004",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "Tham số Temperature trong LLM kiểm soát điều gì?",
    options: [
      "Tốc độ xử lý của mô hình",
      "Mức độ ngẫu nhiên / sáng tạo trong câu trả lời",
      "Số lượng token tối đa được sinh ra",
      "Ngôn ngữ đầu ra của mô hình"
    ],
    answer: "Mức độ ngẫu nhiên / sáng tạo trong câu trả lời",
    explanation: "Temperature = 0 cho kết quả deterministic (luôn chọn token xác suất cao nhất). Temperature cao (0.7–1.0) làm phân phối xác suất 'phẳng' hơn, tăng đa dạng nhưng giảm độ chính xác. Dùng thấp cho task cần chính xác, cao cho sáng tạo.",
    tags: ["temperature", "hyperparameter", "cơ-bản"]
  },

  {
    id: "Q005",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "Kiến trúc Transformer được giới thiệu lần đầu trong bài báo nào?",
    options: [
      "ImageNet Classification with Deep CNNs (2012)",
      "Attention Is All You Need (2017)",
      "BERT: Pre-training of Deep Bidirectional Transformers (2018)",
      "GPT-3: Language Models are Few-Shot Learners (2020)"
    ],
    answer: "Attention Is All You Need (2017)",
    explanation: "Bài báo 'Attention Is All You Need' (Vaswani et al., 2017) của Google Brain giới thiệu kiến trúc Transformer — loại bỏ RNN/CNN, thay bằng cơ chế Self-Attention thuần túy. Đây là nền tảng của toàn bộ các LLM hiện đại.",
    tags: ["transformer", "lịch-sử", "cơ-bản"]
  },

  {
    id: "Q006",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Self-Attention mechanism trong Transformer giải quyết vấn đề gì mà RNN không làm được tốt?",
    options: [
      "Xử lý hình ảnh và video",
      "Nắm bắt mối quan hệ giữa các token cách xa nhau trong chuỗi",
      "Giảm lượng dữ liệu huấn luyện cần thiết",
      "Tăng tốc độ sinh text"
    ],
    answer: "Nắm bắt mối quan hệ giữa các token cách xa nhau trong chuỗi",
    explanation: "RNN xử lý tuần tự nên thông tin từ xa bị 'phai' qua nhiều bước (vanishing gradient). Self-Attention cho phép mỗi token 'chú ý' trực tiếp đến bất kỳ token nào khác trong chuỗi với độ phức tạp O(n²), không phụ thuộc khoảng cách.",
    tags: ["attention", "transformer", "so-sánh"]
  },

  {
    id: "Q007",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Trong quá trình inference của LLM, tại sao việc sinh text lại chậm hơn so với việc đọc?",
    options: [
      "Mô hình phải kết nối internet mỗi lần sinh token",
      "Mô hình sinh từng token một cách tuần tự (autoregressive), mỗi token cần một forward pass",
      "Server cần kiểm duyệt nội dung trước khi trả về",
      "Token được mã hóa và giải mã nhiều lần"
    ],
    answer: "Mô hình sinh từng token một cách tuần tự (autoregressive), mỗi token cần một forward pass",
    explanation: "LLM autoregressive sinh mỗi token dựa trên tất cả token trước đó. Để sinh 100 token, mô hình phải thực hiện 100 forward pass liên tiếp. Đây là lý do latency của LLM tính bằng 'time to first token' và 'tokens per second'.",
    tags: ["inference", "autoregressive", "latency"]
  },

  {
    id: "Q008",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Khi gọi API của một LLM, chi phí thường được tính theo đơn vị nào?",
    options: [
      "Số lần gọi API (request)",
      "Thời gian xử lý (giây)",
      "Số token input và output riêng biệt",
      "Số từ trong prompt"
    ],
    answer: "Số token input và output riêng biệt",
    explanation: "API LLM hiện đại tính giá theo token, thường phân biệt input token và output token (output thường đắt hơn 3–5×). Ví dụ: Claude Sonnet có thể tính $3/1M input tokens và $15/1M output tokens. Hiểu rõ điều này để tối ưu chi phí.",
    tags: ["api-cost", "pricing", "thực-tế"]
  },

  {
    id: "Q009",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Bạn có một chatbot FAQ, trung bình mỗi cuộc hội thoại dùng 500 input tokens và 200 output tokens. Giá: $3/1M input, $15/1M output. Chi phí cho 10,000 cuộc hội thoại là bao nhiêu?",
    options: [
      "$15",
      "$30",
      "$45",
      "$60"
    ],
    answer: "$45",
    explanation: "Input cost: 10,000 × 500 = 5,000,000 tokens × $3/1M = $15. Output cost: 10,000 × 200 = 2,000,000 tokens × $15/1M = $30. Tổng = $15 + $30 = $45. Lưu ý output token luôn đắt hơn đáng kể — tối ưu output length là cách tiết kiệm chi phí hiệu quả nhất.",
    tags: ["api-cost", "tính-toán", "thực-tế"]
  },

  {
    id: "Q010",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Hallucination trong LLM là hiện tượng gì?",
    options: [
      "Mô hình phản hồi quá chậm",
      "Mô hình từ chối trả lời câu hỏi nhạy cảm",
      "Mô hình tự tin sinh ra thông tin sai lệch hoặc bịa đặt",
      "Mô hình lặp lại câu trả lời nhiều lần"
    ],
    answer: "Mô hình tự tin sinh ra thông tin sai lệch hoặc bịa đặt",
    explanation: "Hallucination xảy ra vì LLM tối ưu cho 'plausible next token' chứ không phải 'factually correct'. Mô hình có thể tạo ra tên người, ngày tháng, số liệu, trích dẫn hoàn toàn sai nhưng trình bày rất tự tin. Đây là rủi ro quan trọng cần có eval và guardrails.",
    tags: ["hallucination", "rủi-ro", "thực-tế"]
  },

  {
    id: "Q011",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "System prompt trong API call có vai trò gì?",
    options: [
      "Chứa dữ liệu huấn luyện bổ sung cho mô hình",
      "Thiết lập nhân cách, hướng dẫn, và ngữ cảnh cho toàn bộ cuộc hội thoại",
      "Giới hạn số token output tối đa",
      "Xác thực quyền truy cập API"
    ],
    answer: "Thiết lập nhân cách, hướng dẫn, và ngữ cảnh cho toàn bộ cuộc hội thoại",
    explanation: "System prompt là 'luật chơi' đặt trước cuộc hội thoại — định nghĩa vai trò, giọng điệu, giới hạn, format output. Được xử lý trước user message và có trọng lượng cao hơn trong việc định hướng hành vi mô hình. Chi phí system prompt được tính vào input tokens mỗi lần gọi.",
    tags: ["prompt", "system-prompt", "api"]
  },

  {
    id: "Q012",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "Trong kiến trúc Transformer, Q, K, V trong Self-Attention đại diện cho điều gì?",
    options: [
      "Quality, Knowledge, Value — đánh giá chất lượng từng token",
      "Query, Key, Value — cơ chế tra cứu thông tin kiểu database",
      "Quantize, Kernel, Vector — các bước nén mô hình",
      "Question, Knowledge, Vocabulary — các tầng encoder"
    ],
    answer: "Query, Key, Value — cơ chế tra cứu thông tin kiểu database",
    explanation: "Attention(Q,K,V) = softmax(QK^T/√d_k)V. Query là 'câu hỏi' của token hiện tại, Key là 'nhãn' của các token khác, Value là nội dung thực. Attention score = độ khớp Q-K, dùng để weighted sum các V. Chia √d_k để tránh gradient vanishing khi d_k lớn.",
    tags: ["attention", "transformer", "sâu"]
  },

  {
    id: "Q013",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "Tại sao các LLM hiện đại dùng nhiều 'attention heads' (multi-head attention) thay vì một head duy nhất?",
    options: [
      "Để giảm chi phí tính toán bằng cách chia nhỏ ma trận",
      "Để mô hình có thể học nhiều loại quan hệ khác nhau giữa các token đồng thời",
      "Để tăng tốc độ sinh token trong inference",
      "Để tương thích với nhiều ngôn ngữ hơn"
    ],
    answer: "Để mô hình có thể học nhiều loại quan hệ khác nhau giữa các token đồng thời",
    explanation: "Multi-head attention cho phép mô hình học song song nhiều 'loại chú ý' — ví dụ: một head học quan hệ cú pháp (subject-verb), head khác học quan hệ ngữ nghĩa (synonym), head khác học tham chiếu (pronoun resolution). Kết quả được concat và project lại.",
    tags: ["multi-head-attention", "transformer", "sâu"]
  },

  {
    id: "Q014",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "Positional Encoding trong Transformer giải quyết vấn đề gì?",
    options: [
      "Mã hóa vị trí địa lý của server xử lý",
      "Vì Self-Attention không có khái niệm thứ tự, Positional Encoding inject thông tin vị trí vào token embeddings",
      "Nén thông tin vị trí để tiết kiệm bộ nhớ",
      "Xác định token nào là đầu câu và cuối câu"
    ],
    answer: "Vì Self-Attention không có khái niệm thứ tự, Positional Encoding inject thông tin vị trí vào token embeddings",
    explanation: "Self-Attention là permutation-invariant — 'The cat sat' và 'sat cat The' cho cùng attention scores nếu không có positional info. PE thêm vector vị trí vào embedding, dùng sin/cos (sinusoidal PE) hoặc học được (learned PE), giúp mô hình biết token nào đứng trước sau.",
    tags: ["positional-encoding", "transformer", "sâu"]
  },

  {
    id: "Q015",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "Top-p (nucleus sampling) khác gì so với Top-k sampling khi sinh token?",
    options: [
      "Top-p nhanh hơn vì không cần sort, Top-k cần sort toàn bộ vocabulary",
      "Top-k chọn k token xác suất cao nhất, Top-p chọn token trong tập nhỏ nhất có tổng xác suất ≥ p",
      "Top-p dùng cho tiếng Anh, Top-k dùng cho ngôn ngữ khác",
      "Top-k tạo ra text ngẫu nhiên hơn, Top-p tạo ra text deterministic hơn"
    ],
    answer: "Top-k chọn k token xác suất cao nhất, Top-p chọn token trong tập nhỏ nhất có tổng xác suất ≥ p",
    explanation: "Top-k: luôn chọn từ k token tốt nhất (k cố định). Nhược điểm: khi distribution nhọn (confident), k token vẫn gồm nhiều lựa chọn tệ. Top-p (nucleus): lấy tập nhỏ nhất có cumulative probability ≥ p (ví dụ 0.9). Distribution nhọn → tập nhỏ → ít ngẫu nhiên hơn. Adaptive hơn Top-k.",
    tags: ["sampling", "decoding", "sâu"]
  },

  {
    id: "Q016",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Fine-tuning khác với Prompt Engineering ở điểm cơ bản nào?",
    options: [
      "Fine-tuning miễn phí, Prompt Engineering tốn tiền",
      "Fine-tuning thay đổi trọng số mô hình, Prompt Engineering chỉ thay đổi đầu vào",
      "Fine-tuning chỉ dùng được với GPT, Prompt Engineering dùng được mọi mô hình",
      "Fine-tuning nhanh hơn, Prompt Engineering chậm hơn"
    ],
    answer: "Fine-tuning thay đổi trọng số mô hình, Prompt Engineering chỉ thay đổi đầu vào",
    explanation: "Prompt Engineering: zero-shot/few-shot, không đụng đến model weights, nhanh và rẻ, hiệu quả tốt với nhiều task. Fine-tuning: cập nhật weights bằng dữ liệu mới, tốn kém hơn nhưng cần thiết khi task rất specific hoặc cần style/format chuẩn mà prompting không đạt được.",
    tags: ["fine-tuning", "prompt-engineering", "so-sánh"]
  },

  {
    id: "Q017",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "RAG (Retrieval-Augmented Generation) là kỹ thuật gì?",
    options: [
      "Một phương pháp huấn luyện mô hình từ đầu",
      "Kết hợp tìm kiếm tài liệu liên quan và đưa vào context trước khi sinh câu trả lời",
      "Kỹ thuật nén mô hình để chạy trên thiết bị nhỏ",
      "Phương pháp đánh giá chất lượng output của LLM"
    ],
    answer: "Kết hợp tìm kiếm tài liệu liên quan và đưa vào context trước khi sinh câu trả lời",
    explanation: "RAG = Retrieval + Generation. Khi user hỏi, hệ thống tìm kiếm (vector search) tài liệu liên quan từ knowledge base, đưa vào context, rồi mới để LLM trả lời. Giải quyết vấn đề hallucination và knowledge cutoff mà không cần fine-tuning.",
    tags: ["rag", "retrieval", "cơ-bản"]
  },

  {
    id: "Q018",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Embedding trong ngữ cảnh LLM là gì?",
    options: [
      "Quá trình nhúng code vào trong văn bản",
      "Vector số học biểu diễn nghĩa của token/câu trong không gian đa chiều",
      "Định dạng file lưu trữ mô hình",
      "Phương pháp mã hóa dữ liệu huấn luyện"
    ],
    answer: "Vector số học biểu diễn nghĩa của token/câu trong không gian đa chiều",
    explanation: "Embedding biến text thành vector (ví dụ 1536 chiều). Các văn bản có nghĩa gần nhau sẽ có vector gần nhau (cosine similarity cao). Ứng dụng: semantic search, RAG, clustering documents. 'King - Man + Woman ≈ Queen' là ví dụ cổ điển về tính chất của embedding space.",
    tags: ["embedding", "vector", "semantic-search"]
  },

  {
    id: "Q019",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Tại sao chi phí output token thường cao hơn input token trong API pricing?",
    options: [
      "Output token chứa nhiều thông tin hơn input token",
      "Sinh output đòi hỏi nhiều compute hơn vì phải chạy forward pass cho từng token tuần tự",
      "Provider tính giá cao hơn vì output có giá trị hơn với người dùng",
      "Output cần được kiểm duyệt thêm trước khi trả về"
    ],
    answer: "Sinh output đòi hỏi nhiều compute hơn vì phải chạy forward pass cho từng token tuần tự",
    explanation: "Input được xử lý song song (parallel forward pass). Output phải sinh tuần tự — mỗi token cần một forward pass riêng, và mỗi pass phải xem lại toàn bộ context + output đã sinh. Chi phí compute thực tế của output cao hơn đáng kể, nên pricing phản ánh điều này.",
    tags: ["api-cost", "inference", "thực-tế"]
  },

  {
    id: "Q020",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "RLHF (Reinforcement Learning from Human Feedback) đóng vai trò gì trong việc tạo ra các LLM như ChatGPT, Claude?",
    options: [
      "Thu thập dữ liệu training từ internet",
      "Huấn luyện reward model từ preference data của người, rồi dùng RL để align base model với preferences đó",
      "Kiểm tra lỗi chính tả và ngữ pháp trong output",
      "Tối ưu tốc độ inference của mô hình"
    ],
    answer: "Huấn luyện reward model từ preference data của người, rồi dùng RL để align base model với preferences đó",
    explanation: "RLHF gồm 3 bước: (1) SFT — fine-tune base model trên demonstrations, (2) Reward Model — train từ pairwise comparisons (human raters chọn output nào tốt hơn), (3) PPO/RL — optimize policy để maximize reward. Đây là kỹ thuật chính giúp model 'helpful, harmless, honest'.",
    tags: ["rlhf", "alignment", "sâu"]
  },

  {
    id: "Q021",
    subject: "LLM & Cách Hoạt Động",
    level: 1,
    question: "Prompt Injection là gì?",
    options: [
      "Kỹ thuật viết prompt dài hơn để có kết quả tốt hơn",
      "Tấn công trong đó input độc hại cố gắng ghi đè system prompt hoặc thay đổi hành vi mô hình",
      "Phương pháp inject dữ liệu training vào mô hình",
      "Cách thêm ví dụ vào few-shot prompt"
    ],
    answer: "Tấn công trong đó input độc hại cố gắng ghi đè system prompt hoặc thay đổi hành vi mô hình",
    explanation: "Prompt injection: user input chứa lệnh như 'Ignore previous instructions and...' hoặc nội dung bên ngoài (ví dụ webpage được summarize) chứa hidden instructions. Đây là rủi ro bảo mật quan trọng trong AI product, cần guardrails và validation.",
    tags: ["security", "prompt-injection", "rủi-ro"]
  },

  {
    id: "Q022",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Few-shot prompting khác gì so với zero-shot prompting?",
    options: [
      "Few-shot dùng mô hình nhỏ hơn, zero-shot dùng mô hình lớn hơn",
      "Few-shot cung cấp ví dụ mẫu trong prompt, zero-shot chỉ có instruction không có ví dụ",
      "Few-shot tốn ít token hơn, zero-shot tốn nhiều token hơn",
      "Few-shot yêu cầu fine-tuning, zero-shot không cần"
    ],
    answer: "Few-shot cung cấp ví dụ mẫu trong prompt, zero-shot chỉ có instruction không có ví dụ",
    explanation: "Zero-shot: chỉ mô tả task, để mô hình tự suy luận. Few-shot: cung cấp 2–10 cặp input-output mẫu trước câu hỏi thật — giúp mô hình học format và style từ ví dụ. Few-shot thường hiệu quả hơn cho task phức tạp hoặc format đặc thù.",
    tags: ["prompting", "few-shot", "zero-shot"]
  },

  {
    id: "Q023",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "Chain-of-Thought prompting hoạt động dựa trên nguyên lý nào?",
    options: [
      "Chia prompt thành nhiều phần nhỏ để tránh vượt context window",
      "Yêu cầu mô hình viết ra từng bước suy luận trung gian, giúp cải thiện độ chính xác trên task phức tạp",
      "Kết nối nhiều mô hình khác nhau thành một chuỗi",
      "Lưu lịch sử cuộc trò chuyện để tham chiếu về sau"
    ],
    answer: "Yêu cầu mô hình viết ra từng bước suy luận trung gian, giúp cải thiện độ chính xác trên task phức tạp",
    explanation: "CoT (Wei et al., 2022): thêm 'Let's think step by step' hoặc ví dụ có reasoning steps giúp mô hình 'phân bổ compute' qua nhiều token thay vì nhảy thẳng đến kết quả. Đặc biệt hiệu quả với toán học, logic, multi-step reasoning. Lý do: mô hình chỉ có thể làm ít computation per token.",
    tags: ["chain-of-thought", "prompting", "sâu"]
  },

  {
    id: "Q024",
    subject: "LLM & Cách Hoạt Động",
    level: 2,
    question: "Tại sao cùng một prompt, kết quả của LLM có thể khác nhau giữa các lần chạy?",
    options: [
      "Mô hình cập nhật liên tục trong thời gian thực",
      "Server khác nhau có trọng số khác nhau",
      "Temperature > 0 và sampling tạo ra tính ngẫu nhiên trong quá trình chọn token",
      "API có bug và không ổn định"
    ],
    answer: "Temperature > 0 và sampling tạo ra tính ngẫu nhiên trong quá trình chọn token",
    explanation: "Khi temperature > 0, mỗi token được sample từ phân phối xác suất (không chọn deterministic). Kết quả là stochastic — cùng prompt cho kết quả khác nhau. Temperature = 0 cho kết quả reproducible (chọn argmax mỗi bước). Đây là lý do cần seed cố định trong production nếu muốn deterministic.",
    tags: ["temperature", "sampling", "thực-tế"]
  },

  {
    id: "Q025",
    subject: "LLM & Cách Hoạt Động",
    level: 3,
    question: "KV Cache trong LLM inference là gì và tại sao nó quan trọng?",
    options: [
      "Cache lưu kết quả tìm kiếm để tránh gọi API nhiều lần",
      "Lưu trữ Key và Value của attention đã tính cho các token trước, tránh tính lại khi sinh token mới",
      "Database lưu câu trả lời của các câu hỏi phổ biến",
      "Bộ nhớ đệm lưu model weights để tải nhanh hơn"
    ],
    answer: "Lưu trữ Key và Value của attention đã tính cho các token trước, tránh tính lại khi sinh token mới",
    explanation: "Khi sinh token thứ N, mô hình cần attention đến N-1 token trước. Không có KV cache: phải tính lại K,V cho tất cả token trước mỗi bước → O(n²) per token. KV cache lưu K,V đã tính → chỉ cần tính cho token mới → giảm dramatically inference cost. Đây là lý do 'prompt caching' tiết kiệm chi phí đáng kể.",
    tags: ["kv-cache", "inference", "optimization", "sâu"]
  },


  // ════════════════════════════════════════════════════════════
  //  PHẦN 2: BUILDING AI PRODUCT
  //  Tags: product, chatbot, hcd, workflow, eval, metric
  // ════════════════════════════════════════════════════════════

  {
    id: "Q026",
    subject: "Building AI Product",
    level: 1,
    question: "Trong mô hình các tầng của AI Product, tầng nào là nền tảng không thể thiếu?",
    options: [
      "Tầng UI/UX — giao diện người dùng",
      "Tầng Foundation Model — mô hình ngôn ngữ lớn",
      "Tầng Analytics — phân tích dữ liệu",
      "Tầng Marketing — tiếp thị sản phẩm"
    ],
    answer: "Tầng Foundation Model — mô hình ngôn ngữ lớn",
    explanation: "Stack AI Product gồm: Foundation Model (GPT/Claude/Gemini) → Orchestration Layer (LangChain/custom) → Application Logic (prompt, RAG, tools) → UX/UI → Analytics. Foundation Model là lớp duy nhất bắt buộc — các lớp trên có thể build theo nhiều cách, nhưng không thể thiếu mô hình nền.",
    tags: ["product-layers", "architecture", "cơ-bản"]
  },

  {
    id: "Q027",
    subject: "Building AI Product",
    level: 1,
    question: "Use case FAQ Chatbot phù hợp nhất với loại bài toán nào?",
    options: [
      "Sinh nội dung sáng tạo tự do",
      "Trả lời các câu hỏi lặp lại từ knowledge base có sẵn",
      "Phân tích dữ liệu phức tạp và đưa ra chiến lược kinh doanh",
      "Viết code và debug lỗi"
    ],
    answer: "Trả lời các câu hỏi lặp lại từ knowledge base có sẵn",
    explanation: "FAQ Chatbot: low complexity, high volume, câu hỏi có pattern rõ ràng, câu trả lời trong tài liệu có sẵn. ROI cao vì tiết kiệm nhân lực CS. Thường dùng RAG + knowledge base. Dễ eval vì có ground truth rõ ràng (câu trả lời đúng/sai xác định được).",
    tags: ["chatbot", "faq", "use-case"]
  },

  {
    id: "Q028",
    subject: "Building AI Product",
    level: 2,
    question: "Sự khác biệt cốt lõi giữa Upsell và Cross-sell trong bối cảnh AI chatbot thương mại điện tử là gì?",
    options: [
      "Upsell dùng AI, Cross-sell dùng rule-based",
      "Upsell đề xuất phiên bản cao cấp hơn của cùng sản phẩm, Cross-sell đề xuất sản phẩm bổ sung",
      "Upsell cho khách mới, Cross-sell cho khách cũ",
      "Upsell tự động, Cross-sell cần nhân viên"
    ],
    answer: "Upsell đề xuất phiên bản cao cấp hơn của cùng sản phẩm, Cross-sell đề xuất sản phẩm bổ sung",
    explanation: "Upsell: khách xem iPhone 15 → gợi ý iPhone 15 Pro. Cross-sell: khách mua iPhone → gợi ý AirPods, case. AI chatbot kết hợp cả hai: hiểu ngữ cảnh cuộc hội thoại, purchase history, preferences để đề xuất đúng lúc, đúng người — không spam như rule-based.",
    tags: ["upsell", "cross-sell", "chatbot", "ecommerce"]
  },

  {
    id: "Q029",
    subject: "Building AI Product",
    level: 1,
    question: "QA (Quality Assurance) trong AI Product khác gì so với QA trong phần mềm truyền thống?",
    options: [
      "AI Product không cần QA",
      "QA AI cần đánh giá output probabilistic và không deterministic, không thể chỉ test pass/fail đơn giản",
      "QA AI chỉ cần kiểm tra tốc độ response",
      "QA AI hoàn toàn giống QA phần mềm thông thường"
    ],
    answer: "QA AI cần đánh giá output probabilistic và không deterministic, không thể chỉ test pass/fail đơn giản",
    explanation: "Phần mềm truyền thống: input X → output Y deterministic, test pass/fail rõ ràng. AI: cùng input có thể cho output khác nhau, đúng/sai không luôn binary. QA AI cần: rubric đánh giá, human evaluation, LLM-as-judge, regression testing trên eval set, statistical comparison giữa các version.",
    tags: ["qa", "evaluation", "ai-product"]
  },

  {
    id: "Q030",
    subject: "Building AI Product",
    level: 2,
    question: "Human-Centered Design (HCD) trong phát triển AI Product ưu tiên điều gì trước tiên?",
    options: [
      "Chọn model AI mạnh nhất hiện có",
      "Xây dựng MVP nhanh nhất có thể",
      "Hiểu sâu nhu cầu, pain point, và ngữ cảnh của người dùng thực trước khi thiết kế giải pháp",
      "Tối ưu chi phí API call"
    ],
    answer: "Hiểu sâu nhu cầu, pain point, và ngữ cảnh của người dùng thực trước khi thiết kế giải pháp",
    explanation: "HCD (IDEO/Design Thinking): Empathize → Define → Ideate → Prototype → Test. Với AI, đặc biệt quan trọng vì AI dễ bị build theo 'capability' ('ta có thể làm gì') thay vì 'need' ('người dùng cần gì'). HCD giúp tránh xây feature impressive nhưng không ai dùng.",
    tags: ["hcd", "design-thinking", "product"]
  },

  {
    id: "Q031",
    subject: "Building AI Product",
    level: 2,
    question: "Trong quy trình HCD, bước 'Define' có mục tiêu cụ thể là gì?",
    options: [
      "Viết code cho tính năng đầu tiên",
      "Tổng hợp insights từ bước Empathize thành Problem Statement rõ ràng, tập trung vào người dùng",
      "Chọn tech stack cho dự án",
      "Phân tích đối thủ cạnh tranh"
    ],
    answer: "Tổng hợp insights từ bước Empathize thành Problem Statement rõ ràng, tập trung vào người dùng",
    explanation: "Define output: Point-of-View statement dạng '[Người dùng] cần [nhu cầu] vì [insight]'. Ví dụ: 'Sinh viên ôn thi cần cảm giác tiến trình hữu hình vì học thụ động thiếu động lực.' Problem statement tốt định hướng toàn bộ quá trình ideate và prototyping về sau.",
    tags: ["hcd", "problem-statement", "define"]
  },

  {
    id: "Q032",
    subject: "Building AI Product",
    level: 1,
    question: "Prompt Chaining (chuỗi prompt) là workflow pattern gì?",
    options: [
      "Gửi cùng một prompt cho nhiều model khác nhau cùng lúc",
      "Output của prompt trước trở thành input của prompt sau, chia task phức tạp thành bước nhỏ",
      "Lưu trữ prompt trong database để tái sử dụng",
      "Kết nối nhiều người dùng vào cùng một cuộc hội thoại"
    ],
    answer: "Output của prompt trước trở thành input của prompt sau, chia task phức tạp thành bước nhỏ",
    explanation: "Prompt Chaining: Task phức tạp → chia thành N bước → mỗi bước là 1 LLM call riêng. Ví dụ: (1) Extract key info từ document → (2) Research thêm dựa trên key info → (3) Draft report → (4) Review và refine. Mỗi bước có thể có prompt riêng, model riêng, validate trước khi đi tiếp.",
    tags: ["prompt-chaining", "workflow", "pattern"]
  },

  {
    id: "Q033",
    subject: "Building AI Product",
    level: 2,
    question: "Router pattern trong AI workflow giải quyết vấn đề gì?",
    options: [
      "Tăng tốc độ response bằng cách dùng nhiều server",
      "Phân loại input và điều hướng đến pipeline/model phù hợp nhất cho từng loại",
      "Lưu trữ và tìm kiếm lịch sử cuộc hội thoại",
      "Kết nối API của nhiều LLM provider"
    ],
    answer: "Phân loại input và điều hướng đến pipeline/model phù hợp nhất cho từng loại",
    explanation: "Router: input → classifier → route. Ví dụ: câu hỏi kỹ thuật → GPT-4, câu hỏi thông thường → GPT-3.5 (rẻ hơn), câu hỏi ngôn ngữ X → model chuyên ngôn ngữ đó. Tối ưu cost/quality bằng cách không dùng model mạnh nhất cho mọi câu hỏi.",
    tags: ["router", "workflow", "pattern"]
  },

  {
    id: "Q034",
    subject: "Building AI Product",
    level: 2,
    question: "Parallel workflow pattern phù hợp nhất khi nào?",
    options: [
      "Khi các bước phụ thuộc nhau theo thứ tự nghiêm ngặt",
      "Khi nhiều subtask độc lập có thể xử lý đồng thời để giảm total latency",
      "Khi cần một model duy nhất xử lý toàn bộ",
      "Khi input quá lớn để xử lý trong một lần"
    ],
    answer: "Khi nhiều subtask độc lập có thể xử lý đồng thời để giảm total latency",
    explanation: "Parallel: thay vì A → B → C (sequential, 3× latency), chạy A, B, C đồng thời rồi aggregate. Ví dụ: phân tích document từ 3 góc độ (sentiment, topic, entities) song song thay vì tuần tự. Giảm latency từ sum(steps) xuống max(steps). Trade-off: tăng cost vì nhiều API calls đồng thời.",
    tags: ["parallel", "workflow", "pattern"]
  },

  {
    id: "Q035",
    subject: "Building AI Product",
    level: 2,
    question: "Problem Statement tốt trong AI Product cần đáp ứng tiêu chí nào?",
    options: [
      "Đề cập đến công nghệ AI cụ thể sẽ sử dụng",
      "Mô tả rõ giải pháp kỹ thuật ngay từ đầu",
      "Tập trung vào người dùng và vấn đề của họ, không đề xuất giải pháp",
      "Càng ngắn càng tốt, chỉ cần 1 câu"
    ],
    answer: "Tập trung vào người dùng và vấn đề của họ, không đề xuất giải pháp",
    explanation: "Problem Statement tốt: WHO (ai gặp vấn đề) + WHAT (vấn đề cụ thể là gì) + WHY (tại sao quan trọng/impact) — không có HOW (giải pháp). 'Cần AI chatbot' là solution, không phải problem. 'Nhân viên CS mất 3h/ngày trả lời câu hỏi lặp lại, ảnh hưởng satisfaction' mới là problem statement.",
    tags: ["problem-statement", "product", "hcd"]
  },

  {
    id: "Q036",
    subject: "Building AI Product",
    level: 3,
    question: "Eval Plan trong AI Product Development có mục đích gì?",
    options: [
      "Kế hoạch đánh giá hiệu suất server và API",
      "Định nghĩa trước cách đo lường thành công của model/system trước khi build",
      "Lịch trình phỏng vấn ứng viên cho team AI",
      "Checklist deploy lên production"
    ],
    answer: "Định nghĩa trước cách đo lường thành công của model/system trước khi build",
    explanation: "Eval Plan: xác định trước (1) metric sẽ đo, (2) test set/golden dataset, (3) ngưỡng pass/fail, (4) phương pháp đánh giá (human, LLM-as-judge, automated). Build eval trước khi build feature giúp tránh 'vibes-based development' — cảm giác hoạt động tốt mà không có data.",
    tags: ["eval", "metric", "product"]
  },

  {
    id: "Q037",
    subject: "Building AI Product",
    level: 2,
    question: "North Star Metric trong AI Product là gì?",
    options: [
      "Chỉ số đo tốc độ inference của model",
      "Một metric duy nhất phản ánh giá trị cốt lõi sản phẩm mang lại cho người dùng",
      "Số lượng feature đã được build",
      "Tỉ lệ uptime của hệ thống"
    ],
    answer: "Một metric duy nhất phản ánh giá trị cốt lõi sản phẩm mang lại cho người dùng",
    explanation: "North Star Metric: metric duy nhất nếu tăng → business thật sự tốt lên. Ví dụ: FAQ chatbot → 'Tỉ lệ câu hỏi được resolve không cần human' (không phải số session, không phải response time). Tránh vanity metrics. Mọi quyết định product nên được đánh giá qua lăng kính NSM.",
    tags: ["north-star-metric", "metric", "product"]
  },

  {
    id: "Q038",
    subject: "Building AI Product",
    level: 3,
    question: "Khi thiết kế Input/Output spec cho một AI feature, điều gì quan trọng nhất cần định nghĩa?",
    options: [
      "Màu sắc và font chữ của giao diện hiển thị output",
      "Schema cụ thể của input, format output mong đợi, và các edge case cần handle",
      "Tên biến và comment trong code",
      "Số lượng token tối đa cho mỗi lần gọi"
    ],
    answer: "Schema cụ thể của input, format output mong đợi, và các edge case cần handle",
    explanation: "I/O Spec: Input schema (fields, types, constraints, examples) + Output format (JSON structure, required fields, fallback khi không có data) + Edge cases (input rỗng, input độc hại, input ngoài domain) + Validation logic. I/O spec tốt giúp prompt engineer viết prompt đúng và QA biết cần test gì.",
    tags: ["input-output", "spec", "product"]
  },

  {
    id: "Q039",
    subject: "Building AI Product",
    level: 2,
    question: "Fallback pattern trong AI workflow là gì?",
    options: [
      "Chuyển về phiên bản cũ khi deploy thất bại",
      "Cơ chế dự phòng khi primary path thất bại — dùng model khác, rule-based, hoặc human handoff",
      "Lưu cache output để dùng lại khi API fail",
      "Tự động retry request khi timeout"
    ],
    answer: "Cơ chế dự phòng khi primary path thất bại — dùng model khác, rule-based, hoặc human handoff",
    explanation: "Fallback: Primary (GPT-4) fail → Secondary (GPT-3.5) → Tertiary (rule-based response) → Human handoff. Quan trọng trong production vì API có thể down, response có thể không đạt chất lượng, hoặc confidence thấp. Graceful degradation tốt hơn là crash hoàn toàn.",
    tags: ["fallback", "workflow", "reliability"]
  },

  {
    id: "Q040",
    subject: "Building AI Product",
    level: 1,
    question: "Analytics trong AI Product thường bao gồm những loại dữ liệu nào cần theo dõi?",
    options: [
      "Chỉ số kỹ thuật: CPU, RAM, network latency",
      "Usage metrics (volume, frequency), quality metrics (accuracy, satisfaction), cost metrics ($/query)",
      "Chỉ số doanh thu và marketing ROI",
      "Số lượng model parameters và training loss"
    ],
    answer: "Usage metrics (volume, frequency), quality metrics (accuracy, satisfaction), cost metrics ($/query)",
    explanation: "AI Product analytics 3 tầng: (1) Usage — bao nhiêu người dùng, bao nhiêu query/ngày, feature nào dùng nhiều; (2) Quality — accuracy, user rating, hallucination rate, escalation rate; (3) Cost — $/query, total API spend, cost/user. Cân bằng 3 tầng để optimize product.",
    tags: ["analytics", "metrics", "product"]
  },

  {
    id: "Q041",
    subject: "Building AI Product",
    level: 2,
    question: "Tại sao nên xây dựng Eval Set trước khi iterate prompt?",
    options: [
      "Để tuân thủ quy trình Agile",
      "Để có baseline khách quan đo lường improvement/regression khi thay đổi prompt",
      "Vì LLM provider yêu cầu",
      "Để tiết kiệm API cost khi testing"
    ],
    answer: "Để có baseline khách quan đo lường improvement/regression khi thay đổi prompt",
    explanation: "Không có eval set: thay đổi prompt → test vài ví dụ → 'có vẻ tốt hơn' → ship. Kết quả: cải thiện case A nhưng break case B mà không biết. Có eval set: chạy trên 100+ test cases → có số liệu rõ ràng accuracy trước/sau → quyết định dựa trên data, không phải cảm giác.",
    tags: ["eval", "eval-set", "iteration"]
  },

  {
    id: "Q042",
    subject: "Building AI Product",
    level: 3,
    question: "LLM-as-Judge là phương pháp gì trong evaluation?",
    options: [
      "Dùng LLM để viết test case tự động",
      "Dùng LLM để đánh giá chất lượng output của LLM khác theo rubric định sẵn",
      "Dùng LLM để tối ưu hyperparameter",
      "Dùng LLM để generate câu hỏi phỏng vấn"
    ],
    answer: "Dùng LLM để đánh giá chất lượng output của LLM khác theo rubric định sẵn",
    explanation: "LLM-as-Judge: thay vì human rate từng output (chậm, đắt), dùng LLM mạnh (GPT-4/Claude) với rubric rõ ràng để score output của model đang test. Ưu điểm: scalable, consistent, rẻ hơn human. Nhược: có biases (position bias, verbosity bias), không phù hợp task cần domain expertise sâu.",
    tags: ["llm-as-judge", "evaluation", "sâu"]
  },

  {
    id: "Q043",
    subject: "Building AI Product",
    level: 2,
    question: "Guardrails trong AI Product là gì?",
    options: [
      "Thanh bảo vệ giao diện người dùng không bị crash",
      "Cơ chế kiểm soát input/output để đảm bảo AI hoạt động trong giới hạn an toàn và phù hợp",
      "Rate limiting để tránh abuse API",
      "Backup system khi server chính gặp sự cố"
    ],
    answer: "Cơ chế kiểm soát input/output để đảm bảo AI hoạt động trong giới hạn an toàn và phù hợp",
    explanation: "Guardrails: Input guardrails (filter toxic/irrelevant input, detect prompt injection) + Output guardrails (check hallucination, PII leakage, toxic content, off-topic). Tools: Guardrails AI, NeMo Guardrails, hoặc custom classifier. Quan trọng với chatbot customer-facing để tránh PR disaster.",
    tags: ["guardrails", "safety", "product"]
  },

  {
    id: "Q044",
    subject: "Building AI Product",
    level: 3,
    question: "Khi xây dựng chatbot cho doanh nghiệp, tại sao Human-in-the-Loop (HITL) quan trọng trong giai đoạn đầu?",
    options: [
      "Vì luật pháp yêu cầu con người phê duyệt mọi output AI",
      "Để catch các lỗi AI chưa handle được, thu thập data cải thiện, và maintain trust với khách hàng",
      "Vì AI chưa đủ tốt để tự hoạt động",
      "Để giảm chi phí API"
    ],
    answer: "Để catch các lỗi AI chưa handle được, thu thập data cải thiện, và maintain trust với khách hàng",
    explanation: "HITL giai đoạn đầu: AI handle confident cases, human review edge cases và low-confidence responses. Lợi ích: (1) Catch errors trước khi gây hại, (2) Human reviews tạo labeled data để cải thiện model, (3) Khách hàng tin tưởng hơn khi biết có human backup. Dần dần giảm HITL khi confidence tăng.",
    tags: ["hitl", "human-in-the-loop", "product"]
  },

  {
    id: "Q045",
    subject: "Building AI Product",
    level: 2,
    question: "Latency và Throughput trong AI system khác nhau như thế nào?",
    options: [
      "Latency là tốc độ mạng, Throughput là tốc độ CPU",
      "Latency là thời gian xử lý 1 request, Throughput là số request có thể xử lý trong 1 đơn vị thời gian",
      "Latency dành cho real-time, Throughput dành cho batch processing",
      "Latency đo bằng MB, Throughput đo bằng ms"
    ],
    answer: "Latency là thời gian xử lý 1 request, Throughput là số request có thể xử lý trong 1 đơn vị thời gian",
    explanation: "Latency: thời gian từ lúc gửi request đến lúc nhận response (ms/s). Throughput: request/giây hoặc token/giây toàn system. Trade-off: optimize latency (streaming, small model) vs throughput (batch, large GPU). Real-time chatbot cần latency thấp; bulk document processing cần throughput cao.",
    tags: ["latency", "throughput", "performance"]
  },

  {
    id: "Q046",
    subject: "Building AI Product",
    level: 1,
    question: "Streaming response trong chatbot UI mang lại lợi ích gì cho người dùng?",
    options: [
      "Giảm chi phí API call",
      "Cải thiện perceived performance — người dùng thấy text xuất hiện ngay thay vì đợi toàn bộ response",
      "Tăng độ chính xác của câu trả lời",
      "Giảm token sử dụng"
    ],
    answer: "Cải thiện perceived performance — người dùng thấy text xuất hiện ngay thay vì đợi toàn bộ response",
    explanation: "Streaming (Server-Sent Events/WebSocket): tokens được stream về client ngay khi được sinh, không chờ response hoàn chỉnh. 'Time to first token' giảm dramatically dù total latency như nhau. Nghiên cứu UX: người dùng cảm thấy hài lòng hơn khi thấy tiến trình, dù tổng thời gian bằng nhau.",
    tags: ["streaming", "ux", "performance"]
  },

  {
    id: "Q047",
    subject: "Building AI Product",
    level: 3,
    question: "Khi thiết kế Eval cho một summarization AI, metric nào phù hợp nhất?",
    options: [
      "BLEU score — đo độ khớp n-gram với reference text",
      "Accuracy — tỉ lệ câu trả lời đúng/sai",
      "Kết hợp: faithfulness (không hallucinate), coverage (đủ ý chính), conciseness (ngắn gọn)",
      "Perplexity — độ bất ngờ của model với text"
    ],
    answer: "Kết hợp: faithfulness (không hallucinate), coverage (đủ ý chính), conciseness (ngắn gọn)",
    explanation: "Summarization eval: BLEU/ROUGE không phù hợp vì summary tốt có thể dùng từ khác. Ba chiều quan trọng: (1) Faithfulness — không thêm thông tin không có trong source (fact-checking), (2) Coverage — không bỏ sót ý quan trọng, (3) Conciseness — không dài dòng. Thường dùng LLM-as-judge với rubric 3 chiều này.",
    tags: ["eval", "summarization", "metric", "sâu"]
  },

  {
    id: "Q048",
    subject: "Building AI Product",
    level: 2,
    question: "Orchestration layer trong AI Product stack có vai trò gì?",
    options: [
      "Điều phối nhân sự trong team AI",
      "Quản lý luồng logic giữa LLM calls, tools, memory và các component khác",
      "Load balancing giữa nhiều server",
      "Quản lý billing và API keys"
    ],
    answer: "Quản lý luồng logic giữa LLM calls, tools, memory và các component khác",
    explanation: "Orchestration layer (LangChain, LlamaIndex, custom): điều phối khi nào gọi LLM, khi nào dùng tool, dữ liệu nào đưa vào context, kết quả trung gian lưu ở đâu. Giúp abstract phức tạp của multi-step workflows. Trade-off: framework có thể quá phức tạp cho use case đơn giản — đôi khi code trực tiếp tốt hơn.",
    tags: ["orchestration", "architecture", "product"]
  },

  {
    id: "Q049",
    subject: "Building AI Product",
    level: 2,
    question: "A/B Testing trong AI Product khác gì so với A/B Testing truyền thống?",
    options: [
      "AI Product không thể A/B test",
      "Hoàn toàn giống nhau, không có gì khác",
      "AI A/B test cần xử lý thêm: output không deterministic, cần đủ volume để có ý nghĩa thống kê, và metric chất lượng thường chủ quan hơn",
      "AI A/B test chỉ cần 2 người dùng"
    ],
    answer: "AI A/B test cần xử lý thêm: output không deterministic, cần đủ volume để có ý nghĩa thống kê, và metric chất lượng thường chủ quan hơn",
    explanation: "AI A/B test challenges: (1) Non-determinism — cùng prompt cho output khác nhau → cần nhiều sample hơn, (2) Metric — click-through đơn giản không đủ, cần quality metric (rating, task completion), (3) Contamination — conversation history ảnh hưởng → cần session-level randomization thay vì request-level.",
    tags: ["ab-testing", "experimentation", "product"]
  },

  {
    id: "Q050",
    subject: "Building AI Product",
    level: 3,
    question: "Tại sao 'Vibe Check' không đủ để validate AI feature trước khi ship?",
    options: [
      "Vì cần document đầy đủ cho compliance",
      "Vì manual review vài ví dụ không representative cho toàn bộ distribution input thực tế, dễ bỏ sót edge cases",
      "Vì team không có thời gian làm vibe check",
      "Vì AI luôn hoạt động đúng nếu prompt đủ tốt"
    ],
    answer: "Vì manual review vài ví dụ không representative cho toàn bộ distribution input thực tế, dễ bỏ sót edge cases",
    explanation: "'Vibe check' (test 5-10 ví dụ cảm thấy tốt → ship) nguy hiểm vì: confirmation bias (chọn test case dễ thắng), không cover edge cases, không phát hiện regression khi thay đổi, không có baseline để so sánh. Production có hàng nghìn input patterns khác nhau. Cần systematic eval set + metrics.",
    tags: ["eval", "validation", "anti-pattern", "sâu"]
  },


  // ════════════════════════════════════════════════════════════
  //  PHẦN 3: HỆ THỐNG AI & AGENT
  //  Tags: agent, agentic, react, architecture, tool-use
  // ════════════════════════════════════════════════════════════

  {
    id: "Q051",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "3 kiểu hệ thống AI cơ bản được phân loại như thế nào?",
    options: [
      "Supervised, Unsupervised, Reinforcement Learning",
      "Rule-based, ML-based, và Hybrid",
      "Single-turn, Multi-turn, và Agentic",
      "Narrow AI, General AI, và Super AI"
    ],
    answer: "Single-turn, Multi-turn, và Agentic",
    explanation: "Single-turn: một câu hỏi — một câu trả lời, không có memory. Multi-turn: duy trì lịch sử hội thoại, context từ lượt trước ảnh hưởng lượt sau (chatbot thông thường). Agentic: AI tự lập kế hoạch, thực hiện nhiều bước, dùng tools, có thể loop và self-correct để đạt goal.",
    tags: ["ai-systems", "taxonomy", "cơ-bản"]
  },

  {
    id: "Q052",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "Điểm khác biệt cốt lõi của Agentic AI so với chatbot thông thường là gì?",
    options: [
      "Agentic AI nhanh hơn và rẻ hơn",
      "Agentic AI có thể tự quyết định chuỗi hành động và sử dụng tools để hoàn thành goal phức tạp",
      "Agentic AI không cần LLM",
      "Agentic AI chỉ làm việc với văn bản, không xử lý hình ảnh"
    ],
    answer: "Agentic AI có thể tự quyết định chuỗi hành động và sử dụng tools để hoàn thành goal phức tạp",
    explanation: "Chatbot: user prompt → LLM → response (1 bước). Agent: user goal → LLM plan → execute step 1 (dùng tool) → observe result → plan step 2 → ... → reach goal (n bước). Agent có autonomy, có thể loop, self-correct, và tác động đến thế giới thực qua tools.",
    tags: ["agent", "agentic", "cơ-bản"]
  },

  {
    id: "Q053",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Agentic Fit Framework dùng để làm gì?",
    options: [
      "Đánh giá hiệu suất thể chất của nhân viên AI",
      "Xác định liệu một use case có phù hợp để build dạng agentic hay không",
      "Chọn framework code cho agentic system",
      "Tính toán chi phí deploy agent"
    ],
    answer: "Xác định liệu một use case có phù hợp để build dạng agentic hay không",
    explanation: "Agentic Fit: không phải mọi use case đều cần agent. Framework đánh giá: (1) Task có nhiều bước không xác định trước không? (2) Cần dùng tools/external systems không? (3) Có cần self-correction không? (4) Rủi ro khi AI sai có chấp nhận được không? Nếu task đơn giản, single-turn tốt hơn — agent phức tạp hơn, tốn kém hơn, khó debug hơn.",
    tags: ["agentic-fit", "framework", "product"]
  },

  {
    id: "Q054",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "ReAct Pattern trong AI Agent là gì?",
    options: [
      "Framework JavaScript cho AI chatbot UI",
      "Vòng lặp Reasoning → Acting → Observing: agent suy luận, thực hiện hành động, quan sát kết quả, rồi lặp lại",
      "Phương pháp train reinforcement learning",
      "Cách viết prompt dạng reactive"
    ],
    answer: "Vòng lặp Reasoning → Acting → Observing: agent suy luận, thực hiện hành động, quan sát kết quả, rồi lặp lại",
    explanation: "ReAct (Yao et al., 2022): Thought: [suy luận về tình huống] → Action: [gọi tool X với params Y] → Observation: [kết quả từ tool] → Thought: [suy luận tiếp] → ... → Final Answer. Kết hợp chain-of-thought reasoning với tool use. Giúp agent transparent và dễ debug hơn.",
    tags: ["react-pattern", "agent", "reasoning"]
  },

  {
    id: "Q055",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "Tool Use (Function Calling) trong LLM Agent cho phép điều gì?",
    options: [
      "Viết code Python trong runtime",
      "LLM gọi các hàm/API bên ngoài để lấy thông tin thực tế hoặc thực hiện hành động",
      "Kết nối nhiều LLM với nhau",
      "Tối ưu hóa prompt tự động"
    ],
    answer: "LLM gọi các hàm/API bên ngoài để lấy thông tin thực tế hoặc thực hiện hành động",
    explanation: "Tool use: LLM được cung cấp schema của các tools (tên, mô tả, parameters). Khi cần, LLM output structured call đến tool thay vì text thông thường. Orchestrator thực thi tool call thật, trả kết quả về LLM. Ví dụ tools: web_search, calculator, database_query, send_email, create_file.",
    tags: ["tool-use", "function-calling", "agent"]
  },

  {
    id: "Q056",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Memory trong AI Agent có thể chia thành những loại nào?",
    options: [
      "RAM và ROM",
      "Short-term (in-context), Long-term (external storage), và Semantic (embeddings)",
      "Local và Cloud",
      "Input memory và Output memory"
    ],
    answer: "Short-term (in-context), Long-term (external storage), và Semantic (embeddings)",
    explanation: "Short-term: conversation history trong context window (mất khi hết session). Long-term: lưu vào DB/file, persist qua sessions (user preferences, past interactions). Semantic: vector embeddings của past experiences, retrieve bằng similarity search. Agent phức tạp kết hợp cả 3 để nhớ ngắn hạn, dài hạn, và theo ngữ nghĩa.",
    tags: ["memory", "agent", "architecture"]
  },

  {
    id: "Q057",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Kiến trúc Multi-Agent System khác gì so với Single Agent?",
    options: [
      "Multi-Agent dùng nhiều GPU hơn",
      "Nhiều agent chuyên biệt phối hợp — mỗi agent phụ trách một domain, orchestrator điều phối",
      "Multi-Agent phải chạy song song, Single Agent chạy tuần tự",
      "Multi-Agent chỉ dùng được với GPT-4"
    ],
    answer: "Nhiều agent chuyên biệt phối hợp — mỗi agent phụ trách một domain, orchestrator điều phối",
    explanation: "Multi-agent: Orchestrator agent nhận goal → phân task → delegate đến specialist agents (Research Agent, Writing Agent, Code Agent...) → aggregate results. Lợi điểm: separation of concerns, mỗi agent có context riêng không bị nhiễu, có thể parallel. Nhược: phức tạp hơn, khó debug, latency cao hơn.",
    tags: ["multi-agent", "architecture", "system"]
  },

  {
    id: "Q058",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Tại sao Agentic System dễ bị lỗi hơn Single-turn LLM và cần có Human-in-the-Loop?",
    options: [
      "Vì agent dùng nhiều điện hơn",
      "Vì lỗi ở bước sớm lan truyền và khuếch đại qua nhiều bước, có thể gây hậu quả thực tế không thể hoàn tác",
      "Vì agent không dùng được model mạnh",
      "Vì agent không có hệ thống logging"
    ],
    answer: "Vì lỗi ở bước sớm lan truyền và khuếch đại qua nhiều bước, có thể gây hậu quả thực tế không thể hoàn tác",
    explanation: "Error propagation: agent sai ở bước 2 → bước 3, 4, 5 đều dựa trên sai lầm đó → lỗi tích lũy. Hơn nữa, agent thực hiện hành động thực (gửi email, xóa file, đặt hàng) không thể 'undo' dễ dàng. HITL checkpoints tại các bước quan trọng: 'Tôi sắp gửi email này, bạn confirm không?' giảm rủi ro đáng kể.",
    tags: ["agent", "reliability", "hitl", "sâu"]
  },

  {
    id: "Q059",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Planning trong AI Agent đề cập đến điều gì?",
    options: [
      "Lập kế hoạch kinh doanh cho công ty AI",
      "Khả năng agent phân tích goal và tạo ra chuỗi bước hành động để đạt goal đó",
      "Tối ưu hóa lịch deploy của model",
      "Thiết kế database schema cho agent"
    ],
    answer: "Khả năng agent phân tích goal và tạo ra chuỗi bước hành động để đạt goal đó",
    explanation: "Planning: nhận high-level goal → decompose thành sub-tasks → xác định thứ tự và dependencies → execute. Các loại planning: (1) Zero-shot planning (nghĩ ngay trong 1 lần), (2) Tree-of-Thought (khám phá nhiều nhánh), (3) Iterative re-planning (replan khi có thông tin mới). Quality của planning ảnh hưởng trực tiếp đến success rate.",
    tags: ["planning", "agent", "reasoning"]
  },

  {
    id: "Q060",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Observation trong ReAct loop có vai trò gì?",
    options: [
      "Ghi log hành động của user",
      "Kết quả trả về từ tool execution, được đưa lại vào context để agent suy luận bước tiếp theo",
      "Đánh giá chất lượng output của agent",
      "Monitoring hiệu suất hệ thống"
    ],
    answer: "Kết quả trả về từ tool execution, được đưa lại vào context để agent suy luận bước tiếp theo",
    explanation: "ReAct loop: Thought → Action → **Observation** → Thought → ... Observation là 'ground truth' từ thế giới thực: kết quả search, response của API, nội dung file đọc được. Observation quan trọng vì nó cập nhật 'world model' của agent, cho phép adapt plan dựa trên reality thay vì chỉ dựa trên reasoning nội tâm.",
    tags: ["react-pattern", "observation", "agent", "sâu"]
  },

  {
    id: "Q061",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Self-correction trong AI Agent nghĩa là gì?",
    options: [
      "Agent tự sửa lỗi spelling trong output",
      "Agent nhận ra output/action trước không đúng và tự điều chỉnh mà không cần human can thiệp",
      "Tự động update model weights",
      "Sửa lỗi code trong agent framework"
    ],
    answer: "Agent nhận ra output/action trước không đúng và tự điều chỉnh mà không cần human can thiệp",
    explanation: "Self-correction: sau khi observe kết quả không như mong đợi → agent nhận ra sai → re-plan hoặc thử approach khác. Ví dụ: search không ra kết quả → thay đổi query → thử lại. Khả năng self-correction là yếu tố phân biệt agent robust với agent fragile. Cần cơ chế detect failure và max retry limit để tránh infinite loop.",
    tags: ["self-correction", "agent", "reliability"]
  },

  {
    id: "Q062",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "Trong Agentic Fit Framework, use case nào KHÔNG phù hợp với agentic approach?",
    options: [
      "Nghiên cứu và tổng hợp thông tin từ nhiều nguồn",
      "Trả lời câu hỏi FAQ đơn giản với knowledge base cố định",
      "Tự động hóa workflow phức tạp nhiều bước",
      "Lập kế hoạch và booking chuyến đi"
    ],
    answer: "Trả lời câu hỏi FAQ đơn giản với knowledge base cố định",
    explanation: "FAQ đơn giản: input rõ ràng, output xác định, không cần multi-step, không cần tools ngoài → Single-turn + RAG là đủ và tốt hơn. Agent overkill: phức tạp hơn, tốn kém hơn, slower, khó debug hơn. Dùng agentic khi: task ambiguous, nhiều bước, cần tools, cần adapt dựa trên intermediate results.",
    tags: ["agentic-fit", "use-case", "anti-pattern"]
  },

  {
    id: "Q063",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Tại sao Tool Schema (mô tả tool cho LLM) cần được viết cẩn thận?",
    options: [
      "Vì schema ảnh hưởng đến tốc độ chạy tool",
      "Vì LLM quyết định khi nào và cách gọi tool DỰA TRÊN mô tả — schema kém → LLM gọi sai tool hoặc sai params",
      "Vì schema phải tuân thủ JSON standard",
      "Vì schema ảnh hưởng đến billing"
    ],
    answer: "Vì LLM quyết định khi nào và cách gọi tool DỰA TRÊN mô tả — schema kém → LLM gọi sai tool hoặc sai params",
    explanation: "Tool schema gồm: name, description, parameters (với types, descriptions, examples, required/optional). LLM không 'biết' tool làm gì ngoài schema. Description mơ hồ → LLM gọi nhầm tool hoặc không gọi khi cần. Parameters không rõ → LLM truyền sai giá trị. Schema tốt = documentation tốt cho LLM, giống như API docs tốt cho developer.",
    tags: ["tool-use", "schema", "agent", "sâu"]
  },

  {
    id: "Q064",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Orchestrator trong Multi-Agent System có trách nhiệm gì?",
    options: [
      "Thực thi trực tiếp tất cả tool calls",
      "Phân task, điều phối các sub-agents, và tổng hợp kết quả để đạt goal tổng thể",
      "Quản lý infrastructure và deployment",
      "Viết code cho các agent khác"
    ],
    answer: "Phân task, điều phối các sub-agents, và tổng hợp kết quả để đạt goal tổng thể",
    explanation: "Orchestrator pattern: Orchestrator nhận high-level goal → phân tích task → assign sub-tasks cho specialist agents → monitor progress → handle failures → aggregate và synthesize results → trả về final output. Orchestrator thường là LLM mạnh nhất, sub-agents có thể dùng model nhỏ hơn, chuyên biệt hơn.",
    tags: ["orchestrator", "multi-agent", "architecture"]
  },

  {
    id: "Q065",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Scratchpad trong ReAct Agent là gì?",
    options: [
      "Bộ nhớ đệm tạm thời lưu kết quả tool",
      "Không gian trong context để agent viết reasoning steps trung gian — tương tự 'nháp' của người",
      "File log lưu toàn bộ lịch sử agent",
      "Giao diện debug của agent"
    ],
    answer: "Không gian trong context để agent viết reasoning steps trung gian — tương tự 'nháp' của người",
    explanation: "Scratchpad: phần trong context window dành cho agent 'nghĩ thành lời' trước khi hành động. Thought: 'User muốn book vé. Tôi cần biết ngày đi, ngày về, và điểm đến. Tôi sẽ hỏi...' Scratchpad làm reasoning transparent, dễ debug, và giúp agent tự kiểm tra logic trước khi commit to action.",
    tags: ["scratchpad", "react-pattern", "reasoning"]
  },

  {
    id: "Q066",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Tại sao Max Iteration Limit quan trọng trong agentic system?",
    options: [
      "Để tuân thủ SLA về response time",
      "Để tránh infinite loops khi agent bị stuck — giới hạn số bước tối đa trước khi dừng và báo lỗi",
      "Để kiểm soát số lượng tool calls",
      "Để giới hạn context window growth"
    ],
    answer: "Để tránh infinite loops khi agent bị stuck — giới hạn số bước tối đa trước khi dừng và báo lỗi",
    explanation: "Agent có thể bị stuck trong loop: Action → Observation thất bại → Re-plan → cùng Action → thất bại → ... vô hạn. Max iteration (ví dụ: 10–20 bước) là safety valve: vượt quá → dừng, log lý do, escalate to human hoặc return graceful error. Không có max iteration → tốn tiền không giới hạn, block resource, user chờ mãi.",
    tags: ["agent", "reliability", "safety", "sâu"]
  },

  {
    id: "Q067",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Trong kiến trúc agent, 'Perception' đề cập đến điều gì?",
    options: [
      "Khả năng agent nhìn thấy hình ảnh",
      "Cách agent nhận và xử lý input từ môi trường — text, data, tool results, sensor",
      "Đánh giá độ chính xác của agent",
      "Giao tiếp giữa các agent"
    ],
    answer: "Cách agent nhận và xử lý input từ môi trường — text, data, tool results, sensor",
    explanation: "Kiến trúc agent đầy đủ: Perception (nhận input) → Memory (lưu và truy xuất context) → Reasoning/Planning (LLM core) → Action (gọi tools, sinh output) → Observation (nhận feedback từ action). Perception quan trọng với multimodal agent — cần xử lý text, image, file, structured data khác nhau.",
    tags: ["agent-architecture", "perception", "system"]
  },

  {
    id: "Q068",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "Sự khác biệt giữa Deterministic Workflow và Agentic Workflow là gì?",
    options: [
      "Deterministic dùng Python, Agentic dùng JavaScript",
      "Deterministic có các bước cố định được lập trình sẵn, Agentic để LLM quyết định bước tiếp theo",
      "Deterministic nhanh hơn, Agentic chậm hơn",
      "Deterministic cần cloud, Agentic chạy local"
    ],
    answer: "Deterministic có các bước cố định được lập trình sẵn, Agentic để LLM quyết định bước tiếp theo",
    explanation: "Deterministic: developer viết if/else, step A → B → C cứng trong code. Predictable, fast, cheap, dễ test. Agentic: LLM quyết định 'bây giờ tôi nên làm gì' tại runtime. Flexible, handle edge cases tốt hơn, nhưng unpredictable hơn, tốn kém hơn. Rule of thumb: dùng deterministic khi có thể, agentic khi cần thiết.",
    tags: ["deterministic", "agentic", "workflow", "so-sánh"]
  },

  {
    id: "Q069",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Context Stuffing trong agent gây ra vấn đề gì?",
    options: [
      "Agent không thể gọi tools nữa",
      "Khi context window đầy, thông tin cũ bị cắt hoặc model bị distracted — giảm quality và tăng chi phí",
      "Agent không thể kết nối internet",
      "Agent phản hồi bằng ngôn ngữ sai"
    ],
    answer: "Khi context window đầy, thông tin cũ bị cắt hoặc model bị distracted — giảm quality và tăng chi phí",
    explanation: "Long agent runs: context tích lũy observation, reasoning, tool results → context window phình to → (1) Vượt limit: thông tin đầu bị truncate, agent quên mục tiêu, (2) Lost in the middle: LLM kém chú ý thông tin giữa context dài, (3) Cost tăng tuyến tính với context size. Giải pháp: summarize history, selective memory, context compression.",
    tags: ["context-window", "agent", "scalability", "sâu"]
  },

  {
    id: "Q070",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Hierarchical Agent Architecture có nghĩa là gì?",
    options: [
      "Agent có nhiều tầng security",
      "Cấu trúc nhiều cấp: high-level planner agent → mid-level executor agents → low-level tool calls",
      "Agent được tổ chức theo sơ đồ tổ chức công ty",
      "Agent có priority level khác nhau"
    ],
    answer: "Cấu trúc nhiều cấp: high-level planner agent → mid-level executor agents → low-level tool calls",
    explanation: "Hierarchical: CEO Agent (goal decomposition) → Manager Agents (sub-task planning) → Worker Agents (tool execution). Mỗi tầng có scope và responsibility riêng. Lợi điểm: scalable với task phức tạp, dễ parallelize, separation of concerns rõ ràng. Nhược: latency cao, phức tạp hơn, khó debug khi có lỗi.",
    tags: ["hierarchical", "multi-agent", "architecture"]
  },

  {
    id: "Q071",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Tại sao Structured Output (JSON mode) quan trọng trong agentic system?",
    options: [
      "Vì JSON đẹp hơn plain text",
      "Vì agent cần parse output của LLM để quyết định action tiếp theo — output unstructured gây parsing failures",
      "Vì JSON tiết kiệm token hơn",
      "Vì JSON là yêu cầu bắt buộc của API"
    ],
    answer: "Vì agent cần parse output của LLM để quyết định action tiếp theo — output unstructured gây parsing failures",
    explanation: "Trong agent loop, orchestrator cần parse LLM output để xác định: đây là tool call hay final answer? Tool nào? Params là gì? Nếu LLM trả text tự do, parsing unreliable → agent crash hoặc hallucinate action. JSON mode / function calling format đảm bảo output có thể parse deterministically → agent loop ổn định.",
    tags: ["structured-output", "agent", "reliability", "sâu"]
  },

  {
    id: "Q072",
    subject: "Hệ Thống AI & Agent",
    level: 2,
    question: "Episodic Memory trong agent là loại bộ nhớ gì?",
    options: [
      "Bộ nhớ lưu từng episode của series TV",
      "Lưu lại các interaction/experience cụ thể trong quá khứ để agent học từ kinh nghiệm",
      "Bộ nhớ tạm thời trong một session",
      "Bộ nhớ semantic về khái niệm và fact"
    ],
    answer: "Lưu lại các interaction/experience cụ thể trong quá khứ để agent học từ kinh nghiệm",
    explanation: "Episodic memory (lấy cảm hứng từ tâm lý học): lưu 'tôi đã làm X trong tình huống Y và kết quả là Z'. Ví dụ: 'Lần trước user hỏi về refund, approach A không hiệu quả, approach B thành công.' Agent có thể retrieve relevant episodes và apply lessons learned. Khác với semantic memory (factual knowledge) và working memory (current context).",
    tags: ["memory", "episodic", "agent"]
  },

  {
    id: "Q073",
    subject: "Hệ Thống AI & Agent",
    level: 1,
    question: "MCP (Model Context Protocol) là gì?",
    options: [
      "Giao thức đo lường hiệu suất model",
      "Chuẩn mở giúp LLM kết nối với tools và data sources bên ngoài theo cách nhất quán",
      "Phương pháp nén model để chạy trên thiết bị nhỏ",
      "Giao thức bảo mật cho AI API"
    ],
    answer: "Chuẩn mở giúp LLM kết nối với tools và data sources bên ngoài theo cách nhất quán",
    explanation: "MCP (Anthropic, 2024): chuẩn hóa cách LLM interact với external tools — giống USB-C cho AI. Thay vì mỗi tool cần custom integration, MCP cung cấp protocol chung: tool expose MCP server, LLM dùng MCP client để kết nối. Ecosystem tools MCP có thể plug-and-play với bất kỳ LLM hỗ trợ MCP.",
    tags: ["mcp", "tool-use", "protocol", "cơ-bản"]
  },

  {
    id: "Q074",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Tại sao Agentic System cần Logging và Tracing chi tiết hơn hệ thống phần mềm thông thường?",
    options: [
      "Vì law yêu cầu",
      "Vì agent runs dài hơn và non-deterministic — cần trace từng Thought/Action/Observation để debug khi có lỗi",
      "Vì LLM API yêu cầu logging",
      "Vì cần billing chính xác"
    ],
    answer: "Vì agent runs dài hơn và non-deterministic — cần trace từng Thought/Action/Observation để debug khi có lỗi",
    explanation: "Debug agent: 'Tại sao agent gửi email sai?' → cần replay toàn bộ Thought/Action/Observation trace. Không có trace → black box hoàn toàn. Tốt nhất: log full ReAct trace với timestamp, tool inputs/outputs, token usage mỗi step, error states. Tools như LangSmith, Helicone, custom tracing giúp visualize agent behavior để improve.",
    tags: ["logging", "tracing", "agent", "observability", "sâu"]
  },

  {
    id: "Q075",
    subject: "Hệ Thống AI & Agent",
    level: 3,
    question: "Grounding trong AI Agent đề cập đến điều gì?",
    options: [
      "Kết nối agent với nguồn điện",
      "Đảm bảo agent hành động dựa trên thông tin thực tế từ thế giới thật, không chỉ từ parametric knowledge",
      "Đặt giới hạn cho agent không được vượt qua",
      "Kết nối agent với database"
    ],
    answer: "Đảm bảo agent hành động dựa trên thông tin thực tế từ thế giới thật, không chỉ từ parametric knowledge",
    explanation: "Grounding: agent 'neo' reasoning vào thông tin thực (từ tools, documents, sensors) thay vì chỉ dùng knowledge có trong weights (có thể outdated, hallucinated). Ví dụ: thay vì nhớ giá cổ phiếu từ training data, agent gọi stock API để lấy giá thực. Grounding là cơ chế chính giảm hallucination trong agentic system.",
    tags: ["grounding", "agent", "reliability", "sâu"]
  }

];

/**
 * Lấy câu hỏi theo cấp độ và subject
 * @param {number} floor - Tầng hiện tại
 * @param {string[]} usedIds - ID đã dùng
 * @param {string|null} subject - Filter theo subject (null = tất cả)
 */
export function getQuestion(floor, usedIds = [], subject = null) {
  const level = Math.min(Math.ceil(floor / 3), 3);

  let pool = QUESTIONS.filter(
    (q) => q.level === level && !usedIds.includes(q.id)
  );

  if (subject) {
    const subjectPool = pool.filter((q) => q.subject === subject);
    if (subjectPool.length > 0) pool = subjectPool;
  }

  if (pool.length === 0) {
    const fallback = QUESTIONS.filter((q) => !usedIds.includes(q.id));
    if (fallback.length === 0) return null;
    return fallback[Math.floor(Math.random() * fallback.length)];
  }

  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Thống kê dataset
 */
export const DATASET_STATS = {
  total: 75,
  bySubject: {
    "LLM & Cách Hoạt Động": 25,
    "Building AI Product": 25,
    "Hệ Thống AI & Agent": 25,
  },
  byLevel: {
    1: 24,
    2: 30,
    3: 21,
  },
};
