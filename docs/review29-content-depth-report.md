# تقرير تعميق المحتوى — مراجعة 2026-12-29

## منهج القياس
عدد كلمات الشرح العربي = `explanationAr` + فقرات `sections[].paragraphs.ar`، بعد إزالة تكرار `(course, slug)`.
لا يشمل الملخصات والأهداف وشرح الكود والجداول والتمارين وشرح الاختبار.

## قبل / بعد (1752 درسًا، 81 كورسًا مقاسًا)
- قبل: وسيط 370 كلمة، متوسط 423، دروس <300 كلمة: **538/1752**.
- بعد: وسيط 380 كلمة، متوسط 438، دروس <300 كلمة: **400/1752**.
- بـ`explanationAr` وحده: 1553/1752 تحت 300 (وسيط 174) — دروس كثيرة تعتمد على sections؛ التعريف يغير النتيجة جوهريًا.
- ملحوظة: مجلدات الكورسات 82 والمقاس 81؛ كورس HTML ببنية دروس مختلفة غير ممثل بنفس الطريقة. ملفا تجميع (cpp/git-github) فشل استيرادهما لامتدادات ناقصة لكن دروس أجزائهما التُقطت والمجموع 1752 مطابق للتقرير.

## الكورسات العاجلة السبعة — اكتملت تحت العتبة
كل الدروس الـ68 تحت 300 أخذت قسمًا ثنائي اللغة جديدًا (شرح من الصفر + مثال + مخرجات حرفية):
angular 4، laravel 10، ccna 16، data-analysis 18، computer-vision 20. django وgenerative-ai لم يكن فيهما درس تحت العتبة.
بعد: كل السبعة 0 درس <300 (وسيط angular 437، laravel 444، ccna 386، data-analysis 379، computer-vision 386، django 843، generative-ai 440).

## كورسات مهمة عُمّقت إضافيًا (قسم جديد لكل درس قصير)
- docker: 20 درسًا → 0 تحت 300 (وسيط 317).
- google-cloud: 20 درسًا → 4 تحت 300 (وسيط 309).
- mlops: 20 درسًا → 5 تحت 300 (وسيط 308).
- mongodb: 21 درسًا → 18 تحت 300 (وسيط 135→256) — يحتاج جولة ثانية.
- site-reliability-engineering: 21 درسًا → 18 تحت 300 (وسيط 164→284) — يحتاج جولة ثانية.
- data-visualization: 22 درسًا → 16 تحت 300 (وسيط 175→286) — يحتاج جولة ثانية.
- object-oriented-programming: 21 درسًا → 14 تحت 300 (وسيط 182→294) — يحتاج جولة ثانية.

## أخطاء عددية من التقرير أُصلحت (تحقق حسابي)
1. computer-vision/cnn-architecture: مجال استقبال 22→18.
2. data-analysis/descriptive-statistics: std 282.5→280.0، iqr 45→35، cv 1.35→1.34.
3. generative-ai/transformers-attention: student 80.42%→80.01%.

## تنويع المصادر (كانت مصدرًا واحدًا لكل الدروس)
rust: 21 مصدرًا فريدًا/21، php: 21/21، ccna: 22/36 (صفحة Cisco ما تزال 10)، discrete-math: 4/21، probability-statistics: 2/21.
تنبيه: روابط موضوعية قياسية لم تُجلب حيًا كلها للتحقق؛ يلزم فحص روابط قبل اعتماد نهائي.

## تخفيف درس Python الأول
python-basics: 976→738 كلمة عربية، أقسام 10→8، مدة 90→60 دقيقة. نُقل قسما CPython والكتابة الديناميكية و3 أسئلة اختبار متقدمة إلى python-types-and-operators (494→759 كلمة، اختبار 4→7)، وأُضيفت 3 أسئلة مبتدئين للدرس الأول. slugs والترتيب بلا تغيير.

## الجمل القالبية (قياس، لم تُعد كتابتها منهجيًا بعد)
الأكثر تكرارًا: ثلاث صيغ "شغّل المثال وغيّر قيمة" في 42 درسًا/كورسين، "قبل أي تفصيل متقدم شغّل مثالًا صغيرًا" في 39 درسًا، تعريف الطرفية في 27 درسًا/27 كورسًا، نصوص درس صفر في 26 درسًا، جمل Agile مكررة 24 درسًا، قالب جداول UI/UX في 21 درسًا.
الأقسام الجديدة كُتبت بلا قالبية. المتبقي: قرار أي تكرار سقالة درس صفر مقصودة وأيها حشو، ثم إعادة كتابة داخل الكورس أولًا (Agile وUI/UX).

## تدقيق النسخ/التراخيص
آلي على 1752 درسًا: 0 درس بلا حقل source، 0 فقرة إنجليزية طويلة (≥40 كلمة) مكررة حرفيًا بين كورسات، 697 فقرة ≥120 كلمة، علامات إسناد قليلة. عينتا بحث عبارات دقيقة (Node.js وGit) لم تجدا مصدرًا منسوخًا حرفيًا.
لا نص منسوخ مثبت → لا إعادة كتابة ترخيصية. حدود: ليس مقارنة ويب شاملة، العربية لم تُفحص خارجيًا، تراخيص مقتطفات الكود لم تُدقق شاملًا، ووجود source إسناد لا إثبات ترخيص إعادة استخدام.

## فحوص الأمثلة
مقتطفات Python في الأقسام الجديدة نُفذت وقورنت مخرجاتها حرفيًا وصُححت أخطاء متوقعة عدة (باستثناء sklearn غير المثبتة في بيئة الفحص). أمثلة Angular/Laravel وmongosh وDocker وgcloud وYAML توضيحية بمخرجات متوقعة ولم تُنفذ في بيئاتها الحقيقية.

## المتبقي الدقيق
400 درس تحت 300 في القائمة الملحقة أدناه (كورس/درس/كلمات/عجز). الأكبر: ccnp 33، css 22، data-engineering وpostgresql وsoftware-architecture وdesign-patterns وdata-science وbusiness-intelligence كلٌّ 20، system-design 19.
أولوية تالية مقترحة: جولة ثانية لـmongodb/SRE/data-visualization/OOP (عجز صغير لكل درس)، ثم data-engineering فpostgresql فبقية المهمة، ثم التحسين (power-bi 11، calculus 10، react 7...).

Remaining lessons under 300 Arabic words (explanationAr+sections): 400

## business-intelligence
- bi-governance-cost-adoption-value: 230 words, deficit 70
- alerts-scheduled-reports-distribution-adoption: 239 words, deficit 61
- self-service-semantic-layer-certified-metrics: 241 words, deficit 59
- data-storytelling-executive-presentation: 242 words, deficit 58
- sales-marketing-analytics-funnel-cohort-retention: 244 words, deficit 56
- bi-tools-comparison-powerbi-tableau-looker: 245 words, deficit 55
- forecasting-whatif-scenarios-bi: 247 words, deficit 53
- finance-operations-analytics-margin-inventory: 249 words, deficit 51
- dashboard-design-visual-ux-story: 250 words, deficit 50
- business-questions-kpis-metric-definitions: 253 words, deficit 47
- analytical-sql-cte-window-reports: 254 words, deficit 46
- row-level-security-governance-bi: 255 words, deficit 45
- business-intelligence-capstone-executive-dashboard: 256 words, deficit 44
- data-quality-lineage-documentation: 259 words, deficit 41
- bi-performance-aggregations-incremental-refresh: 259 words, deficit 41
- data-sources-import-sql-csv-apis: 261 words, deficit 39
- star-schema-fact-dimension-modeling: 264 words, deficit 36
- data-warehouse-lakehouse-medallion-layers: 264 words, deficit 36
- dax-measures-calculated-columns-filter-context: 268 words, deficit 32
- data-cleaning-transform-power-query-etl: 277 words, deficit 23
## calculus
- taylor-series-approximation: 265 words, deficit 35
- antiderivatives-indefinite-integrals: 274 words, deficit 26
- derivative-rules-power-product-quotient: 276 words, deficit 24
- partial-derivatives-gradient: 285 words, deficit 15
- calculus-ml-physics-applications: 292 words, deficit 8
- chain-rule-trig-exp-log: 293 words, deficit 7
- integration-substitution-parts: 294 words, deficit 6
- differential-equations-growth-project: 297 words, deficit 3
- sequences-series-convergence: 298 words, deficit 2
- fundamental-theorem-calculus: 299 words, deficit 1
## ccnp
- ccnp-aaa-management-security: 244 words, deficit 56
- ccnp-network-assurance: 247 words, deficit 53
- ccnp-python-network-automation: 249 words, deficit 51
- ccnp-ospfv3-ipv6-routing: 251 words, deficit 49
- ccnp-config-management-git: 257 words, deficit 43
- ccnp-enterprise-wireless: 258 words, deficit 42
- ccnp-network-apis-yang: 258 words, deficit 42
- ccnp-qos-queuing-policing-shaping: 260 words, deficit 40
- ccnp-nat-acl-firewall-zones: 262 words, deficit 38
- ccnp-qos-classification-marking: 265 words, deficit 35
- ccnp-branch-design-project: 266 words, deficit 34
- ccnp-performance-capacity: 266 words, deficit 34
- ccnp-routing-design-project: 267 words, deficit 33
- ccnp-bgp-policy-attributes: 269 words, deficit 31
- ccnp-troubleshooting-methodology: 270 words, deficit 30
- ccnp-high-availability-resilience: 270 words, deficit 30
- ccnp-redistribution-filtering: 271 words, deficit 29
- ccnp-etherchannel-lacp: 272 words, deficit 28
- ccnp-eigrp: 275 words, deficit 25
- ccnp-virtualization-vxlan-evpn: 275 words, deficit 25
- ccnp-troubleshooting-labs: 278 words, deficit 22
- ccnp-fhrp-hsrp-vrrp: 279 words, deficit 21
- ccnp-wan-mpls-sdwan: 279 words, deficit 21
- ccnp-bgp-fundamentals: 283 words, deficit 17
- ccnp-multicast-igmp-pim: 284 words, deficit 16
- ccnp-vrf-pbr-ipsla: 284 words, deficit 16
- ccnp-gre-ipsec-dmvpn: 284 words, deficit 16
- ccnp-capstone-enterprise-network: 287 words, deficit 13
- ccnp-campus-design-project: 289 words, deficit 11
- ccnp-switchport-security-dhcp-dai: 291 words, deficit 9
- ccnp-ospf-multiarea: 291 words, deficit 9
- ccnp-stp-rstp-mst: 294 words, deficit 6
- ccnp-8021x-nac: 295 words, deficit 5
## computational-thinking
- constraints-tradeoffs-optimization: 258 words, deficit 42
- sequence-selection-iteration: 261 words, deficit 39
- pattern-recognition: 262 words, deficit 38
- representing-problems: 262 words, deficit 38
- abstraction: 264 words, deficit 36
- debugging-systematically: 266 words, deficit 34
- decomposition: 268 words, deficit 32
- framing-the-problem: 271 words, deficit 29
- algorithms-and-pseudocode: 276 words, deficit 24
- real-world-case-study: 277 words, deficit 23
- logic-conditions-edge-cases: 280 words, deficit 20
- searching-and-sorting-thinking: 281 words, deficit 19
- problem-solving-strategies: 281 words, deficit 19
- efficiency-and-big-o: 282 words, deficit 18
- capstone-problem-solving-project: 282 words, deficit 18
- automation-and-ai-thinking: 284 words, deficit 16
- testing-verification-generalization: 291 words, deficit 9
## cryptography
- bytes-encoding-hex-base64: 256 words, deficit 44
- digital-signatures-ed25519: 270 words, deficit 30
- key-derivation-hkdf-pbkdf2: 271 words, deficit 29
- hmac-mac-integrity-auth: 286 words, deficit 14
- aead-aes-gcm-chacha20: 292 words, deficit 8
- rsa-public-key-encryption: 293 words, deficit 7
## css
- attribute-selectors: 75 words, deficit 225
- pseudo-classes-elements: 98 words, deficit 202
- combinators: 125 words, deficit 175
- getting-started-css: 167 words, deficit 133
- selectors: 192 words, deficit 108
- box-model: 192 words, deficit 108
- css-responsive-project: 195 words, deficit 105
- css-transforms: 217 words, deficit 83
- multicolumn: 225 words, deficit 75
- css-architecture-bem: 227 words, deficit 73
- flexbox-grid: 234 words, deficit 66
- css-debugging: 240 words, deficit 60
- css-functions: 244 words, deficit 56
- css-animations: 248 words, deficit 52
- css-custom-properties: 261 words, deficit 39
- container-queries: 266 words, deficit 34
- css-accessibility: 281 words, deficit 19
- css-performance: 283 words, deficit 17
- organizing-css: 287 words, deficit 13
- css-text: 290 words, deficit 10
- cascade-layers: 292 words, deficit 8
- writing-modes: 295 words, deficit 5
## data-engineering
- orchestration-airflow-dags: 205 words, deficit 95
- apis-files-ingestion-landing-zone: 206 words, deficit 94
- sql-for-data-engineering: 208 words, deficit 92
- data-quality-contracts: 210 words, deficit 90
- cloud-data-platforms: 210 words, deficit 90
- data-architecture-design: 213 words, deficit 87
- batch-processing-spark: 215 words, deficit 85
- observability-lineage-slas: 216 words, deficit 84
- security-privacy-governance: 216 words, deficit 84
- performance-cost-optimization: 216 words, deficit 84
- pipeline-testing-cicd: 219 words, deficit 81
- data-engineering-capstone: 219 words, deficit 81
- stream-processing-windows-watermarks: 226 words, deficit 74
- python-etl-extract-transform-load: 234 words, deficit 66
- data-modeling-star-schema-scd: 234 words, deficit 66
- lakehouse-delta-iceberg: 234 words, deficit 66
- databases-cdc-incremental-watermarks: 237 words, deficit 63
- elt-dbt-models-tests: 239 words, deficit 61
- streaming-kafka-events: 246 words, deficit 54
- data-formats-csv-json-parquet-avro: 273 words, deficit 27
## data-science
- model-tuning-overfitting-regularization: 225 words, deficit 75
- tables-csv-pandas-dataframe: 233 words, deficit 67
- groupby-merge-sql-for-data-science: 236 words, deficit 64
- ab-testing-causal-measurement: 238 words, deficit 62
- data-visualization-honest-charts: 240 words, deficit 60
- time-series-forecasting: 243 words, deficit 57
- clustering-pca-unsupervised: 244 words, deficit 56
- classification-logistic-confusion-matrix: 249 words, deficit 51
- multiple-regression-evaluation-leakage: 251 words, deficit 49
- feature-engineering-pipelines-validation: 251 words, deficit 49
- text-classification-tfidf-nlp-basics: 252 words, deficit 48
- data-science-capstone-portfolio-project: 253 words, deficit 47
- descriptive-statistics-distributions: 254 words, deficit 46
- model-deployment-monitoring-ethics: 255 words, deficit 45
- probability-sampling-bias: 259 words, deficit 41
- decision-trees-random-forests: 259 words, deficit 41
- python-essentials-for-data: 262 words, deficit 38
- correlation-linear-regression: 276 words, deficit 24
- data-cleaning-missing-duplicates-types: 280 words, deficit 20
- statistical-inference-confidence-pvalue: 290 words, deficit 10
## data-visualization
- unit1-project-first-report-chart: 259 words, deficit 41
- distribution-histogram-box: 261 words, deficit 39
- dashboards-streamlit: 270 words, deficit 30
- part-to-whole-pie-treemap: 271 words, deficit 29
- capstone-data-story-dashboard: 271 words, deficit 29
- first-chart-matplotlib-bar: 272 words, deficit 28
- storytelling-with-data: 274 words, deficit 26
- ethics-misleading-charts-privacy: 276 words, deficit 24
- professional-workflow-portfolio: 278 words, deficit 22
- interactive-charts-plotly: 279 words, deficit 21
- line-charts-time-series: 286 words, deficit 14
- dashboard-design-performance-sharing: 286 words, deficit 14
- chart-anatomy-choosing-by-question: 289 words, deficit 11
- heatmaps-small-multiples-advanced-choice: 291 words, deficit 9
- maps-geospatial-choropleth: 295 words, deficit 5
- color-labels-accessibility-basics: 297 words, deficit 3
## database-fundamentals
- nosql-data-modeling-patterns: 268 words, deficit 32
- indexing-btree-hash-composite: 273 words, deficit 27
- concurrency-locking-mvcc-isolation: 276 words, deficit 24
- recovery-wal-checkpoints-backup: 276 words, deficit 24
- integrity-constraints-views-triggers: 277 words, deficit 23
- database-operations-ha-migrations-monitoring: 277 words, deficit 23
- query-processing-optimization: 279 words, deficit 21
- er-to-relational-mapping: 288 words, deficit 12
- oltp-olap-warehousing-star-schema: 289 words, deficit 11
- distributed-databases-replication-sharding-cap: 294 words, deficit 6
- capstone-clinic-database: 294 words, deficit 6
- data-models-relational-nosql-map: 295 words, deficit 5
- choosing-database-design-review: 297 words, deficit 3
- relational-algebra: 299 words, deficit 1
## design-patterns
- bridge-pattern: 215 words, deficit 85
- decorator-pattern: 225 words, deficit 75
- facade-pattern: 227 words, deficit 73
- flyweight-pattern: 228 words, deficit 72
- prototype-pattern: 232 words, deficit 68
- command-memento-patterns: 233 words, deficit 67
- composite-pattern: 236 words, deficit 64
- adapter-pattern: 238 words, deficit 62
- factory-method-pattern: 242 words, deficit 58
- observer-mediator-patterns: 245 words, deficit 55
- strategy-template-method: 246 words, deficit 54
- iterator-chain-of-responsibility: 246 words, deficit 54
- abstract-factory-pattern: 248 words, deficit 52
- patterns-capstone-checkout: 248 words, deficit 52
- visitor-interpreter-patterns: 255 words, deficit 45
- solid-principles: 258 words, deficit 42
- singleton-pattern: 264 words, deficit 36
- state-pattern: 274 words, deficit 26
- proxy-pattern: 283 words, deficit 17
- builder-pattern: 284 words, deficit 16
## discrete-math
- recursion-sequences-recurrences: 293 words, deficit 7
- permutations-combinations-binomial: 294 words, deficit 6
## google-cloud
- bigquery-analytics: 290 words, deficit 10
- google-cloud-architecture-design: 292 words, deficit 8
- gke-kubernetes-basics: 297 words, deficit 3
- dataflow-dataproc-pipelines: 297 words, deficit 3
## javascript
- js-unit-3-project: 64 words, deficit 236
- js-capstone-project: 78 words, deficit 222
- js-unit-2-project: 142 words, deficit 158
- observers-and-browser-apis: 164 words, deficit 136
- performance-memory-patterns: 238 words, deficit 62
- this-binding: 285 words, deficit 15
## kubernetes
- helm-charts-values: 254 words, deficit 46
- deployments-replicas-rollouts: 262 words, deficit 38
- jobs-cronjobs-workload-types: 267 words, deficit 33
- ingress-tls-routing: 269 words, deficit 31
- kubectl-namespaces-labels: 274 words, deficit 26
- troubleshooting-debugging: 277 words, deficit 23
- production-readiness-managed-cost: 281 words, deficit 19
- services-dns-discovery: 282 words, deficit 18
- security-rbac-network-policies: 282 words, deficit 18
- capstone-store-platform: 282 words, deficit 18
- autoscaling-scheduling: 288 words, deficit 12
- storage-pv-pvc-statefulset: 289 words, deficit 11
- gitops-cicd-delivery: 289 words, deficit 11
- probes-resources-limits: 293 words, deficit 7
- configmaps-secrets-env: 298 words, deficit 2
- upgrades-backup-disaster-recovery: 298 words, deficit 2
## logic
- equivalence-laws-simplification: 266 words, deficit 34
- truth-tables-tautology: 284 words, deficit 16
- arguments-inference-rules: 292 words, deficit 8
- proof-methods: 295 words, deficit 5
## machine-learning
- time-series-forecasting: 265 words, deficit 35
- imbalanced-data-thresholds-costs: 271 words, deficit 29
- clustering-kmeans-dbscan: 277 words, deficit 23
- dimensionality-reduction-pca: 277 words, deficit 23
- hyperparameter-tuning-pipelines: 278 words, deficit 22
- gradient-boosting-xgboost: 278 words, deficit 22
- text-classification-tfidf: 278 words, deficit 22
- deployment-monitoring-drift: 280 words, deficit 20
- logistic-regression-classification: 285 words, deficit 15
- overfitting-regularization-bias-variance: 285 words, deficit 15
- evaluation-metrics-confusion-roc: 289 words, deficit 11
- recommender-systems: 292 words, deficit 8
## mlops
- mlops-deployment-strategies-canary: 283 words, deficit 17
- mlops-model-testing-validation: 292 words, deficit 8
- mlops-experiment-tracking-mlflow: 293 words, deficit 7
- mlops-monitoring-observability: 295 words, deficit 5
- mlops-serving-patterns-apis: 299 words, deficit 1
## mongodb
- aggregation-pipeline-basics: 242 words, deficit 58
- update-operators-upsert: 244 words, deficit 56
- nosql-landscape-choosing-database: 244 words, deficit 56
- security-auth-rbac-tls: 245 words, deficit 55
- backup-restore-monitoring-profiler: 245 words, deficit 55
- aggregation-advanced-lookup-facet: 246 words, deficit 54
- indexes-explain-performance: 248 words, deficit 52
- capstone-production-store-nosql: 250 words, deficit 50
- replica-sets-read-write-concern: 252 words, deficit 48
- delete-bulkwrite-crud-project: 255 words, deficit 45
- atlas-search-vector-change-streams: 256 words, deficit 44
- drivers-node-python-connection-pooling: 257 words, deficit 43
- sharding-shard-key-scaling: 260 words, deficit 40
- insert-find-crud-basics: 261 words, deficit 39
- schema-validation-design-patterns: 262 words, deficit 38
- query-operators-arrays-embedded: 264 words, deficit 36
- transactions-atomicity-sessions: 270 words, deficit 30
- projection-sort-pagination-cursor: 273 words, deficit 27
## natural-language-processing
- nlp-ngrams-language-models: 278 words, deficit 22
- nlp-translation-summarization-qa-rag: 297 words, deficit 3
## object-oriented-programming
- design-patterns-behavioral: 275 words, deficit 25
- constructors-invariants: 279 words, deficit 21
- composition-over-inheritance: 287 words, deficit 13
- design-patterns-structural: 287 words, deficit 13
- oop-capstone-library-system: 287 words, deficit 13
- solid-srp-ocp: 289 words, deficit 11
- design-patterns-creational: 289 words, deficit 11
- dunder-equality-hash-repr: 291 words, deficit 9
- refactoring-legacy-antipatterns: 291 words, deficit 9
- polymorphism-duck-typing: 292 words, deficit 8
- testing-oop-fakes-mocks: 294 words, deficit 6
- dataclasses-value-objects-immutability: 295 words, deficit 5
- objects-classes-first-steps: 297 words, deficit 3
- attributes-methods-self: 299 words, deficit 1
## postgresql
- views-cte-window-analytics: 176 words, deficit 124
- full-text-search-trigram: 196 words, deficit 104
- jsonb-arrays-ranges: 203 words, deficit 97
- monitoring-tuning-operations: 212 words, deficit 88
- querying-postgres-essentials: 216 words, deficit 84
- ddl-constraints-schemas-migrations: 223 words, deficit 77
- security-hardening-connections: 223 words, deficit 77
- roles-privileges-row-security: 227 words, deficit 73
- partitioning-pooling-scaling: 231 words, deficit 69
- backup-restore-point-in-time-recovery: 232 words, deficit 68
- replication-high-availability: 232 words, deficit 68
- triggers-audit-notify: 236 words, deficit 64
- index-types-gin-gist-brin: 237 words, deficit 63
- mvcc-vacuum-bloat: 237 words, deficit 63
- plpgsql-functions-procedures: 240 words, deficit 60
- indexes-btree-advanced: 250 words, deficit 50
- postgresql-capstone-production: 250 words, deficit 50
- explain-query-planning-statistics: 257 words, deficit 43
- transactions-isolation-locking: 261 words, deficit 39
- data-types-identity-sequences: 263 words, deficit 37
## power-bi
- dax-ranking-topn-conditional: 267 words, deficit 33
- dax-aggregation-relationship-functions: 270 words, deficit 30
- power-bi-service-publish-workspaces-apps: 272 words, deficit 28
- dax-variables-iterators-advanced: 275 words, deficit 25
- dax-cumulative-moving-average-patterns: 278 words, deficit 22
- report-dax-performance-governance: 280 words, deficit 20
- dax-time-intelligence-ytd-mtd-yoy: 291 words, deficit 9
- dax-calculated-columns-vs-measures: 292 words, deficit 8
- row-level-security-dynamic-userprincipalname: 295 words, deficit 5
- build-star-model-hands-on-checkpoint: 298 words, deficit 2
- relationships-cardinality-cross-filter: 298 words, deficit 2
## python
- python-unit-2-project: 103 words, deficit 197
- python-unit-1-project: 115 words, deficit 185
- python-capstone-project: 142 words, deficit 158
- python-web-apis-architecture: 149 words, deficit 151
- python-iterators-generators-decorators: 204 words, deficit 96
- python-dicts-sets: 242 words, deficit 58
## react
- react-unit-2-project: 72 words, deficit 228
- react-capstone-project: 74 words, deficit 226
- react-unit-1-project: 76 words, deficit 224
- state-architecture-scaling: 120 words, deficit 180
- forms-controlled-uncontrolled: 125 words, deficit 175
- react-19-actions-hooks: 154 words, deficit 146
- lists-keys-conditional-rendering: 288 words, deficit 12
## site-reliability-engineering
- sre-security-access-secrets: 264 words, deficit 36
- reliability-cost-finops-tradeoffs: 267 words, deficit 33
- sre-capstone-production-readiness: 270 words, deficit 30
- dashboards-slo-project-unit1: 272 words, deficit 28
- chaos-engineering-game-days: 272 words, deficit 28
- sre-org-prr-engagement: 272 words, deficit 28
- automation-iac-toil-elimination: 275 words, deficit 25
- performance-bottlenecks-caching-queues: 276 words, deficit 24
- capacity-planning-load-testing: 278 words, deficit 22
- incident-management-severity-roles: 282 words, deficit 18
- observability-logs-metrics-traces: 284 words, deficit 16
- reliability-patterns-retries-timeouts: 284 words, deficit 16
- release-engineering-canary-flags: 285 words, deficit 15
- golden-signals-red-use: 287 words, deficit 13
- disaster-recovery-rto-rpo-multiregion: 289 words, deficit 11
- blameless-postmortem: 290 words, deficit 10
- alerting-burn-rate-oncall: 293 words, deficit 7
- troubleshooting-methodology: 299 words, deficit 1
## soc-incident-response
- containment-eradication-recovery-decisions: 287 words, deficit 13
- playbooks-tabletop-exercises: 299 words, deficit 1
## software-architecture
- scalability-load-balancing: 211 words, deficit 89
- deployment-cloud-cicd: 216 words, deficit 84
- observability-monitoring: 219 words, deficit 81
- adr-c4-documentation: 219 words, deficit 81
- microservices-architecture: 227 words, deficit 73
- security-architecture: 228 words, deficit 72
- api-design-integration: 232 words, deficit 68
- architecture-review-evolution: 232 words, deficit 68
- requirements-constraints-tradeoffs: 236 words, deficit 64
- architecture-capstone-ecommerce: 239 words, deficit 61
- event-driven-architecture: 244 words, deficit 56
- messaging-queues-pubsub: 244 words, deficit 56
- caching-performance-architecture: 244 words, deficit 56
- reliability-resilience-patterns: 250 words, deficit 50
- data-architecture-cqrs-event-sourcing: 258 words, deficit 42
- ddd-bounded-contexts: 261 words, deficit 39
- modular-monolith: 264 words, deficit 36
- layered-architecture: 265 words, deficit 35
- mvc-client-server-styles: 268 words, deficit 32
- hexagonal-clean-architecture: 270 words, deficit 30
## sql
- set-operations-conditional-aggregation: 291 words, deficit 9
## system-design
- design-news-feed-social: 234 words, deficit 66
- design-video-streaming-file-sharing: 253 words, deficit 47
- security-cost-tradeoffs-interview-method: 255 words, deficit 45
- reliability-observability-slo: 260 words, deficit 40
- queues-and-async-processing: 262 words, deficit 38
- design-chat-messaging: 264 words, deficit 36
- caching-and-cdn: 266 words, deficit 34
- replication-consistency-cap: 266 words, deficit 34
- scaling-and-load-balancing: 268 words, deficit 32
- object-storage-media-delivery: 268 words, deficit 32
- search-feeds-data-pipelines: 269 words, deficit 31
- monolith-microservices-api-gateway: 270 words, deficit 30
- capstone-design-complete-system: 272 words, deficit 28
- rate-limiting-retries-idempotency: 274 words, deficit 26
- design-url-shortener: 274 words, deficit 26
- design-ecommerce-checkout-payments: 276 words, deficit 24
- sharding-consistent-hashing: 279 words, deficit 21
- databases-sql-nosql-indexing: 285 words, deficit 15
- requirements-and-estimation: 295 words, deficit 5
## tableau
- tableau-sets-topn-dynamic-segmentation: 269 words, deficit 31
- tableau-basic-charts-show-me-choice: 272 words, deficit 28
- tableau-calculated-fields-logic: 274 words, deficit 26
- tableau-table-calculations-running-rank-percent: 274 words, deficit 26
- tableau-string-date-functions-aggregation: 278 words, deficit 22
- tableau-parameters-what-if-analysis: 279 words, deficit 21
- tableau-dashboard-actions-interactivity: 280 words, deficit 20
- tableau-dashboard-design-layout-devices: 282 words, deficit 18
- tableau-stories-data-narrative-annotations: 285 words, deficit 15
- tableau-lod-fixed-include-exclude: 286 words, deficit 14
- tableau-publishing-public-server-cloud-permissions: 288 words, deficit 12
- tableau-dimensions-measures-field-types: 290 words, deficit 10
- tableau-extracts-vs-live-refresh: 292 words, deficit 8
- tableau-relationships-joins-blends-unions: 297 words, deficit 3
- tableau-connect-data-sources-prep: 299 words, deficit 1