import type { Course, CourseLesson } from "@/data/course-types";
import { dayZeroUnit1Lessons } from "@/data/courses/day-zero/unit-1";
import { cssUnit1Lessons } from "@/data/courses/css/unit-1-foundations";
import { cssUnit2Lessons } from "@/data/courses/css/unit-2-cascade-sizing";
import { cssUnit3Lessons } from "@/data/courses/css/unit-3-architecture-layout";
import { cssUnit4Lessons } from "@/data/courses/css/unit-4-modern-capstone";
import { tailwindUnit1Lessons } from "@/data/courses/tailwind-css/unit-1-utility-foundations";
import { tailwindUnit2Lessons } from "@/data/courses/tailwind-css/unit-2-responsive-components";
import { tailwindUnit3Lessons } from "@/data/courses/tailwind-css/unit-3-system-production";
import { jsUnit1Lessons } from "@/data/courses/javascript/unit-1-foundations";
import { jsUnit2Lessons } from "@/data/courses/javascript/unit-2-data-structures";
import { jsUnit3Lessons } from "@/data/courses/javascript/unit-3-browser-security";
import { jsUnit4Lessons } from "@/data/courses/javascript/unit-4-async-capstone";
import { jsUnit5Lessons } from "@/data/courses/javascript/unit-5-advanced-patterns-pwa";
import { reactUnit1Lessons } from "@/data/courses/react/unit-1-foundations";
import { reactUnit2Lessons } from "@/data/courses/react/unit-2-hooks";
import { reactUnit3Lessons } from "@/data/courses/react/unit-3-architecture-capstone";
import { reactUnit4Lessons } from "@/data/courses/react/unit-4-advanced-ecosystem";
import { pythonUnit1Lessons } from "@/data/courses/python/unit-1-foundations";
import { pythonUnit2Lessons } from "@/data/courses/python/unit-2-oop-stdlib";
import { pythonUnit3Lessons } from "@/data/courses/python/unit-3-advanced-capstone";
import { pythonUnit4Lessons } from "@/data/courses/python/unit-4-ai-bridge";
import { angularUnit1Lessons } from "@/data/courses/angular/unit-1-foundations";
import { angularUnit2Lessons } from "@/data/courses/angular/unit-2-di-forms-http";
import { angularUnit3Lessons } from "@/data/courses/angular/unit-3-architecture-capstone";
import { javaUnit1Lessons } from "@/data/courses/java/unit-1-foundations";
import { javaUnit2Lessons } from "@/data/courses/java/unit-2-core-apis";
import { javaUnit3Lessons } from "@/data/courses/java/unit-3-advanced-capstone";
import { tsUnit1Lessons } from "@/data/courses/typescript/unit-1-foundations";
import { tsUnit2Lessons } from "@/data/courses/typescript/unit-2-type-system";
import { tsUnit3Lessons } from "@/data/courses/typescript/unit-3-architecture-capstone";
import { vueUnit1Lessons } from "@/data/courses/vue/unit-1-foundations";
import { vueUnit2Lessons } from "@/data/courses/vue/unit-2-routing-state";
import { vueUnit3Lessons } from "@/data/courses/vue/unit-3-production-capstone";
import { nextjsUnit1Lessons } from "@/data/courses/nextjs/unit-1-app-router";
import { nextjsUnit2Lessons } from "@/data/courses/nextjs/unit-2-fullstack-patterns";
import { nextjsUnit3Lessons } from "@/data/courses/nextjs/unit-3-production-capstone";
import { nextjsUnit4Lessons } from "@/data/courses/nextjs/unit-4-advanced-caching-production";
import { nodejsUnit1Lessons } from "@/data/courses/nodejs/unit-1-runtime-core";
import { nodejsUnit2Lessons } from "@/data/courses/nodejs/unit-2-apis-data-security";
import { nodejsUnit3Lessons } from "@/data/courses/nodejs/unit-3-production-capstone";
import { nodejsUnit4Lessons } from "@/data/courses/nodejs/unit-4-fullstack-advanced";
import { nestjsUnit1Lessons } from "@/data/courses/nestjs/unit-1-foundations";
import { nestjsUnit2Lessons } from "@/data/courses/nestjs/unit-2-api-security";
import { nestjsUnit3Lessons } from "@/data/courses/nestjs/unit-3-data-platform";
import { nestjsUnit4Lessons } from "@/data/courses/nestjs/unit-4-production-capstone";
import { djangoUnit1Lessons } from "@/data/courses/django/unit-1-mvt-foundations";
import { djangoUnit2Lessons } from "@/data/courses/django/unit-2-auth-security";
import { djangoUnit3Lessons } from "@/data/courses/django/unit-3-api-production-capstone";
import { restOpenapiUnit1Lessons } from "@/data/courses/rest-openapi/unit-1-rest-foundations";
import { restOpenapiUnit2Lessons } from "@/data/courses/rest-openapi/unit-2-openapi-contract";
import { restOpenapiUnit3Lessons } from "@/data/courses/rest-openapi/unit-3-production-capstone";
import { graphqlUnit1Lessons } from "@/data/courses/graphql/unit-1-foundations";
import { graphqlUnit2Lessons } from "@/data/courses/graphql/unit-2-production";
import { graphqlUnit3Lessons } from "@/data/courses/graphql/unit-3-ecosystem-capstone";
import { flutterUnit1Lessons } from "@/data/courses/flutter/unit-1-foundations";
import { flutterUnit2Lessons } from "@/data/courses/flutter/unit-2-state-data";
import { flutterUnit3Lessons } from "@/data/courses/flutter/unit-3-production-capstone";
import { reactNativeUnit1Lessons } from "@/data/courses/react-native/unit-1-foundations";
import { reactNativeUnit2Lessons } from "@/data/courses/react-native/unit-2-state-data";
import { reactNativeUnit3Lessons } from "@/data/courses/react-native/unit-3-production-capstone";
import { gitGithubUnit1Lessons } from "@/data/courses/git-github/unit-1-foundations";
import { gitGithubUnit2Lessons } from "@/data/courses/git-github/unit-2-collaboration";
import { gitGithubUnit3Lessons } from "@/data/courses/git-github/unit-3-professional";
import { cUnit1Lessons } from "@/data/courses/c-programming/unit-1-foundations";
import { cUnit2Lessons } from "@/data/courses/c-programming/unit-2-pointers-memory";
import { cUnit3Lessons } from "@/data/courses/c-programming/unit-3-safety-tools";
import { cUnit4Lessons } from "@/data/courses/c-programming/unit-4-systems-capstone";
import { cppUnit1Lessons } from "@/data/courses/cpp/unit-1-foundations";
import { cppUnit2Lessons } from "@/data/courses/cpp/unit-2-ownership-stl";
import { cppUnit3Lessons } from "@/data/courses/cpp/unit-3-production-capstone";
import { cppUnit4Lessons } from "@/data/courses/cpp/unit-4-advanced-review";
import { csharpUnit1Lessons } from "@/data/courses/csharp/unit-1-foundations";
import { csharpUnit2Lessons } from "@/data/courses/csharp/unit-2-oop-linq-async";
import { csharpUnit3Lessons } from "@/data/courses/csharp/unit-3-production-capstone";
import { goUnit1Lessons } from "@/data/courses/go/unit-1-foundations";
import { goUnit2Lessons } from "@/data/courses/go/unit-2-interfaces-concurrency";
import { goUnit3Lessons } from "@/data/courses/go/unit-3-production-capstone";
import { rustUnit1Lessons } from "@/data/courses/rust/unit-1-foundations";
import { rustUnit2Lessons } from "@/data/courses/rust/unit-2-modeling-errors";
import { rustUnit3Lessons } from "@/data/courses/rust/unit-3-production-capstone";
import { tauriUnit1Lessons } from "@/data/courses/tauri/unit-1-foundations";
import { tauriUnit2Lessons } from "@/data/courses/tauri/unit-2-core-power";
import { tauriUnit3Lessons } from "@/data/courses/tauri/unit-3-production-capstone";
import { phpUnit1Lessons } from "@/data/courses/php/unit-1-foundations";
import { phpUnit2Lessons } from "@/data/courses/php/unit-2-web-data-security";
import { phpUnit3Lessons } from "@/data/courses/php/unit-3-production-capstone";
import { laravelUnit1Lessons } from "@/data/courses/laravel/unit-1-foundations";
import { laravelUnit2Lessons } from "@/data/courses/laravel/unit-2-auth-api-async";
import { laravelUnit3Lessons } from "@/data/courses/laravel/unit-3-production-capstone";
import { networkingUnit1Lessons } from "@/data/courses/networking-fundamentals/unit-1-foundations";
import { networkingUnit2Lessons } from "@/data/courses/networking-fundamentals/unit-2-protocols-services";
import { networkingUnit3Lessons } from "@/data/courses/networking-fundamentals/unit-3-operations-capstone";
import { ccnpUnit1Lessons } from "@/data/courses/ccnp/unit-1-enterprise-switching";
import { ccnpUnit2Lessons } from "@/data/courses/ccnp/unit-2-advanced-routing";
import { ccnpUnit3Lessons } from "@/data/courses/ccnp/unit-3-wan-security-qos";
import { ccnpUnit4Lessons } from "@/data/courses/ccnp/unit-4-automation-operations-capstone";
import { linuxUnit1Lessons } from "@/data/courses/linux/unit-1-foundations";
import { linuxUnit2Lessons } from "@/data/courses/linux/unit-2-administration-scripting";
import { linuxUnit3Lessons } from "@/data/courses/linux/unit-3-operations-capstone";
import { cybersecurityUnit1Lessons } from "@/data/courses/cybersecurity-foundations/unit-1-foundations";
import { cybersecurityUnit2Lessons } from "@/data/courses/cybersecurity-foundations/unit-2-defensive-controls";
import { cybersecurityUnit3Lessons } from "@/data/courses/cybersecurity-foundations/unit-3-operations-career";
import { ccnaUnit1Lessons } from "@/data/courses/ccna/unit-1-network-fundamentals";
import { ccnaUnit2Lessons } from "@/data/courses/ccna/unit-2-network-access";
import { ccnaUnit3Lessons } from "@/data/courses/ccna/unit-3-ip-connectivity";
import { ccnaUnit4Lessons } from "@/data/courses/ccna/unit-4-ip-services";
import { ccnaUnit5Lessons } from "@/data/courses/ccna/unit-5-security-fundamentals";
import { ccnaUnit6Lessons } from "@/data/courses/ccna/unit-6-automation-capstone";
import { sqlUnit1Lessons } from "@/data/courses/sql/unit-1-querying-foundations";
import { sqlUnit2Lessons } from "@/data/courses/sql/unit-2-advanced-querying";
import { sqlUnit3Lessons } from "@/data/courses/sql/unit-3-design-operations";
import { sqlUnit4Lessons } from "@/data/courses/sql/unit-4-analytical-sql";
import { webSecurityUnit1Lessons } from "@/data/courses/web-security/unit-1-foundations-injection";
import { webSecurityUnit2Lessons } from "@/data/courses/web-security/unit-2-identity-browser-server";
import { webSecurityUnit3Lessons } from "@/data/courses/web-security/unit-3-secure-sdlc-capstone";
import { ethicalUnit1Lessons } from "@/data/courses/ethical-security-labs/unit-1-ethics-lab-foundations";
import { ethicalUnit2Lessons } from "@/data/courses/ethical-security-labs/unit-2-hands-on-lab-skills";
import { ethicalUnit3Lessons } from "@/data/courses/ethical-security-labs/unit-3-hardening-reporting-capstone";
import { ethicalUnit4Lessons } from "@/data/courses/ethical-security-labs/unit-4-kali-social-engineering";
import { csFoundationsUnit1Lessons } from "@/data/courses/computer-science-foundations/unit-1-data-logic";
import { csFoundationsUnit2Lessons } from "@/data/courses/computer-science-foundations/unit-2-machine-software";
import { csFoundationsUnit3Lessons } from "@/data/courses/computer-science-foundations/unit-3-theory-society-capstone";
import { socUnit1Lessons } from "@/data/courses/soc-incident-response/unit-1-operations-detection";
import { socUnit2Lessons } from "@/data/courses/soc-incident-response/unit-2-investigation-response";
import { socUnit3Lessons } from "@/data/courses/soc-incident-response/unit-3-recovery-capstone";
import { networkSecurityUnit1Lessons } from "@/data/courses/network-security/unit-1-foundations-visibility";
import { networkSecurityUnit2Lessons } from "@/data/courses/network-security/unit-2-perimeter-segmentation";
import { networkSecurityUnit3Lessons } from "@/data/courses/network-security/unit-3-detection-secure-connectivity";
import { networkSecurityUnit4Lessons } from "@/data/courses/network-security/unit-4-defense-operations-capstone";
import { windowsUnit1Lessons } from "@/data/courses/windows-security/unit-1-endpoint-foundations";
import { windowsUnit2Lessons } from "@/data/courses/windows-security/unit-2-permissions-identity-policy";
import { windowsUnit3Lessons } from "@/data/courses/windows-security/unit-3-monitoring-server-recovery";
import { windowsUnit4Lessons } from "@/data/courses/windows-security/unit-4-ad-lab-capstone";
import { cloudSecurityUnit1Lessons } from "@/data/courses/cloud-security/unit-1-foundations-identity";
import { cloudSecurityUnit2Lessons } from "@/data/courses/cloud-security/unit-2-platform-devsecops";
import { cloudSecurityUnit3Lessons } from "@/data/courses/cloud-security/unit-3-operations-governance";
import { iamUnit1Lessons } from "@/data/courses/identity-access-management/unit-1-foundations-authentication";
import { iamUnit2Lessons } from "@/data/courses/identity-access-management/unit-2-federation-protocols";
import { iamUnit3Lessons } from "@/data/courses/identity-access-management/unit-3-governance-zero-trust";
import { cloudSecurityUnit4Lessons } from "@/data/courses/cloud-security/unit-4-deep-dive-labs";
import { databaseUnit1Lessons } from "@/data/courses/database-fundamentals/unit-1-modeling-relational-theory";
import { databaseUnit2Lessons } from "@/data/courses/database-fundamentals/unit-2-storage-query-transactions";
import { databaseUnit3Lessons } from "@/data/courses/database-fundamentals/unit-3-distributed-nosql-operations-capstone";
import { postgresqlUnit1Lessons } from "@/data/courses/postgresql/unit-1-foundations-modeling";
import { postgresqlUnit2Lessons } from "@/data/courses/postgresql/unit-2-performance-concurrency";
import { postgresqlUnit3Lessons } from "@/data/courses/postgresql/unit-3-operations-production";
import { aiUnit1Lessons } from "@/data/courses/ai-fundamentals/unit-1-agents-search";
import { aiUnit2Lessons } from "@/data/courses/ai-fundamentals/unit-2-adversarial-logic";
import { aiUnit3Lessons } from "@/data/courses/ai-fundamentals/unit-3-knowledge-planning-capstone";
import { androidKotlinUnit1Lessons } from "@/data/courses/android-kotlin/unit-1-foundations-compose";
import { androidKotlinUnit2Lessons } from "@/data/courses/android-kotlin/unit-2-architecture-data";
import { androidKotlinUnit3Lessons } from "@/data/courses/android-kotlin/unit-3-production-capstone";
import { ctUnit1Lessons } from "@/data/courses/computational-thinking/unit-1-problem-framing";
import { ctUnit2Lessons } from "@/data/courses/computational-thinking/unit-2-algorithms-logic";
import { ctUnit3Lessons } from "@/data/courses/computational-thinking/unit-3-strategies-capstone";
import { algorithmsUnit1Lessons } from "@/data/courses/algorithms/unit-1-foundations-search-sort";
import { algorithmsUnit2Lessons } from "@/data/courses/algorithms/unit-2-recursion-patterns";
import { algorithmsUnit3Lessons } from "@/data/courses/algorithms/unit-3-graphs-dp-greedy-capstone";
import { dataStructuresUnit1Lessons } from "@/data/courses/data-structures/unit-1-linear-foundations";
import { dataStructuresUnit2Lessons } from "@/data/courses/data-structures/unit-2-queues-hash-trees";
import { dataStructuresUnit3Lessons } from "@/data/courses/data-structures/unit-3-graphs-heaps-capstone";
import { mathFoundationsUnit1Lessons } from "@/data/courses/math-foundations/unit-1-numbers-algebra";
import { mathFoundationsUnit2Lessons } from "@/data/courses/math-foundations/unit-2-equations-functions";
import { mathFoundationsUnit3Lessons } from "@/data/courses/math-foundations/unit-3-exp-log-sequences-logic";
import { discreteUnit1Lessons } from "@/data/courses/discrete-math/unit-1-logic-sets-proofs";
import { discreteUnit2Lessons } from "@/data/courses/discrete-math/unit-2-induction-counting-number-theory";
import { discreteUnit3Lessons } from "@/data/courses/discrete-math/unit-3-graphs-trees-automata-capstone";
import { linearAlgebraUnit1Lessons } from "@/data/courses/linear-algebra/unit-1-vectors-matrices-systems";
import { linearAlgebraUnit2Lessons } from "@/data/courses/linear-algebra/unit-2-spaces-transformations";
import { linearAlgebraUnit3Lessons } from "@/data/courses/linear-algebra/unit-3-eigen-svd-applications";
import { operatingSystemsUnit1Lessons } from "@/data/courses/operating-systems/unit-1-processes-scheduling";
import { operatingSystemsUnit2Lessons } from "@/data/courses/operating-systems/unit-2-sync-memory-files";
import { operatingSystemsUnit3Lessons } from "@/data/courses/operating-systems/unit-3-systems-capstone";
import { cryptographyUnit1Lessons } from "@/data/courses/cryptography/unit-1-foundations";
import { cryptographyUnit2Lessons } from "@/data/courses/cryptography/unit-2-symmetric-asymmetric";
import { cryptographyUnit3Lessons } from "@/data/courses/cryptography/unit-3-applied-capstone";
import { mongodbUnit1Lessons } from "@/data/courses/mongodb/unit-1-crud-foundations";
import { mongodbUnit2Lessons } from "@/data/courses/mongodb/unit-2-modeling-performance";
import { mongodbUnit3Lessons } from "@/data/courses/mongodb/unit-3-production-nosql";
import { dataAnalysisUnit1Lessons } from "@/data/courses/data-analysis/unit-1-foundations-tools";
import { dataAnalysisUnit2Lessons } from "@/data/courses/data-analysis/unit-2-cleaning-eda-statistics";
import { dataAnalysisUnit3Lessons } from "@/data/courses/data-analysis/unit-3-advanced-decision-capstone";
import { excelUnit1Lessons } from "@/data/courses/excel-data-analysis/unit-1-formulas-lookup";
import { excelUnit2Lessons } from "@/data/courses/excel-data-analysis/unit-2-tables-pivots-charts";
import { excelUnit3Lessons } from "@/data/courses/excel-data-analysis/unit-3-powerquery-model-dashboard";
import { dataVisualizationUnit1Lessons } from "@/data/courses/data-visualization/unit-1-foundations-first-chart";
import { dataVisualizationUnit2Lessons } from "@/data/courses/data-visualization/unit-2-chart-types";
import { dataVisualizationUnit3Lessons } from "@/data/courses/data-visualization/unit-3-storytelling-dashboards-capstone";
import { powerBiUnit1Lessons } from "@/data/courses/power-bi/unit-1-foundations-power-query-modeling";
import { powerBiUnit2Lessons } from "@/data/courses/power-bi/unit-2-modeling-dax-core";
import { powerBiUnit3Lessons } from "@/data/courses/power-bi/unit-3-advanced-dax-visuals-dashboards";
import { powerBiUnit4Lessons } from "@/data/courses/power-bi/unit-4-security-service-performance-capstone";
import { tableauUnit1Lessons } from "@/data/courses/tableau/unit-1-foundations-first-charts";
import { tableauUnit2Lessons } from "@/data/courses/tableau/unit-2-calculations-advanced-viz";
import { tableauUnit3Lessons } from "@/data/courses/tableau/unit-3-dashboards-publishing-capstone";
import { mlUnit1Lessons } from "@/data/courses/machine-learning/unit-1-foundations-supervised";
import { mlUnit2Lessons } from "@/data/courses/machine-learning/unit-2-evaluation-unsupervised";
import { mlUnit3Lessons } from "@/data/courses/machine-learning/unit-3-production-capstone";
import { deepLearningUnit1Lessons } from "@/data/courses/deep-learning/unit-1-foundations-training";
import { deepLearningUnit2Lessons } from "@/data/courses/deep-learning/unit-2-architectures";
import { deepLearningUnit3Lessons } from "@/data/courses/deep-learning/unit-3-production-capstone";
import { generativeAiUnit1Lessons } from "@/data/courses/generative-ai/unit-1-foundations-prompting";
import { generativeAiUnit2Lessons } from "@/data/courses/generative-ai/unit-2-building-rag-agents";
import { generativeAiUnit3Lessons } from "@/data/courses/generative-ai/unit-3-production-safety-capstone";
import { nlpUnit1Lessons } from "@/data/courses/natural-language-processing/unit-1-text-becomes-numbers";
import { nlpUnit2Lessons } from "@/data/courses/natural-language-processing/unit-2-meaning-and-models";
import { nlpUnit3Lessons } from "@/data/courses/natural-language-processing/unit-3-applications-evaluation-ethics";
import { computerVisionUnit1Lessons } from "@/data/courses/computer-vision/unit-1-image-foundations-classical";
import { computerVisionUnit2Lessons } from "@/data/courses/computer-vision/unit-2-deep-learning-vision";
import { computerVisionUnit3Lessons } from "@/data/courses/computer-vision/unit-3-advanced-production-capstone";
import { mlopsUnit1Lessons } from "@/data/courses/mlops/unit-1-foundations-first-model";
import { mlopsUnit2Lessons } from "@/data/courses/mlops/unit-2-registry-serving-deployment";
import { mlopsUnit3Lessons } from "@/data/courses/mlops/unit-3-monitoring-governance-capstone";
import { cloudUnit1Lessons } from "@/data/courses/cloud-fundamentals/unit-1-foundations";
import { cloudUnit2Lessons } from "@/data/courses/cloud-fundamentals/unit-2-building-operating";
import { cloudUnit3Lessons } from "@/data/courses/cloud-fundamentals/unit-3-security-cost-capstone";
import { awsUnit1Lessons } from "@/data/courses/aws/unit-1-foundations-identity-compute";
import { awsUnit2Lessons } from "@/data/courses/aws/unit-2-storage-networking-data";
import { awsUnit3Lessons } from "@/data/courses/aws/unit-3-modern-applications";
import { awsUnit4Lessons } from "@/data/courses/aws/unit-4-security-operations-capstone";
import { azureUnit1Lessons } from "@/data/courses/azure/unit-1-foundations-identity-compute";
import { azureUnit2Lessons } from "@/data/courses/azure/unit-2-storage-networking-data";
import { azureUnit3Lessons } from "@/data/courses/azure/unit-3-modern-applications";
import { azureUnit4Lessons } from "@/data/courses/azure/unit-4-security-operations-capstone";
import { dockerUnit1Lessons } from "@/data/courses/docker/unit-1-foundations-first-container";
import { dockerUnit2Lessons } from "@/data/courses/docker/unit-2-build-volumes-networks-compose";
import { dockerUnit3Lessons } from "@/data/courses/docker/unit-3-production-security-capstone";
import { cicdUnit1Lessons } from "@/data/courses/ci-cd/unit-1-ci-foundations";
import { cicdUnit2Lessons } from "@/data/courses/ci-cd/unit-2-delivery-deployment";
import { cicdUnit3Lessons } from "@/data/courses/ci-cd/unit-3-production-capstone";
import { kubernetesUnit1Lessons } from "@/data/courses/kubernetes/unit-1-foundations";
import { kubernetesUnit2Lessons } from "@/data/courses/kubernetes/unit-2-config-storage-delivery";
import { kubernetesUnit3Lessons } from "@/data/courses/kubernetes/unit-3-production-capstone";
import { terraformUnit1Lessons } from "@/data/courses/terraform/unit-1-foundations-hcl";
import { terraformUnit2Lessons } from "@/data/courses/terraform/unit-2-state-modules";
import { terraformUnit3Lessons } from "@/data/courses/terraform/unit-3-production-capstone";
import { observabilityUnit1Lessons } from "@/data/courses/observability/unit-1-foundations-signals";
import { observabilityUnit2Lessons } from "@/data/courses/observability/unit-2-tools-alerting-logs";
import { observabilityUnit3Lessons } from "@/data/courses/observability/unit-3-production-capstone";
import { ansibleUnit1Lessons } from "@/data/courses/ansible/unit-1-foundations";
import { ansibleUnit2Lessons } from "@/data/courses/ansible/unit-2-variables-roles";
import { ansibleUnit3Lessons } from "@/data/courses/ansible/unit-3-production-capstone";
import { agileUnit1Lessons } from "@/data/courses/agile/unit-1-product-foundations";
import { agileUnit2Lessons } from "@/data/courses/agile/unit-2-scrum-kanban-delivery";
import { agileUnit3Lessons } from "@/data/courses/agile/unit-3-planning-risk-metrics";
import { agileUnit4Lessons } from "@/data/courses/agile/unit-4-leadership-scale-capstone";
import { softwareTestingUnit1Lessons } from "@/data/courses/software-testing/unit-1-foundations-first-tests";
import { softwareTestingUnit2Lessons } from "@/data/courses/software-testing/unit-2-design-api-ui";
import { softwareTestingUnit3Lessons } from "@/data/courses/software-testing/unit-3-specialized-reporting-capstone";
import { testAutomationUnit1Lessons } from "@/data/courses/test-automation/unit-1-foundations-unit-component";
import { testAutomationUnit2Lessons } from "@/data/courses/test-automation/unit-2-e2e-api-visual";
import { testAutomationUnit3Lessons } from "@/data/courses/test-automation/unit-3-production-capstone";
import { iosUnit1Lessons } from "@/data/courses/ios-swift/unit-1-swift-swiftui-foundations";
import { iosUnit2Lessons } from "@/data/courses/ios-swift/unit-2-data-architecture-platform";
import { iosUnit3Lessons } from "@/data/courses/ios-swift/unit-3-production-release-capstone";
import { compilersUnit1Lessons } from "@/data/courses/compilers/unit-1-front-end";
import { compilersUnit2Lessons } from "@/data/courses/compilers/unit-2-types-ir-optimization";
import { compilersUnit3Lessons } from "@/data/courses/compilers/unit-3-runtime-production-capstone";
import { softwareEngineeringUnit1Lessons } from "@/data/courses/software-engineering/unit-1-foundations-requirements";
import { softwareEngineeringUnit2Lessons } from "@/data/courses/software-engineering/unit-2-design-construction";
import { softwareEngineeringUnit3Lessons } from "@/data/courses/software-engineering/unit-3-quality-delivery-evolution";
import { uiUxUnit1Lessons } from "@/data/courses/ui-ux-design/unit-1-research-foundations";
import { uiUxUnit2Lessons } from "@/data/courses/ui-ux-design/unit-2-visual-interaction";
import { uiUxUnit3Lessons } from "@/data/courses/ui-ux-design/unit-3-testing-delivery-capstone";
import { archUnit1Lessons } from "@/data/courses/computer-architecture/unit-1-data-circuits";
import { archUnit2Lessons } from "@/data/courses/computer-architecture/unit-2-processor-performance";
import { archUnit3Lessons } from "@/data/courses/computer-architecture/unit-3-memory-modern-capstone";
import { assemblyUnit1Lessons } from "@/data/courses/assembly-fundamentals/unit-1-machine-data";
import { assemblyUnit2Lessons } from "@/data/courses/assembly-fundamentals/unit-2-control-functions";
import { assemblyUnit3Lessons } from "@/data/courses/assembly-fundamentals/unit-3-system-practice";
import { logicUnit1Lessons } from "@/data/courses/logic/unit-1-propositional-logic";
import { logicUnit2Lessons } from "@/data/courses/logic/unit-2-predicates-proofs";
import { logicUnit3Lessons } from "@/data/courses/logic/unit-3-advanced-logic-capstone";
import { probabilityUnit1Lessons } from "@/data/courses/probability-statistics/unit-1-foundations-descriptive";
import { probabilityUnit2Lessons } from "@/data/courses/probability-statistics/unit-2-distributions-simulation";
import { probabilityUnit3Lessons } from "@/data/courses/probability-statistics/unit-3-inference-capstone";
import { calculusUnit1Lessons } from "@/data/courses/calculus/unit-1-limits-derivatives";
import { calculusUnit2Lessons } from "@/data/courses/calculus/unit-2-integrals-equations";
import { calculusUnit3Lessons } from "@/data/courses/calculus/unit-3-series-multivariable-capstone";
import { dataScienceUnit1Lessons } from "@/data/courses/data-science/unit-1-foundations";
import { dataScienceUnit2Lessons } from "@/data/courses/data-science/unit-2-statistics-ml";
import { dataScienceUnit3Lessons } from "@/data/courses/data-science/unit-3-professional-capstone";
import { businessIntelligenceUnit1Lessons } from "@/data/courses/business-intelligence/unit-1-foundations";
import { businessIntelligenceUnit2Lessons } from "@/data/courses/business-intelligence/unit-2-analytics-governance";
import { businessIntelligenceUnit3Lessons } from "@/data/courses/business-intelligence/unit-3-decision-capstone";
import { dataEngineeringUnit1Lessons } from "@/data/courses/data-engineering/unit-1-foundations-ingestion";
import { dataEngineeringUnit2Lessons } from "@/data/courses/data-engineering/unit-2-transformation-scale";
import { dataEngineeringUnit3Lessons } from "@/data/courses/data-engineering/unit-3-production-capstone";
import { googleCloudUnit1Lessons } from "@/data/courses/google-cloud/unit-1-foundations";
import { googleCloudUnit2Lessons } from "@/data/courses/google-cloud/unit-2-platform-services";
import { googleCloudUnit3Lessons } from "@/data/courses/google-cloud/unit-3-operations-capstone";
import { sreUnit1Lessons } from "@/data/courses/site-reliability-engineering/unit-1";
import { sreUnit2Lessons } from "@/data/courses/site-reliability-engineering/unit-2";
import { sreUnit3Lessons } from "@/data/courses/site-reliability-engineering/unit-3";
import { oopUnit1Lessons } from "@/data/courses/object-oriented-programming/unit-1";
import { oopUnit2Lessons } from "@/data/courses/object-oriented-programming/unit-2";
import { oopUnit3Lessons } from "@/data/courses/object-oriented-programming/unit-3";
import { patternsUnit1Lessons } from "@/data/courses/design-patterns/unit-1-foundations-creational";
import { patternsUnit2Lessons } from "@/data/courses/design-patterns/unit-2-structural";
import { patternsUnit3Lessons } from "@/data/courses/design-patterns/unit-3-behavioral-capstone";
import { archUnit1Lessons as swArchUnit1Lessons } from "@/data/courses/software-architecture/unit-1-foundations-structure";
import { archUnit2Lessons as swArchUnit2Lessons } from "@/data/courses/software-architecture/unit-2-distributed-systems";
import { archUnit3Lessons as swArchUnit3Lessons } from "@/data/courses/software-architecture/unit-3-operations-evolution-capstone";
import { systemDesignUnit1Lessons } from "@/data/courses/system-design/unit-1-foundations-scaling";
import { systemDesignUnit2Lessons } from "@/data/courses/system-design/unit-2-distributed-core";
import { systemDesignUnit3Lessons } from "@/data/courses/system-design/unit-3-design-practice-capstone";
import { dartUnit1Lessons } from "@/data/courses/dart/unit-1-foundations";
import { dartUnit2Lessons } from "@/data/courses/dart/unit-2-oop-modern-dart";
import { dartUnit3Lessons } from "@/data/courses/dart/unit-3-production-flutter-bridge";
import { webPerformanceUnit1Lessons } from "@/data/courses/web-performance/unit-1-measure-foundations";
import { webPerformanceUnit2Lessons } from "@/data/courses/web-performance/unit-2-frontend-optimization";
import { webPerformanceUnit3Lessons } from "@/data/courses/web-performance/unit-3-delivery-production-capstone";
import { ragSystemsUnit1Lessons } from "@/data/courses/rag-systems/unit-1-foundations-indexing";
import { ragSystemsUnit2Lessons } from "@/data/courses/rag-systems/unit-2-retrieval-quality";
import { ragSystemsUnit3Lessons } from "@/data/courses/rag-systems/unit-3-production-evaluation-capstone";
import { reinforcementLearningUnit1Lessons } from "@/data/courses/reinforcement-learning/unit-1-foundations";
import { reinforcementLearningUnit2Lessons } from "@/data/courses/reinforcement-learning/unit-2-tabular-methods";
import { reinforcementLearningUnit3Lessons } from "@/data/courses/reinforcement-learning/unit-3-deep-rl-capstone";
import { aiAgentsUnit1Lessons } from "@/data/courses/ai-agents/unit-1-foundations";
import { aiAgentsUnit2Lessons } from "@/data/courses/ai-agents/unit-2-building";
import { aiAgentsUnit3Lessons } from "@/data/courses/ai-agents/unit-3-production";
import { malwareAnalysisUnit1Lessons } from "@/data/courses/malware-analysis/unit-1-foundations-static";
import { malwareAnalysisUnit2Lessons } from "@/data/courses/malware-analysis/unit-2-dynamic-reversing";
import { malwareAnalysisUnit3Lessons } from "@/data/courses/malware-analysis/unit-3-detection-reporting";
import { aiResearchUnit1Lessons } from "@/data/courses/ai-research/unit-1-foundations-reading";
import { aiResearchUnit2Lessons } from "@/data/courses/ai-research/unit-2-experiments";
import { aiResearchUnit3Lessons } from "@/data/courses/ai-research/unit-3-writing-career-capstone";
import { devsecopsUnit1Lessons } from "@/data/courses/devsecops/unit-1-foundations-code-security";
import { devsecopsUnit2Lessons } from "@/data/courses/devsecops/unit-2-pipeline-supply-chain";
import { devsecopsUnit3Lessons } from "@/data/courses/devsecops/unit-3-runtime-policy-capstone";
import { digitalForensicsUnit1Lessons } from "@/data/courses/digital-forensics/unit-1-foundations";
import { digitalForensicsUnit2Lessons } from "@/data/courses/digital-forensics/unit-2-artifacts-memory";
import { digitalForensicsUnit3Lessons } from "@/data/courses/digital-forensics/unit-3-network-timeline-capstone";
import { optimizationMathUnit1Lessons } from "@/data/courses/optimization-math/unit-1-foundations";
import { optimizationMathUnit2Lessons } from "@/data/courses/optimization-math/unit-2-optimizers";
import { optimizationMathUnit3Lessons } from "@/data/courses/optimization-math/unit-3-constrained-practice";
import { kafkaStreamingUnit1Lessons } from "@/data/courses/kafka-streaming/unit-1-foundations";
import { kafkaStreamingUnit2Lessons } from "@/data/courses/kafka-streaming/unit-2-reliability-integration";
import { kafkaStreamingUnit3Lessons } from "@/data/courses/kafka-streaming/unit-3-production-capstone";
import { modernDataStackUnit1Lessons } from "@/data/courses/modern-data-stack/unit-1-foundations-ingestion-warehouse";
import { modernDataStackUnit2Lessons } from "@/data/courses/modern-data-stack/unit-2-dbt-modeling-orchestration";
import { modernDataStackUnit3Lessons } from "@/data/courses/modern-data-stack/unit-3-quality-activation-capstone";
import { blueTeamDetectionUnit1Lessons } from "@/data/courses/blue-team-detection/unit-1-foundations-telemetry";
import { blueTeamDetectionUnit2Lessons } from "@/data/courses/blue-team-detection/unit-2-detection-content";
import { blueTeamDetectionUnit3Lessons } from "@/data/courses/blue-team-detection/unit-3-operations-capstone";
import { transformersLlmsUnit1Lessons } from "@/data/courses/transformers-llms/unit-1-foundations";
import { transformersLlmsUnit2Lessons } from "@/data/courses/transformers-llms/unit-2-transformer-architecture";
import { transformersLlmsUnit3Lessons } from "@/data/courses/transformers-llms/unit-3-training-alignment";
import { transformersLlmsUnit4Lessons } from "@/data/courses/transformers-llms/unit-4-inference-evaluation-capstone";
import { bigDataSparkUnit1Lessons } from "@/data/courses/big-data-spark/unit-1-foundations";
import { bigDataSparkUnit2Lessons } from "@/data/courses/big-data-spark/unit-2-dataframe-sql-joins";
import { bigDataSparkUnit3Lessons } from "@/data/courses/big-data-spark/unit-3-production-capstone";
import { grcUnit1Lessons } from "@/data/courses/grc/unit-1-governance-risk-foundations";
import { grcUnit2Lessons } from "@/data/courses/grc/unit-2-frameworks-controls";
import { grcUnit3Lessons } from "@/data/courses/grc/unit-3-privacy-audit-capstone";
import { dataGovernanceUnit1Lessons } from "@/data/courses/data-governance/unit-1-foundations-discovery";
import { dataGovernanceUnit2Lessons } from "@/data/courses/data-governance/unit-2-access-privacy-security";
import { dataGovernanceUnit3Lessons } from "@/data/courses/data-governance/unit-3-operations-sharing-capstone";
import { dataWarehousingUnit1Lessons } from "@/data/courses/data-warehousing/unit-1-foundations";
import { dataWarehousingUnit2Lessons } from "@/data/courses/data-warehousing/unit-2-history-loading";
import { dataWarehousingUnit3Lessons } from "@/data/courses/data-warehousing/unit-3-quality-capstone";
import { platformEngineeringUnit1Lessons } from "@/data/courses/platform-engineering/unit-1-foundations-idp-gitops";
import { platformEngineeringUnit2Lessons } from "@/data/courses/platform-engineering/unit-2-gitops-packaging-guardrails";
import { platformEngineeringUnit3Lessons } from "@/data/courses/platform-engineering/unit-3-scale-metrics-capstone";
import { aiSafetyEthicsUnit1Lessons } from "@/data/courses/ai-safety-ethics/unit-1-foundations-harms";
import { aiSafetyEthicsUnit2Lessons } from "@/data/courses/ai-safety-ethics/unit-2-robustness-evaluation";
import { aiSafetyEthicsUnit3Lessons } from "@/data/courses/ai-safety-ethics/unit-3-alignment-governance";
import { redTeamUnit1Lessons } from "@/data/courses/red-team/unit-1-foundations";
import { redTeamUnit2Lessons } from "@/data/courses/red-team/unit-2-concepts-detection";
import { redTeamUnit3Lessons } from "@/data/courses/red-team/unit-3-validation-capstone";
import { englishForAiUnit1Lessons } from "@/data/courses/english-for-ai/unit-1-reading-foundations";
import { englishForAiUnit2Lessons } from "@/data/courses/english-for-ai/unit-2-writing-listening";
import { englishForAiUnit3Lessons } from "@/data/courses/english-for-ai/unit-3-professional-capstone";

export type { Course, CourseLesson };

export const courseCatalog: Course[] = [
  {
    slug: "day-zero",
    code: "Day 0",
    playgroundMode: "html",
    languageLabel: "HTML / Terminal / VS Code / GitHub Pages",
    titleAr: "اليوم صفر: قبل أول كورس (Day Zero)",
    titleEn: "Day Zero: Before Your First Course",
    descriptionAr:
      "مسار تمهيدي قصير من أربعة دروس قبل HTML وكل التخصصات: كيف يعمل الويب من الطلب إلى الشاشة، الملفات والمجلدات والطرفية بأوامر آمنة، تثبيت VS Code وأدوات المطور في المتصفح، ونشر أول صفحة حقيقية برابط https على GitHub Pages. من الصفر المطلق، بمحاكاة تفاعلية في كل درس، وتمارين متدرجة، واختبارات متوازنة، وبوابة وحدة 60%.",
    descriptionEn:
      "A short four-lesson onboarding path before HTML and every specialization: how the web works from request to screen, files, folders, and the terminal with safe commands, installing VS Code and browser DevTools, and publishing your first real page with an https link on GitHub Pages. From absolute zero, with an interactive simulation in every lesson, graded exercises, balanced quizzes, and a 60% unit gate.",
    levelAr: "من الصفر المطلق · قبل HTML وكل المسارات",
    levelEn: "From absolute zero · before HTML and every path",
    roadmapAr: [
      "كيف يعمل الويب: المتصفح والخادم والعنوان وDNS وHTTP",
      "الملفات والمجلدات والمسارات والطرفية بأوامر آمنة",
      "VS Code وأدوات المطور: كتابة وحفظ وفحص وإصلاح أعطال",
      "نشر أول صفحة حقيقية برابط https والتحقق على الهاتف",
    ],
    roadmapEn: [
      "How the web works: browser, server, URL, DNS, and HTTP",
      "Files, folders, paths, and the terminal with safe commands",
      "VS Code and DevTools: write, save, inspect, and debug",
      "Publish your first real page with an https link and verify on your phone",
    ],
    lessons: [...dayZeroUnit1Lessons],
  },
  {
    slug: "css",
    code: "CSS",
    playgroundMode: "html",
    languageLabel: "HTML / CSS",
    titleAr: "تعلم CSS",
    titleEn: "Learn CSS",
    descriptionAr:
      "أتقن تنسيق الصفحات والتخطيط والاستجابة من الأساسيات إلى الأنماط المتقدمة.",
    descriptionEn:
      "Master styling, layout, and responsive design from fundamentals to advanced patterns.",
    levelAr: "مبتدئ إلى متقدم · بعد HTML",
    levelEn: "Beginner to advanced · after HTML",
    roadmapAr: [
      "أساسيات CSS والمحددات والصندوق",
      "التتالي والأحجام والخلفيات والجداول",
      "الطبقات والاتجاهات والطباعة والسمات",
      "الحاويات والحركة والأداء والإتاحة والمشروع الختامي",
    ],
    roadmapEn: [
      "CSS fundamentals, selectors, and box model",
      "Cascade, sizing, backgrounds, and tables",
      "Layers, writing modes, typography, and themes",
      "Containers, motion, performance, a11y, and capstone",
    ],
    lessons: [
      ...cssUnit1Lessons,
      ...cssUnit2Lessons,
      ...cssUnit3Lessons,
      ...cssUnit4Lessons,
    ],
  },
  {
    slug: "tailwind-css",
    code: "Tailwind",
    playgroundMode: "html",
    languageLabel: "Tailwind CSS v4",
    titleAr: "تصميم الواجهات بـTailwind CSS",
    titleEn: "Interface Design with Tailwind CSS",
    descriptionAr:
      "كورس كامل في Tailwind CSS v4: فلسفة utility-first والإعداد الحديث مع Vite وNext.js، المسافات والألوان وflex وgrid والتجاوب والحالات والوضع الداكن، المكونات والنماذج، الثيم وRTL العربي وshadcn/ui وأنظمة التصميم والأداء وإمكانية الوصول، ومشروع واجهة كاملة ختامي بسلّم تقييم.",
    descriptionEn:
      "A complete Tailwind CSS v4 course: utility-first philosophy and modern Vite/Next.js setup, spacing, colors, flex, grid, responsive design, states, and dark mode, components and forms, theming, Arabic RTL, shadcn/ui, design systems, performance, and accessibility, ending in a full-interface capstone with a grading rubric.",
    levelAr: "مبتدئ إلى متقدم · بعد HTML وCSS",
    levelEn: "Beginner to advanced · after HTML and CSS",
    roadmapAr: [
      "فلسفة utility-first والإعداد والمسافات والألوان والحدود وflex وgrid",
      "التجاوب والحالات والوضع الداكن والحركة والمكونات والتنقل والنماذج",
      "المكونات والثيم وRTL وshadcn/ui وأنظمة التصميم والأداء والوصولية والمشروع الختامي",
    ],
    roadmapEn: [
      "Utility-first philosophy, setup, spacing, colors, borders, flex, and grid",
      "Responsive design, states, dark mode, motion, components, navigation, and forms",
      "Components, theming, RTL, shadcn/ui, design systems, performance, accessibility, and capstone",
    ],
    lessons: [
      ...tailwindUnit1Lessons,
      ...tailwindUnit2Lessons,
      ...tailwindUnit3Lessons,
    ],
  },
  {
    slug: "javascript",
    code: "JS",
    playgroundMode: "javascript",
    languageLabel: "JavaScript",
    titleAr: "تعلم JavaScript",
    titleEn: "Learn JavaScript",
    descriptionAr:
      "مسار جامعي شامل في JavaScript من محرك التنفيذ والأنواع والإغلاقات إلى هياكل البيانات وDOM والأمان والتزامن والأداء والمشروع الختامي، ثم وحدة متقدمة في أنماط التصميم وSOLID وService Workers.",
    descriptionEn:
      "Complete JavaScript textbook track: execution model, closures, data structures, DOM & security, async concurrency, ES modules, performance, capstone, and an advanced unit on design patterns, SOLID, and Service Workers.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "الأساسيات ومحرك التنفيذ والدوال والإغلاقات والنماذج الأولية",
      "المصفوفات والكائنات و`Map`/`Set` والمولّدات ومعالجة الأخطاء",
      "DOM وتفويض الأحداث والنماذج والتخزين و`fetch` وأمن الواجهة",
      "حلقة الأحداث والوعود و`async/await` ووحدات ES والأداء والمشروع الختامي",
      "وحدة متقدمة: أنماط التصميم وSOLID وService Workers والعمل دون اتصال",
    ],
    roadmapEn: [
      "Execution model, types, closures, `this`, and prototypes",
      "Arrays, objects, `Map`/`Set`, generators, and error handling",
      "DOM, events, forms, storage, `fetch`, and frontend security",
      "Event loop, Promises, `async/await`, ES modules, performance, and capstone",
      "Advanced unit: design patterns, SOLID, Service Workers, and offline support",
    ],
    lessons: [
      ...jsUnit1Lessons,
      ...jsUnit2Lessons,
      ...jsUnit3Lessons,
      ...jsUnit4Lessons,
      ...jsUnit5Lessons,
    ],
  },
  {
    slug: "react",
    code: "React",
    playgroundMode: "readonly",
    languageLabel: "React (JSX)",
    titleAr: "React للتطبيقات",
    titleEn: "React applications",
    descriptionAr:
      "مسار جامعي شامل في React 19 من Fiber وJSX والحالة والـHooks وActions إلى Server Components وSuspense والأداء والأمان، ثم وحدة متقدمة في منظومة الإنتاج: React Router وTanStack Query وRedux Toolkit وZustand وReact Hook Form مع Zod وPortals وأنماط المكوّنات وTypeScript بعمق.",
    descriptionEn:
      "Complete React 19 textbook track: Fiber & JSX, immutable state, Hooks & Actions, Server Components, Suspense, performance, and security, plus an advanced production-ecosystem unit: React Router, TanStack Query, Redux Toolkit, Zustand, React Hook Form with Zod, portals, component patterns, and TypeScript in depth.",
    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "النموذج الذهني وFiber وJSX وProps و`useState` والنماذج",
      "قواعد الـHooks و`useEffect` و`useRef` و`useReducer`/`useContext` وReact 19 Actions",
      "Server vs Client Components و`Suspense` والتوجيه والأداء والاختبار والأمان والمشروع الختامي",
      "منظومة الإنتاج: React Router وTanStack Query وRedux/Zustand ونماذج Zod وPortals والأنماط وTypeScript",
    ],
    roadmapEn: [
      "Mental model, Fiber, JSX, props, `useState`, and forms",
      "Rules of Hooks, `useEffect`, `useRef`, `useReducer`/`useContext`, and React 19 Actions",
      "Server vs. Client Components, `Suspense`, routing, performance, testing, security, and capstone",
      "Production ecosystem: React Router, TanStack Query, Redux/Zustand, Zod forms, portals, patterns, TypeScript",
    ],
    lessons: [
      ...reactUnit1Lessons,
      ...reactUnit2Lessons,
      ...reactUnit3Lessons,
      ...reactUnit4Lessons,
    ],
  },
  {
    slug: "angular",
    code: "Ng",
    playgroundMode: "readonly",
    languageLabel: "Angular (TypeScript)",
    titleAr: "Angular للمؤسسات",
    titleEn: "Angular for applications",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Angular 19، وقد انتهى دعمه؛ الإصدارات المدعومة رسميًا هي Angular 22 (دعم نشط) و21 (دعم طويل الأمد LTS)، وv2 إلى v20 غير مدعومة. ثبّت Angular 22 الحالي عند إنشاء مشروعك (يتطلب Node.js ‏^22.22.3 أو ^24.15.0 أو ^26.0.0 وTypeScript ‏>=6.0.0 <6.1.0)، والمفاهيم الأساسية هنا (المكوّنات المستقلة وSignals وDI) ما تزال هي الأساس، مع مراجعة دليل التحديث الرسمي لأي فروق. مسار جامعي شامل في Angular 19 من TypeScript والمكوّنات المستقلة وSignals إلى DI والنماذج التفاعلية والتوجيه وRxJS و`@defer` وSSR والاختبار والأمان والمشروع الختامي.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course was written on Angular 19, which is no longer supported; the officially supported releases are Angular 22 (active) and 21 (LTS), and v2 to v20 are unsupported. Install current Angular 22 for your project (requires Node.js ^22.22.3, ^24.15.0, or ^26.0.0 and TypeScript >=6.0.0 <6.1.0); the core concepts here (standalone components, Signals, DI) remain the foundation, and the official update guide covers any differences. Complete Angular 19 textbook track: TypeScript, standalone components, Signals, DI, Reactive Forms, routing, RxJS, `@defer`, SSR, testing, security, and capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب TypeScript",
    levelEn: "Intermediate to advanced · requires TypeScript",
    roadmapAr: [
      "TypeScript والمكوّنات المستقلة وControl Flow وSignals",
      "الخدمات وDI وReactive Forms والتوجيه وRxJS و`HttpClient`",
      "الأداء و`@defer` وSSR والاختبار والأمان ومعمارية التطبيق والمشروع الختامي",
    ],
    roadmapEn: [
      "TypeScript, standalone components, control flow, and Signals",
      "Services & DI, Reactive Forms, routing, RxJS interop, and `HttpClient`",
      "Performance, `@defer`, SSR, testing, security, architecture, and capstone",
    ],
    lessons: [
      ...angularUnit1Lessons,
      ...angularUnit2Lessons,
      ...angularUnit3Lessons,
    ],
  },
  {
    slug: "python",
    code: "PY",
    playgroundMode: "python",
    languageLabel: "Python 3",
    titleAr: "Python للمبتدئين",
    titleEn: "Python fundamentals",
    descriptionAr:
      "مسار جامعي شامل في Python 3.12+ من الأساسيات وهياكل البيانات وOOP والمولّدات إلى `typing` و`pytest` و`asyncio` و`sqlite3` والأمن، ثم وحدة جسر إلى الذكاء الاصطناعي: نصوص بعمق وتصحيح أخطاء واختبار وحدات وتوازٍ عملي وبيئة `Jupyter` والحزم العلمية — منهجية تأسيس برمجي كاملة لمسار الذكاء الاصطناعي (24 درسًا).",
    descriptionEn:
      "Complete Python 3.12+ textbook track: foundations, data structures, OOP, generators, modern typing, `pytest`, `asyncio`, `sqlite3`, and security, then an AI-bridge unit — strings in depth, debugging, unit testing, practical parallelism, and the `Jupyter`/scientific-stack environment: the full programming foundation for the AI track (24 lessons).",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "نموذج التنفيذ والأنواع والتحكم بالتدفّق والدوال وهياكل البيانات",
      "البرمجة الكائنية والوحدات والملفات والاستثناءات والمولّدات والمزخرفات",
      "`typing` الحديث و`pytest` و`asyncio` و`sqlite3` والأمن والأداء والمشروع الختامي",
      "جسر الذكاء الاصطناعي: نصوص ومعالجة بيانات نصية، تصحيح أخطاء و`unittest`، توازٍ عملي وبيئة `Jupyter` والحزم العلمية",
    ],
    roadmapEn: [
      "Execution model, types, control flow, functions, and data structures",
      "OOP, modules, files, exceptions, generators, and decorators",
      "Modern typing, `pytest`, `asyncio`, `sqlite3`, security, performance, and capstone",
      "AI bridge: strings and text processing, debugging and `unittest`, practical parallelism, and the `Jupyter`/scientific-stack environment",
    ],
    lessons: [
      ...pythonUnit1Lessons,
      ...pythonUnit2Lessons,
      ...pythonUnit3Lessons,
      ...pythonUnit4Lessons,
    ],
  },
  {
    slug: "java",
    code: "JAVA",
    playgroundMode: "readonly",
    languageLabel: "Java",
    titleAr: "Java 21 للأنظمة والتطبيقات",
    titleEn: "Java 21 for systems & apps",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس على Java 21 LTS، وأحدث إصدار LTS رسميًا هو JDK 25، وأحدث إصدار عمومًا JDK 27. للمشاريع الجديدة ثبّت JDK 25 LTS؛ أساسيات هذا الكورس تنطبق عليه، وما يذكره عن ميزات 21 يبقى صحيحًا تاريخيًا. لماذا Java ومتى تختارها ومتى تختار غيرها، ثم مسار جامعي شامل في Java 21 LTS من بنية JVM والأنواع ومطابقة الأنماط والبرمجة الكائنية والسجلات إلى المجموعات وStreams والتزامن والاختبارات.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course uses Java 21 LTS; the latest official LTS release is JDK 25 and the latest release overall is JDK 27. Install JDK 25 LTS for new projects; this course's fundamentals apply to it, and its notes on Java 21 features remain historically accurate. Why Java, when to choose it and when to choose something else, then a comprehensive university-level Java 21 LTS track from JVM internals, types, pattern matching, OOP, and records to collections, streams, concurrency, and testing.",    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "JVM والأنواع والتحكم في التدفق",
      "الدوال والمصفوفات ونظام النصوص",
      "البرمجة الكائنية والوراثة والأنواع المختومة",
      "السجلات والتعدادات والاستثناءات",
      "Collections وGenerics وStreams",
      "Optional وNIO.2 والتاريخ والوقت",
      "التزامن والخيوط الافتراضية وJVM والأداء",
      "HTTP Client وJDBC والأمن وJUnit 5 والمشروع الختامي",
    ],
    roadmapEn: [
      "JVM, types, and control flow",
      "Methods, arrays, and String internals",
      "OOP, inheritance, and sealed types",
      "Records, enums, and exceptions",
      "Collections, Generics, and Streams",
      "Optional, NIO.2, and java.time",
      "Concurrency, virtual threads, JVM, and profiling",
      "HttpClient, JDBC security, JUnit 5, and capstone",
    ],
    lessons: [...javaUnit1Lessons, ...javaUnit2Lessons, ...javaUnit3Lessons],
  },
  {
    slug: "typescript",
    code: "TS",
    playgroundMode: "typescript",
    languageLabel: "TypeScript",
    titleAr: "TypeScript 5 للتطبيقات الحديثة",
    titleEn: "TypeScript 5 for modern apps",
    descriptionAr:
      "مسار جامعي شامل في TypeScript 5 من `tsconfig.json` والأنواع الأساسية وتضييق النوع والواجهات والأصناف وGenerics إلى الأنواع الشرطية وUtility Types والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level TypeScript 5 track from `tsconfig.json`, core types, narrowing, interfaces, classes, and generics to conditional types, utility types, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "`tsconfig.json` والأنواع الأساسية و`unknown`",
      "الاتحادات وتضييق النوع والواجهات",
      "الدوال والأصناف وحقول `#private` وGenerics",
      "الأنواع المساعدة وMapped والشرطية و`infer`",
      "القوالب النصية والوحدات و`.d.ts` و`as const`",
      "التحقق وقت التشغيل وأمن الأنواع",
      "React وNext.js وNode.js وعقود OpenAPI",
      "Vitest وProject References والمشروع الختامي",
    ],
    roadmapEn: [
      "`tsconfig.json`, primitives, and `unknown`",
      "Unions, narrowing, and interfaces",
      "Functions, classes, `#private` fields, and generics",
      "Utility, mapped, conditional types, and `infer`",
      "Template literals, modules, `.d.ts`, and `as const`",
      "Runtime validation and type security",
      "React, Next.js, Node.js, and OpenAPI contracts",
      "Vitest, Project References, and capstone",
    ],
    lessons: [...tsUnit1Lessons, ...tsUnit2Lessons, ...tsUnit3Lessons],
  },
  {
    slug: "vue",
    code: "VUE",
    playgroundMode: "readonly",
    languageLabel: "Vue 3",
    titleAr: "Vue 3 لبناء التطبيقات الحديثة",
    titleEn: "Vue 3 for modern web apps",
    descriptionAr:
      "مسار جامعي شامل في Vue 3.5+ بـComposition API وTypeScript من ملفات SFC ونظام التفاعلية والتوجيهات والمكوّنات وComposables إلى Vue Router وPinia والاختبار والأمان والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Vue 3.5+ track with Composition API and TypeScript, from SFCs, reactivity, directives, components, and composables to Vue Router, Pinia, testing, security, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب HTML وCSS وJavaScript",
    levelEn: "Intermediate to advanced · requires HTML, CSS & JavaScript",
    roadmapAr: [
      "إعداد Vue 3 وSFC ونظام التفاعلية `ref`/`reactive`",
      "القوالب والتوجيهات و`v-model` و`computed`/`watch`",
      "المكوّنات و`Slots` ودورة الحياة و`Composables`",
      "Vue Router وPinia وإدارة الحالة",
      "النماذج وHTTP و`Teleport` و`i18n` و`RTL`",
      "الأداء وSSR وVitest والأمان",
      "معمارية المشاريع وVite والمشروع الختامي",
    ],
    roadmapEn: [
      "Vue 3 setup, SFCs, and `ref`/`reactive` reactivity",
      "Templates, directives, `v-model`, and `computed`/`watch`",
      "Components, slots, lifecycle, and composables",
      "Vue Router and Pinia state management",
      "Forms, HTTP, `Teleport`, `i18n`, and `RTL`",
      "Performance, SSR, Vitest, and security",
      "Feature architecture, Vite builds, and capstone",
    ],
    lessons: [...vueUnit1Lessons, ...vueUnit2Lessons, ...vueUnit3Lessons],
  },
  {
    slug: "nextjs",
    code: "NEXT",
    playgroundMode: "readonly",
    languageLabel: "Next.js",
    titleAr: "Next.js App Router للإنتاج",
    titleEn: "Next.js App Router for production",
    descriptionAr:
      "مسار جامعي شامل في Next.js 15/16 App Router من Server/Client Components والتوجيه والتخزين المؤقت وRoute Handlers إلى Server Actions والمصادقة والتدويل والأداء والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Next.js 15/16 App Router track from Server/Client Components, routing, caching, and Route Handlers to Server Actions, auth, i18n, performance, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب React",
    levelEn: "Intermediate to advanced · requires React",
    roadmapAr: [
      "معمارية App Router وServer/Client Components",
      "التوجيه الديناميكي وLayouts وStreaming",
      "جلب البيانات والتخزين المؤقت وMetadata وRoute Handlers",
      "Server Actions وMiddleware وDAL والمصادقة",
      "التدويل i18n وParallel Routes وSSG/ISR وقواعد البيانات",
      "الأداء وCSP والأمن والاختبار والمراقبة",
      "Monorepo وDocker وGitHub Pages والمشروع الختامي",
      "متقدم: طبقات التخزين المؤقت الأربع وCache Components في Next.js 16 وتعديلات إنتاج مرنة",
    ],
    roadmapEn: [
      "App Router architecture and Server/Client Components",
      "Dynamic routes, layouts, and streaming boundaries",
      "Data fetching, caching, Metadata, and Route Handlers",
      "Server Actions, Middleware, DAL, and authentication",
      "i18n/RTL, parallel routes, SSG/ISR, and databases",
      "Performance, CSP security, testing, and observability",
      "Monorepo, Docker/GitHub Pages deployment, and capstone",
      "Advanced: the four caching layers, Next.js 16 Cache Components, and resilient production mutations",
    ],
    lessons: [
      ...nextjsUnit1Lessons,
      ...nextjsUnit2Lessons,
      ...nextjsUnit3Lessons,
      ...nextjsUnit4Lessons,
    ],
  },
  {
    slug: "nodejs",
    code: "NODE",
    playgroundMode: "readonly",
    languageLabel: "Node.js",
    titleAr: "Node.js 22 LTS للأنظمة الخلفية",
    titleEn: "Node.js 22 LTS backend engineering",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس على Node.js 22 LTS، وهو ما يزال ضمن إصدارات LTS المدعومة رسميًا إلى جانب 24 و26؛ أحدث خط LTS هو Node.js 26، و27 ما يزال Alpha. للمشاريع الجديدة يُفضّل أحدث LTS (26)، ومفاهيم هذا الكورس تنطبق عليه. مسار جامعي شامل في Node.js 22 LTS من حلقة الأحداث وlibuv وESM ونظام الملفات وStreams وخوادم HTTP إلى REST APIs وقواعد البيانات والمصادقة والأمان والأداء والمشروع الختامي، ووحدة متقدمة في Express وORM بـPrisma/Drizzle والزمن الحقيقي WebSockets/SSE ورفع الملفات ومصادقة JWT بتدوير رموز التحديث.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course uses Node.js 22 LTS, which remains an officially supported LTS line alongside 24 and 26; the newest LTS line is Node.js 26 and 27 is still Alpha. Prefer the newest LTS (26) for new projects; this course's concepts apply to it. A comprehensive university-level Node.js 22 LTS track from the Event Loop, libuv, ESM, fs/promises, Streams, and HTTP servers to REST APIs, databases, auth, security, performance, and a capstone, plus an advanced unit on Express, Prisma/Drizzle ORM, WebSockets/SSE real-time, file uploads, and JWT auth with refresh-token rotation.",    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "معمارية Node.js وحلقة الأحداث وESM",
      "نظام الملفات و`Buffer` والتدفقات `Streams` و`pipeline`",
      "`EventEmitter` وخادم `node:http` والعمليات الفرعية الآمنة",
      "واجهات REST وPostgreSQL والمصادقة والتشفير `node:crypto`",
      "التخزين المؤقت بـRedis والمهام الخلفية وتحصين الخوادم",
      "الاختبار بـ`node:test` واختبار التكامل وقابلية المراقبة وقياس الأداء",
      "`Worker Threads` والتوسّع والنشر الإنتاجي والمشروع الختامي",
      "متقدم Full Stack: `Express` و`Prisma`/`Drizzle` و`WebSockets`/`SSE` ورفع الملفات و`JWT` بتدوير رموز التحديث واختبار `supertest`",
    ],
    roadmapEn: [
      "Node.js architecture, Event Loop, and ESM modules",
      "File system, `Buffer`, Streams, and `pipeline`",
      "`EventEmitter`, `node:http` servers, and safe child processes",
      "REST APIs, PostgreSQL, sessions/CSRF, and `node:crypto`",
      "Redis caching/rate limiting, background jobs, and hardening",
      "Testing with `node:test`, integration tests, observability, and profiling",
      "Worker Threads, scaling, production deployment, and capstone",
      "Advanced Full Stack: Express, Prisma/Drizzle, WebSockets/SSE, file uploads, JWT refresh rotation, and supertest",
    ],
    lessons: [
      ...nodejsUnit1Lessons,
      ...nodejsUnit2Lessons,
      ...nodejsUnit3Lessons,
      ...nodejsUnit4Lessons,
    ],
  },
  {
    slug: "nestjs",
    code: "NestJS",
    playgroundMode: "readonly",
    languageLabel: "NestJS / TypeScript",
    titleAr: "بناء APIs إنتاجية بـNestJS",
    titleEn: "Production APIs with NestJS",
    descriptionAr:
      "مسار إنتاجي في NestJS بعد Node.js: وحدات ومتحكمات وحقن تبعيات، DTOs وتحقق وأنابيب، حراس JWT وأدوار وملكية، معترضات ومرشحات، قاعدة بيانات Prisma أو TypeORM وهجرات، إعدادات وملفات وتخزين مؤقت وطوابير، اختبار وحدة وe2e، توثيق Swagger، معمارية Modular Monolith، نشر ومراقبة، ومشروع API متجر ختامي بسلّم 100 نقطة.",
    descriptionEn:
      "A production NestJS track after Node.js: modules, controllers, and dependency injection; DTOs, validation, and pipes; JWT guards, roles, and ownership; interceptors and filters; Prisma or TypeORM database with migrations; configuration, files, caching, and queues; unit and e2e testing; Swagger documentation; modular-monolith architecture; deployment and observability; and a store API capstone with a 100-point rubric.",
    levelAr: "متوسط إلى متقدم · يتطلب TypeScript وNode.js",
    levelEn: "Intermediate to advanced · requires TypeScript and Node.js",
    roadmapAr: [
      "لماذا NestJS فوق Express وCLI وبنية مشروع وإقلاع",
      "وحدات ومتحكمات ومزودون وحقن تبعيات بعمق",
      "DTOs وتحقق وأنابيب وتسلسل مخرج آمن",
      "حراس JWT وأدوار وملكية ضد IDOR ومعترضات ومرشحات",
      "قاعدة بيانات Prisma/TypeORM وعلاقات ومعاملات وهجرات وبذر",
      "إعدادات وبيئات ورفع ملفات وتخزين مؤقت وطوابير Redis",
      "اختبار وحدة وe2e وتوثيق Swagger/OpenAPI",
      "Modular Monolith ونشر ومراقبة ومشروع API إنتاجي ختامي",
    ],
    roadmapEn: [
      "Why NestJS over Express, CLI, project structure, and bootstrap",
      "Modules, controllers, providers, and deep dependency injection",
      "DTOs, validation, pipes, and safe output serialization",
      "JWT guards, roles, ownership against IDOR, interceptors, and filters",
      "Prisma/TypeORM database, relations, transactions, migrations, and seeding",
      "Configuration, environments, file uploads, caching, and Redis queues",
      "Unit and e2e testing and Swagger/OpenAPI documentation",
      "Modular monolith, deployment, observability, and production API capstone",
    ],
    lessons: [
      ...nestjsUnit1Lessons,
      ...nestjsUnit2Lessons,
      ...nestjsUnit3Lessons,
      ...nestjsUnit4Lessons,
    ],
  },
  {
    slug: "django",
    code: "DJANGO",
    playgroundMode: "readonly",
    languageLabel: "Django 5.x → 6.1 / Python",
    titleAr: "Django 5.x لتطوير الويب الخلفي",
    titleEn: "Django 5.x backend web development",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Django 5.x وأمثلته مثبّتة عليه عمدًا لتوافق الدروس، وأحدث إصدار رسمي هو Django 6.1.4؛ سلسلة 5.2 LTS ما تزال مدعومة بدعم موسّع حتى أبريل 2028، و6.0 حتى أبريل 2027، و6.1 حتى ديسمبر 2027. لمشروع جديد خارج الكورس استخدم أحدث إصدار رسمي وراجع ملاحظات إصداره. مسار جامعي شامل في Django 5.x من معمارية `MVT` والإعدادات والبيئات والروابط والعروض والقوالب إلى النماذج والهجرات و`ORM` والإدارة والنماذج والتحقق، ثم المصادقة والجلسات وواجهات Django Ninja البرمجية و`OpenAPI` والاختبار والأمان والنشر والمشروع الختامي.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course was written on Django 5.x and its examples are deliberately pinned to it for lesson consistency; the latest official release is Django 6.1.4. The 5.2 LTS series remains under extended support until April 2028, 6.0 until April 2027, and 6.1 until December 2027. For a new project outside the course, use the latest official release and read its release notes. A comprehensive university-level Django 5.x track from MVT architecture, settings, environments, URLs, views, and templates to models, migrations, the ORM, admin, forms, and validation, then authentication, sessions, Django Ninja APIs, OpenAPI, testing, security, deployment, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب Python",
    levelEn: "Intermediate to advanced · requires Python",
    roadmapAr: [
      "معمارية `MVT` والإعدادات والبيئات وبنية التطبيقات",
      "الروابط والعروض والقوالب والملفات الثابتة",
      "النماذج والهجرات واستعلامات `ORM` والإدارة والنماذج والتحقق",
      "المصادقة والجلسات والصلاحيات والعروض الأصنافية وORM المتقدم وتحصين الأمان",
      "واجهات Django Ninja و`OpenAPI` والاختبار والمهام الخلفية والنشر الإنتاجي والمراقبة",
      "المشروع الختامي: باك إند إنتاجي متكامل بـDjango وDjango Ninja",
    ],
    roadmapEn: [
      "MVT architecture, settings, environments, and app structure",
      "URL routing, views, templates, and static files",
      "Models, migrations, ORM queries, admin, forms, and validation",
      "Authentication, sessions, permissions, class-based views, advanced ORM, and security hardening",
      "Django Ninja APIs, OpenAPI, testing, background tasks, production deployment, and observability",
      "Capstone: a production-grade Django and Django Ninja backend",
    ],
    lessons: [
      ...djangoUnit1Lessons,
      ...djangoUnit2Lessons,
      ...djangoUnit3Lessons,
    ],
  },
  {
    slug: "rest-openapi",
    code: "API",
    playgroundMode: "readonly",
    languageLabel: "REST / OpenAPI 3.1",
    titleAr: "واجهات REST وعقود OpenAPI 3.1",
    titleEn: "REST APIs and OpenAPI 3.1 contracts",
    descriptionAr:
      "مسار جامعي في حرفة تصميم واجهات REST وعقود OpenAPI 3.1 بمعزل عن أي إطار: دلالات HTTP والموارد والروابط والمناهج ورموز الحالة والترويسات ونموذج الأخطاء RFC 9457، ثم كتابة العقد والمخططات والمكونات والمصادقة والتحقق وتوليد الشيفرة واختبار العقد، وصولًا إلى واجهات إنتاجية آمنة بمصادقة OAuth2 وتحديد معدل وتخزين مؤقت وعدم تكرار وWebhooks ومراقبة ومشروع ختامي. موقعه في المسار الموجّه: تخصص واجهات برمجية بعد JavaScript أو TypeScript وكورس خلفي مثل Node.js أو Django.",
    descriptionEn:
      "A university-level track in the craft of REST API design and OpenAPI 3.1 contracts, framework-agnostically: HTTP semantics, resources and URIs, methods and status codes, headers, and the RFC 9457 error model, then contract writing, schemas and components, security schemes, validation, code generation, and contract testing, through to secure production APIs with OAuth2, rate limiting, caching, idempotency, webhooks, observability, and a capstone. Guided-path placement: an API specialization after JavaScript or TypeScript and a backend course such as Node.js or Django.",
    levelAr: "متوسط إلى متقدم · يتطلب لغة خلفية",
    levelEn: "Intermediate to advanced · requires a backend language",
    roadmapAr: [
      "دلالات HTTP وأسلوب REST المعماري وتصميم الموارد والروابط",
      "المناهج ورموز الحالة والترويسات والتفاوض على المحتوى وتصميم الطلب والاستجابة",
      "نموذج الأخطاء RFC 9457 والإصدارات والترقيم والترشيح والفرز",
      "تشريح مستند OpenAPI 3.1 والمخططات والمكونات وإعادة الاستخدام",
      "المعاملات وأجسام الطلب والاستجابات وأنواع الوسائط ومخططات الأمان",
      "الأمثلة والتحقق والفحص وتوليد الشيفرة واختبار العقد والمحاكاة",
      "المصادقة OAuth2 وJWT وتحديد المعدل والتخزين المؤقت وعدم التكرار وWebhooks",
      "المراقبة ودورة حياة الواجهة وإهمال الإصدارات وتحصين OWASP والمشروع الختامي",
    ],
    roadmapEn: [
      "HTTP semantics, the REST architectural style, and resource/URI design",
      "Methods, status codes, headers, content negotiation, and request/response design",
      "The RFC 9457 error model, versioning, pagination, filtering, and sorting",
      "OpenAPI 3.1 document anatomy, schemas, components, and reuse",
      "Parameters, request bodies, responses, media types, and security schemes",
      "Examples, validation, linting, code generation, contract testing, and mocking",
      "OAuth2/JWT authentication, rate limiting, caching, idempotency, and webhooks",
      "Observability, API lifecycle and deprecation, OWASP hardening, and the capstone",
    ],
    lessons: [
      ...restOpenapiUnit1Lessons,
      ...restOpenapiUnit2Lessons,
      ...restOpenapiUnit3Lessons,
    ],
  },
  {
    slug: "graphql",
    code: "GraphQL",
    playgroundMode: "readonly",
    languageLabel: "GraphQL / TypeScript",
    titleAr: "بناء واجهات GraphQL",
    titleEn: "Building GraphQL APIs",
    descriptionAr:
      "مسار جامعي في بناء واجهات GraphQL إنتاجية: لماذا GraphQL ومشكلتا الإفراط في الجلب ونقصه، المخطط والأنواع والقياسات والتعدادات، الاستعلامات والوسائط والشظايا والمتغيرات، الطفرات وأنواع الإدخال، المحللات والسياق، العلاقات ومشكلة N+1 وDataLoader، المصادقة والتفويض على مستوى الحقل، الأخطاء والتحقق، الترقيم بالاتصالات، الاشتراكات اللحظية، أمان العمق والتعقيد والاستعلامات المحفوظة، التخزين المؤقت وحدوده، أدوات Apollo وYoga وPothos، عميل React بـApollo Client وurql، مقارنة REST وGraphQL ومدخل gRPC، الاختبار وتطور المخطط والمراقبة، ومشروع API ختامي بسلّم تقييم. موقعه في المسار الموجّه: تخصص واجهات برمجية بعد JavaScript أو TypeScript وكورس خلفي، ويُفضّل بعد REST/OpenAPI.",
    descriptionEn:
      "A university-level track in building production GraphQL APIs: why GraphQL and over/under-fetching, schema, types, scalars, and enums, queries, arguments, fragments, and variables, mutations and input types, resolvers and context, relations, the N+1 problem, and DataLoader, authentication and field-level authorization, errors and validation, connection pagination, realtime subscriptions, depth and complexity security with persisted queries, caching and its limits, Apollo, Yoga, and Pothos tooling, a React client with Apollo Client and urql, REST vs GraphQL comparison and a gRPC introduction, testing, schema evolution, and observability, and a capstone API with an assessment rubric. Guided-path placement: an API specialization after JavaScript or TypeScript and a backend course, ideally after REST/OpenAPI.",
    levelAr: "متوسط إلى متقدم · يتطلب لغة خلفية",
    levelEn: "Intermediate to advanced · requires a backend language",
    roadmapAr: [
      "لماذا GraphQL: الإفراط في الجلب ونقصه والمخطط والأنواع والاستعلامات والطفرات",
      "المحللات والسياق والعلاقات ومشكلة N+1 وDataLoader",
      "المصادقة والتفويض على مستوى الحقل والأخطاء والتحقق والترقيم بالاتصالات",
      "الاشتراكات اللحظية وأمان العمق والتعقيد والتخزين المؤقت وحدوده",
      "أدوات Apollo وYoga وPothos وعميل React بـApollo Client وurql",
      "مقارنة REST وGraphQL ومدخل gRPC والاختبار وتطور المخطط والمشروع الختامي",
    ],
    roadmapEn: [
      "Why GraphQL: over/under-fetching, schema, types, queries, and mutations",
      "Resolvers, context, relations, the N+1 problem, and DataLoader",
      "Authentication, field-level authorization, errors, validation, and connection pagination",
      "Realtime subscriptions, depth and complexity security, caching and its limits",
      "Apollo, Yoga, and Pothos tooling and a React client with Apollo Client and urql",
      "REST vs GraphQL, a gRPC introduction, testing, schema evolution, and the capstone",
    ],
    lessons: [
      ...graphqlUnit1Lessons,
      ...graphqlUnit2Lessons,
      ...graphqlUnit3Lessons,
    ],
  },
  {
    slug: "flutter",
    code: "Flutter",
    playgroundMode: "readonly",
    languageLabel: "Flutter / Dart",
    titleAr: "تطوير تطبيقات الهاتف بـFlutter وDart",
    titleEn: "Mobile development with Flutter and Dart",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات الهاتف بـFlutter وDart من الأساس إلى الإنتاج: لغة Dart وشجرة الودجت والتخطيط والقيود وMaterial 3 والقوائم والنماذج والتنقل، ثم إدارة الحالة والبرمجة غير المتزامنة وHTTP وJSON والتخزين المحلي وFirebase والاختبارات، وصولًا إلى الرسوم المتحركة والقنوات الأصلية والأداء والنكهات وCI/CD والنشر على المتاجر والإتاحة وRTL ومشروع ختامي إنتاجي. موقعه في المسار الموجّه: تخصص تطبيقات هاتف بعد كورس برمجة أول مثل JavaScript أو Python، ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات.",
    descriptionEn:
      "A university-level track in mobile development with Flutter and Dart, from foundations to production: the Dart language, the widget tree, layout and constraints, Material 3, lists and forms, and navigation, then state management, async programming, HTTP and JSON, local persistence, Firebase, and testing, through to animations, platform channels, performance, flavors, CI/CD and store release, accessibility and RTL, and a production capstone. Guided-path placement: a mobile specialization after a first programming course such as JavaScript or Python, with the REST/OpenAPI course recommended before the data unit.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "أساسيات Dart: الأمان من null والثوابت والمجموعات والأصناف والأنماط",
      "شجرة الودجت ودورة حياة الحالة والتخطيط والقيود والفيض",
      "Material 3 والسمات والقوائم والنماذج والتنقل والتوجيه",
      "إدارة الحالة: Provider وRiverpod وBloc وقرار الاختيار",
      "البرمجة غير المتزامنة وHTTP وJSON والنماذج والتخزين المحلي",
      "Firebase والاختبارات الوحدوية والودجت ومشروع الوحدة",
      "الرسوم المتحركة والرسم المخصص والقنوات الأصلية والأذونات",
      "الأداء والنكهات وCI/CD والنشر على المتاجر والإتاحة وRTL والمشروع الختامي",
    ],
    roadmapEn: [
      "Dart essentials: null safety, constants, collections, classes, and patterns",
      "The widget tree, state lifecycle, layout, constraints, and overflow",
      "Material 3 theming, lists, forms, navigation, and routing",
      "State management: Provider, Riverpod, Bloc, and the decision",
      "Async programming, HTTP and JSON models, and local persistence",
      "Firebase, unit and widget testing, and the unit project",
      "Animations, custom painters, platform channels, and permissions",
      "Performance, flavors, CI/CD, store release, accessibility, RTL, and the capstone",
    ],
    lessons: [
      ...flutterUnit1Lessons,
      ...flutterUnit2Lessons,
      ...flutterUnit3Lessons,
    ],
  },
  {
    slug: "react-native",
    code: "React Native",
    playgroundMode: "readonly",
    languageLabel: "React Native / Expo / TypeScript",
    titleAr: "تطوير تطبيقات الهاتف بـReact Native وExpo",
    titleEn: "Mobile development with React Native and Expo",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات الهاتف بـReact Native وExpo وTypeScript من الأساس إلى الإنتاج: النموذج الذهني والمعمارية الجديدة (Fabric وTurboModules وHermes)، قرار Expo مقابل bare، المكونات الأساسية وStyleSheet وFlexbox والقوائم والنماذج والتنقل، ثم إدارة الحالة والشبكات والتخزين والمصادقة والوحدات الأصلية والاختبارات والمزامنة دون اتصال، وصولًا إلى الرسوم المتحركة والأذونات والأداء وEAS والتحديثات الهوائية والنشر على المتاجر والإتاحة وRTL ومشروع ختامي إنتاجي. موقعه في المسار الموجّه: تخصص تطبيقات هاتف بعد كورسَي React وTypeScript، مع مقارنة صادقة بمسار Flutter دون تكراره، ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات.",
    descriptionEn:
      "A university-level track in mobile development with React Native, Expo, and TypeScript, from foundations to production: the mental model and New Architecture (Fabric, TurboModules, Hermes), the Expo-versus-bare decision, core components, StyleSheet and Flexbox, lists, forms, and navigation, then state management, networking, storage, authentication, native modules, testing, and offline sync, through to animations, permissions, performance, EAS and over-the-air updates, store release, accessibility and RTL, and a production capstone. Guided-path placement: a mobile specialization after the React and TypeScript courses, with an honest comparison to the Flutter track without duplicating it, and the REST/OpenAPI course recommended before the data unit.",
    levelAr: "متوسط إلى متقدم · يتطلب React وTypeScript",
    levelEn: "Intermediate to advanced · requires React & TypeScript",
    roadmapAr: [
      "النموذج الذهني: لا DOM، عروض أصلية، والمعمارية الجديدة وHermes",
      "قرار Expo مقابل bare والمكونات الأساسية وStyleSheet وFlexbox",
      "القوائم الافتراضية والنماذج ولوحة المفاتيح والتنقل ومشروع الوحدة",
      "إدارة الحالة: Context وZustand وRedux Toolkit وTanStack Query",
      "الشبكات والتخزين MMKV وSQLite والمصادقة الآمنة والوحدات الأصلية",
      "الاختبارات Jest وRNTL والمزامنة دون اتصال ومشروع الوحدة",
      "الرسوم المتحركة Reanimated والأذونات والأداء والتنميط",
      "EAS والتحديثات الهوائية والنشر على المتاجر والإتاحة وRTL والمشروع الختامي",
    ],
    roadmapEn: [
      "The mental model: no DOM, native views, the New Architecture, and Hermes",
      "The Expo-versus-bare decision, core components, StyleSheet, and Flexbox",
      "Virtualized lists, forms and keyboard, navigation, and the unit project",
      "State management: Context, Zustand, Redux Toolkit, and TanStack Query",
      "Networking, MMKV and SQLite storage, secure authentication, and native modules",
      "Jest and RNTL testing, offline sync, and the unit project",
      "Reanimated animations, permissions, performance, and profiling",
      "EAS, over-the-air updates, store release, accessibility, RTL, and the capstone",
    ],
    lessons: [
      ...reactNativeUnit1Lessons,
      ...reactNativeUnit2Lessons,
      ...reactNativeUnit3Lessons,
    ],
  },
  {
    slug: "git-github",
    code: "Git",
    playgroundMode: "readonly",
    languageLabel: "Git / GitHub",
    titleAr: "Git وGitHub: التحكم بالإصدارات والعمل الجماعي الاحترافي",
    titleEn: "Git and GitHub: Version Control and Professional Teamwork",
    descriptionAr:
      "مسار جامعي في Git وGitHub من النموذج الذهني إلى الإنتاج: الكائنات واللقطات والمناطق الثلاث، الإعداد و.gitignore، منطقة التجهيز والكوميتات الذرية، فحص التاريخ، التفرع والدمج، التراجع الآمن، ثم الريموتات وطلبات السحب والمراجعات وحل التعارضات وإعادة الأساس وGitHub Actions والقضايا والإصدارات، وصولًا إلى استرداد reflog والمستودعات الكبيرة والأمن والأسرار والتوقيع وسير العمل والمساهمة مفتوحة المصدر والأتمتة ومشروع ختامي لمستودع فريق بمعايير إنتاجية. موقعه في المسار الموجّه: مهارة أساسية مبكرة بعد أساسيات HTML وCSS وJavaScript وقبل أي مشروع جماعي، وترافق كل كورس لاحق في المنصة.",
    descriptionEn:
      "A university-level track in Git and GitHub from the mental model to production: objects, snapshots and the three areas, setup and .gitignore, the staging area and atomic commits, history inspection, branching and merging, safe undoing, then remotes, pull requests and reviews, conflict resolution, rebasing, GitHub Actions, issues and releases, through to reflog recovery, large repositories, security, secrets and signing, workflows, open-source contribution, automation, and a production-grade team-repository capstone. Guided-path placement: an early core skill after HTML, CSS and JavaScript basics and before any team project, accompanying every later course on the platform.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "النموذج الذهني: لقطات وكائنات والمناطق الثلاث",
      "الإعداد وأول مستودع و.gitignore ومنطقة التجهيز والكوميتات الذرية",
      "فحص التاريخ والتفرع والدمج والتراجع الآمن ومشروع الوحدة",
      "الريموتات وGitHub وطلبات السحب والمراجعات وحماية الفروع",
      "حل التعارضات وإعادة الأساس وإعادة كتابة التاريخ بأمان",
      "GitHub Actions والقضايا والمشاريع والإصدارات ومشروع الوحدة",
      "استرداد reflog والمستودعات الكبيرة والأمن والأسرار والتوقيع",
      "سير العمل والمساهمة مفتوحة المصدر والأتمتة والمشروع الختامي",
    ],
    roadmapEn: [
      "The mental model: snapshots, objects, and the three areas",
      "Setup, first repository, .gitignore, staging, and atomic commits",
      "History inspection, branching and merging, safe undoing, and the unit project",
      "Remotes and GitHub, pull requests, reviews, and branch protection",
      "Conflict resolution, rebasing, and safe history rewriting",
      "GitHub Actions, issues, projects, releases, and the unit project",
      "Reflog recovery, large repositories, security, secrets, and signing",
      "Workflows, open-source contribution, automation, and the capstone",
    ],
    lessons: [
      ...gitGithubUnit1Lessons,
      ...gitGithubUnit2Lessons,
      ...gitGithubUnit3Lessons,
    ],
  },
  {
    slug: "c-programming",
    code: "C",
    playgroundMode: "readonly",
    languageLabel: "C17 · POSIX",
    titleAr: "لغة C بعمق: من الصفر إلى برمجة الأنظمة والمشاريع",
    titleEn: "C in Depth: From Zero to Systems Programming and Projects",
    descriptionAr:
      "مسار جامعي في لغة C (C17) من الصفر المطلق إلى برمجة الأنظمة: أساسيات البرمجة وتثبيت gcc والمحرر وHello World سطرًا سطرًا وخط التجميع، متغيرات وأنواع وعوامل وإدخال وإخراج وشروط وحلقات ودوال ومشروع آلة حاسبة، ثم مصفوفات وسلاسل ومؤشرات بعمق وحسابها ومؤشرات لمؤشرات ودوال مؤشرية وذاكرة ديناميكية بين المكدّس والكومة وهياكل واتحادات وتعدادات وملفات وماكرو وعمليات بتية، ثم سلوك غير معرّف وأمان ذاكرة ومحاذاة وترتيب بايتات وGDB ومعقّمات وMakefiles وربط ومكتبات وهياكل بيانات من قائمة مترابطة إلى جدول تجزئة، وصولًا إلى POSIX ونداءات نظام وعمليات وخيوط ومزامنة ومقابس TCP وأداء وذاكرة مؤقتة ومشاريع صدفة أوامر ومخصّص ذاكرة وخادم TCP ختامي بسلّم تقييم 100 نقطة وبوابات وحدات 60%. كل مثال مترجم ومشغَّل فعليًا بـ gcc ومخرجاته حرفية. موقعه في المسار الموجّه: مجال لغات البرمجة قبل C++، ومسارات الأنظمة والأمن والأنظمة المدمجة والمترجمات.",
    descriptionEn:
      "A university-level track in C (C17) from absolute zero to systems programming: programming basics, installing gcc and an editor, Hello World line by line and the compilation pipeline, variables, types, operators, input/output, conditions, loops, functions, and a calculator project; then arrays, strings, pointers in depth with pointer arithmetic, pointers to pointers and function pointers, dynamic memory across stack and heap, structs, unions, enums, files, macros, and bitwise operations; then undefined behavior and memory safety, alignment and byte order, GDB and sanitizers, Makefiles, linking and libraries, and data structures from linked lists to hash tables; through to POSIX system calls, processes, threads and synchronization, TCP sockets, performance and cache, and shell, allocator, and capstone TCP server projects with a 100-point rubric and 60% unit gates. Every example is actually compiled and run with gcc with literal output. Guided-path placement: the programming-languages domain before C++, serving systems, security, embedded, and compiler paths.",
    levelAr: "مبتدئ إلى متقدم · من الصفر المطلق",
    levelEn: "Beginner to advanced · from absolute zero",
    roadmapAr: [
      "البداية من الصفر: ما البرمجة وما C، التثبيت، Hello World وخط التجميع",
      "متغيرات وأنواع وعوامل وإدخال وإخراج وشروط وحلقات ودوال وآلة حاسبة",
      "مصفوفات وسلاسل ومؤشرات بعمق وحسابها ومؤشرات دوال وqsort",
      "ذاكرة ديناميكية مكدّس وكومة وهياكل وملفات وماكرو وعمليات بتية",
      "سلوك غير معرّف وأمان ذاكرة ومحاذاة وGDB ومعقّمات وMakefiles",
      "مكتبة قياسية وقائمة مترابطة ومكدّس وطابور وجدول تجزئة وفرز وبحث",
      "POSIX وعمليات وإشارات وأنابيب وخيوط ومزامنة ومقابس TCP وأداء",
      "مشاريع صدفة ومخصّص ذاكرة وخادم TCP ختامي وحقيبة أعمال",
    ],
    roadmapEn: [
      "From zero: what programming and C are, installation, Hello World and the pipeline",
      "Variables, types, operators, I/O, conditions, loops, functions, and a calculator",
      "Arrays, strings, pointers in depth, pointer arithmetic, function pointers, qsort",
      "Dynamic memory across stack and heap, structs, files, macros, bitwise operations",
      "Undefined behavior, memory safety, alignment, GDB, sanitizers, Makefiles",
      "Standard library, linked list, stack, queue, hash table, sorting and searching",
      "POSIX, processes, signals, pipes, threads, synchronization, TCP sockets, performance",
      "Shell and allocator projects, capstone TCP server, and portfolio",
    ],
    lessons: [
      ...cUnit1Lessons,
      ...cUnit2Lessons,
      ...cUnit3Lessons,
      ...cUnit4Lessons,
    ],
  },
  {
    slug: "cpp",
    code: "C++",
    playgroundMode: "readonly",
    languageLabel: "C++20/23",
    titleAr: "C++ الحديثة: من النموذج الذهني إلى أنظمة الإنتاج",
    titleEn: "Modern C++: From the Mental Model to Production Systems",
    descriptionAr:
      "مسار جامعي في C++ الحديثة (C++20/23) من النموذج الذهني إلى الإنتاج: التجريد بلا كلفة ودلالات القيمة وخط التجميع، سلسلة الأدوات وCMake، الأنواع وconst، التحكم والدوال، النصوص والحاويات، الأصناف وRAII، ثم الملكية والمؤشرات الذكية ودلالات النقل وSTL والخوارزميات والقوالب والمفاهيم ومعالجة الأخطاء، وصولًا إلى الأداء والذاكرة المؤقتة والتزامن والملفات والاختبار والمعقّمات والبناء والحزم والأمان الحديث ومشروع ختامي لأنظمة إنتاجية بمعايير قابلة للقياس. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسار الأنظمة والأداء والألعاب والأنظمة المدمجة، مع مقارنة صادقة بـRust للعمل الجديد.",
    descriptionEn:
      "A university-level track in modern C++ (C++20/23) from the mental model to production: zero-overhead abstraction, value semantics and the compilation pipeline, toolchain and CMake, types and const, control flow and functions, strings and containers, classes and RAII, then ownership and smart pointers, move semantics, the STL, algorithms, templates and concepts, and error handling, through to performance and cache locality, concurrency, files and serialization, testing and sanitizers, builds and packages, modern safety, and a production systems capstone with measurable acceptance criteria. Guided-path placement: the programming-languages domain, the systems, performance, games and embedded path, with an honest comparison to Rust for new work.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: تجريد بلا كلفة ودلالات قيمة وخط تجميع وسلوك غير معرّف",
      "سلسلة الأدوات وCMake وأول برنامج والأنواع وconst والتحكم والدوال",
      "النصوص وvector وarray والأصناف وRAII ومشروع الوحدة",
      "الملكية والمؤشرات الذكية ودلالات النقل وقاعدة الصفر/الخمسة",
      "حاويات STL والخوارزميات ولامبدا والقوالب والمفاهيم ومعالجة الأخطاء",
      "الأداء والذاكرة المؤقتة والتزامن والخيوط والملفات والتسلسل",
      "الاختبار والمعقّمات وCMake والحزم وC++ الحديثة والأمان",
      "المشروع الختامي: تطبيق أنظمة إنتاجي بسلّم تقييم موزون",
      "وحدة متقدمة: الوراثة وتعدد الأشكال ونموذج الذاكرة والمكرّرات والنطاقات ولماذا C++",
    ],
    roadmapEn: [
      "The mental model: zero-overhead abstraction, value semantics, compilation, undefined behavior",
      "Toolchain, CMake, first program, types and const, control flow and functions",
      "Strings, vector and array, classes and RAII, and the unit project",
      "Ownership, smart pointers, move semantics, and the Rule of Zero/Five",
      "STL containers, algorithms and lambdas, templates and concepts, error handling",
      "Performance and cache locality, concurrency and threads, files and serialization",
      "Testing and sanitizers, CMake and packages, modern C++ and safety",
      "Capstone: a production systems application with a weighted rubric",
      "Advanced unit: inheritance and polymorphism, the memory model, iterators and ranges, and why C++",
    ],
    lessons: [
      ...cppUnit1Lessons,
      ...cppUnit2Lessons,
      ...cppUnit3Lessons,
      ...cppUnit4Lessons,
    ],
  },
  {
    slug: "csharp",
    code: "C#",
    playgroundMode: "readonly",
    languageLabel: "C# 12/13 · .NET 10 LTS",
    titleAr: "C# و.NET: من النموذج الذهني إلى خدمات الإنتاج",
    titleEn: "C# and .NET: From the Mental Model to Production Services",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على .NET 8/9، وقد انتهى دعم كليهما في 10 نوفمبر 2026؛ الإصدارات المدعومة هي .NET 10 (LTS) و.NET 11 (STS) حتى 14 نوفمبر 2028. ثبّت .NET 10 LTS واستهدف net10.0 في مشاريعك الجديدة، والمفاهيم والأمثلة هنا تنطبق عليه. ملاحظة: .NET 9 كان إصدار STS لا LTS. لماذا C# ومتى تختارها ومتى تختار غيرها، ثم مسار جامعي من الصفر في C# الحديثة و.NET (C# 12/13، .NET 8/9 LTS) من النموذج الذهني إلى الإنتاج: CLR وIL وJIT وجمع القمامة وأنواع القيمة والمرجع، سلسلة أدوات dotnet وNuGet، الأنواع القابلة للخلوّ والنصوص، التحكم ومطابقة الأنماط، الدوال والصفوف، المجموعات، ثم الأصناف والسجلات والوراثة والواجهات والعموميات والمفوضات والأحداث وLINQ العميق والاستثناءات والتخلص وasync/await، وصولًا إلى ASP.NET Core وحقن التبعيات وEF Core والمصادقة والأمان واختبار xUnit والأداء والذاكرة والنشر بـDocker وCI ومشروع ختامي لخدمة إنتاجية بمعايير قابلة للقياس وسلّم 100 نقطة. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسارات .NET والمؤسسات والألعاب Unity، مع مقارنة صادقة بـJava.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course was written on .NET 8/9, and support for both ended on 10 November 2026; the supported releases are .NET 10 (LTS) and .NET 11 (STS) until 14 November 2028. Install .NET 10 LTS and target net10.0 in new projects; the concepts and examples here apply to it. Note: .NET 9 was an STS release, not LTS. Why C#, when to choose it and when to choose something else, then a university-level track from zero in modern C# and .NET (C# 12/13, .NET 8/9 LTS) from the mental model to production: the CLR, IL, JIT, garbage collection, and value vs reference types, the dotnet toolchain and NuGet, nullable types and strings, control flow and pattern matching, methods and tuples, collections, then classes and records, inheritance and interfaces, generics, delegates and events, deep LINQ, exceptions and disposal, and async/await, through to ASP.NET Core and dependency injection, EF Core, authentication and security, xUnit testing, performance and memory, Docker and CI deployment, and a production service capstone with measurable acceptance criteria and a 100-point rubric. Guided-path placement: the programming-languages domain, serving the .NET, enterprise, and Unity game paths, with an honest comparison to Java.",
    levelAr: "مبتدئ إلى متقدم · يبدأ من الصفر",
    levelEn: "Beginner to advanced · starts from zero",    roadmapAr: [
      "النموذج الذهني: CLR وJIT وجمع القمامة وأنواع القيمة والمرجع",
      "سلسلة أدوات dotnet وNuGet والأنواع القابلة للخلوّ والنصوص والتحكم ومطابقة الأنماط",
      "الدوال والصفوف والمجموعات ومشروع وحدة وحدة التحكم",
      "الأصناف والسجلات والوراثة والواجهات والعموميات والمفوضات والأحداث",
      "LINQ العميق والاستثناءات والتخلص وasync/await ومشروع مكتبة البيانات",
      "ASP.NET Core وحقن التبعيات وEF Core والمصادقة والأمان",
      "اختبار xUnit والأداء والذاكرة والنشر بـDocker وCI",
      "المشروع الختامي: خدمة API إنتاجية بسلّم تقييم 100 نقطة",
    ],
    roadmapEn: [
      "The mental model: CLR, JIT, garbage collection, value vs reference types",
      "The dotnet toolchain, NuGet, nullable types, strings, control flow, pattern matching",
      "Methods, tuples, collections, and the console unit project",
      "Classes, records, inheritance, interfaces, generics, delegates, and events",
      "Deep LINQ, exceptions and disposal, async/await, and the data library project",
      "ASP.NET Core, dependency injection, EF Core, authentication, and security",
      "xUnit testing, performance and memory, Docker and CI deployment",
      "Capstone: a production API service with a 100-point rubric",
    ],
    lessons: [
      ...csharpUnit1Lessons,
      ...csharpUnit2Lessons,
      ...csharpUnit3Lessons,
    ],
  },
  {
    slug: "go",
    code: "Go",
    playgroundMode: "readonly",
    languageLabel: "Go 1.23+",
    titleAr: "Go: من النموذج الذهني إلى خدمات سحابية إنتاجية",
    titleEn: "Go: From the Mental Model to Production Cloud Services",
    descriptionAr:
      "مسار جامعي في Go الحديثة (1.23+) من النموذج الذهني إلى الإنتاج: بساطة متعمدة وثنائي تنفيذي واحد وجمع قمامة، سلسلة أدوات ووحدات، أنواع وقيم صفرية، تحكم ودوال وشرائح وخرائط، ثم تراكيب ومؤشرات وواجهات ضمنية وأخطاء مغلفة وعموميات وتزامن بـgoroutines وقنوات وسياق إلغاء وتجميعات عمال، وصولًا إلى خوادم HTTP حديثة وبيانات JSON وقواعد واختبار وضبابي وأداء وتنميط ومراقبة وأمان ونشر بحاويات وCI ومشروع ختامي لخدمة API إنتاجية بمعايير قابلة للقياس وسلّم 100 نقطة. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسارات الخلفيات والأنظمة السحابية وأدوات DevOps، مع مقارنة صادقة بـJava وC# وRust.",
    descriptionEn:
      "A university-level track in modern Go (1.23+) from the mental model to production: deliberate simplicity, a single binary, and garbage collection, toolchain and modules, types and zero values, control flow, functions, slices and maps, then structs and pointers, implicit interfaces, wrapped errors, generics, and concurrency with goroutines, channels, cancellation context, and worker pools, through to modern HTTP servers, JSON data and databases, testing and fuzzing, performance and profiling, observability and security, container and CI deployment, and a production API capstone with measurable acceptance criteria and a 100-point rubric. Guided-path placement: the programming-languages domain, serving backend, cloud systems, and DevOps tool paths, with an honest comparison to Java, C#, and Rust.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: بساطة متعمدة وثنائي واحد وجمع قمامة وواجهات ضمنية",
      "سلسلة الأدوات والوحدات والأنواع والقيم الصفرية والتحكم والدوال",
      "الشرائح والخرائط ومشروع محلل سجلات سطر أوامر",
      "التراكيب والمؤشرات والواجهات والأخطاء المغلفة والعموميات",
      "التزامن: goroutines وقنوات وسياق إلغاء وتجميعات عمال ومشروع فاحص متزامن",
      "خوادم HTTP وبيانات JSON وقواعد واختبار وأداء وتنميط",
      "مراقبة وأمان ونشر بحاويات وCI وإصدارات دلالية",
      "المشروع الختامي: خدمة API إنتاجية بسلّم تقييم 100 نقطة",
    ],
    roadmapEn: [
      "The mental model: deliberate simplicity, single binary, garbage collection, implicit interfaces",
      "Toolchain, modules, types, zero values, control flow, and functions",
      "Slices, maps, and the command-line log analyzer project",
      "Structs, pointers, interfaces, wrapped errors, and generics",
      "Concurrency: goroutines, channels, cancellation context, worker pools, and the concurrent checker project",
      "HTTP servers, JSON data and databases, testing, performance, and profiling",
      "Observability, security, container and CI deployment, and semantic releases",
      "Capstone: a production API service with a 100-point rubric",
    ],
    lessons: [...goUnit1Lessons, ...goUnit2Lessons, ...goUnit3Lessons],
  },
  {
    slug: "rust",
    code: "Rust",
    playgroundMode: "readonly",
    languageLabel: "Rust 2021",
    titleAr: "Rust: من الملكية والاستعارة إلى أنظمة إنتاجية آمنة",
    titleEn: "Rust: From Ownership and Borrowing to Safe Production Systems",
    descriptionAr:
      "مسار جامعي في Rust الحديثة (Edition 2021) من النموذج الذهني إلى الإنتاج: سلامة ذاكرة بلا جامع قمامة، سلسلة أدوات Cargo، أنواع وثبات افتراضي، ملكية ونقل ونسخ، استعارة وشرائح، ثم بنى وتعدادات غنية ومطابقة شاملة، Option وResult وأخطاء مكتوبة، مجموعات ومكرِّرات وإغلاقات، سمات وعموميات وإرسال ثابت وديناميكي، أعمار، وصولًا إلى مؤشرات ذكية وتزامن Send وSync وقنوات، async وTokio، وحدات واختبار وتوثيق، unsafe بوعي وأداء مقاس، WebAssembly وأدوات سطر أوامر، ومشروع ختامي إنتاجي بمعايير قبول وسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال لغات البرمجة، لمسارات الأنظمة والأدوات عالية الأداء وWASM والبنية الحساسة للأمان، بمقارنة صادقة مع Go وC++.",
    descriptionEn:
      "A university-level track in modern Rust (Edition 2021) from the mental model to production: memory safety without a garbage collector, the Cargo toolchain, types and default immutability, ownership, move and copy, borrowing and slices, then structs, rich enums and exhaustive matching, Option, Result and typed errors, collections, iterators and closures, traits, generics and static/dynamic dispatch, lifetimes, through to smart pointers, Send/Sync concurrency and channels, async and Tokio, modules, testing and documentation, conscious unsafe and measured performance, WebAssembly and command-line tools, and a production capstone with acceptance criteria, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the programming-languages domain, serving systems, high-performance tools, WASM, and security-sensitive infrastructure paths, with an honest comparison to Go and C++.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: سلامة ذاكرة بلا جامع قمامة وملكية تحكم كل شيء",
      "Cargo والأنواع والتحكم والدوال والملكية والاستعارة والشرائح",
      "مشروع محلل نصوص سطر أوامر بالملكية والاستعارة",
      "بنى وتعدادات ومطابقة شاملة وOption وResult وأخطاء مكتوبة",
      "مجموعات ومكرِّرات وإغلاقات وسمات وعموميات وأعمار",
      "مشروع محرك مهام بتعدادات وسمات وأخطاء مكتوبة",
      "مؤشرات ذكية وتزامن وقنوات وasync وTokio واختبار وتوثيق",
      "unsafe بوعي وأداء مقاس وWebAssembly وأدوات سطر أوامر",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: memory safety without a GC, ownership governing everything",
      "Cargo, types, control flow, functions, ownership, borrowing, and slices",
      "Command-line text analyzer project with ownership and borrowing",
      "Structs, enums, exhaustive matching, Option, Result, and typed errors",
      "Collections, iterators, closures, traits, generics, and lifetimes",
      "Task engine project with enums, traits, and typed errors",
      "Smart pointers, concurrency, channels, async, Tokio, testing, and documentation",
      "Conscious unsafe, measured performance, WebAssembly, and CLI tools",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [...rustUnit1Lessons, ...rustUnit2Lessons, ...rustUnit3Lessons],
  },
  {
    slug: "tauri",
    code: "Tauri",
    playgroundMode: "readonly",
    languageLabel: "Tauri 2 · Rust + TypeScript",
    titleAr: "Tauri 2: تطبيقات سطح مكتب وجوال بنواة Rust وواجهة ويب",
    titleEn: "Tauri 2: Desktop and Mobile Apps with a Rust Core and Web UI",
    descriptionAr:
      "مسار جامعي في Tauri 2 من النموذج الذهني إلى الشحن: معمارية نواة Rust وWebView نظام مقابل Electron، إعداد المشروع وCLI وتكامل أي إطار واجهة وCSP، أوامر وinvoke مكتوبة الأنواع وحالة مدارة آمنة ونوافذ وقوائم وصينية، ثم أحداث وقنوات وإضافات رسمية (ملفات وحوارات وإشعارات) وصلاحيات Capabilities وأمان أقل امتياز وعمق IPC وإضافات مخصصة وSidecar وتخزين دائم بملفات ذرية وSQLite، وصولًا إلى تغليف مثبّتات Windows وmacOS وLinux وتوقيع وتوثيق وتحديثات موقعة وCI بمصفوفة منصات وجوال iOS وAndroid وأداء وحجم مقاسين واختبار هرمي، ومشروع ختامي منتج مشحون بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال تطوير الويب والتطبيقات، بمتطلبات Rust وHTML/CSS/JavaScript، لمسارات تطبيقات سطح المكتب والجوال خفيفة الحجم آمنة التصميم.",
    descriptionEn:
      "A university-level track in Tauri 2 from the mental model to shipping: Rust-core and system-WebView architecture versus Electron, project setup, CLI, any-frontend integration and CSP, typed commands and invoke, safe managed state, windows, menus and tray, then events and channels, official plugins (files, dialogs, notifications), capabilities permissions and least-privilege security, IPC in depth, custom plugins and sidecars, and durable storage with atomic files and SQLite, through to Windows, macOS and Linux installer bundling, signing and notarization, signed updates, platform-matrix CI, iOS and Android mobile, measured performance and size, and pyramid testing, with a shipped-product capstone, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the web and application development domain, requiring Rust plus HTML/CSS/JavaScript, serving lightweight, securely designed desktop and mobile application paths.",
    levelAr: "متقدم · يتطلب Rust وواجهة ويب",
    levelEn: "Advanced · requires Rust & a web frontend",
    roadmapAr: [
      "النموذج الذهني: نواة Rust وWebView نظام وحدّ ثقة مقابل Electron",
      "إعداد وCLI وواجهة أي إطار وCSP وأوامر invoke وحالة ونوافذ",
      "مشروع تطبيق ملاحظات محلي بأوامر ضيقة وصلاحيات ضيقة",
      "أحداث وقنوات وإضافات رسمية وصلاحيات Capabilities وأمان",
      "عمق IPC وإضافات مخصصة وSidecar وتخزين دائم وSQLite",
      "مشروع مدير ملفات بصلاحيات مدققة ووثيقة سطح هجوم",
      "تغليف مثبّتات وتوقيع وتوثيق وتحديثات موقعة وCI مصفوفة",
      "جوال iOS وAndroid وأداء وحجم مقاسان واختبار هرمي",
      "المشروع الختامي منتج مشحون بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: Rust core, system WebView, trust boundary vs Electron",
      "Setup, CLI, any-framework UI, CSP, invoke commands, state, windows",
      "Local notes app project with narrow commands and permissions",
      "Events, channels, official plugins, capabilities permissions, security",
      "IPC in depth, custom plugins, sidecars, durable storage, SQLite",
      "File manager project with audited permissions and attack-surface doc",
      "Installer bundling, signing, notarization, signed updates, matrix CI",
      "iOS and Android mobile, measured performance and size, pyramid testing",
      "Shipped-product capstone with a 100-point rubric and certificate",
    ],
    lessons: [...tauriUnit1Lessons, ...tauriUnit2Lessons, ...tauriUnit3Lessons],
  },
  {
    slug: "php",
    code: "PHP",
    playgroundMode: "readonly",
    languageLabel: "PHP 8.3+",
    titleAr: "PHP الحديثة: من الأساسيات الصارمة إلى تطبيقات ويب إنتاجية آمنة",
    titleEn:
      "Modern PHP: From Strict Foundations to Secure Production Web Apps",
    descriptionAr:
      "مسار جامعي في PHP 8.3+ الحديثة من النموذج الذهني إلى الإنتاج: نموذج لا شيء مشترك ودورة طلب، سلسلة أدوات Composer وبنية PSR-4، أنواع صارمة ومصفوفات ونصوص عربية آمنة، تحكم match ودوال وإغلاقات ومولدات، برمجة كائنية وواجهات وحقن وتعدادات، استثناءات وتواريخ وملفات، ثم HTTP ونماذج وتحقق وتوجيه MVC ووسطاء وقواعد PDO بعبارات مهيأة ومعاملات وجلسات ومصادقة وCSRF وأمن ويب شامل وواجهات JSON وREST، وصولًا إلى حزم ومعايير PSR وأطر Laravel وSymfony واختبار PHPUnit وتحليل ثابت وحاويات حقن وأداء OPcache وكاش وطوابير عمال ونشر Nginx وPHP-FPM وDocker وCI/CD ومراقبة، ومشروع ختامي إنتاجي بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال لغات البرمجة، ويكمل صورة الويب الخلفي لمسارات منتجات ويب وتجارة إلكترونية وأنظمة محتوى.",
    descriptionEn:
      "A university-level track in modern PHP 8.3+ from the mental model to production: the shared-nothing model and request lifecycle, Composer toolchain and PSR-4 layout, strict types, arrays and Arabic-safe strings, match control flow, functions, closures and generators, OOP with interfaces, injection and enums, exceptions, dates and files, then HTTP, forms and validation, MVC routing and middleware, PDO databases with prepared statements and transactions, sessions, authentication and CSRF, comprehensive web security, and JSON/REST APIs, through to packages and PSR standards, Laravel and Symfony frameworks, PHPUnit testing, static analysis and DI containers, OPcache performance and caching, job queues and workers, and Nginx/PHP-FPM/Docker deployment with CI/CD and monitoring, with a production capstone, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the programming-languages domain, completing the backend-web picture for web product, e-commerce, and content-system paths.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "النموذج الذهني: طلب قصير ولا شيء مشترك وPHP حديثة صارمة",
      "Composer وPSR-4 وأنواع ومصفوفات وتحكم وكائنات واستثناءات",
      "مشروع مكتبة مصروفات CLI بأنواع صارمة وحفظ ذري",
      "HTTP ونماذج وتوجيه MVC وPDO مهيأ وجلسات وأمان وAPIs",
      "مشروع مدونة MVC بمصادقة وملكية وحماية كاملة",
      "حزم وPSR وأطر وPHPUnit وتحليل ثابت وحاويات حقن",
      "أداء OPcache وكاش وطوابير عمال ونشر FPM وDocker ومراقبة",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: short requests, shared-nothing, strict modern PHP",
      "Composer, PSR-4, types, arrays, control flow, OOP, exceptions",
      "CLI expense-tracker library project with strict types and atomic saving",
      "HTTP, forms, MVC routing, prepared PDO, sessions, security, APIs",
      "MVC blog project with authentication, ownership, complete protection",
      "Packages, PSR, frameworks, PHPUnit, static analysis, DI containers",
      "OPcache performance, caching, job queues, FPM/Docker deployment, monitoring",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [...phpUnit1Lessons, ...phpUnit2Lessons, ...phpUnit3Lessons],
  },
  {
    slug: "laravel",
    code: "Laravel",
    playgroundMode: "readonly",
    languageLabel: "Laravel 11/12 → 13",
    titleAr: "Laravel: من أساسيات الإطار إلى منصة ويب وAPI إنتاجية آمنة",
    titleEn:
      "Laravel: From Framework Foundations to a Secure Production Web and API Platform",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Laravel 11/12، والإصدار الحالي هو Laravel 13 (صدر 17 مارس 2026، يتطلب PHP 8.3 فأعلى، وإصلاحات أمنية حتى 17 مارس 2028). المثبّت الرسمي ينشئ Laravel 13 الآن؛ البنية النحيفة والمفاهيم هنا تنطبق عليه، مع مراجعة دليل الترقية الرسمي للفروق. مسار جامعي في Laravel 11/12 الحديث في مجال تطوير الويب والتطبيقات، بمتطلب سابق صريح هو كورس PHP: نموذج ذهني وبنية نحيفة وArtisan، توجيه ومتحكمات موارد وربط نماذج، قوالب Blade ومكونات وVite، هجرات وEloquent وعلاقات وتحميل مسبق بلا N+1، تحقق وطلبات نموذج عربية، ومشروع مدونة، ثم مصادقة Breeze/Fortify وتأكيد بريد، وسطاء وسياسات ملكية وبوابات، واجهات API بـSanctum وموارد وعقود JSON، طوابير مهام وأحداث وإشعارات، كاش وجدولة وتحديد معدل، تخزين ورفع وسائط وروابط مؤقتة، ومشروع منصة محتوى، وصولًا إلى اختبار Pest/PHPUnit، لمحة Livewire/Inertia، حاوية خدمات ومعمارية، أداء وOctane، أمان عميق CSRF/XSS وحقن وتشفير، نشر CI/CD ومراقبة ونسخ وتراجع، ومشروع ختامي إنتاجي بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course was written on Laravel 11/12; the current release is Laravel 13 (released 17 March 2026, requires PHP 8.3+, security fixes until 17 March 2028). The official installer now creates Laravel 13; the slim structure and concepts here apply to it, and the official upgrade guide covers the differences. A university-level track in modern Laravel 11/12 in the web and application development domain, with the PHP course as an explicit prerequisite: mental model, slim structure and Artisan, routing, resource controllers and model binding, Blade templates, components and Vite, migrations, Eloquent, relations and eager loading without N+1, Arabic validation and form requests, and a blog project, then Breeze/Fortify authentication and email verification, middleware, ownership policies and gates, Sanctum APIs with resources and JSON contracts, job queues, events and notifications, caching, scheduling and rate limiting, storage, media uploads and temporary URLs, and a content-platform project, through to Pest/PHPUnit testing, a Livewire/Inertia overview, service container and architecture, performance and Octane, deep CSRF/XSS/injection/encryption security, CI/CD deployment with monitoring, backups and rollback, and a production capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم · يتطلب PHP",
    levelEn: "Intermediate to advanced · requires PHP",
    roadmapAr: [
      "النموذج الذهني وبنية نحيفة وArtisan انطلاقًا من PHP",
      "توجيه وBlade وهجرات وEloquent وعلاقات وتحقق",
      "مشروع مدونة CRUD بلا N+1 وتحقق عربي",
      "مصادقة وسياسات وSanctum وطوابير وكاش وتخزين",
      "مشروع منصة محتوى ويب وAPI بقانون صلاحيات واحد",
      "اختبار Pest وLivewire/Inertia وحاوية وأداء Octane",
      "أمان عميق ونشر CI/CD ومراقبة ونسخ وتراجع",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Mental model, slim structure, and Artisan building on PHP",
      "Routing, Blade, migrations, Eloquent, relations, validation",
      "CRUD blog project without N+1, Arabic validation",
      "Auth, policies, Sanctum, queues, cache, storage",
      "Web and API content platform, one permission law",
      "Pest testing, Livewire/Inertia, container, Octane performance",
      "Deep security, CI/CD deployment, monitoring, backups, rollback",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [
      ...laravelUnit1Lessons,
      ...laravelUnit2Lessons,
      ...laravelUnit3Lessons,
    ],
  },
  {
    slug: "networking-fundamentals",
    code: "NET",
    playgroundMode: "readonly",
    languageLabel: "Networking",
    titleAr: "أساسيات الشبكات: من رحلة حزمة واحدة إلى مختبر شبكة متكامل",
    titleEn:
      "Networking Fundamentals: From One Packet's Journey to an Integrated Network Lab",
    descriptionAr:
      "مسار جامعي في أساسيات الشبكات يفتتح مجال الأمن السيبراني والشبكات: نموذج ذهني ورحلة حزمة، طبقات OSI وTCP/IP والتغليف، Ethernet وعناوين MAC وبروتوكول ARP، عنونة IPv4 والثنائي والخاص والعام، تقسيم فرعي Subnetting وCIDR بحسابات يدوية متحقق منها، VLSM وتخطيط عنونة موثق، ومشروع تصميم شبكة مكتب، ثم TCP وUDP والمنافذ والمقابس، DNS بعمق بسجلاته وTTL، DHCP برقصة DORA وإيجاراته، HTTP وHTTPS وTLS وشهاداته، توجيه وتبديل وVLAN، NAT وPAT وإعادة توجيه منافذ بوعي أمني، ومشروع مختبر خدمات وتشخيص أعطال، وصولًا إلى Wi-Fi بنطاقاته وقنواته وأمنه، VPN وأنفاقه وحدود ثقته، IPv6 وSLAAC وNDP، أدوات تشخيص ping وtraceroute وdig وss بمنهج طبقات، Wireshark وتحليل حزم بأخلاقياته، شبكات سحابية VPC ومجموعات أمن وموازنات وCDN، ومشروع ختامي متكامل بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level track in networking fundamentals, opening the cybersecurity and networking domain: mental model and packet journey, OSI and TCP/IP layers with encapsulation, Ethernet, MAC addresses and ARP, IPv4 addressing with binary and private/public ranges, subnetting and CIDR with verified hand calculations, VLSM and documented address planning, and an office network design project, then TCP, UDP, ports and sockets, DNS in depth with records and TTL, DHCP with its DORA dance and leases, HTTP, HTTPS, TLS and certificates, routing, switching and VLANs, NAT, PAT and security-aware port forwarding, and a services lab with fault diagnosis, through to Wi-Fi bands, channels and security, VPN tunnels and trust limits, IPv6 with SLAAC and NDP, diagnostic tools ping, traceroute, dig and ss by layer method, Wireshark packet analysis with its ethics, cloud networking with VPC, security groups, load balancers and CDN, and an integrated capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "رحلة حزمة وطبقات OSI وEthernet وARP",
      "عنونة IPv4 وتقسيم فرعي وVLSM موثق",
      "مشروع تصميم شبكة مكتب بفصل وظيفي وسياسات",
      "TCP وUDP وDNS وDHCP وHTTP وTLS",
      "توجيه وVLAN وNAT ومختبر خدمات وتشخيص",
      "Wi-Fi وVPN وIPv6 بلا NAT",
      "تشخيص بمنهج طبقات وWireshark وشبكات سحابية",
      "المشروع الختامي المتكامل بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Packet journey, OSI layers, Ethernet and ARP",
      "IPv4 addressing, subnetting, and documented VLSM",
      "Office network design project with functional separation and policy",
      "TCP, UDP, DNS, DHCP, HTTP and TLS",
      "Routing, VLANs, NAT, services lab and diagnosis",
      "Wi-Fi, VPN, and IPv6 without NAT",
      "Layer-method diagnosis, Wireshark, and cloud networking",
      "Integrated capstone with a 100-point rubric and certificate",
    ],
    lessons: [
      ...networkingUnit1Lessons,
      ...networkingUnit2Lessons,
      ...networkingUnit3Lessons,
    ],
  },
  {
    slug: "ccnp",
    code: "CCNP",
    playgroundMode: "readonly",
    languageLabel: "CCNP / Enterprise Networking",
    titleAr: "CCNP: شبكات مؤسسية احترافية من تبديل الحرم إلى الأتمتة والتشغيل",
    titleEn:
      "CCNP: Professional Enterprise Networking from Campus Switching to Automation and Operations",
    descriptionAr:
      "مسار احترافي متقدم في شبكات المؤسسات بعد أساسيات الشبكات ومعرفة بمستوى CCNA: معمارية حرم هرمية وVLAN وجذوع مقيدة وSTP وRSTP وMST وتجميع روابط LACP وبوابات FHRP وحمايات حافة وNAC وبث متعدد ومشروع حرم، ثم جدول توجيه وCEF وEIGRP وOSPF متعدد المناطق وOSPFv3 وBGP وسياساته وإعادة توزيع بوسوم وVRF وPBR وIP SLA ومشروع توجيه، وصولًا إلى WAN وMPLS وSD-WAN وأنفاق GRE وIPsec وDMVPN وحافة NAT وACL وجدار مناطق وAAA وجودة خدمة تصنيفًا وطوابير ولاسلكي مؤسسي ومراقبة ضمان ومشروع فرع، ثم افتراضية VXLAN وEVPN وواجهات API وYANG وأتمتة Python وAnsible وإدارة تهيئة Git ومنهجية تشخيص ومختبرات أعطال وأداء وسعة وتوفر عالٍ ومشروع ختامي متكامل بروبرك 100 نقطة. محاكاة Packet Tracer في كل درس من الدروس الستة والثلاثين، و144 سؤالًا متوازنًا، وبوابات وحدات 60%، وشهادة إتمام.",
    descriptionEn:
      "An advanced professional enterprise-networking track after Networking Fundamentals and CCNA-level knowledge: hierarchical campus architecture, VLANs and restricted trunks, STP/RSTP/MST, LACP EtherChannel, FHRP gateways, edge protections, NAC, multicast, and a campus project; then routing table and CEF, EIGRP, multi-area OSPF, OSPFv3, BGP and its policy, tagged redistribution, VRF, PBR, IP SLA, and a routing project; through WAN, MPLS, SD-WAN, GRE/IPsec/DMVPN tunnels, NAT/ACL/zone-firewall edge, AAA, QoS classification and queuing, enterprise wireless, assurance monitoring, and a branch project; then VXLAN/EVPN virtualization, APIs and YANG, Python and Ansible automation, Git configuration management, troubleshooting methodology and fault labs, performance and capacity, high availability, and an integrated capstone with a 100-point rubric. Packet Tracer simulation in every one of the thirty-six lessons, 144 balanced questions, 60% unit gates, and a completion certificate.",
    levelAr: "متقدم احترافي",
    levelEn: "Advanced professional",
    roadmapAr: [
      "معمارية حرم وVLAN وSTP وحزم وبوابات FHRP وحمايات حافة وNAC",
      "بث متعدد ومشروع تصميم حرم مؤسسي متكامل",
      "جدول توجيه وCEF وEIGRP وOSPF متعدد المناطق وIPv6",
      "BGP وسياساته وإعادة توزيع موسومة وVRF وPBR وIP SLA",
      "WAN وMPLS وSD-WAN وأنفاق مشفرة وحافة مناطق وAAA",
      "جودة خدمة ولاسلكي مؤسسي ومراقبة ضمان ومشروع فرع",
      "VXLAN وEVPN وواجهات API وYANG وأتمتة Python وAnsible وGit",
      "تشخيص منهجي وأداء وسعة وتوفر عالٍ ومشروع ختامي بروبرك 100",
    ],
    roadmapEn: [
      "Campus architecture, VLANs, STP, bundles, FHRP gateways, edge protection, NAC",
      "Multicast and an integrated enterprise campus design project",
      "Routing table and CEF, EIGRP, multi-area OSPF, and IPv6",
      "BGP and policy, tagged redistribution, VRF, PBR, and IP SLA",
      "WAN, MPLS, SD-WAN, encrypted tunnels, zoned edge, and AAA",
      "QoS, enterprise wireless, assurance monitoring, and a branch project",
      "VXLAN/EVPN, APIs and YANG, Python and Ansible automation, and Git",
      "Methodical troubleshooting, performance, capacity, high availability, and a 100-point capstone",
    ],
    lessons: [
      ...ccnpUnit1Lessons,
      ...ccnpUnit2Lessons,
      ...ccnpUnit3Lessons,
      ...ccnpUnit4Lessons,
    ],
  },
  {
    slug: "linux",
    code: "Linux",
    playgroundMode: "readonly",
    languageLabel: "Linux / Bash",
    titleAr: "Linux وسطر الأوامر: من توزيعة أولى إلى خادم إنتاجي محصن",
    titleEn:
      "Linux and the Command Line: From First Distribution to a Hardened Production Server",
    descriptionAr:
      "مسار جامعي في Linux وسطر الأوامر ثاني كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وبوابة الأمن والسحابة: نموذج ذهني ونواة وتوزيعات، شجرة FHS وكل شيء ملف، أوامر أساسية ونصوص وأنابيب grep وsed وawk، صلاحيات ومستخدمون وsudo بأقل امتياز، عمليات وإشارات ووظائف، مشروع محطة عمل موثقة، ثم Bash scripting بمتغيرات وشروط وحلقات ودوال ومعالجة أخطاء وcron، حزم apt وdnf بمستودعات موقعة، خدمات systemd وسجلات journal، شبكات لينكس ip وss وdig وجدار ناري، SSH بمفاتيح Ed25519 وتحصين بلا قفل ذاتي، سجلات ومراقبة عتبات، وصولًا إلى أقراص وتركيب وfstab، نسخ احتياطي rsync وtar وقاعدة 3-2-1 واستعادة مختبرة، أمان أساسي وتحصين طبقات، منهج استكشاف أخطاء، أداء وسعة بقياس عنق زجاجة، نشر خادم ويب nginx ووكيل عكسي وTLS، ومشروع ختامي خادم إنتاجي متكامل بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level track in Linux and the command line, second in the cybersecurity and networking domain after Networking Fundamentals and the gateway to security and cloud: mental model, kernel and distributions; FHS tree and everything-is-a-file; essential commands and text pipelines with grep, sed, awk; permissions, users, and least-privilege sudo; processes, signals, and jobs; a documented workstation project; then Bash scripting with variables, conditions, loops, functions, error handling, and cron; apt and dnf packages with signed repositories; systemd services and journal logs; Linux networking with ip, ss, dig, and firewall; SSH with Ed25519 keys and lockout-proof hardening; logs and threshold monitoring; through disks, mounts, and fstab; rsync and tar backup with the 3-2-1 rule and tested restore; basic security and layered hardening; troubleshooting methodology; performance and capacity by bottleneck measurement; nginx web-server deployment with reverse proxy and TLS; and an integrated production-server capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "نواة وتوزيعات وشجرة FHS وكل شيء ملف",
      "أوامر ونصوص وأنابيب وصلاحيات وعمليات",
      "مشروع محطة عمل موثقة وسكربت صحة",
      "Bash ودوال وcron وحزم apt وdnf",
      "systemd وشبكات لينكس وSSH وسجلات",
      "أقراص ونسخ احتياطي وأمان وتشخيص",
      "أداء وسعة وخادم ويب nginx وTLS",
      "المشروع الختامي خادم إنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Kernel, distributions, FHS tree, everything is a file",
      "Commands, text pipelines, permissions, processes",
      "Documented workstation project and health script",
      "Bash, functions, cron, apt and dnf packages",
      "systemd, Linux networking, SSH, logs",
      "Disks, backup, security, troubleshooting",
      "Performance, capacity, nginx web server and TLS",
      "Production-server capstone with 100-point rubric and certificate",
    ],
    lessons: [...linuxUnit1Lessons, ...linuxUnit2Lessons, ...linuxUnit3Lessons],
  },
  {
    slug: "cybersecurity-foundations",
    code: "SEC",
    playgroundMode: "readonly",
    languageLabel: "Cybersecurity / Python & Bash",
    titleAr: "مدخل إلى الأمن السيبراني: من ثلاثية CIA إلى تأمين منظمة صغيرة",
    titleEn:
      "Introduction to Cybersecurity: From the CIA Triad to Securing a Small Organization",
    descriptionAr:
      "مسار جامعي تأسيسي في الأمن السيبراني ثالث كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux، دفاعي أخلاقي بالكامل: ثلاثية CIA وعقلية مخاطر ودفاع بطبقات، فاعلو تهديد وسطح هجوم وسلسلة هجوم وMITRE ATT&CK، برمجيات خبيثة وفدية واستجابة أولى، هوية وكلمات مرور وMFA ومفاتيح مرور، تشفير تطبيقي وتجزئة وTLS، تصيد وهندسة اجتماعية وتحقق بقناة ثانية، ثم أمن شبكات وتجزئة وVPN وDNS، تحصين نقاط نهاية وEDR وتشفير قرص، أمن ويب وOWASP، إدارة ثغرات CVE وCVSS وKEV، حماية بيانات ونسخ 3-2-1 وخصوصية، سجلات ومراقبة وكشف، وصولًا إلى استجابة حوادث وبلاي بوك، حوكمة NIST وISO وسجل مخاطر، مختبر آمن معزول وقواعد اشتباك، تقييم وتدقيق عملي، مشروع ختامي تأمين منظمة صغيرة بسلّم التقييم 100 نقطة، ومسار مهني وشهادات ومعرض أعمال، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level defensive, ethical cybersecurity foundations track, third in the cybersecurity and networking domain after Networking Fundamentals and Linux: CIA triad, risk mindset, and defense in depth; threat actors, attack surface, attack chain, and MITRE ATT&CK; malware, ransomware, and first response; identity, passwords, MFA, and passkeys; applied cryptography, hashing, and TLS; phishing, social engineering, and second-channel verification; then network security, segmentation, VPN, and DNS; endpoint hardening, EDR, and disk encryption; web security and OWASP; vulnerability management with CVE, CVSS, and KEV; data protection, 3-2-1 backup, and privacy; logging, monitoring, and detection; through incident response and playbooks, NIST and ISO governance with a risk register, a safe isolated lab with rules of engagement, practical assessment and audit, a small-organization capstone with a 100-point rubric, and a career path with certifications and portfolio, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "CIA ومخاطر وفاعلو تهديد وسطح هجوم",
      "برمجيات خبيثة وفدية وهوية وMFA وPasskeys",
      "تشفير تطبيقي وTLS وتصيد وهندسة اجتماعية",
      "أمن شبكات وتحصين نقاط نهاية وأمن ويب OWASP",
      "ثغرات CVE/CVSS/KEV وبيانات ونسخ 3-2-1 وكشف",
      "استجابة حوادث وحوكمة NIST/ISO ومختبر آمن",
      "تقييم عملي ومشروع منظمة صغيرة بسلّم التقييم 100 نقطة",
      "مسار مهني وشهادات ومعرض أعمال وشهادة إتمام",
    ],
    roadmapEn: [
      "CIA, risk, threat actors, and attack surface",
      "Malware, ransomware, identity, MFA, and passkeys",
      "Applied cryptography, TLS, phishing, and social engineering",
      "Network security, endpoint hardening, and OWASP web security",
      "CVE/CVSS/KEV vulnerabilities, data, 3-2-1 backup, and detection",
      "Incident response, NIST/ISO governance, and a safe lab",
      "Practical assessment and small-organization capstone with 100-point rubric",
      "Career path, certifications, portfolio, and completion certificate",
    ],
    lessons: [
      ...cybersecurityUnit1Lessons,
      ...cybersecurityUnit2Lessons,
      ...cybersecurityUnit3Lessons,
    ],
  },
  {
    slug: "ccna",
    code: "CCNA",
    playgroundMode: "readonly",
    languageLabel: "Cisco IOS CLI / Networking",
    titleAr:
      "تأهيل CCNA 200-301 (CCNA Preparation): من أساسيات الشبكات إلى الأتمتة ومشروع شركة كامل",
    titleEn:
      "CCNA 200-301 Preparation: From Network Fundamentals to Automation and a Full Company Capstone",
    descriptionAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس مبني على منهج امتحان CCNA 200-301 v1.1 بمجالاته الستة، وهو الامتحان الحالي حتى 2 فبراير 2027. يبدأ امتحان v2.0 في 3 فبراير 2027 بتركيز أكبر على التقييم العملي واستكشاف الأخطاء والأمن والذكاء الاصطناعي؛ لا يدّعي هذا الكورس حاليًا تغطية منهج v2.0 كاملًا، فمن سيختبر من 3 فبراير 2027 فصاعدًا يجب أن يراجع موضوعات v2.0 الرسمية من Cisco إضافة إلى هذا الأساس. مسار جامعي تأهيلي لامتحان Cisco CCNA 200-301 رابع كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux ومدخل الأمن السيبراني، 36 درسًا في ست وحدات تحاكي مجالات الامتحان الرسمية بوزنها: أساسيات شبكات بمكونات وطوبولوجيا وتغليف وكابلات وواجهات وCLI نظام IOS وتقسيم IPv4 وVLSM وعنونة IPv6 وSLAAC، وصول شبكة بVLANs وجذوع 802.1Q وتوجيه بين VLANs وEtherChannel وSTP وRSTP ولاسلكي ووحدات تحكم، اتصال IP بجدول توجيه وتوجيه ثابت وعائم وOSPF منطقة واحدة وتشخيص جوار وبوابات HSRP وOSPFv3، خدمات IP بNAT وPAT وDHCP وDNS وNTP وSNMP وSyslog وQoS وSSH، أساسيات أمن بتهديدات وتحصين وAAA وقوائم ACL وأمن طبقة ثانية ولاسلكي وVPN ومختبر عمليات، وأتمتة وبرمجة بSDN وواجهات REST وصيغ JSON وYAML وAnsible وPython ومشروع ختامي شركة كاملة بسلّم التقييم 100 نقطة وخطة استعداد امتحان، بمحاكاة تفاعلية لكل درس وأمثلة CLI وحسابات متحقق منها وبوابات وحدات 60% وشهادة إتمام سند. تنبيه: شهادة سند إتمام مسار تحضيري ولا تحل محل شهادة Cisco الرسمية التي تتطلب اجتياز امتحان 200-301 لدى Cisco.",
    descriptionEn:
      "Version notice (checked 29 December 2026): this course follows the CCNA 200-301 v1.1 exam blueprint with its six domains, the current exam through 2 February 2027. The v2.0 exam starts on 3 February 2027 with more emphasis on practical assessment, troubleshooting, security, and AI; this course does not currently claim full v2.0 coverage, so anyone testing on or after 3 February 2027 must also review Cisco's official v2.0 topics beyond this foundation. A university-level preparation track for the Cisco CCNA 200-301 exam, fourth in the cybersecurity and networking domain after Networking Fundamentals, Linux, and Introduction to Cybersecurity: 36 lessons in six units mirroring the official exam domains — network fundamentals with components, topologies, encapsulation, cabling, interfaces, IOS CLI, IPv4 subnetting, VLSM, and IPv6/SLAAC; network access with VLANs, 802.1Q trunks, inter-VLAN routing, EtherChannel, STP/RSTP, and wireless controllers; IP connectivity with the routing table, static/floating routes, single-area OSPF, adjacency troubleshooting, HSRP gateways, and OSPFv3; IP services with NAT/PAT, DHCP, DNS, NTP, SNMP, Syslog, QoS, and SSH; security fundamentals with threats, hardening, AAA, ACLs, Layer-2 security, wireless security, VPN, and an operations lab; and automation with SDN, REST APIs, JSON/YAML, Ansible, Python, and a full-company capstone with a 100-point rubric and exam-readiness plan — with an interactive simulation in every lesson, verified CLI examples and calculations, 60% unit gates, and a Sanad completion certificate. Note: the Sanad certificate attests preparatory-track completion and does not replace Cisco's official certification, which requires passing exam 200-301 with Cisco.",
    levelAr: "متوسط إلى متقدم · بعد أساسيات الشبكات",
    levelEn: "Intermediate to advanced · after Networking Fundamentals",
    roadmapAr: [
      "أساسيات: مكونات وتغليف وكابلات وIOS وتقسيم IPv4 وVLSM وIPv6",
      "وصول: VLANs وجذوع وتوجيه بين VLANs وEtherChannel وSTP ولاسلكي",
      "اتصال IP: جدول توجيه وثابت وOSPF وبوابات HSRP وOSPFv3",
      "خدمات: NAT/PAT وDHCP وDNS وNTP وSNMP وQoS وSSH",
      "أمن: تهديدات وتحصين وAAA وACLs وطبقة ثانية ولاسلكي وVPN",
      "أتمتة: SDN وREST وJSON/YAML وAnsible وPython",
      "مشروع شركة كاملة بسلّم التقييم 100 نقطة واختبار أعطال",
      "خطة استعداد 200-301 وشهادة إتمام سند",
    ],
    roadmapEn: [
      "Fundamentals: components, encapsulation, cabling, IOS, IPv4 subnetting, VLSM, IPv6",
      "Access: VLANs, trunks, inter-VLAN routing, EtherChannel, STP, wireless",
      "IP connectivity: routing table, static routes, OSPF, HSRP gateways, OSPFv3",
      "Services: NAT/PAT, DHCP, DNS, NTP, SNMP, QoS, SSH",
      "Security: threats, hardening, AAA, ACLs, Layer 2, wireless, VPN",
      "Automation: SDN, REST, JSON/YAML, Ansible, Python",
      "Full-company capstone with 100-point rubric and fault testing",
      "200-301 readiness plan and Sanad completion certificate",
    ],
    lessons: [
      ...ccnaUnit1Lessons,
      ...ccnaUnit2Lessons,
      ...ccnaUnit3Lessons,
      ...ccnaUnit4Lessons,
      ...ccnaUnit5Lessons,
      ...ccnaUnit6Lessons,
    ],
  },
  {
    slug: "sql",
    code: "SQL",
    playgroundMode: "sql",
    languageLabel: "SQL / SQLite",
    titleAr:
      "أساسيات SQL (SQL Fundamentals): من أول استعلام (Query) إلى قاعدة متجر إنتاجية آمنة",
    titleEn:
      "SQL Fundamentals: From First Query to a Secure Production Store Database",
    descriptionAr:
      "مسار جامعي تأسيسي في SQL أول كورسات مجال البيانات والذكاء الاصطناعي، يمهّد لأساسيات قواعد البيانات وPostgreSQL وتحليل البيانات، على قاعدة متجر حقيقية بـSQLite ترافقك طوال الكورس: النموذج العلائقي والمفاتيح، SELECT وWHERE ومنطق التصفية، فرز وحد وNULL، تعابير ودوال وCASE، تجميع GROUP BY وHAVING، ربط JOIN بأنواعه ذاتي وضدّي، ثم استعلامات فرعية وCTE تكرارية ودوال نافذة وعمليات مجموعات وتقارير محورية ومشروع تقارير تحليلية، وصولًا إلى DDL بأنواع وقيود ومفاتيح، DML وUPSERT بأمان، تطبيع وتصميم مخطط، فهارس وأداء بـEXPLAIN، معاملات ACID وعزل، ومشروع ختامي قاعدة متجر إنتاجية بأمن معاملات مربوطة ضد الحقن وأقل امتياز ونسخ مجرب وسلّم التقييم 100 نقطة، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level SQL foundations track, first in the data and AI domain, paving the way for Database Fundamentals, PostgreSQL, and data analysis, on a real SQLite store database that accompanies you throughout: the relational model and keys, SELECT and WHERE filtering logic, sorting, limits, and NULL, expressions, functions, and CASE, GROUP BY aggregation and HAVING, JOIN types including self and anti joins, then subqueries, recursive CTEs, window functions, set operations, pivot reports, and an analytics project, through DDL types, constraints, and keys, safe DML and UPSERT, normalization and schema design, indexes and EXPLAIN performance, ACID transactions and isolation, and a production store capstone with bound-parameter security against injection, least privilege, tested backup, and a 100-point rubric, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نموذج علائقي ومفاتيح وقاعدة متجر SQLite",
      "SELECT وWHERE وفرز وNULL وتعابير وCASE",
      "تجميع GROUP BY وHAVING وربط JOIN",
      "ربط ذاتي وضدّي واستعلامات فرعية وCTE تكرارية",
      "دوال نافذة ومجموعات ومحاور وتقارير تحليلية",
      "DDL قيود ومفاتيح وDML وUPSERT بأمان",
      "تطبيع وفهارس EXPLAIN ومعاملات ACID",
      "مشروع متجر إنتاجي وأمن حقن وشهادة إتمام",
      "SQL تحليلي متقدم: مؤشرات KPI وأفواج Cohort وقمع Funnel وإطارات نوافذ",
    ],
    roadmapEn: [
      "Relational model, keys, and an SQLite store database",
      "SELECT, WHERE, sorting, NULL, expressions, and CASE",
      "GROUP BY aggregation, HAVING, and JOIN",
      "Self and anti joins, subqueries, recursive CTEs",
      "Window functions, set operations, pivots, analytics reports",
      "DDL constraints and keys, safe DML and UPSERT",
      "Normalization, EXPLAIN indexes, ACID transactions",
      "Production store capstone, injection security, certificate",
      "Advanced analytical SQL: KPIs, cohorts, funnels, window frames",
    ],
    lessons: [
      ...sqlUnit1Lessons,
      ...sqlUnit2Lessons,
      ...sqlUnit3Lessons,
      ...sqlUnit4Lessons,
    ],
  },
  {
    slug: "web-security",
    code: "AppSec",
    playgroundMode: "readonly",
    languageLabel: "Web Security / JavaScript & Python",
    titleAr:
      "أمن تطبيقات الويب (Web Application Security): من OWASP Top 10 إلى تدقيق تطبيق آمن",
    titleEn:
      "Web Application Security: From the OWASP Top 10 to Auditing a Secure App",
    descriptionAr:
      "مسار جامعي متخصص في أمن تطبيقات الويب رابع كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux ومدخل إلى الأمن السيبراني، دفاعي أخلاقي بالكامل: عقلية أمن ونمذجة تهديدات وحدود ثقة، خريطة OWASP Top 10، HTTP وكوكيز ونفس أصل وCORS، تحقق مدخلات وترميز مخرجات، وقاية حقن SQL وXSS وCSRF وخطف نقر، ثم مصادقة وكلمات مرور وMFA ومفاتيح مرور، جلسات ورموز وJWT وOAuth، تفويض وكسر تحكم وصول وIDOR، ترويسات أمان وCSP وTLS، SSRF وطلبات صادرة، رفع ملفات واجتياز مسارات، أسرار وتشفير وحماية بيانات، وصولًا إلى تصميم آمن ومنطق أعمال وسباقات معاملات، أمن API وGraphQL، تبعيات وسلسلة إمداد وإعدادات، تسجيل ومراقبة واستجابة حوادث، اختبار أمني SAST وDAST وSCA وفازينغ، مختبر آمن معزول وإفصاح مسؤول، ومشروع ختامي تدقيق وتحصين تطبيق كامل بسلّم التقييم 100 نقطة، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized web application security track, fourth in the cybersecurity and networking domain after Networking Fundamentals, Linux, and Introduction to Cybersecurity, fully defensive and ethical: security mindset, threat modeling, and trust boundaries; the OWASP Top 10 map; HTTP, cookies, same-origin policy, and CORS; input validation and output encoding; SQL injection, XSS, CSRF, and clickjacking prevention; then authentication, passwords, MFA, and passkeys; sessions, tokens, JWT, and OAuth; authorization, broken access control, and IDOR; security headers, CSP, and TLS; SSRF and outbound requests; file upload and path traversal; secrets, cryptography, and data protection; through secure design, business logic, and transaction races; API and GraphQL security; dependencies, supply chain, and configuration; logging, monitoring, and incident response; SAST, DAST, SCA, and fuzzing security testing; a safe isolated lab and responsible disclosure; and a capstone auditing and hardening a complete app with a 100-point rubric, with 60% unit gates and a certificate.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات ويب وشبكات",
    levelEn: "Intermediate to advanced · requires web & networking basics",
    roadmapAr: [
      "عقلية أمن ونمذجة تهديدات وخريطة OWASP Top 10",
      "HTTP وكوكيز وCORS وتحقق مدخلات وترميز مخرجات",
      "وقاية حقن SQL وXSS وCSRF وخطف نقر",
      "مصادقة وMFA وجلسات وJWT وOAuth وتفويض IDOR",
      "ترويسات وCSP وTLS وSSRF ورفع ملفات وأسرار وتشفير",
      "تصميم آمن ومنطق أعمال وأمن API وسلسلة إمداد",
      "تسجيل ومراقبة واستجابة واختبار أمني ومختبر آمن",
      "مشروع ختامي تدقيق تطبيق بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Security mindset, threat modeling, and the OWASP Top 10 map",
      "HTTP, cookies, CORS, input validation, and output encoding",
      "SQL injection, XSS, CSRF, and clickjacking prevention",
      "Authentication, MFA, sessions, JWT, OAuth, and IDOR authorization",
      "Headers, CSP, TLS, SSRF, file upload, secrets, and cryptography",
      "Secure design, business logic, API security, and supply chain",
      "Logging, monitoring, response, security testing, and a safe lab",
      "Capstone app audit with a 100-point rubric and certificate",
    ],
    lessons: [
      ...webSecurityUnit1Lessons,
      ...webSecurityUnit2Lessons,
      ...webSecurityUnit3Lessons,
    ],
  },
  {
    slug: "computer-science-foundations",
    code: "CS",
    playgroundMode: "readonly",
    languageLabel: "Computer Science / Python",
    titleAr:
      "مدخل إلى علوم الحاسوب: من البت والمنطق إلى نظرية الحوسبة ومهنة (Introduction to Computer Science)",
    titleEn:
      "Introduction to Computer Science: From Bits and Logic to Theory and Career",
    descriptionAr:
      "مسار جامعي تأسيسي يفتتح مجال علوم الحاسوب والرياضيات وخريطة المجال كله بعمق مدخل قبل كورساته المتخصصة: ما علوم الحاسوب والحوسبة والتجريد وطبقات النظام، تمثيل بيانات بالبت والبايت والثنائي والسداسي عشر والمكمل الثنائي والفيض، أعداد عائمة IEEE 754 ونصوص Unicode وUTF-8 ووسائط وضغط، منطق بوليني وبوابات وجداول حقيقة ودي مورغان ودائرة جمع، خوارزميات بحث وفرز وBig-O وتكرار وصحة، هياكل بيانات ومكدسات وطوابير وأشجار وتجزئة وأنواع مجردة، ثم معمارية حاسوب ومعالج وهرم ذاكرة وكاش ونوى، أنظمة تشغيل ونواة وعمليات وجدولة وذاكرة افتراضية وملفات، لغات برمجة وأنماط وأنواع وإدارة ذاكرة واختيار لغة، مترجمات ومفسرات وAST وآلات افتراضية وJIT ورسائل أخطاء، شبكات وإنترنت وحزم وDNS وTCP وUDP وHTTP وHTTPS، أمن وخصوصية وتشفير وتجزئة ومصادقة وأقل امتياز، وصولًا إلى نظرية حوسبة وتورينغ ومشكلة توقف وP مقابل NP وحوسبة كمومية، قواعد بيانات وSQL وفهارس ومعاملات ACID، تاريخ حوسبة من الخوارزمي وآدا لوفلايس إلى ويب وذكاء اصطناعي، أخلاقيات خصوصية وتحيز وإتاحة واستدامة، مشروع ختامي محاكاة حاسوب مصغر بسلّم التقييم 100 نقطة، وخارطة طريق مهنية وخطة 90 يومًا، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level foundations track opening the computer science and mathematics domain and mapping the whole field at entry depth before its specialized courses: what computer science, computation, abstraction, and system layers are; data representation with bits, bytes, binary, hex, two's complement, and overflow; IEEE 754 floating point, Unicode and UTF-8 text, media, and compression; Boolean logic, gates, truth tables, De Morgan, and an adder circuit; search and sort algorithms, Big-O, recursion, and correctness; data structures, stacks, queues, trees, hashing, and abstract types; then computer architecture, CPU, memory hierarchy, cache, and cores; operating systems, kernel, processes, scheduling, virtual memory, and files; programming languages, paradigms, types, memory management, and language choice; compilers, interpreters, AST, virtual machines, JIT, and error messages; networks and internet, packets, DNS, TCP, UDP, HTTP, and HTTPS; security and privacy, encryption, hashing, authentication, and least privilege; through theory of computation, Turing, halting problem, P versus NP, and quantum computing; databases, SQL, indexes, and ACID transactions; history of computing from al-Khwarizmi and Ada Lovelace to web and AI; ethics of privacy, bias, accessibility, and sustainability; a mini-computer capstone with a 100-point rubric; and a career roadmap with a 90-day plan, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "حوسبة وتجريد وطبقات نظام وتمثيل بيانات ثنائي (Computation and Binary Data)",
      "عائم وUnicode ووسائط وضغط ومنطق وبوابات (Floating Point, Unicode, Logic Gates)",
      "خوارزميات وBig-O وهياكل بيانات وتجريد (Algorithms and Data Structures)",
      "معمارية ومعالج وذاكرة وأنظمة تشغيل وجدولة (Architecture and Operating Systems)",
      "لغات وأنماط ومترجمات وآلات افتراضية (Languages and Compilers)",
      "شبكات وإنترنت وأمن وخصوصية وتشفير (Networks and Security)",
      "نظرية حوسبة وقواعد بيانات وتاريخ وأخلاقيات (Theory, Databases, History, Ethics)",
      "مشروع حاسوب مصغر وخارطة طريق وشهادة إتمام (Capstone and Career Roadmap)",
    ],
    roadmapEn: [
      "Computation, abstraction, layers, and binary data representation",
      "Floating point, Unicode, media, compression, logic, and gates",
      "Algorithms, Big-O, data structures, and abstraction",
      "Architecture, CPU, memory, operating systems, and scheduling",
      "Languages, paradigms, compilers, and virtual machines",
      "Networks, internet, security, privacy, and encryption",
      "Theory of computation, databases, history, and ethics",
      "Mini-computer capstone, career roadmap, and completion certificate",
    ],
    lessons: [
      ...csFoundationsUnit1Lessons,
      ...csFoundationsUnit2Lessons,
      ...csFoundationsUnit3Lessons,
    ],
  },
  {
    slug: "ethical-security-labs",
    code: "Labs",
    playgroundMode: "readonly",
    languageLabel: "Ethical Security Labs / Linux & Python",
    titleAr:
      "مختبرات الأمن الأخلاقي (Ethical Security Labs): من التفويض والعزل إلى تقييم مصرح وتحصين موثق",
    titleEn:
      "Ethical Security Labs: From Authorization and Isolation to an Authorized Assessment and Documented Hardening",
    descriptionAr:
      "مسار عملي متخصص في مختبرات الأمن الأخلاقي، دفاعي مصرح بالكامل: أخلاقيات وتفويض وقواعد اشتباك ونطاق مكتوب، معمارية مختبر معزول بشبكة مضيف فقط ولقطات واختبار عزل، أهداف تدريبية ضعيفة عمدًا تعمل محليًا، منهجية اختبار وتوثيق أدلة، محطة أدوات موثوقة المصدر، مراقبة حركة ووكيل اعتراض على هدفك المحلي، ثم جرد شبكة وخدمات، مختبر ويب للمصادقة والتحكم بالوصول بحسابَي اختبار، تحقق مدخلات بعلامات آمنة ضد الحقن وXSS، كلمات مرور وتجزئة ومصادقة متعددة، سجلات وكشف بعين زرقاء، فحص ثغرات وفرز بسياق محلي، وصولًا إلى تحصين بمعايير مرجعية وأقل امتياز، محاكاة توعية أخلاقية بلا إحراج ولا جمع أسرار، سلامة مختبر سحابي في حسابك الخاص، تقارير وإصلاح وإعادة اختبار، مكافآت ثغرات وإفصاح مسؤول، ومشروع ختامي تقييم مختبر مصرح وتحصينه بروبرك 100 نقطة، ببوابات وحدات 60% وشهادة. ووحدة عملية موسعة في Kali Linux: تثبيت معزول موثق البصمة، استطلاع Recon وOSINT بحدود مصرحة، Nmap وWireshark وMetasploit وأدوات ويب وكلمات مرور ضد أهداف مختبرك فقط، وهندسة اجتماعية بأنواعها ومحاكاة أخلاقية وتمارين طاولة بلا خداع حقيقي ولا جمع أسرار. كل نشاط عملي على أنظمة تملكها أو أُذن لك صراحة باختبارها فقط.",
    descriptionEn:
      "A specialized hands-on ethical security labs track, fully defensive and authorized: ethics, authorization, rules of engagement, and written scope; isolated lab architecture with host-only networking, snapshots, and isolation testing; deliberately weak training targets running locally; testing methodology and evidence documentation; a trustworthy-source tooling workstation; traffic observation and an intercepting proxy against your local target; then network and service inventory, a web lab for authentication and access control with two test accounts, input validation with safe markers against injection and XSS, passwords, hashing, and multi-factor authentication, logs and blue-team detection, vulnerability scanning and local-context triage, through benchmark hardening and least privilege, ethical awareness simulation without embarrassment or secret collection, cloud lab safety in your own account, reporting, remediation, and retesting, bug bounty and responsible disclosure, and a capstone authorized lab assessment and hardening with a 100-point rubric, with 60% unit gates and a certificate. Plus an expanded practical Kali Linux unit: isolated checksum-verified installation, authorized Recon and OSINT, Nmap, Wireshark, Metasploit, and web and password tools against your lab targets only, and social engineering types with ethical simulation and tabletop exercises without real deception or secret collection. Every hands-on activity targets only systems you own or are explicitly permitted to test.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "أخلاقيات وتفويض ونطاق ومعمارية مختبر معزول وأهداف محلية",
      "منهجية وأدلة وأدوات موثوقة ومراقبة حركة ووكيل اعتراض",
      "جرد شبكة وخدمات ومختبر ويب مصادقة وتفويض بحسابين",
      "مدخلات بعلامات آمنة وكلمات مرور وسجلات وكشف أزرق",
      "فحص ثغرات وفرز وتحصين بمعايير وأقل امتياز وقياس",
      "Kali عمليًا: تثبيت واستطلاع وNmap وWireshark وMetasploit وأدوات ويب وكلمات مرور وهندسة اجتماعية أخلاقية",
      "توعية أخلاقية وسلامة سحابة وتقارير وإفصاح مسؤول",
      "مشروع ختامي تقييم مصرح وتحصين بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Ethics, authorization, scope, isolated lab architecture, local targets",
      "Methodology, evidence, trustworthy tools, traffic and proxy observation",
      "Network and service inventory, web auth and authorization lab with two accounts",
      "Safe-marker inputs, passwords, logs, and blue-team detection",
      "Vulnerability scanning, triage, benchmark hardening, least privilege, measurement",
      "Kali in practice: installation, reconnaissance, Nmap, Wireshark, Metasploit, web and password tools, ethical social engineering",
      "Ethical awareness, cloud safety, reporting, responsible disclosure",
      "Capstone authorized assessment and hardening, 100-point rubric, certificate",
    ],
    lessons: [
      ...ethicalUnit1Lessons,
      ...ethicalUnit2Lessons,
      ...ethicalUnit4Lessons,
      ...ethicalUnit3Lessons,
    ],
  },
  {
    slug: "soc-incident-response",
    code: "SOC",
    playgroundMode: "readonly",
    languageLabel: "SOC / Python & Log Analysis",
    titleAr:
      "عمليات الأمن والاستجابة للحوادث (SOC & Incident Response): من تنبيه خام إلى تعافٍ موثق",
    titleEn:
      "Security Operations and Incident Response (SOC): From Raw Alert to Documented Recovery",
    descriptionAr:
      "مسار جامعي متخصص دفاعي بالكامل في عمليات الأمن والاستجابة للحوادث: مهمة مركز عمليات الأمن وأدواره ورحلة التنبيه، مشهد التهديدات وإطار MITRE ATT&CK وسلسلة القتل، مصادر السجلات والقياس عن بُعد ومزامنة الوقت، منصة SIEM والتطبيع والربط، هندسة الكشف وضبط الإيجابيات الكاذبة، فرز التنبيهات والأولويات واتفاقيات الخدمة، استخبارات التهديدات والصيد وأدوات EDR وSOAR، ثم دورة حياة الاستجابة NIST وسير التحقيق والخط الزمني والنطاق، وحوادث اختراق الهوية والبرمجيات الخبيثة والتصيد والشبكة والسحابة، وصولًا إلى قرارات الاحتواء والاستئصال والتعافي، الأدلة الجنائية الرقمية وسلسلة الحيازة، تواصل الحوادث والالتزامات القانونية وحوكمة الفدية، أدلة الاستجابة وتمارين المحاكاة، مقاييس النضج وإرهاق المحللين، مختبر منزلي آمن ومسار مهني، ومشروع ختامي محاكاة حادثة كاملة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level, fully defensive specialized track in security operations and incident response: SOC mission, roles, and the alert journey; threat landscape, MITRE ATT&CK, and the kill chain; log sources, telemetry, and time synchronization; SIEM, normalization, and correlation; detection engineering and false-positive tuning; alert triage, prioritization, and SLAs; threat intelligence, hunting, EDR, and SOAR; then the NIST response lifecycle, investigation workflow, timeline, and scope; identity, malware, phishing, network, and cloud incidents; through containment, eradication, and recovery decisions; digital forensics and chain of custody; incident communications, legal obligations, and ransomware governance; playbooks and tabletop exercises; maturity metrics and analyst burnout; a safe home lab and career path; and a capstone full-incident simulation with a 100-point rubric, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "مهمة SOC وأدواره ورحلة تنبيه من حدث إلى حادثة",
      "MITRE ATT&CK وسلسلة قتل وخريطة تغطية كشف",
      "مصادر سجلات وقياس عن بُعد ووقت موحد وSIEM وتطبيع وربط",
      "هندسة كشف وفرز وأولويات وSLA واستخبارات وصيد وEDR وSOAR",
      "دورة NIST وتحقيق وخط زمني ونطاق وحوادث هوية وجهاز وتصيد",
      "حوادث شبكة وسحابة وقرارات احتواء واستئصال وتعافٍ",
      "أدلة جنائية وتواصل وقانون وفدية وأدلة استجابة وتمارين",
      "مقاييس ونضج ومختبر آمن ومشروع ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "SOC mission, roles, and the alert journey from event to incident",
      "MITRE ATT&CK, kill chain, and detection coverage map",
      "Log sources, telemetry, unified time, SIEM, normalization, correlation",
      "Detection engineering, triage, priorities, SLA, intel, hunting, EDR, SOAR",
      "NIST lifecycle, investigation, timeline, scope, identity/endpoint/phishing incidents",
      "Network and cloud incidents; containment, eradication, recovery decisions",
      "Forensics, communications, legal, ransomware, playbooks, tabletops",
      "Metrics, maturity, safe lab, capstone with 100-point rubric and certificate",
    ],
    lessons: [...socUnit1Lessons, ...socUnit2Lessons, ...socUnit3Lessons],
  },
  {
    slug: "cloud-security",
    code: "CloudSec",
    playgroundMode: "readonly",
    languageLabel: "Cloud Security / AWS · Azure · Google Cloud",
    titleAr:
      "أمن الحوسبة السحابية (Cloud Security): من المسؤولية المشتركة إلى منطقة هبوط آمنة مدققة",
    titleEn:
      "Cloud Security: From the Shared Responsibility Model to an Audited Secure Landing Zone",
    descriptionAr:
      "مسار جامعي متخصص في أمن الحوسبة السحابية ضمن مجال الأمن السيبراني بعد مدخل الأمن السيبراني وأمن تطبيقات الويب وأساسيات الشبكات وLinux، دفاعي أخلاقي متعدد السحابات: مسؤولية مشتركة ومنطقة هبوط آمنة، هوية IAM وأقل امتياز واتحاد وMFA، منظمات وحسابات متعددة وحواجز حماية، شبكة سحابية خاصة وحافة WAF، حماية بيانات وتشفير مغلف KMS، أسرار وهوية عبء عمل وOIDC، سجلات تدقيق وجرد وتنبيهات، ثم تحصين حوسبة وصور ذهبية وIMDSv2، حاويات وKubernetes، خادميات وخدمات مُدارة، بنية ككود وسياسات ككود، DevSecOps وسلسلة إمداد وSBOM وتوقيع، قواعد وتخزين ونسخ مقفلة ضد فدية، مرونة وأمن كلفة، وصولًا إلى وضعية CSPM وCNAPP ومسارات هجوم، هندسة كشف وربط إشارات، استجابة حوادث سحابية، امتثال وحوكمة وأدلة مستمرة، ثقة معدومة وتعدد سحابات وSaaS، مراجعة معمارية آمنة، ومشروع ختامي منطقة هبوط آمنة مدققة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized cloud security track in the cybersecurity domain after Cybersecurity Foundations, Web Application Security, Networking Fundamentals, and Linux; defensive, ethical, and multi-cloud: shared responsibility and secure landing zones; IAM identity, least privilege, federation, and MFA; organizations, multi-account strategy, and guardrails; private cloud networking and WAF edge; data protection and KMS envelope encryption; secrets, workload identity, and OIDC; audit logging, inventory, and alerting; then compute hardening, golden images, and IMDSv2; containers and Kubernetes; serverless and managed services; infrastructure and policy as code; DevSecOps, supply chain, SBOM, and signing; databases, storage, and locked backups against ransomware; resilience and cost security; through CSPM/CNAPP posture and attack paths, detection engineering and signal correlation, cloud incident response, compliance and governance with continuous evidence, zero trust, multi-cloud and SaaS, secure architecture review, and a capstone audited secure landing zone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "مسؤولية مشتركة ومنطقة هبوط وهوية IAM وأقل امتياز",
      "منظمات وحواجز وشبكة خاصة وحافة WAF",
      "بيانات وتشفير KMS وأسرار OIDC وسجلات وجرد",
      "حوسبة وحاويات Kubernetes وخادميات آمنة",
      "بنية ككود وDevSecOps وسلسلة إمداد وSBOM",
      "قواعد ونسخ مقفلة ومرونة وأمن كلفة",
      "وضعية CSPM وكشف واستجابة وامتثال وثقة معدومة",
      "مراجعة معمارية ومشروع منطقة هبوط بروبرك 100 وشهادة",
      "تعمّق تطبيقي: نائب مرتبك وحدود صلاحيات وقفل كائنات ومختبرا Azure وGCP وجنائيات سحابية وkubectl",
    ],
    roadmapEn: [
      "Shared responsibility, landing zones, IAM, least privilege",
      "Organizations, guardrails, private networking, WAF edge",
      "Data, KMS encryption, OIDC secrets, logging, inventory",
      "Secure compute, Kubernetes containers, serverless",
      "IaC, DevSecOps, supply chain, and SBOM",
      "Databases, locked backups, resilience, cost security",
      "CSPM posture, detection, response, compliance, zero trust",
      "Architecture review and landing-zone capstone, 100-point rubric, certificate",
      "Applied deep dive: confused deputy, permission boundaries, Object Lock, Azure/GCP labs, cloud forensics, kubectl",
    ],
    lessons: [
      ...cloudSecurityUnit1Lessons,
      ...cloudSecurityUnit2Lessons,
      ...cloudSecurityUnit3Lessons,
      ...cloudSecurityUnit4Lessons,
    ],
  },
  {
    slug: "identity-access-management",
    code: "IAM",
    playgroundMode: "readonly",
    languageLabel: "Identity / OAuth · OIDC · SAML · Entra ID",
    titleAr:
      "إدارة الهوية والوصول (Identity and Access Management): من أول تسجيل دخول إلى تصميم IAM مؤسسي مدقق",
    titleEn:
      "Identity and Access Management: From Your First Sign-In to an Audited Enterprise IAM Design",
    descriptionAr:
      "مسار جامعي متخصص في إدارة الهوية والوصول ضمن عائلة الأمن السيبراني بعد مدخل الأمن السيبراني وأمن تطبيقات الويب، دفاعي وبمختبرات مصرحة فقط: مفاهيم هوية ومصادقة وتفويض ومحاسبة، كلمات مرور وسياسات حديثة وتخزين Argon2id بملح وفلفل، MFA وأنواعه وإرهاقه واستعادته، FIDO2 وpasskeys مقاومة للتصيد، دخول موحد وجلسات آمنة، نماذج RBAC وABAC وReBAC، ثم OAuth 2.0 بتدفقاته وPKCE ورموزه ونطاقاته، OpenID Connect ورمز الهوية، SAML واتحاد المؤسسات، LDAP وKerberos في سياق الهوية، أمن Active Directory وMicrosoft Entra ID، وصولًا إلى PAM وخزنة وامتياز مؤقت، حوكمة هوية ودورة حياة منضم ومنتقل ومغادر، مراجعات وصول وفصل مهام، وصول مشروط بسياسات سياق، هوية ثقة معدومة وتحقق مستمر، هوية آلات وحسابات خدمة وأسرار بلا مفاتيح ثابتة، ومشروع ختامي تصميم IAM لشركة كاملة بسلّم 100 نقطة وبوابات وحدات 60% وشهادة، بتفاعلي في الدرس الأول وفيديو مقدمة مطلوب قبل النشر المرئي.",
    descriptionEn:
      "A university-level specialized identity and access management track in the cybersecurity family after Cybersecurity Foundations and Web Application Security, defensive and authorized-lab only: identity, authentication, authorization, and accounting concepts; modern password policy and Argon2id storage with salt and pepper; MFA types, fatigue, and recovery; phishing-resistant FIDO2 and passkeys; single sign-on and secure sessions; RBAC, ABAC, and ReBAC models; then OAuth 2.0 flows with PKCE, tokens, and scopes; OpenID Connect and ID tokens; SAML enterprise federation; LDAP and Kerberos in identity context; Active Directory and Microsoft Entra ID security; through PAM with vault and temporary privilege, identity governance and joiner-mover-leaver lifecycle, access reviews and separation of duties, conditional access context policies, zero trust identity with continuous verification, machine identity, service accounts, and secrets without static keys, and a capstone company-wide IAM design with a 100-point rubric, 60% unit gates, and a certificate, with a first-lesson interactive and an intro video required before visual publication.",
    levelAr: "متوسط · بعد مدخل الأمن السيبراني وأمن تطبيقات الويب",
    levelEn:
      "Intermediate · after Cybersecurity Foundations and Web Application Security",
    roadmapAr: [
      "هوية ومصادقة وتفويض وكلمات مرور وتخزين آمن",
      "MFA وFIDO2 وpasskeys ودخول موحد وجلسات",
      "نماذج RBAC وABAC وReBAC وسياسات ككود",
      "OAuth 2.0 وPKCE ورموز ونطاقات وموافقة",
      "OIDC وSAML وLDAP وKerberos وAD وEntra ID",
      "PAM وحوكمة دورة حياة ومراجعات وفصل مهام",
      "وصول مشروط وثقة معدومة وهوية آلات وأسرار",
      "مشروع تصميم IAM شركة بسلّم 100 وشهادة",
    ],
    roadmapEn: [
      "Identity, authentication, authorization, passwords, secure storage",
      "MFA, FIDO2, passkeys, single sign-on, sessions",
      "RBAC, ABAC, ReBAC models and policy as code",
      "OAuth 2.0, PKCE, tokens, scopes, consent",
      "OIDC, SAML, LDAP, Kerberos, AD, Entra ID",
      "PAM, lifecycle governance, reviews, separation of duties",
      "Conditional access, zero trust, machine identity, secrets",
      "Company IAM design capstone, 100-point rubric, certificate",
    ],
    lessons: [...iamUnit1Lessons, ...iamUnit2Lessons, ...iamUnit3Lessons],
  },
  {
    slug: "windows-security",
    code: "WinSec",
    playgroundMode: "readonly",
    languageLabel: "Windows Security / PowerShell & Active Directory",
    titleAr:
      "أمن Windows وActive Directory (Windows and Active Directory Security): من أول عملية إلى مختبر مجال محصّن",
    titleEn:
      "Windows and Active Directory Security: From Your First Process to a Hardened Domain Lab",
    descriptionAr:
      "مسار جامعي متخصص دفاعي في مختبرات معزولة مصرحة فقط: معمارية Windows والعمليات والخدمات، السجل Registry، سجلات الأحداث وقنواتها، PowerShell للأمن والإدارة، Microsoft Defender وقواعد ASR، جدار Windows، صلاحيات NTFS وACL، مستخدمون ومجموعات محلية، سياسات المجموعة GPO، Active Directory والمجالات والوحدات التنظيمية، Kerberos وLDAP وNTLM ومقارنات دفاعية، تحصين بـWindows LAPS وأقل صلاحية وتعطيل بروتوكولات قديمة، سياسة تدقيق وإعادة توجيه أحداث وSysmon بمدخل، إدارة Windows Server وDNS/DHCP بمدخل أمني، نسخ احتياطي واسترداد وتحديثات وBitLocker وحماية اعتماد، ثم مختبر AD معزول خطوة خطوة بتراخيص تقييمية صادقة وتمارين تحصين وكشف واسترداد، ومشروع تحصين ختامي بسلم تقييم 100 نقطة وبوابات وحدات 60% وشهادة إتمام مسار تحضيري، بتفاعلي في الدرس الأول.",
    descriptionEn:
      "A university-level defensive specialized track in authorized isolated labs only: Windows architecture, processes and services; the Registry; event logs and channels; PowerShell for security and administration; Microsoft Defender and ASR rules; Windows Firewall; NTFS permissions and ACLs; local users and groups; Group Policy; Active Directory, domains, and OUs; Kerberos, LDAP, and NTLM with defensive comparisons; hardening with Windows LAPS, least privilege, and legacy-protocol removal; audit policy, event forwarding, and a Sysmon introduction; Windows Server administration and DNS/DHCP security introductions; backup, recovery, patching, BitLocker, and credential protection; then a step-by-step isolated AD lab with honest evaluation licensing, hardening, detection, and restore exercises, and a capstone hardening project with a 100-point rubric, 60% unit gates, a preparatory-track completion certificate, and an interactive in the first lesson.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "معمارية وعمليات وخدمات وسجل وسجلات أحداث",
      "PowerShell وDefender/ASR وجدار Windows",
      "NTFS وACL ومستخدمون محليون وGPO",
      "Active Directory وKerberos/LDAP/NTLM وتحصين LAPS",
      "تدقيق وSysmon وخادم وDNS/DHCP ونسخ واسترداد",
      "مختبر AD معزول وتمارين ومشروع ختامي بروبرك 100",
    ],
    roadmapEn: [
      "Architecture, processes, services, Registry, event logs",
      "PowerShell, Defender/ASR, and Windows Firewall",
      "NTFS/ACL, local users, and Group Policy",
      "Active Directory, Kerberos/LDAP/NTLM, LAPS hardening",
      "Auditing, Sysmon, Server, DNS/DHCP, backup and recovery",
      "Isolated AD lab, exercises, and 100-point capstone",
    ],
    lessons: [
      ...windowsUnit1Lessons,
      ...windowsUnit2Lessons,
      ...windowsUnit3Lessons,
      ...windowsUnit4Lessons,
    ],
  },
  {
    slug: "database-fundamentals",
    code: "DB",
    playgroundMode: "sql",
    languageLabel: "Database / SQL & Systems",
    titleAr:
      "أساسيات قواعد البيانات (Database Fundamentals): من النمذجة والتطبيع إلى التوزيع والتشغيل الآمن",
    titleEn:
      "Database Fundamentals: From Modeling and Normalization to Distribution and Safe Operations",
    descriptionAr:
      "مسار جامعي في أساسيات قواعد البيانات على نظام عيادة وحجوزات يرافقك طوال الكورس: لماذا نظام إدارة قواعد البيانات ومعماريته، نماذج البيانات العلائقية والمستندية والرسمية، نمذجة الكيانات والعلاقات وتحويلها لجداول، جبر علائقي وتبعيات وظيفية وإغلاق ومفاتيح، تطبيع حتى بويس-كود، ثم تخزين وصفحات وذاكرة مؤقتة وفهارس شجرية ومركبة وتحسين استعلام ومعاملات ACID وقابلية تسلسل وتزامن وأقفال وMVCC واسترجاع بسجل كتابة مسبقة وسلامة بقيود وعروض ومحفزات، وصولًا إلى أمن أدوار وصفوف وحقن وتوزيع ونسخ وتجزئة وCAP ونمذجة NoSQL ومستودعات OLAP وتشغيل بتوافر عالٍ وترحيلات ومراقبة واختيار قاعدة بمعايير، ومشروع ختامي قاعدة عيادة متكاملة بروبرك 100 نقطة وبوابات وحدات 60% وشهادة، مع محاكاة تفاعلية في كل درس.",
    descriptionEn:
      "A university-level database fundamentals track on a clinic appointment system accompanying you throughout: why a DBMS and its architecture, relational, document, and graph data models, entity-relationship modeling and mapping to tables, relational algebra, functional dependencies, closure and keys, normalization to Boyce-Codd, then storage, pages, buffer pool, tree and composite indexes, query optimization, ACID transactions and serializability, concurrency, locking and MVCC, write-ahead-log recovery, integrity with constraints, views, and triggers, through role and row security and injection prevention, distribution, replication, sharding and CAP, NoSQL modeling, OLAP warehousing, high-availability operations, migrations and monitoring, and criteria-based database choice, ending in a complete clinic database capstone with a 100-point rubric, 60% unit gates, a certificate, and an interactive simulation in every lesson.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نظام إدارة ونماذج بيانات ونمذجة كيانات وعلاقات",
      "تحويل لجداول وجبر علائقي وتبعيات وتطبيع",
      "تخزين وصفحات وفهارس وتحسين استعلام",
      "معاملات وتزامن واسترجاع وسلامة قيود",
      "أمن أدوار وصفوف وتوزيع وCAP وNoSQL",
      "مستودعات OLAP وتشغيل واختيار قاعدة",
      "مشروع عيادة متكامل بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "DBMS, data models, entity-relationship modeling",
      "Mapping to tables, relational algebra, dependencies, normalization",
      "Storage, pages, indexes, query optimization",
      "Transactions, concurrency, recovery, constraint integrity",
      "Role and row security, distribution, CAP, NoSQL",
      "OLAP warehousing, operations, database choice",
      "Complete clinic capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...databaseUnit1Lessons,
      ...databaseUnit2Lessons,
      ...databaseUnit3Lessons,
    ],
  },
  {
    slug: "postgresql",
    code: "Postgres",
    playgroundMode: "sql",
    languageLabel: "PostgreSQL / SQL",
    titleAr:
      "PostgreSQL: من أول قاعدة متجر (Store Database) إلى تشغيل إنتاجي متعدد المستأجرين (Multi-Tenant Production)",
    titleEn:
      "PostgreSQL: From Your First Store Database to Multi-Tenant Production Operations",
    descriptionAr:
      "مسار جامعي متخصص في PostgreSQL ضمن مجال قواعد البيانات بعد أساسيات SQL، على قاعدة متجر SaaS ترافقك طوال الكورس: معمارية عنقود وقاعدة ومخطط وpsql، أنواع وهوية وUUID ومال ووقت، DDL وقيود إقصاء وترحيلات توسع وانكماش، استعلامات DISTINCT ON وUPSERT وLATERAL، JSONB ومصفوفات ونطاقات، بحث نصي كامل وtrigram عربي وإنجليزي، طرق مادية وCTE ونوافذ تحليلات، ثم فهارس B-tree مركبة وجزئية ومغطية وأنواع GIN وGiST وBRIN، EXPLAIN ومخطط وإحصاءات، MVCC وVACUUM وانتفاخ وتجميد، معاملات وعزل وقفل وطابور SKIP LOCKED، PL/pgSQL ومشغلات تدقيق وLISTEN/NOTIFY، وصولًا إلى أدوار وRLS مستأجرين وpg_hba وTLS وSCRAM وحقن، نسخ PITR ونسخة جاهزة وتجاوز فشل، تقسيم وPgBouncer وتوسع، مراقبة وضبط وترقيات وامتدادات، ومشروع ختامي متجر SaaS إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized PostgreSQL track in the databases domain after SQL Fundamentals, on a SaaS store database accompanying you throughout: cluster/database/schema architecture and psql; types, identity, UUID, money, and time; DDL, exclusion constraints, and expand-contract migrations; DISTINCT ON, UPSERT, and LATERAL querying; JSONB, arrays, and ranges; Arabic and English full-text and trigram search; materialized views, CTEs, and window analytics; then composite, partial, and covering B-tree indexes and GIN, GiST, and BRIN types; EXPLAIN, planner, and statistics; MVCC, VACUUM, bloat, and freezing; transactions, isolation, locking, and SKIP LOCKED queues; PL/pgSQL, audit triggers, and LISTEN/NOTIFY; through roles, tenant RLS, pg_hba, TLS, SCRAM, and injection defense; PITR backup, standby, and failover; partitioning, PgBouncer, and scaling; monitoring, tuning, upgrades, and extensions; and a production SaaS store capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "معمارية وpsql وأنواع وهوية وDDL وترحيلات آمنة",
      "استعلامات مميزة وJSONB وبحث نصي وتحليلات نوافذ",
      "فهارس B-tree وGIN وGiST وBRIN وEXPLAIN وإحصاءات",
      "MVCC وVACUUM ومعاملات عزل وقفل وطابور مهام",
      "PL/pgSQL ومشغلات تدقيق وإشعارات معاملات",
      "أدوار وRLS مستأجرين وpg_hba وTLS وحقن SQL",
      "نسخ PITR ونسخة جاهزة وتجاوز وتقسيم وتجميع اتصالات",
      "مراقبة وضبط وترقيات ومشروع SaaS بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Architecture, psql, types, identity, DDL, safe migrations",
      "Distinctive querying, JSONB, full-text search, window analytics",
      "B-tree, GIN, GiST, BRIN indexes, EXPLAIN, and statistics",
      "MVCC, VACUUM, transaction isolation, locking, job queues",
      "PL/pgSQL, audit triggers, and transactional notifications",
      "Roles, tenant RLS, pg_hba, TLS, and SQL injection defense",
      "PITR backup, standby, failover, partitioning, connection pooling",
      "Monitoring, tuning, upgrades, SaaS capstone rubric 100, certificate",
    ],
    lessons: [
      ...postgresqlUnit1Lessons,
      ...postgresqlUnit2Lessons,
      ...postgresqlUnit3Lessons,
    ],
  },
  {
    slug: "computational-thinking",
    code: "CT",
    playgroundMode: "readonly",
    languageLabel: "Computational Thinking / Python",
    titleAr:
      "التفكير الحوسبي وحل المشكلات (Computational Thinking and Problem Solving): من صياغة المشكلة إلى مشروع مقاس",
    titleEn:
      "Computational Thinking and Problem Solving: From Framing a Problem to a Measured Project",
    descriptionAr:
      "مسار تأسيسي في عائلة علوم الحاسوب بعد مدخل إلى علوم الحاسوب وقبل الخوارزميات وهياكل البيانات: ما التفكير الحوسبي وركائزه، صياغة المشكلة بمدخلات ومخرجات وقيود وحالات حدية، التفكيك بواجهات واعتماديات، التعرف على الأنماط والتعميم، التجريد ومستوياته وتسربه، تمثيل المشكلة بقائمة ومجموعة وقاموس ورسم بياني، ثم خوارزميات وشبه شيفرة ومخطط تدفق وتتبع، تسلسل واختيار وتكرار بأنماط عدّاد ومجمّع وأفضل قيمة، منطق بولياني وجدول حقيقة، بحث خطي وثنائي وفرز استثماري، كفاءة Big-O، وتصحيح منهجي من عرَض إلى سبب جذري، وصولًا إلى استراتيجيات قوة غاشمة وجشعة وتقسيم ومحاكاة وعمل عكسيًا، قيود ومقايضات وحدود باريتو، اختبار وتحقق بثابت حلقة وتعميم بحدود، أتمتة وذكاء اصطناعي بتحقق مسؤول، دراسة حالة جدولة عيادة، ومشروع ختامي بروبرك 100 نقطة، بمحاكاة تفاعلية في كل درس وبوابات وحدات 60% وشهادة إتمام.",
    descriptionEn:
      "A foundational track in the computer science family after Introduction to Computer Science and before Algorithms and Data Structures: what computational thinking and its pillars are; framing problems with inputs, outputs, constraints, and edge cases; decomposition with interfaces and dependencies; pattern recognition and generalization; abstraction, its levels and leaks; representing problems with lists, sets, dictionaries, and graphs; then algorithms, pseudocode, flowcharts, and tracing; sequence, selection, and iteration with counter, accumulator, and best-value patterns; Boolean logic and truth tables; linear and binary search and sorting as investment; Big-O efficiency; systematic debugging from symptom to root cause; through brute-force, greedy, divide-and-conquer, simulation, and working-backwards strategies, constraints, trade-offs, and the Pareto frontier, testing and verification with loop invariants and bounded generalization, responsible automation and AI verification, a clinic-scheduling case study, and a capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a completion certificate.",
    levelAr: "مبتدئ · بعد مدخل إلى علوم الحاسوب وقبل الخوارزميات",
    levelEn:
      "Beginner · after Introduction to Computer Science, before Algorithms",
    roadmapAr: [
      "ركائز التفكير الحوسبي وصياغة مشكلة بقيود وحالات حدية",
      "تفكيك وأنماط وتجريد وتمثيل بيانات ورسوم بيانية",
      "خوارزميات وشبه شيفرة وتسلسل واختيار وتكرار ومنطق",
      "بحث وفرز وكفاءة Big-O وتصحيح منهجي",
      "استراتيجيات حل ومقايضات باريتو واختبار وتحقق",
      "أتمتة وذكاء اصطناعي مسؤول ودراسة حالة عيادة",
      "مشروع ختامي بروبرك 100 وبوابات 60% وشهادة",
    ],
    roadmapEn: [
      "Computational thinking pillars and framing with constraints and edge cases",
      "Decomposition, patterns, abstraction, data representation, and graphs",
      "Algorithms, pseudocode, sequence, selection, iteration, and logic",
      "Search, sorting, Big-O efficiency, and systematic debugging",
      "Solving strategies, Pareto trade-offs, testing, and verification",
      "Responsible automation and AI, and a clinic case study",
      "Capstone with 100-point rubric, 60% gates, and certificate",
    ],
    lessons: [...ctUnit1Lessons, ...ctUnit2Lessons, ...ctUnit3Lessons],
  },
  {
    slug: "algorithms",
    code: "ALG",
    playgroundMode: "python",
    languageLabel: "Algorithms / Python",
    titleAr:
      "الخوارزميات (Algorithms): من أول خطوة واضحة إلى بحث وفرز ورسوم وبرمجة ديناميكية وجشع",
    titleEn:
      "Algorithms: From Your First Clear Step to Search, Sorting, Graphs, Dynamic Programming, and Greedy",
    descriptionAr:
      "مسار تأسيسي من الصفر في عائلة علوم الحاسوب بعد مدخل إلى علوم الحاسوب: ما الخوارزمية بلغة يومية وأول مثال خطوة بخطوة، شيفرة زائفة وتتبّع، صحة وحالات حدّية وثابت حلقة، عدّ خطوات وBig-O بلطف، بحث خطي وثنائي، فرز بسيط فقاعي واختيار وإدراج، ثم استدعاء ذاتي ومكدس، فرّق تسد وفرز دمج، فرز سريع ومحور واختيار فرز، تجزئة وقاموس وعدّ تكرار ومجموع عددين، مؤشران ونافذة منزلقة ومجاميع بادئة، تتبع عكسي وتقليم، كومة وطابور أولوية، وصولًا إلى رسوم بيانية وتمثيل جوار، اجتياز عرض وعمق وترتيب طوبولوجي، ديكسترا أقصر طريق موزون، شجرة امتداد دنيا واتحاد-بحث، برمجة ديناميكية تذكّر وجدولة وحقيبة وأطول تتابع مشترك، جشع جدولة أنشطة ومثال مضاد، ومشروع ختامي مخطط رحلات بسلّم تقييم 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة. كل مصطلح يُعرّف عند أول ذكر، وكل درس يبدأ بمثال سهل يُشرح سطرًا سطرًا بمخرجات حرفية.",
    descriptionEn:
      "A from-zero foundations track in the computer science family after Introduction to Computer Science: what an algorithm is in everyday words with a first step-by-step example, pseudocode and tracing, correctness, edge cases and loop invariants, counting steps and gentle Big-O, linear and binary search, simple bubble, selection and insertion sorts, then recursion and the call stack, divide and conquer and merge sort, quicksort, pivots and choosing sorts, hashing, dictionaries, frequency counting and two-sum, two pointers, sliding window and prefix sums, backtracking and pruning, heaps and priority queues, through graphs and adjacency representation, breadth/depth traversal and topological order, Dijkstra weighted shortest path, minimum spanning tree and union-find, dynamic programming memoization, tabulation, knapsack and longest common subsequence, greedy activity scheduling and counterexamples, and a route-planner capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate. Every term is defined at first use, and every lesson starts with an easy example explained line by line with literal outputs.",
    levelAr: "مبتدئ من الصفر إلى متوسط",
    levelEn: "Beginner from zero to intermediate",
    roadmapAr: [
      "ما الخوارزمية وشيفرة زائفة وتتبّع وصحة وحالات حدّية",
      "عدّ خطوات وBig-O وبحث خطي وثنائي وفرز بسيط",
      "استدعاء ذاتي وفرّق تسد وفرز دمج وسريع واختيار فرز",
      "تجزئة ومؤشران ونافذة منزلقة وتتبع عكسي وكومة أولوية",
      "رسوم بيانية واجتياز عرض وعمق وترتيب طوبولوجي",
      "ديكسترا أقصر طريق وشجرة امتداد دنيا واتحاد-بحث",
      "برمجة ديناميكية وحقيبة وأطول تتابع مشترك وجشع مبرر",
      "مشروع مخطط رحلات بسلّم 100 نقطة وشهادة إتمام",
    ],
    roadmapEn: [
      "What an algorithm is, pseudocode, tracing, correctness, edge cases",
      "Counting steps, Big-O, linear and binary search, simple sorts",
      "Recursion, divide and conquer, merge and quick sorts, choosing sorts",
      "Hashing, two pointers, sliding window, backtracking, priority heap",
      "Graphs, breadth/depth traversal, topological order",
      "Dijkstra shortest path, minimum spanning tree, union-find",
      "Dynamic programming, knapsack, longest common subsequence, justified greedy",
      "Route-planner capstone, 100-point rubric, completion certificate",
    ],
    lessons: [
      ...algorithmsUnit1Lessons,
      ...algorithmsUnit2Lessons,
      ...algorithmsUnit3Lessons,
    ],
  },
  {
    slug: "data-structures",
    code: "DS",
    playgroundMode: "python",
    languageLabel: "Data Structures / Python",
    titleAr:
      "هياكل البيانات (Data Structures): من أول قائمة تسوّق إلى مكتبة ذكية بهياكل متعاونة",
    titleEn:
      "Data Structures: From Your First Shopping List to a Smart Library of Cooperating Structures",
    descriptionAr:
      "مسار تأسيسي من الصفر تمامًا في علوم الحاسوب، بلا خبرة برمجة سابقة: ما البيانات ولماذا ننظّمها وأول قائمة في Python بشرح كل رمز، العمليات وكلفتها وBig-O بعدّ خطوات فعلي، مصفوفات وفهارس وبحث ثنائي، مصفوفات ديناميكية وسعة وكلفة مستهلَكة ونسخ وتقطيع ونصوص، قوائم مرتبطة بعقد وأسهم وإدراج وحذف وعكس ومزدوجة وحارس، مكدسات LIFO وتراجع ومطابقة أقواس، طوابير FIFO وdeque ودائري، جداول تجزئة وقواميس وتصادمات وعامل حمل ومجموعات، أشجار وعمق وارتفاع ومرور قبل وبين وبعد ومستوى وتكرار ذاتي، أشجار بحث ثنائية وخليفة، متوازنة AVL وأحمر-أسود ودورانات وB-tree وتراي بادئات، رسوم بيانية مجاورة ومصفوفة، بحث عرض وعمق ومكونات، أوزان وDijkstra وDAG وترتيب طوبولوجي وUnion-Find، كومات وطوابير أولوية وأكبر K وجدولة وفرز كومة ودمج مرتب، اختيار هيكل بمقايضات وقياس، ومشروع ختامي مكتبة ذكية بقاموس ومجموعة ومكدس وطابور وكومة ورسم بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة. كل مثال سهل أولًا ويُشرح سطرًا سطرًا بالعربية والإنجليزية بمخرجات حرفية.",
    descriptionEn:
      "A from-absolute-zero foundations track in computer science with no prior programming: what data is, why we organize it, and your first Python list with every symbol explained; operations, cost, and Big-O by actually counting steps; arrays, indexes, and binary search; dynamic arrays, capacity, amortized cost, copying, slicing, and strings; linked lists with nodes and arrows, insertion, deletion, reversal, doubly linked lists and sentinels; LIFO stacks, undo, and bracket matching; FIFO queues, deque, and circular buffers; hash tables, dictionaries, collisions, load factor, and sets; trees, depth, height, pre/in/post/level traversals, and recursion; binary search trees and successors; balanced AVL and red-black trees, rotations, B-trees, and prefix tries; graph adjacency lists and matrices; breadth/depth search and components; weights, Dijkstra, DAGs, topological order, and union-find; heaps, priority queues, top-K, scheduling, heapsort, and sorted merging; structure choice by trade-offs and benchmarking; and a smart-library capstone with dict, set, stack, queue, heap, and graph under a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate. Every example starts easy and is explained line by line in Arabic and English with literal outputs.",
    levelAr: "من الصفر إلى متوسط",
    levelEn: "Zero to intermediate",
    roadmapAr: [
      "ما البيانات وأول قائمة وعمليات وBig-O بعدّ خطوات (Data, First List, Big-O)",
      "مصفوفات وديناميكية وقوائم مرتبطة ومكدسات (Arrays, Linked Lists, Stacks)",
      "طوابير وتجزئة وتصادمات ومجموعات (Queues, Hashing, Sets)",
      "أشجار ومرور وتكرار وبحث ثنائي ومتوازنة وB-tree وتراي (Trees and Tries)",
      "رسوم مجاورة وبحث عرض وعمق ومكونات (Graphs, BFS, DFS)",
      "أوزان وDijkstra وDAG وUnion-Find (Weighted Graphs and DAG)",
      "كومات وأولوية وأكبر K وجدولة ودمج مرتب (Heaps and Top-K)",
      "اختيار هيكل بمقايضات وقياس ومكتبة ذكية بروبرك 100 وشهادة (Choice and Capstone)",
    ],
    roadmapEn: [
      "What data is, first list, operations, and Big-O by counting steps",
      "Arrays, dynamic arrays, linked lists, and stacks",
      "Queues, hashing, collisions, and sets",
      "Trees, traversals, recursion, binary search, balanced trees, B-trees, tries",
      "Graph adjacency, breadth/depth search, and components",
      "Weights, Dijkstra, DAGs, and union-find",
      "Heaps, priority, top-K, scheduling, and sorted merging",
      "Structure choice by trade-offs and benchmarking, smart-library capstone rubric 100, certificate",
    ],
    lessons: [
      ...dataStructuresUnit1Lessons,
      ...dataStructuresUnit2Lessons,
      ...dataStructuresUnit3Lessons,
    ],
  },
  {
    slug: "math-foundations",
    code: "MATH0",
    playgroundMode: "python",
    languageLabel: "Mathematics / Python",
    titleAr:
      "الأساسيات الرياضية (Mathematical Foundations): من الصفر المطلق إلى بوابة الجبر الخطي والاحتمالات والتفاضل",
    titleEn:
      "Mathematical Foundations: From Absolute Zero to the Gate of Linear Algebra, Probability, and Calculus",
    descriptionAr:
      "مسار تأسيسي قبل الجامعة في عائلة الرياضيات من الصفر المطلق بلا أي خلفية، يمهّد للجبر الخطي والاحتمالات والإحصاء والتفاضل والتكامل والرياضيات المتقطعة: أعداد وخط أعداد وقيمة مطلقة، حساب وترتيب عمليات وإشارات، كسور وأعداد عشرية ونسب مئوية، نسب ومعدلات وتناسب ووحدات، متغيرات وتعبيرات وتبسيط، أسس وجذور وترميز علمي، معادلات خطية بمتغير واحد، ثم متباينات وفترات، مستوى إحداثي وميل وخطوط، أنظمة معادلات تعويضًا وحذفًا، دوال وترميزها ومجال ومدى، رسوم وتحويلات إزاحة وتمديد وانعكاس، معادلات تربيعية وقطع مكافئ وقاع، كثيرات حدود وتحليل وتعبيرات نسبية، وصولًا إلى دوال أسية ونمو واضمحلال، لوغاريتمات وقوانينها، متتاليات ومتسلسلات وسيغما، مدخل منطق وقضايا وجداول صدق، مجموعات ومخططات فن وعدّ، مثلثات ودائرة وحدة وراديان، ومشروع ختامي نمذجة من بيانات إلى نموذجين متنافسين وقرار مقيد بسلّم 100 نقطة، بأمثلة Python صغيرة مشغّلة ومخرجات حرفية ومحاكاة تفاعلية في كل درس وبوابات وحدات 60% وشهادة. فيديو مقدمة الكورس بقالب هويته مطلوب قبل فيديوهات دروسه في خطة الإنتاج.",
    descriptionEn:
      "A pre-university foundational track in the mathematics family from absolute zero with no background, preparing you for linear algebra, probability and statistics, calculus, and discrete mathematics: numbers, number line, and absolute value; arithmetic, order of operations, and signs; fractions, decimals, and percent; ratios, rates, proportions, and units; variables, expressions, and simplifying; powers, roots, and scientific notation; one-variable linear equations; then inequalities and intervals; coordinate plane, slope, and lines; systems of equations by substitution and elimination; functions, notation, domain, and range; graphs and transformations — shifts, stretches, reflections; quadratic equations, parabolas, and vertex; polynomials, factoring, and rational expressions; through exponential functions, growth and decay; logarithms and their rules; sequences, series, and sigma notation; an introduction to logic, propositions, and truth tables; sets, Venn diagrams, and counting; trigonometry, the unit circle, and radians; and a capstone modeling project from data to two competing models and a constrained decision with a 100-point rubric, with small runnable Python examples, literal outputs, an interactive simulation in every lesson, 60% unit gates, and a certificate. The course intro video in its identity template is required before its lesson videos in the production plan.",
    levelAr: "من الصفر المطلق · بلا متطلب سابق",
    levelEn: "From absolute zero · no prerequisite",
    roadmapAr: [
      "أعداد وخط أعداد وحساب وكسور ونسب مئوية ونسب ومعدلات",
      "متغيرات وتعبيرات وأسس وجذور ومعادلات خطية",
      "متباينات وفترات ومستوى إحداثي وميل وأنظمة معادلات",
      "دوال ومجال ومدى ورسوم وتحويلات وتربيعية وكثيرات حدود",
      "دوال أسية ونمو واضمحلال ولوغاريتمات وقوانينها",
      "متتاليات ومتسلسلات وسيغما ومنطق ومجموعات وعدّ",
      "مثلثات ودائرة وحدة وراديان ومتجهات أولى",
      "مشروع نمذجة ختامي بسلّم 100 وخريطة عبور للكورسات التالية",
    ],
    roadmapEn: [
      "Numbers, number line, arithmetic, fractions, percent, ratios and rates",
      "Variables, expressions, powers, roots, and linear equations",
      "Inequalities, intervals, coordinate plane, slope, and systems",
      "Functions, domain and range, graphs, transformations, quadratics, polynomials",
      "Exponential functions, growth and decay, logarithms and their rules",
      "Sequences, series, sigma, logic, sets, and counting",
      "Trigonometry, unit circle, radians, and first vectors",
      "Capstone modeling project with a 100-point rubric and crossing map",
    ],
    lessons: [
      ...mathFoundationsUnit1Lessons,
      ...mathFoundationsUnit2Lessons,
      ...mathFoundationsUnit3Lessons,
    ],
  },
  {
    slug: "discrete-math",
    code: "MATH",
    playgroundMode: "python",
    languageLabel: "Discrete Math / Python",
    titleAr:
      "الرياضيات المتقطعة (Discrete Mathematics): منطق ومجموعات وبراهين وعدّ ورسوم لعلوم الحاسوب",
    titleEn:
      "Discrete Mathematics: Logic, Sets, Proofs, Counting, and Graphs for Computer Science",
    descriptionAr:
      "مسار جامعي في الرياضيات المتقطعة ضمن مجال الرياضيات، يمهّد للخوارزميات وهياكل البيانات والمنطق الرياضي والتشفير: قضايا وجداول حقيقة واستلزام وتكافؤ ودي مورغان، مسندات ومكمّمات ونفيها، مجموعات وعمليات ومجموعة قوى وشمول واستبعاد، دوال حقن وشمول وتقابل وتركيب، علاقات تكافؤ وترتيب جزئي وإغلاق متعدٍّ، تقنيات برهان مباشر ونقيض وتناقض، ثم استقراء رياضي وقوي، تعريفات تكرارية ومتتاليات وعلاقات تكرار، مبادئ عدّ وبرج حمام، تباديل وتوافيق وذات حدين، احتمالات متقطعة وبايز وقيمة متوقعة، قسمة وقاسم مشترك وإقليدس وبيزو، حساب نمطي ومعكوس وفيرما وأولية، وصولًا إلى رسوم ودرجات ومصافحة، اجتياز BFS وDFS ومكونات وتلوين ثنائي وفرز طوبولوجي، أشجار وشجرة ممتدة دنيا بكروسكال وبريم، أقصر مسار بدايكسترا وأويلر وهاميلتون، جبر بولياني ودوائر وكارنو وNAND، أوتوماتا منتهية DFA وNFA وتعبيرات منتظمة وحدود ذاكرة، ومشروع ختامي نظام جدولة وشبكة حرم جامعي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level discrete mathematics track in the mathematics domain, preparing you for algorithms, data structures, mathematical logic, and cryptography: propositions, truth tables, implication, equivalence, and De Morgan; predicates, quantifiers, and negation; sets, operations, power set, and inclusion-exclusion; injective, surjective, and bijective functions and composition; equivalence relations, partial orders, and transitive closure; direct, contrapositive, and contradiction proof techniques; then mathematical and strong induction; recursive definitions, sequences, and recurrences; counting principles and pigeonhole; permutations, combinations, and the binomial theorem; discrete probability, Bayes, and expected value; divisibility, GCD, Euclid, and Bezout; modular arithmetic, inverses, Fermat, and primality; through graphs, degrees, and handshaking; BFS and DFS traversal, components, bipartite coloring, and topological sort; trees and minimum spanning trees by Kruskal and Prim; Dijkstra shortest paths, Euler, and Hamiltonian; Boolean algebra, circuits, Karnaugh, and NAND; finite automata DFA and NFA, regular expressions, and memory limits; and a campus scheduling and network capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط · بعد جبر أساسي",
    levelEn: "Beginner to intermediate · after basic algebra",
    roadmapAr: [
      "قضايا واستلزام ومكمّمات ومجموعات ودوال وعلاقات",
      "براهين مباشرة ونقيض وتناقض واستقراء رياضي",
      "تكرار ومتتاليات وعدّ وتباديل وتوافيق واحتمالات",
      "نظرية أعداد: قاسم مشترك وإقليدس وحساب نمطي وأولية",
      "رسوم واجتياز ومكونات وتلوين ثنائي وفرز طوبولوجي",
      "أشجار وشجرة ممتدة دنيا وأقصر مسار بدايكسترا",
      "جبر بولياني ودوائر وأوتوماتا وتعبيرات منتظمة",
      "مشروع جدولة وشبكة حرم بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Propositions, implication, quantifiers, sets, functions, relations",
      "Direct, contrapositive, contradiction proofs and induction",
      "Recursion, sequences, counting, permutations, combinations, probability",
      "Number theory: GCD, Euclid, modular arithmetic, primality",
      "Graphs, traversal, components, bipartite coloring, topological sort",
      "Trees, minimum spanning trees, Dijkstra shortest paths",
      "Boolean algebra, circuits, automata, regular expressions",
      "Campus scheduling and network capstone, rubric 100, certificate",
    ],
    lessons: [
      ...discreteUnit1Lessons,
      ...discreteUnit2Lessons,
      ...discreteUnit3Lessons,
    ],
  },
  {
    slug: "linear-algebra",
    code: "LA",
    playgroundMode: "python",
    languageLabel: "Linear Algebra / Python",
    titleAr:
      "الجبر الخطي (Linear Algebra): متجهات ومصفوفات وفضاءات وقيم ذاتية لتعلم الآلة والرسوميات",
    titleEn:
      "Linear Algebra: Vectors, Matrices, Spaces, and Eigenvalues for Machine Learning and Graphics",
    descriptionAr:
      "مسار جامعي في الجبر الخطي ضمن مجال الرياضيات، يمهّد لتعلم الآلة والتعلم العميق والرؤية الحاسوبية وعلم البيانات: متجهات وهندستها وتركيب خطي، ضرب نقطي ومعيار وزاوية وتشابه جيب التمام، مصفوفات وعمليات ومنقولة، ضرب مصفوفات تركيب تحويلات، أنظمة خطية وحذف غاوس، معكوس وتحليل LU، محددات مساحة وحجم، ثم فضاءات متجهية وجزئية، استقلال خطي وامتداد وأساس وبعد، رتبة وعدمية وفضاءات أربعة، تحويلات خطية تدوير وقص وإسقاط، تغيير أساس وتشابه، تعامد وإسقاط ومعادلات طبيعية، غرام-شميدت وتحليل QR، وصولًا إلى قيم ومتجهات ذاتية، قطرنة وقوى وسلاسل ماركوف، مصفوفات متناظرة وتحليل طيفي وموجبية، مربعات صغرى وانحدار خطي وتنظيم ريدج، تحليل قيم مفردة SVD ومكونات رئيسية PCA، تطبيقات رسوميات وشبكات عصبية وتمثيلات وبحث دلالي، ومشروع ختامي محرك توصية وضغط صورة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level linear algebra track in the mathematics domain, preparing you for machine learning, deep learning, computer vision, and data science: vectors, geometry, and linear combinations; dot product, norm, angle, and cosine similarity; matrices, operations, and transpose; matrix multiplication as transformation composition; linear systems and Gaussian elimination; inverse and LU factorization; determinants as area and volume; then vector spaces and subspaces; linear independence, span, basis, and dimension; rank, nullity, and the four subspaces; linear transformations: rotation, shear, projection; change of basis and similarity; orthogonality, projection, and normal equations; Gram-Schmidt and QR factorization; through eigenvalues and eigenvectors; diagonalization, powers, and Markov chains; symmetric matrices, spectral decomposition, and definiteness; least squares, linear regression, and ridge regularization; singular value decomposition SVD and principal component analysis PCA; graphics, neural network, embedding, and semantic-search applications; and a recommender and image-compression capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط · بعد جبر أساسي",
    levelEn: "Beginner to intermediate · after basic algebra",
    roadmapAr: [
      "متجهات وضرب نقطي وتشابه جيب التمام ومصفوفات ومنقولة",
      "ضرب مصفوفات وأنظمة خطية وحذف غاوس ومعكوس وLU ومحددات",
      "فضاءات جزئية واستقلال وامتداد وأساس ورتبة وفضاءات أربعة",
      "تحويلات خطية وتغيير أساس وتعامد وإسقاط وغرام-شميدت وQR",
      "قيم ومتجهات ذاتية وقطرنة وقوى وسلاسل ماركوف",
      "متناظرة وطيفي وموجبية ومربعات صغرى وانحدار وريدج",
      "SVD ومكونات رئيسية PCA وتطبيقات رسوميات وتعلم آلة",
      "مشروع توصية وضغط صورة بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Vectors, dot product, cosine similarity, matrices, transpose",
      "Matrix multiplication, linear systems, Gaussian elimination, inverse, LU, determinants",
      "Subspaces, independence, span, basis, rank, four subspaces",
      "Linear transformations, change of basis, orthogonality, projection, Gram-Schmidt, QR",
      "Eigenvalues, eigenvectors, diagonalization, powers, Markov chains",
      "Symmetric, spectral, definiteness, least squares, regression, ridge",
      "SVD, principal components PCA, graphics and machine-learning applications",
      "Recommender and image-compression capstone, rubric 100, certificate",
    ],
    lessons: [
      ...linearAlgebraUnit1Lessons,
      ...linearAlgebraUnit2Lessons,
      ...linearAlgebraUnit3Lessons,
    ],
  },
  {
    slug: "operating-systems",
    code: "OS",
    playgroundMode: "readonly",
    languageLabel: "Operating Systems / C & Python",
    titleAr:
      "أنظمة التشغيل (Operating Systems): من النواة والعمليات إلى محاكي نظام مصغر",
    titleEn:
      "Operating Systems: From the Kernel and Processes to a Mini-OS Simulator",
    descriptionAr:
      "مسار جامعي في أنظمة التشغيل ثاني كورسات عائلة أنظمة التشغيل بعد Linux وسطر الأوامر، بمحاكاة تفاعلية لكل درس: نموذج ذهني للنواة ونداءات النظام، عتاد ومقاطعات وDMA، عمليات وPCB ودورة حياة، fork وexec وتواصل بين عمليات وإشارات، خيوط وتزامن، جدولة معالج FCFS وSJF وRound Robin وMLFQ، مزامنة وأقفال وسمافورات، جمود وشروط كوفمان، إدارة ذاكرة وتفتت، ترحيل وجداول صفحات وTLB، ذاكرة افتراضية واستبدال LRU وClock واهتزاز، أنظمة ملفات وعقد وروابط وصلاحيات، تخصيص وتدوين واتساق وfsync، إدخال/إخراج وبرامج تشغيل ونماذج حاجبة وغير متزامنة، ثم تخزين SSD وRAID، حماية وتصليب وصناديق رمل، افتراضية وحاويات ومشرفات، إقلاع UEFI وsystemd وخدمات، أداء ومراقبة بطريقة USE، تصميم نواة أحادية ومصغرة وهجينة ودراسات حالة، ومشروع ختامي محاكي نظام تشغيل مصغر بروبرك 100 نقطة، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level operating systems track, second in the operating systems family after Linux and the Command Line, with an interactive simulation in every lesson: kernel mental model and system calls; hardware, interrupts, and DMA; processes, PCB, and lifecycle; fork, exec, IPC, and signals; threads and concurrency; CPU scheduling with FCFS, SJF, Round Robin, and MLFQ; synchronization, locks, and semaphores; deadlock and Coffman conditions; memory management and fragmentation; paging, page tables, and TLB; virtual memory, LRU and Clock replacement, and thrashing; filesystems, inodes, links, and permissions; allocation, journaling, consistency, and fsync; I/O, drivers, and blocking and asynchronous models; then SSD storage and RAID, protection, hardening, and sandboxes, virtualization, containers, and hypervisors, UEFI boot, systemd, and services, performance and observability with the USE method, monolithic, microkernel, and hybrid design with case studies, and a capstone mini-OS simulator with a 100-point rubric, with 60% unit gates and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "نواة ونداءات نظام وعتاد ومقاطعات وDMA",
      "عمليات وfork وexec وخيوط وجدولة ومزامنة",
      "جمود وذاكرة وترحيل وTLB وذاكرة افتراضية",
      "أنظمة ملفات وعقد وتدوين وإدخال/إخراج وبرامج تشغيل",
      "تخزين SSD وRAID وحماية وتصليب وصناديق رمل",
      "افتراضية وحاويات وإقلاع systemd وخدمات",
      "أداء ومراقبة USE وتصميم نواة ودراسات حالة",
      "مشروع ختامي محاكي نظام مصغر بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Kernel, system calls, hardware, interrupts, and DMA",
      "Processes, fork, exec, threads, scheduling, and synchronization",
      "Deadlock, memory, paging, TLB, and virtual memory",
      "Filesystems, inodes, journaling, I/O, and drivers",
      "SSD storage, RAID, protection, hardening, and sandboxes",
      "Virtualization, containers, systemd boot, and services",
      "Performance, USE observability, kernel design, and case studies",
      "Capstone mini-OS simulator with a 100-point rubric and certificate",
    ],
    lessons: [
      ...operatingSystemsUnit1Lessons,
      ...operatingSystemsUnit2Lessons,
      ...operatingSystemsUnit3Lessons,
    ],
  },
  {
    slug: "cryptography",
    code: "CRYPTO",
    playgroundMode: "python",
    languageLabel: "Cryptography / Python / OpenSSL",
    titleAr:
      "مبادئ التشفير (Cryptography Fundamentals): من أول بصمة (Hash) إلى خزنة أسرار (Secrets Vault) إنتاجية",
    titleEn:
      "Cryptography Fundamentals: From Your First Hash to a Production Secrets Vault",
    descriptionAr:
      "مسار تأسيسي متخصص في عائلة الأمن السيبراني من الصفر تمامًا بلغة بسيطة وأدوات حقيقية Python وOpenSSL: أهداف السرية والسلامة والمصادقة وعدم الإنكار، بايتات وUTF-8 وHex وBase64، شيفرات كلاسيكية ومبدأ كيركهوف، عشوائية وإنتروبيا وsecrets، بصمات SHA-256 وHMAC، ثم تشفير متماثل AES وأوضاعه وAEAD بـAES-GCM وChaCha20-Poly1305، اشتقاق مفاتيح HKDF وPBKDF2 والملح، RSA وحشو OAEP وتشفير هجين، تبادل Diffie-Hellman وECDH وX25519 وسرية أمامية، توقيعات Ed25519 وECDSA، وصولًا إلى شهادات PKI ومصافحة TLS 1.3، تخزين كلمات مرور Argon2id ورموز JWT وجلسات، تشفير طرف إلى طرف Signal وسقاطة مزدوجة، تشفير تخزين ومغلف مفاتيح KMS وHSM وتدوير، هجمات قنوات جانبية وكم وما بعد كم ML-KEM وML-DSA، ومشروع ختامي خزنة أسرار بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A specialized foundational track in the cybersecurity family from absolute zero in plain words with real tools, Python and OpenSSL: confidentiality, integrity, authentication, and non-repudiation goals; bytes, UTF-8, hex, and Base64; classical ciphers and Kerckhoffs's principle; randomness, entropy, and secrets; SHA-256 hashes and HMAC; then symmetric AES and its modes, AEAD with AES-GCM and ChaCha20-Poly1305, HKDF and PBKDF2 key derivation with salt, RSA with OAEP padding and hybrid encryption, Diffie-Hellman, ECDH, and X25519 exchange with forward secrecy, Ed25519 and ECDSA signatures; through PKI certificates and the TLS 1.3 handshake, Argon2id password storage, JWT tokens and sessions, Signal end-to-end encryption and the double ratchet, storage encryption and KMS/HSM envelope keys with rotation, side-channel and quantum attacks with post-quantum ML-KEM and ML-DSA; and a secrets-vault capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط (من الصفر)",
    levelEn: "Beginner to intermediate (from zero)",
    roadmapAr: [
      "أهداف أمنية وبايتات وترميز وشيفرات كلاسيكية وكيركهوف",
      "عشوائية وإنتروبيا وبصمات SHA-256 وHMAC",
      "AES وأوضاعه وAEAD واشتقاق مفاتيح HKDF وPBKDF2",
      "RSA وOAEP وهجين وتبادل X25519 وسرية أمامية",
      "توقيعات Ed25519 وشهادات PKI ومصافحة TLS 1.3",
      "كلمات مرور Argon2id وJWT وجلسات آمنة",
      "Signal وسقاطة مزدوجة وتخزين مغلف KMS وتدوير",
      "هجمات وكم وما بعد كم وخزنة أسرار بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Security goals, bytes, encoding, classical ciphers, Kerckhoffs",
      "Randomness, entropy, SHA-256 hashes, and HMAC",
      "AES modes, AEAD, HKDF and PBKDF2 key derivation",
      "RSA, OAEP, hybrid encryption, X25519, forward secrecy",
      "Ed25519 signatures, PKI certificates, TLS 1.3 handshake",
      "Argon2id passwords, JWT, and secure sessions",
      "Signal double ratchet, envelope storage, KMS, rotation",
      "Attacks, quantum, post-quantum, secrets-vault rubric 100, certificate",
    ],
    lessons: [
      ...cryptographyUnit1Lessons,
      ...cryptographyUnit2Lessons,
      ...cryptographyUnit3Lessons,
    ],
  },
  {
    slug: "mongodb",
    code: "MongoDB",
    playgroundMode: "readonly",
    languageLabel: "MongoDB / mongosh",
    titleAr:
      "MongoDB وقواعد NoSQL: من أول مستند (First Document) إلى متجر إنتاجي موزع (Distributed Production Store)",
    titleEn:
      "MongoDB and NoSQL databases: from your first document to a distributed production store",
    descriptionAr:
      "مسار عربي أولًا من الصفر في عائلة قواعد البيانات: ما NoSQL والمستند والمجموعة، تثبيت MongoDB محليًا أو بحاوية أو Atlas وأول مستند، أنواع BSON وObjectId والمال الدقيق، CRUD كاملة إدخالًا وقراءة بعوامل استعلام ومصفوفات ومضمّن وإسقاط وترتيب وترقيم مؤشر وتحديث ذري وupsert وحذف آمن وbulkWrite ومشروع متجر، ثم نمذجة تضمين ومرجع ولقطات أسعار وتحقق مخطط وأنماط Bucket وComputed وSubset وPolymorphic، فهارس مركبة وفريدة وجزئية ومتعددة مفاتيح وexplain، تجميع $match و$group و$lookup و$unwind و$facet، معاملات متعددة المستندات وسائقا Node وPython وتجميع اتصالات وحقن NoSQL، وصولًا إلى مجموعات نسخ واهتمام قراءة وكتابة وتجزئة ومفتاح تجزئة وأمن RBAC وTLS ونسخ PITR واستعادة مجربة ومراقبة وبروفايلر وAtlas Search وبحث متجهي وتدفقات تغيير ومشهد NoSQL واختيار قاعدة، ومشروع ختامي متجر إنتاجي بروبريك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "An Arabic-first from-zero track in the databases family: what NoSQL, documents, and collections are; installing MongoDB locally, in Docker, or on Atlas and your first document; BSON types, ObjectId, and exact money; complete CRUD with query operators, arrays, embedded fields, projection, sorting, cursor pagination, atomic updates, upsert, safe delete, bulkWrite, and a store project; then embed-versus-reference modeling, price snapshots, schema validation, and Bucket, Computed, Subset, and Polymorphic patterns; compound, unique, partial, and multikey indexes with explain; $match, $group, $lookup, $unwind, and $facet aggregation; multi-document transactions, Node and Python drivers, connection pooling, and NoSQL injection defense; through replica sets, read/write concern, sharding and shard keys, RBAC and TLS security, PITR backup with tested restore, monitoring and profiler, Atlas Search, vector search, change streams, the NoSQL landscape and database choice; and a production store capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى متقدم",
    levelEn: "Zero to advanced",
    roadmapAr: [
      "NoSQL وتثبيت وأول مستند وأنواع BSON وهوية",
      "CRUD وعوامل استعلام وترتيب وترقيم وتحديث وحذف",
      "نمذجة تضمين ومرجع وتحقق مخطط وأنماط تصميم",
      "فهارس وexplain وتجميع وربط وتقارير",
      "معاملات وسائقون Node وPython وتجميع اتصالات",
      "نسخ متماثل وتجزئة ومفتاح تجزئة وتوسع",
      "أمن RBAC وTLS ونسخ PITR ومراقبة وAtlas وبحث",
      "مشهد NoSQL واختيار قاعدة ومشروع متجر بروبريك 100 وشهادة",
    ],
    roadmapEn: [
      "NoSQL, installation, first document, BSON types, identity",
      "CRUD, query operators, sorting, pagination, update, delete",
      "Embed/reference modeling, schema validation, design patterns",
      "Indexes, explain, aggregation, joins, reports",
      "Transactions, Node and Python drivers, connection pooling",
      "Replica sets, sharding, shard keys, scaling",
      "RBAC/TLS security, PITR backup, monitoring, Atlas, search",
      "NoSQL landscape, database choice, store capstone rubric 100, certificate",
    ],
    lessons: [
      ...mongodbUnit1Lessons,
      ...mongodbUnit2Lessons,
      ...mongodbUnit3Lessons,
    ],
  },
  {
    slug: "data-analysis",
    code: "DA",
    playgroundMode: "python",
    languageLabel: "Python / pandas / SQL",
    titleAr:
      "تحليل البيانات (Data Analysis): من سؤال العمل (Business Question) إلى قرار موثوق (Trusted Decision)",
    titleEn: "Data Analysis: From Business Question to Trusted Decision",
    descriptionAr:
      "مسار جامعي عملي في تحليل البيانات أول كورسات عائلة تحليل وهندسة البيانات بعد أساسيات SQL وPython، على متجر إلكتروني واحد يرافقك طوال الكورس: عقلية تحليل وموجز قرار ومؤشرات KPI، أنواع بيانات وحبة وجودة وبيانات مرتبة، جداول إلكترونية وExcel وGoogle Sheets بمحاور، Python وpandas اختيارًا وتصفية وتجميعًا، SQL تحليلي بـCTE ودوال نافذة، دفاتر Jupyter قابلة لإعادة الإنتاج، ثم تنظيف مفقود وتكرار وشاذ ونصوص وتواريخ وفئات، دمج وإعادة تشكيل، تحليل استكشافي وإحصاء وصفي وتوزيعات وارتباط وتصور صادق بـmatplotlib، وصولًا إلى تقسيم RFM وأفواج احتفاظ وقمع شراء، سلاسل زمنية وموسمية ونمو سنوي، تجارب A/B بفترة ثقة وحراسة، انحدار وتنبؤ بتقييم اختبار وكشف تسرب، لوحات مؤشرات وتقارير آلية بفحوص جودة، سرد قصص وأخلاقيات وخصوصية، ومشروع ختامي تحليل مبيعات متجر كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A practical university-level data analysis track, first in the data analysis and engineering family after SQL and Python fundamentals, on one online store accompanying you throughout: analysis mindset, decision briefs, and KPIs; data types, grain, quality, and tidy data; Excel and Google Sheets spreadsheets with pivots; Python and pandas selection, filtering, and grouping; analytical SQL with CTEs and window functions; reproducible Jupyter notebooks; then cleaning missing values, duplicates, outliers, text, dates, and categories; merging and reshaping; exploratory analysis, descriptive statistics, distributions, correlation, and honest matplotlib visualization; through RFM segmentation, retention cohorts, and purchase funnels; time series, seasonality, and year-over-year growth; A/B experiments with confidence intervals and guardrails; regression and forecasting with test evaluation and leakage detection; KPI dashboards and automated reports with quality checks; storytelling, ethics, and privacy; and a complete store-sales capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "عقلية تحليل وموجز قرار ومؤشرات KPI وأنواع وحبة وجودة",
      "جداول إلكترونية ومحاور وPython وpandas وSQL تحليلي",
      "دفاتر Jupyter قابلة لإعادة الإنتاج وGit وبيئة مثبتة",
      "تنظيف مفقود وشاذ ونصوص وتواريخ ودمج وإعادة تشكيل",
      "استكشاف وإحصاء وتوزيعات وارتباط وتصور صادق",
      "تقسيم RFM وأفواج وقمع وسلاسل زمنية وموسمية",
      "تجارب A/B وانحدار وتنبؤ ولوحات وتقارير آلية",
      "سرد قصص وأخلاقيات وخصوصية ومشروع ختامي بروبرك 100",
    ],
    roadmapEn: [
      "Analysis mindset, decision briefs, KPIs, types, grain, quality",
      "Spreadsheets and pivots, Python and pandas, analytical SQL",
      "Reproducible Jupyter notebooks, Git, pinned environment",
      "Cleaning missing, outliers, text, dates; merging and reshaping",
      "Exploration, statistics, distributions, correlation, honest visuals",
      "RFM segmentation, cohorts, funnels, time series, seasonality",
      "A/B experiments, regression, forecasting, dashboards, automation",
      "Storytelling, ethics, privacy, capstone with 100-point rubric",
    ],
    lessons: [
      ...dataAnalysisUnit1Lessons,
      ...dataAnalysisUnit2Lessons,
      ...dataAnalysisUnit3Lessons,
    ],
  },
  {
    slug: "excel-data-analysis",
    code: "Excel",
    playgroundMode: "readonly",
    languageLabel: "Microsoft Excel / Power Query / DAX",
    titleAr:
      "تحليل البيانات بـExcel (Excel for Data Analysis): من أول خلية (First Cell) إلى لوحة أعمال (Business Dashboard)",
    titleEn:
      "Excel for Data Analysis: From Your First Cell to a Business Dashboard",
    descriptionAr:
      "كورس من الصفر تمامًا في عائلة تحليل وهندسة البيانات، موجة البيانات الأولى: ما الجدول الإلكتروني واختيار الأداة بصدق بين Excel المدفوع وExcel للويب وLibreOffice Calc وGoogle Sheets المجانيين وحدود Power Query وPower Pivot وDAX فيها، واجهة وخلايا ومراجع نسبية ومطلقة، صيغ حسابية وتجميعية SUMIFS ومنطقية IF وIFS ونصوص وتواريخ، بحث XLOOKUP وINDEX/MATCH وVLOOKUP ومقارنتها، تنسيق شرطي وتحقق بيانات وحماية، جداول Excel بمراجع مهيكلة وفرز وفلترة وSUBTOTAL، جداول محورية PivotTables وPivotCharts ومقطّعات Slicers وخطوط زمنية، رسوم بيانية باختيار السؤال ومحاور صادقة، ثم Power Query استيرادًا وتنظيفًا قابلًا للتكرار ودمج إلحاق وضم بأنواع ربط، Power Pivot ونمذجة علاقات وقائع وأبعاد ومدخل DAX بقياسات وCALCULATE، لوحات KPI تفاعلية بسرد قرار، أتمتة ماكرو وVBA بحدود أمن صادقة وبدائل Office Scripts، ومشروع ختامي لوحة أعمال كاملة من ملفات خام إلى توصية بسلّم تقييم 100 نقطة، بمحاكاة تفاعلية للدرس الأول والمحاور وPower Query وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A true zero-beginner course in the data analysis and engineering family, first data wave: what a spreadsheet is and honestly choosing between paid Excel, Excel for the web, and free LibreOffice Calc and Google Sheets with their Power Query, Power Pivot, and DAX limits; interface, cells, relative and absolute references; arithmetic and SUMIFS aggregation, IF/IFS logic, text and date functions; XLOOKUP, INDEX/MATCH, and VLOOKUP compared; conditional formatting, data validation, and protection; Excel Tables with structured references, sorting, filtering, and SUBTOTAL; PivotTables, PivotCharts, slicers, and timelines; charts chosen by question with honest axes; then Power Query repeatable import and cleaning, append and merge joins, Power Pivot relationship modelling of facts and dimensions, a DAX intro with measures and CALCULATE, interactive KPI dashboards with decision narrative, macro/VBA automation with honest security limits and Office Scripts alternatives, and a complete business-dashboard capstone from raw files to recommendation with a 100-point rubric, interactive simulations for the first lesson, pivots, and Power Query, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى متوسط",
    levelEn: "Zero beginner to intermediate",
    roadmapAr: [
      "من الصفر: أداة وواجهة وخلايا ومراجع نسبية ومطلقة",
      "صيغ حسابية ومنطقية ونصوص وتواريخ وبحث XLOOKUP",
      "تنسيق شرطي وتحقق وجداول Excel وفرز وفلترة",
      "PivotTables وPivotCharts ومقطّعات ورسوم صادقة",
      "Power Query استيراد وتنظيف ودمج إلحاق وضم",
      "Power Pivot علاقات وDAX قياسات وCALCULATE",
      "لوحات KPI تفاعلية وأتمتة ماكرو بحدود أمن",
      "مشروع لوحة أعمال ختامي بسلّم 100 وشهادة",
    ],
    roadmapEn: [
      "From zero: tool choice, interface, cells, relative/absolute references",
      "Arithmetic, logic, text, date formulas and XLOOKUP",
      "Conditional formatting, validation, Excel Tables, sort and filter",
      "PivotTables, PivotCharts, slicers, and honest charts",
      "Power Query import, cleaning, append and merge",
      "Power Pivot relationships and DAX measures with CALCULATE",
      "Interactive KPI dashboards and macro automation with security limits",
      "Business dashboard capstone with 100-point rubric and certificate",
    ],
    lessons: [...excelUnit1Lessons, ...excelUnit2Lessons, ...excelUnit3Lessons],
  },
  {
    slug: "data-visualization",
    code: "Viz",
    playgroundMode: "readonly",
    languageLabel: "Python / Matplotlib / Pandas / Plotly / Streamlit",
    titleAr:
      "تصور البيانات (Data Visualization): من أول رسم بياني (First Chart) إلى لوحات قرار (Decision Dashboards) وقصة بيانات (Data Story)",
    titleEn:
      "Data Visualization: From Your First Chart to Decision Dashboards and a Data Story",
    descriptionAr:
      "كورس من الصفر تمامًا في مجال تحليل وهندسة البيانات: ما البيانات والرسم البياني، تثبيت Python وMatplotlib وPandas، أول رسم أعمدة وحفظه، أنواع البيانات والجدول المنظم وقراءة CSV، تنظيف وتجميع groupby، تشريح الرسم واختياره بالسؤال، اللون وإمكانية الوصول، ومشروع تقرير مصغر، ثم أنواع الرسوم مرتبة: أعمدة مجمعة ومكدسة وخط صفر، خطوط وسلاسل زمنية وفجوات وتنعيم، نقاط مبعثرة وارتباط لا سببية، توزيع بمدرج وصندوق ومتوسط ووسيط، جزء من كل ودائرة وبدائلها، خرائط ملونة ومعدل لكل فرد، خرائط حرارية ولوحات صغيرة وإعادة صنع رسم سيئ، وصولًا إلى سرد قصة بعنوان نتيجة، رسوم تفاعلية Plotly، لوحات Streamlit بمؤشرات وفلاتر، تصميم وأداء وتخزين مؤقت وعربي RTL ونشر آمن، أخلاقيات رسوم مضللة وخصوصية وانتقاء، سير عمل مهني قابل لإعادة إنتاج وقاموس بيانات ومعرض أعمال، ومشروع ختامي قصة ولوحة قرار بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A true zero-beginner course in data analysis and engineering: what data and charts are; installing Python, Matplotlib, and Pandas; your first saved bar chart; data types, tidy data, and CSV reading; cleaning and groupby aggregation; chart anatomy and choosing by question; color and accessibility; a mini report project; then chart types in order—grouped/stacked bars and zero baseline, lines and time series with gaps and smoothing, scatter and correlation-not-causation, distribution with histogram, box, mean and median, part-to-whole pies and alternatives, choropleth maps with per-person rates, heatmaps, small multiples, and remaking bad charts—through storytelling with result titles, interactive Plotly charts, Streamlit dashboards with KPIs and filters, design, performance, caching, Arabic RTL and safe publishing, ethics of misleading charts, privacy and cherry-picking, reproducible professional workflow with data dictionary and portfolio, and a capstone data story and decision dashboard with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى متوسط",
    levelEn: "Zero beginner to intermediate",
    roadmapAr: [
      "ما البيانات والرسم وتثبيت الأدوات وأول رسم محفوظ",
      "أنواع بيانات وCSV وتنظيف وتجميع وتشريح ولون وإتاحة",
      "أعمدة وخطوط زمنية ونقاط مبعثرة وارتباط",
      "توزيع وجزء من كل وخرائط وخرائط حرارية ولوحات صغيرة",
      "سرد قصة بعنوان نتيجة وتنظيف بصري",
      "رسوم تفاعلية Plotly ولوحات Streamlit بمؤشرات وفلاتر",
      "تصميم وأداء وعربي RTL وأخلاقيات وخصوصية",
      "سير عمل مهني ومشروع ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "What data/charts are, tool install, first saved chart",
      "Data types, CSV, cleaning, aggregation, anatomy, color, accessibility",
      "Bars, time lines, scatter, and correlation",
      "Distribution, part-to-whole, maps, heatmaps, small multiples",
      "Storytelling with result titles and decluttering",
      "Interactive Plotly charts and Streamlit KPI/filter dashboards",
      "Design, performance, Arabic RTL, ethics, and privacy",
      "Professional workflow and capstone rubric 100 with certificate",
    ],
    lessons: [
      ...dataVisualizationUnit1Lessons,
      ...dataVisualizationUnit2Lessons,
      ...dataVisualizationUnit3Lessons,
    ],
  },
  {
    slug: "power-bi",
    code: "Power BI",
    playgroundMode: "readonly",
    languageLabel: "Power BI / DAX / Power Query",
    titleAr:
      "تحليل البيانات وذكاء الأعمال بـPower BI (Power BI for Data Analysis and Business Intelligence): من أول جدول مبيعات إلى لوحة تنفيذية مؤمنة",
    titleEn:
      "Power BI for Data Analysis and Business Intelligence: From Your First Sales Table to a Secured Executive Dashboard",
    descriptionAr:
      "مسار عملي كامل في Power BI ضمن عائلة تحليل وهندسة البيانات بعد تحليل البيانات وتصورها، على جدول مبيعات صغير من 6 صفوف تتحقق من كل رقم فيه بيدك (إجمالي 300 وشمال 210 وجنوب 90): ما Power BI ومكوناته وصدق متطلبات Windows وحساب العمل والتراخيص وبدائل Tableau وLooker Studio، تثبيت Desktop وأول تقرير، اتصال مصادر واستيراد وDirectQuery، Power Query تنظيفًا ودمجًا وإلحاقًا ومحورًا ومعاملات وطي استعلام، نمذجة نجمية وحقائق وأبعاد وحبة وبناء نموذج عملي بقبول حرفي، علاقات واتجاه فلترة وجدول تواريخ وتسلسلات، DAX أعمدة مقابل مقاييس وسياقا صف وفلترة وCALCULATE ودوال تجميع وعلاقات وذكاء وقت YTD وMTD ونمو سنوي، DAX متقدم متغيرات ومكرّرات وترتيب وأعلى N وتراكمي ومتوسط متحرك، اختيار تصورات وتنسيق وسمات وإمكانية وصول وعربي RTL، تقارير تفاعلية Drill-through وBookmarks وTooltips ولوحات تنفيذية KPI، أمن صفوف ثابت وديناميكي بـUSERPRINCIPALNAME، خدمة نشر ومساحات عمل وتطبيقات وتحديث مجدول وبوابة بيانات، تحسين أداء نموذج وتقارير وDAX وحوكمة، ومشروع لوحة تنفيذية ختامي بسلّم تقييم 100 نقطة وبوابات وحدات 60% وشهادة. فيديو مقدمة الكورس مطلوب قبل فيديوهات الدروس.",
    descriptionEn:
      "A complete practical Power BI track in the data analysis and engineering family after data analysis and visualization, on a tiny 6-row sales table where you verify every number by hand (total 300, North 210, South 90): what Power BI and its components are with honest Windows, work-account, and licensing requirements and Tableau/Looker Studio alternatives; Desktop installation and first report; connecting sources with Import and DirectQuery; Power Query cleaning, merge, append, pivot, parameters, and query folding; star modeling with facts, dimensions, grain, and a hands-on model build with literal acceptance; relationships, cross-filter direction, date table, and hierarchies; DAX calculated columns versus measures, row and filter context, CALCULATE, aggregation and relationship functions, and time intelligence YTD, MTD, and YoY growth; advanced DAX variables, iterators, ranking, TopN, cumulative and moving average; visual selection, formatting, themes, accessibility, and Arabic RTL; interactive reports with drill-through, bookmarks, tooltips, and executive KPI dashboards; static and dynamic row-level security with USERPRINCIPALNAME; service publishing, workspaces, apps, scheduled refresh, and data gateway; model, report, and DAX performance optimization and governance; and an executive dashboard capstone with a 100-point rubric, 60% unit gates, and a certificate. A course intro video is required before lesson videos.",
    levelAr: "مبتدئ إلى متقدم · Windows مطلوب لـDesktop",
    levelEn: "Beginner to advanced · Windows required for Desktop",
    roadmapAr: [
      "ما Power BI ومكوناته وتراخيصه وبدائله وتثبيت Desktop وأول تقرير",
      "اتصال مصادر وPower Query تنظيفًا ودمجًا ونمذجة نجمية بقبول حرفي",
      "علاقات وجدول تواريخ وDAX سياقات وCALCULATE وذكاء وقت",
      "DAX متقدم متغيرات وترتيب وتراكمي ومتوسط متحرك",
      "تصورات وتنسيق ووصول وتقارير تفاعلية ولوحات KPI",
      "أمن صفوف ثابت وديناميكي وخدمة ونشر وتحديث وبوابة",
      "أداء نموذج وتقارير وDAX وحوكمة مالك ومراجعة",
      "مشروع لوحة تنفيذية بسلّم 100 وبوابات 60% وشهادة",
    ],
    roadmapEn: [
      "What Power BI is, components, licensing, alternatives, Desktop install, first report",
      "Connecting sources, Power Query cleaning/merge, star modeling with literal acceptance",
      "Relationships, date table, DAX contexts, CALCULATE, time intelligence",
      "Advanced DAX variables, ranking, cumulative, moving average",
      "Visuals, formatting, accessibility, interactive reports, KPI dashboards",
      "Static/dynamic RLS, service publishing, refresh, gateway",
      "Model, report, and DAX performance and owner/review governance",
      "Executive dashboard capstone, rubric 100, 60% gates, certificate",
    ],
    lessons: [
      ...powerBiUnit1Lessons,
      ...powerBiUnit2Lessons,
      ...powerBiUnit3Lessons,
      ...powerBiUnit4Lessons,
    ],
  },
  {
    slug: "tableau",
    code: "Tableau",
    playgroundMode: "readonly",
    languageLabel: "Tableau Desktop / Public / Cloud",
    titleAr:
      "تصور البيانات ولوحات المؤشرات بـTableau (Tableau for Data Visualization and Dashboards): من أول رسم إلى لوحة قرار منشورة بأمان",
    titleEn:
      "Tableau for Data Visualization and Dashboards: From First Chart to a Safely Published Decision Dashboard",
    descriptionAr:
      "كورس عملي من الصفر في عائلة تحليل وهندسة البيانات بعد تحليل البيانات وتصور البيانات، على بيانات متجر واحدة ترافقك طوال الكورس وبأداة Tableau الحقيقية خطوة بخطوة: ما Tableau وإصداراته بصدق كلفة وخصوصية (Public مجاني علني، Desktop وCloud/Server مدفوعان، وبدائل مجانية)، اتصال ملفات وقواعد وتنظيف Data Interpreter وPivot، علاقات وJoins وBlends وUnions بلا تضخيم أرقام، مستخلصات Hyper مقابل اتصال حي وتحديث مجدول، أبعاد ومقاييس ومنفصل ومتصل، رسوم أساسية واختيارها بسؤال العمل، فلاتر وترتيب تنفيذها وسياق Top N، ثم حقول محسوبة ومنطق ونص وتاريخ وتجميع، حسابات جدولية تراكمية وترتيب ونسبة، تعبيرات LOD بـFIXED وINCLUDE وEXCLUDE، معاملات ماذا لو ومجموعات ديناميكية وشرائح مركبة، خرائط بمعدلات عادلة ورسوم متقدمة حرارية ورصاصة وصندوق، وصولًا إلى تصميم لوحات مؤشرات وتفاعلات نقر وقصص سردية، نشر وصلاحيات وأمن صفوف واشتراكات وتنبيهات، تحسين أداء بقياس مسجل، مقارنة Power BI وTableau واختيار أداة بمعايير موزونة وتجربة إثبات، ومشروع ختامي لوحة تفاعلية كاملة بسلم تقييم 100 نقطة ومعرض أعمال، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة. فيديو مقدمة الكورس مطلوب قبل دروسه وفق خطة إنتاج الفيديو.",
    descriptionEn:
      "A practical from-zero course in the data analysis and engineering family after Data Analysis and Data Visualization, on one store dataset accompanying you throughout, using the real Tableau tool step by step: what Tableau and its editions are with honest cost and privacy (Public free and public, Desktop and Cloud/Server paid, plus free alternatives); connecting files and databases with Data Interpreter and pivot cleanup; relationships, joins, blends, and unions without inflating numbers; Hyper extracts vs live connections and scheduled refresh; dimensions, measures, discrete and continuous; basic charts chosen by business question; filters and their order of operations with Top N context; then calculated fields with logic, string, date, and aggregation, table calculations for running totals, rank, and share, LOD expressions with FIXED, INCLUDE, and EXCLUDE, what-if parameters and dynamic sets with compound segments, fair-rate maps and advanced heatmap, bullet, and box charts, through dashboard design, click actions, and narrative stories, publishing with permissions, row security, subscriptions, and alerts, measured performance optimization, Power BI vs Tableau comparison and weighted tool choice with a proof trial, and a complete interactive dashboard capstone with a 100-point rubric and portfolio, with an interactive simulation in every lesson, 60% unit gates, and a certificate. A course intro video is required before its lessons per the video production plan.",
    levelAr: "من الصفر إلى متوسط · بعد تحليل البيانات وتصور البيانات",
    levelEn:
      "Zero beginner to intermediate · after Data Analysis and Data Visualization",
    roadmapAr: [
      "ما Tableau وإصداراته واتصال وتنظيف وعلاقات ومستخلصات",
      "أبعاد ومقاييس ورسوم أساسية وفلاتر بترتيب تنفيذها",
      "حقول محسوبة ومنطق ونص وتاريخ وتجميع بلا أخطاء نسب",
      "حسابات جدولية وLOD ومعاملات ماذا لو ومجموعات ديناميكية",
      "خرائط عادلة ورسوم متقدمة حرارية ورصاصة وصندوق",
      "لوحات مؤشرات وتفاعلات نقر وقصص سردية لقرار",
      "نشر وصلاحيات وأمن صفوف وأداء مقاس ومقارنة Power BI",
      "مشروع لوحة تفاعلية ختامي بسلم 100 ومعرض أعمال وشهادة",
    ],
    roadmapEn: [
      "What Tableau is, editions, connection, cleanup, relationships, extracts",
      "Dimensions, measures, basic charts, filters in execution order",
      "Calculated fields: logic, string, date, aggregation without ratio errors",
      "Table calculations, LOD, what-if parameters, dynamic sets",
      "Fair maps and advanced heatmap, bullet, and box charts",
      "Dashboards, click actions, and narrative stories for decisions",
      "Publishing, permissions, row security, measured performance, Power BI comparison",
      "Interactive dashboard capstone, 100-point rubric, portfolio, certificate",
    ],
    lessons: [
      ...tableauUnit1Lessons,
      ...tableauUnit2Lessons,
      ...tableauUnit3Lessons,
    ],
  },
  {
    slug: "machine-learning",
    code: "ML",
    playgroundMode: "python",
    languageLabel: "Machine Learning / Python & scikit-learn",
    titleAr: "تعلم الآلة (Machine Learning): من أول نموذج إلى نظام منشور مراقب",
    titleEn:
      "Machine Learning: From First Model to a Deployed, Monitored System",
    descriptionAr:
      "مسار جامعي في تعلم الآلة ضمن عائلة الذكاء الاصطناعي وتعلم الآلة، يبني على Python وSQL وتحليل البيانات ويمهد للتعلم العميق وMLOps، على مشروعي تسرّب عملاء ومبيعات متجر بـPython وpandas وscikit-learn: صياغة مشكلة وخط أساس، بيانات وميزات وتسرب، تقسيم وتحقق متقاطع، انحدار خطي ولوجستي باحتمالات وعتبات تكلفة، أشجار وغابات وkNN وSVM ونايف بايز، ثم هندسة ميزات وترميز وقياس، تقييم مصفوفة ارتباك ودقة واستدعاء وROC وPR، فرط تخصيص وتنظيم وتحيز وتباين، ضبط معاملات فائقة وخطوط أنابيب وتحقق متداخل، تجميع K-Means وDBSCAN وشرائح، خفض أبعاد PCA، تعزيز متدرج وXGBoost وLightGBM، وصولًا إلى بيانات غير متوازنة وسلاسل زمنية وأنظمة توصية وتصنيف نصوص TF-IDF وتفسير وعدالة وخصوصية ونشر ومراقبة انحراف وإعادة تدريب، ومشروع ختامي نظام كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level machine learning track in the AI and machine learning family, building on Python, SQL, and data analysis and paving the way for deep learning and MLOps, on customer-churn and store-sales projects with Python, pandas, and scikit-learn: problem framing and baselines, data, features, and leakage, splitting and cross-validation, linear and logistic regression with probabilities and cost thresholds, trees, forests, kNN, SVM, and Naive Bayes, then feature engineering, encoding, and scaling, confusion-matrix, precision, recall, ROC, and PR evaluation, overfitting, regularization, and bias-variance, hyperparameter tuning, pipelines, and nested CV, K-Means and DBSCAN clustering and segmentation, PCA dimensionality reduction, gradient boosting with XGBoost and LightGBM, through imbalanced data, time series, recommender systems, TF-IDF text classification, interpretability, fairness, and privacy, deployment, drift monitoring, and retraining, and a complete-system capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "صياغة مشكلة وبيانات وتسرب وتقسيم وتحقق متقاطع",
      "انحدار خطي ولوجستي وأشجار وغابات وkNN وSVM ونايف بايز",
      "هندسة ميزات وتقييم ROC/PR وتنظيم وضبط معاملات",
      "تجميع شرائح وPCA وتعزيز متدرج XGBoost وLightGBM",
      "عدم توازن وسلاسل زمنية وتوصية ونصوص TF-IDF",
      "تفسير وعدالة وخصوصية ونشر ومراقبة انحراف",
      "مشروع ختامي نظام كامل بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Problem framing, data, leakage, splitting, cross-validation",
      "Linear/logistic regression, trees, forests, kNN, SVM, Naive Bayes",
      "Feature engineering, ROC/PR evaluation, regularization, tuning",
      "Segment clustering, PCA, gradient boosting XGBoost/LightGBM",
      "Imbalance, time series, recommendation, TF-IDF text",
      "Interpretability, fairness, privacy, deployment, drift monitoring",
      "Complete-system capstone with 100-point rubric and certificate",
    ],
    lessons: [...mlUnit1Lessons, ...mlUnit2Lessons, ...mlUnit3Lessons],
  },
  {
    slug: "deep-learning",
    code: "DL",
    playgroundMode: "python",
    languageLabel: "Deep Learning / PyTorch",
    titleAr:
      "التعلم العميق (Deep Learning): من العصبون والمحول إلى نموذج منشور مراقب",
    titleEn:
      "Deep Learning: From Neurons and Transformers to a Monitored Deployed Model",
    descriptionAr:
      "مسار جامعي متخصص في التعلم العميق ضمن مجال الذكاء الاصطناعي وتعلم الآلة، 24 درسًا في ثلاث وحدات: نموذج ذهني وتمثيلات متعلمة، موترات PyTorch وتفاضل تلقائي، عصبونات وMLP وتنشيط، دوال خسارة، انتشار عكسي وانحدار تدرجي، محسّنات وجداول معدل تعلم، تنظيم وفرط ملاءمة، حلقة تدريب كاملة، ثم شبكات التفافية ونقل تعلم رؤية، تضمينات وشبكات متكررة LSTM وGRU، انتباه ومحولات وتدريب مسبق وضبط دقيق وLoRA، مرمزات VAE ونماذج GAN وانتشار توليدية، وصولًا إلى استقرار تدريب وضبط فرط معلمات وحوسبة GPU ودقة مختلطة وتدريب موزع وضغط وتكميم وتقطير ونشر ONNX ومراقبة انحراف وقابلية تفسير ومتانة وعدالة ومنهجية مشروع، ومشروع ختامي خط كامل من بيانات إلى نشر مراقب بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized deep learning track in the AI and machine learning domain: 24 lessons in three units—a mental model and learned representations; PyTorch tensors and autograd; neurons, MLP, and activations; loss functions; backpropagation and gradient descent; optimizers and learning-rate schedules; regularization and overfitting; a complete training loop; then convolutional networks and vision transfer learning; embeddings and LSTM/GRU recurrent networks; attention, transformers, pretraining, fine-tuning, and LoRA; VAE autoencoders and GAN/diffusion generative models; through training stability, hyperparameter tuning, GPU computing, mixed precision, distributed training, compression, quantization, distillation, ONNX deployment, drift monitoring, interpretability, robustness, fairness, and project methodology; and a capstone complete pipeline from data to monitored deployment with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "نموذج ذهني وموترات PyTorch وعصبونات وتنشيط وخسائر",
      "انتشار عكسي ومحسّنات وتنظيم وحلقة تدريب كاملة",
      "شبكات التفافية ونقل تعلم رؤية وتضمينات ومتكررة LSTM وGRU",
      "انتباه ومحولات وتدريب مسبق وضبط دقيق وLoRA",
      "مرمزات VAE ونماذج GAN وانتشار توليدية",
      "استقرار وضبط تجارب وGPU ودقة مختلطة وتدريب موزع",
      "ضغط وتكميم وتقطير ونشر ONNX ومراقبة انحراف",
      "تفسير ومتانة وعدالة ومنهجية مشروع وختامي بروبرك 100",
    ],
    roadmapEn: [
      "Mental model, PyTorch tensors, neurons, activations, and losses",
      "Backpropagation, optimizers, regularization, and a complete training loop",
      "Convolutional networks, vision transfer, embeddings, and LSTM/GRU recurrence",
      "Attention, transformers, pretraining, fine-tuning, and LoRA",
      "VAE autoencoders and GAN/diffusion generative models",
      "Stability, experiment tuning, GPU, mixed precision, and distributed training",
      "Compression, quantization, distillation, ONNX deployment, and drift monitoring",
      "Interpretability, robustness, fairness, project methodology, and 100-point capstone",
    ],
    lessons: [
      ...deepLearningUnit1Lessons,
      ...deepLearningUnit2Lessons,
      ...deepLearningUnit3Lessons,
    ],
  },
  {
    slug: "generative-ai",
    code: "GenAI",
    playgroundMode: "readonly",
    languageLabel: "Generative AI / Python",
    titleAr:
      "الذكاء الاصطناعي التوليدي (Generative AI): من التنبؤ بالرمز التالي (Next-Token Prediction) إلى منتج عربي إنتاجي موثوق",
    titleEn:
      "Generative AI: From Next-Token Prediction to a Trustworthy Production Arabic Product",
    descriptionAr:
      "مسار جامعي متخصص في الذكاء الاصطناعي التوليدي ضمن مجال الذكاء الاصطناعي وتعلم الآلة، بمتطلبات سابقة Python أساسية ويفيد تعلم الآلة والتعلم العميق: نموذج ذهني وهلوسة وحدود ثقة، رموز ونافذة سياق وضريبة العربية الرمزية، محولات وانتباه ذاتي وقناع سببي ومخزن قيم، تدريب مسبق ومواءمة SFT وRLHF وDPO، عينة وحرارة وTop-p وبذرة، هندسة مطالبات مواصفة وأمثلة قليلة ومحددات، مخرجات منظمة بمخطط JSON واستدعاء أدوات بصلاحيات، ثم واجهات برمجية وبث وموثوقية ومفاتيح خادمية، تضمينات وبحث دلالي عربي، استرجاع معزز بالتوليد RAG باستشهاد ورفض غياب، RAG متقدم هجين وإعادة ترتيب وصياغة، وكلاء وتخطيط وموافقة بشرية، وكلاء متعددون وتنسيق، ضبط دقيق وLoRA ببيانات نظيفة ومحتجَب، وصولًا إلى تقييم مجموعة ذهبية وحكم نموذجي معاير، أمان وحواجز وحقن مطالبات مباشر وغير مباشر، وسائط متعددة صورة وصوت ورؤية وحقوق، كلفة وزمن وتوجيه نماذج وتخزين مؤقت، نشر ونماذج مفتوحة وتكميم وخدمة آمنة، ذكاء مسؤول وحوكمة وعدالة لهجات عربية، ومشروع ختامي منتج عربي إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized Generative AI track in the AI and machine learning family, with basic Python as prerequisite and machine learning and deep learning as useful background: mental model, hallucination, and trust limits; tokens, context window, and the Arabic token tax; transformers, self-attention, causal mask, and KV cache; pretraining and alignment with SFT, RLHF, and DPO; sampling, temperature, top-p, and seed; specification prompt engineering, few-shot examples, and delimiters; structured output with JSON Schema and permissioned tool calling; then APIs, streaming, reliability, and server-side keys; embeddings and Arabic semantic search; retrieval-augmented generation with citations and absence refusal; advanced hybrid RAG, reranking, and rewriting; agents, planning, and human approval; multi-agent orchestration; fine-tuning and LoRA with clean data and held-out sets; through golden-set evaluation and calibrated LLM-as-judge, safety guardrails and direct and indirect prompt injection, multimodal image, audio, vision, and rights, cost, latency, model routing, and caching, deployment, open models, quantization, and secure serving, responsible AI governance and Arabic dialect fairness, and a production Arabic capstone product with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "نموذج ذهني ورموز ومحولات وتدريب ومواءمة",
      "عينة وحرارة ومطالبات مواصفة ومخرجات منظمة وأدوات",
      "واجهات وبث وتضمينات وبحث دلالي عربي",
      "RAG مستند باستشهاد وهجين وإعادة ترتيب وصياغة",
      "وكلاء وتخطيط وتنسيق متعدد وضبط دقيق LoRA",
      "تقييم ذهبي وحكم معاير وأمان وحقن مطالبات",
      "وسائط وكلفة وتوجيه ونشر مفتوح وحوكمة عربية",
      "مشروع ختامي منتج عربي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Mental model, tokens, transformers, training, alignment",
      "Sampling, temperature, specification prompts, structured output, tools",
      "APIs, streaming, embeddings, Arabic semantic search",
      "Cited grounded RAG, hybrid search, reranking, rewriting",
      "Agents, planning, multi-agent orchestration, LoRA fine-tuning",
      "Golden evaluation, calibrated judge, safety, prompt injection",
      "Multimodal, cost, routing, open deployment, Arabic governance",
      "Arabic product capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...generativeAiUnit1Lessons,
      ...generativeAiUnit2Lessons,
      ...generativeAiUnit3Lessons,
    ],
  },
  {
    slug: "natural-language-processing",
    code: "NLP",
    playgroundMode: "readonly",
    languageLabel: "Python / NLP",
    titleAr:
      "معالجة اللغة الطبيعية (Natural Language Processing): من أول نص إلى نظام فرز رسائل ذكي مسؤول",
    titleEn:
      "Natural Language Processing: From Your First Text to a Responsible Smart Inbox System",
    descriptionAr:
      "مسار من الصفر تمامًا في عائلة الذكاء الاصطناعي وتعلم الآلة، بكلمات بسيطة قبل المصطلحات: ما اللغة وما النص ولماذا يرى الحاسوب رموزًا لا معاني، إعداد Python والأدوات بلطف، أول معالجة نص بمتغيرات ودوال، تنظيف وتطبيع عربي وإنجليزي بهمزات وتشكيل وترقيم، تقطيع كلمات ولواصق وأجزاء كلمات، عدّ كلمات وكلمات وقف ومفردات مرقمة، حقيبة كلمات ومتجهات ومصفوفة نصوص، ثم TF-IDF وتشابه جيب التمام وبحث، أزواج كلمات ونماذج لغة وتنبؤ بالتالي، تصنيف نص ببايز الساذج وتقسيم تدريب واختبار، تضمينات كلمات ومعنى وبحث دلالي، شبكات عصبية وذاكرة متكررة ونسيان، آلية انتباه باستعلام ومفتاح وقيمة، محولات BERT وGPT وتدريب مسبق وضبط دقيق، وصولًا إلى نماذج جاهزة وخط أنابيب Hugging Face، مهام مشاعر وكيانات ووسم نحوي، ترجمة وتلخيص وأسئلة وبحث معزز بالتوليد RAG، تقييم بمصفوفة ارتباك وضبط واستدعاء وF1 وخط أساس، تحيز وأخلاقيات وخصوصية وسلامة وإشراف بشري، نظام إنتاج بمراقبة انحراف ونشر تدريجي وتراجع، ومشروع ختامي مساعد فرز رسائل دعم عربي وإنجليزي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة، وكل مثال Python سهل أولًا يشرح سطرًا سطرًا بمخرجات حرفية.",
    descriptionEn:
      "An absolute-zero track in the AI and machine learning family, in plain words before terminology: what language and text are and why computers see symbols not meanings, gentle Python and tools setup, first text processing with variables and functions, Arabic and English cleaning and normalization with hamza, diacritics, and punctuation, tokenization of words, clitics, and subwords, word counting, stopwords, and numbered vocabulary, bag of words, vectors, and document matrix, then TF-IDF, cosine similarity, and search, word pairs, language models, and next-word prediction, text classification with Naive Bayes and train/test splitting, word embeddings, meaning, and semantic search, neural networks, recurrent memory, and forgetting, the attention mechanism with query, key, and value, BERT and GPT transformers, pretraining, and fine-tuning, through ready models and the Hugging Face pipeline, sentiment, entity, and part-of-speech tasks, translation, summarization, questions, and retrieval-augmented generation (RAG), evaluation with confusion matrix, precision, recall, F1, and baselines, bias, ethics, privacy, safety, and human oversight, a production system with drift monitoring, gradual deployment, and rollback, and a capstone Arabic and English support inbox triage assistant with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate, with every Python example easy first, explained line by line with literal outputs.",
    levelAr: "من الصفر إلى متوسط",
    levelEn: "Zero to intermediate",
    roadmapAr: [
      "لغة ونص وإعداد Python وأول معالجة بلطف",
      "تنظيف وتطبيع وتقطيع وعدّ ومفردات مرقمة",
      "حقيبة كلمات وTF-IDF وبحث بالتشابه",
      "نماذج لغة وتصنيف بايز وتضمينات معنى",
      "شبكات عصبية وانتباه ومحولات BERT وGPT",
      "نماذج جاهزة ومشاعر وكيانات وترجمة وتلخيص وRAG",
      "تقييم وأخلاقيات وخصوصية ونظام إنتاج ومراقبة",
      "مشروع فرز رسائل دعم بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Language, text, Python setup, and gentle first processing",
      "Cleaning, normalization, tokenization, counting, numbered vocabulary",
      "Bag of words, TF-IDF, and similarity search",
      "Language models, Bayes classification, meaning embeddings",
      "Neural networks, attention, BERT and GPT transformers",
      "Ready models, sentiment, entities, translation, summarization, RAG",
      "Evaluation, ethics, privacy, production system, monitoring",
      "Support inbox triage capstone, rubric 100, certificate",
    ],
    lessons: [...nlpUnit1Lessons, ...nlpUnit2Lessons, ...nlpUnit3Lessons],
  },
  {
    slug: "computer-vision",
    code: "CV",
    playgroundMode: "readonly",
    languageLabel: "Computer Vision / Python, OpenCV & PyTorch",
    titleAr:
      "الرؤية الحاسوبية (Computer Vision): من البكسل (Pixel) إلى نظام بصري إنتاجي (Production Vision System)",
    titleEn: "Computer Vision: From Pixel to a Production Vision System",
    descriptionAr:
      "مسار جامعي متخصص في الرؤية الحاسوبية ضمن مجال الذكاء الاصطناعي وتعلم الآلة: نموذج ذهني وخط معالجة، تمثيل صورة وفضاءات ألوان BGR وRGB وHSV، ترشيح والتفاف وحواف، عتبة ومورفولوجيا وتقسيم كلاسيكي، معالم ORB وSIFT ومطابقة وهوموغرافي، هندسة كاميرا ومعايرة، بيانات ووسم ومقاييس بلا تسرب، ثم شبكات التفافية CNN وتدريب وزيادة بيانات ونقل تعلم، معماريات ResNet وEfficientNet وViT، كشف أجسام YOLO وFaster R-CNN وNMS وmAP، تقسيم U-Net وMask R-CNN وDice، نقاط وضعية وOCR عربي، فيديو وتتبع وتدفق بصري، وصولًا إلى عمق ثلاثي وستيريو وسحابة نقاط، نماذج أساسية CLIP وSAM ورؤية-لغة، توليد انتشار وبيانات اصطناعية، تحسين ونشر حافة ONNX وتكميم INT8، تشغيل ومراقبة انحراف وتعلم نشط، أخلاقيات وتحيز ومتانة خصومة وخصوصية، ومشروع ختامي نظام بصري إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized computer vision track in the AI and machine learning domain: mental model and pipeline, image representation and BGR/RGB/HSV color spaces, filtering, convolution and edges, thresholding, morphology and classical segmentation, ORB/SIFT features, matching and homography, camera geometry and calibration, data, labeling and leak-free metrics, then CNNs, training, augmentation and transfer learning, ResNet/EfficientNet/ViT architectures, YOLO and Faster R-CNN detection with NMS and mAP, U-Net and Mask R-CNN segmentation with Dice, pose keypoints and Arabic OCR, video, tracking and optical flow, through 3D depth, stereo and point clouds, CLIP/SAM foundation and vision-language models, diffusion generation and synthetic data, ONNX edge optimization and INT8 quantization, MLOps drift monitoring and active learning, ethics, bias, adversarial robustness and privacy, and a production vision capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "نموذج ذهني وفضاءات ألوان وترشيح وحواف",
      "عتبة ومورفولوجيا ومعالم وهوموغرافي ومعايرة كاميرا",
      "بيانات ووسم ومقاييس بلا تسرب",
      "CNN وتدريب ونقل تعلم ومعماريات حديثة",
      "كشف وتقسيم ووضعية وOCR وفيديو وتتبع",
      "عمق ثلاثي ونماذج أساسية وتوليد اصطناعي",
      "نشر حافة ومراقبة انحراف وأخلاقيات ومتانة",
      "مشروع ختامي نظام إنتاجي بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Mental model, color spaces, filtering, and edges",
      "Thresholding, morphology, features, homography, camera calibration",
      "Data, labeling, and leak-free metrics",
      "CNNs, training, transfer learning, modern architectures",
      "Detection, segmentation, pose, OCR, video, and tracking",
      "3D depth, foundation models, and synthetic generation",
      "Edge deployment, drift monitoring, ethics, and robustness",
      "Production capstone with 100-point rubric and certificate",
    ],
    lessons: [
      ...computerVisionUnit1Lessons,
      ...computerVisionUnit2Lessons,
      ...computerVisionUnit3Lessons,
    ],
  },
  {
    slug: "mlops",
    code: "MLOps",
    playgroundMode: "readonly",
    languageLabel: "Python / MLOps",
    titleAr:
      "MLOps ونشر نماذج تعلم الآلة: من أول نموذج مخدوم (First Served Model) إلى نظام إنتاجي محوكم",
    titleEn:
      "MLOps and Machine Learning Deployment: From Your First Served Model to a Governed Production System",
    descriptionAr:
      "مسار متخصص في MLOps ضمن مجال الذكاء الاصطناعي وتعلم الآلة يبدأ من الصفر: ما النموذج والنشر بلغة بسيطة، أدوات Python وGit وDocker، أول نموذج مخدوم بـscikit-learn وFastAPI، عقود بيانات وتحقق وتسرب، إصدار بيانات DVC ومخزن ميزات، خطوط تدريب قابلة للإعادة، تتبع تجارب MLflow وسجل نماذج بترقية محكومة وعودة، تغليف حاويات وأنماط خدمة فورية ودفعية ومتدفقة وتوسع Kubernetes، CI/CD/CT وبوابات جودة واختبار سلوك وشرائح ونشر ظل وكناري واختبار أ/ب، ثم مراقبة طبقات أربع وانحراف وحلقات تغذية راجعة وإعادة تدريب مجدولة، أمن وخصوصية وسلسلة إمداد، حوكمة وبطاقات نماذج وعدالة، تكلفة وموثوقية ودليل حوادث، ومشروع ختامي نظام إنتاجي كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A specialized MLOps track in the AI and machine learning domain starting from zero: what a model and deployment are in plain words, Python, Git, and Docker tools, a first served model with scikit-learn and FastAPI, data contracts, validation, and leakage, DVC data versioning and feature stores, repeatable training pipelines, MLflow experiment tracking and a governed model registry with rollback, container packaging, online, batch, and streaming serving and Kubernetes scaling, CI/CD/CT with quality gates, behavior and slice testing, shadow, canary, and A/B deployment, then four-layer monitoring, drift and feedback loops, scheduled retraining, security, privacy, and supply chain, governance, model cards, and fairness, cost, reliability, and incident runbooks, and a complete production-system capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ من الصفر إلى متقدم · Python أساسية تشرح عند الحاجة",
    levelEn:
      "Beginner from zero to advanced · basic Python explained as needed",
    roadmapAr: [
      "ما النموذج والنشر وأدوات Python وGit وDocker من الصفر",
      "أول نموذج مخدوم وعقود بيانات وإصدار DVC ومخزن ميزات",
      "خطوط تدريب قابلة للإعادة وتتبع تجارب MLflow",
      "سجل نماذج وحاويات وأنماط خدمة وتوسع Kubernetes",
      "CI/CD/CT واختبار سلوك وشرائح ونشر ظل وكناري وأ/ب",
      "مراقبة وانحراف وحلقات تغذية وإعادة تدريب مجدولة",
      "أمن وخصوصية وحوكمة وبطاقات نماذج وعدالة",
      "تكلفة وموثوقية ومشروع إنتاجي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "What a model and deployment are, Python, Git, Docker tools from zero",
      "First served model, data contracts, DVC versioning, feature store",
      "Repeatable training pipelines and MLflow experiment tracking",
      "Model registry, containers, serving patterns, Kubernetes scaling",
      "CI/CD/CT, behavior and slice testing, shadow, canary, A/B",
      "Monitoring, drift, feedback loops, scheduled retraining",
      "Security, privacy, governance, model cards, fairness",
      "Cost, reliability, production capstone rubric 100, certificate",
    ],
    lessons: [...mlopsUnit1Lessons, ...mlopsUnit2Lessons, ...mlopsUnit3Lessons],
  },
  {
    slug: "cloud-fundamentals",
    code: "Cloud",
    playgroundMode: "readonly",
    languageLabel: "Cloud / AWS, Azure & Google Cloud",
    titleAr:
      "أساسيات الحوسبة السحابية (Cloud Fundamentals): من النماذج والمناطق إلى معمارية إنتاجية آمنة",
    titleEn:
      "Cloud Fundamentals: From Models and Regions to a Secure Production Architecture",
    descriptionAr:
      "مسار جامعي تأسيسي في الحوسبة السحابية يبني مفاهيم تنتقل بين AWS وAzure وGoogle Cloud: خصائص السحابة ومرونتها، نماذج خدمة IaaS وPaaS وSaaS وبلا خادم، نماذج نشر ومناطق ومناطق توفر وحافة، محاكاة افتراضية وحاويات، تخزين كائنات وكتل وملفات وطبقات أرشفة، شبكات VPC وعناوين ومجموعات أمان وموازنات، ثم هوية IAM وأقل امتياز، قواعد مدارة وذاكرة مؤقتة، توسع وتوفر وأهداف SLO، أحداث وقوائم وبوابات API، DevOps وCI/CD وبنية ككود، مراقبة سجلات ومقاييس وتتبع واستجابة حوادث، وصولًا إلى أمن مسؤولية مشتركة وتشفير وأسرار، إدارة كلفة وتسعير وFinOps، نسخ وتعافٍ وهجرة 6R، معمارية جيدة بست ركائز، مختبر عملي آمن بميزانية وحذف كامل، ومشروع ختامي معمارية متجر إنتاجية بروبرك 100 نقطة، بمحاكاة تفاعلية في كل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level cloud computing foundations track building concepts that transfer across AWS, Azure, and Google Cloud: cloud characteristics and elasticity; IaaS, PaaS, SaaS, and serverless service models; deployment models, regions, availability zones, and edge; virtualization and containers; object, block, and file storage with archive tiers; VPC networking, addressing, security groups, and load balancers; then IAM identity and least privilege, managed databases and cache, scaling, availability, and SLOs, events, queues, and API gateways, DevOps, CI/CD, and infrastructure as code, observability with logs, metrics, traces, and incident response, through shared-responsibility security, encryption, and secrets, cost management, pricing, and FinOps, backup, disaster recovery, and 6R migration, well-architected design across six pillars, a safe hands-on lab with budget and full cleanup, and a capstone production store architecture with a 100-point rubric, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "خصائص سحابة ومرونة ونماذج خدمة ونشر ومناطق توفر",
      "افتراضية وحاويات وتخزين كائنات وكتل وشبكات VPC",
      "هوية IAM وقواعد مدارة وذاكرة وتوسع وتوفر SLO",
      "بلا خادم وأحداث وقوائم وDevOps وCI/CD وبنية ككود",
      "مراقبة وسجلات ومقاييس وتتبع واستجابة حوادث",
      "أمن مسؤولية مشتركة وتشفير وأسرار وكلفة وFinOps",
      "نسخ وتعافٍ وهجرة ومعمارية جيدة ومختبر آمن",
      "مشروع ختامي معمارية متجر بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Cloud characteristics, elasticity, service and deployment models, AZs",
      "Virtualization, containers, object/block storage, VPC networking",
      "IAM identity, managed databases, cache, scaling, availability SLOs",
      "Serverless, events, queues, DevOps, CI/CD, infrastructure as code",
      "Observability: logs, metrics, traces, incident response",
      "Shared-responsibility security, encryption, secrets, cost, FinOps",
      "Backup, disaster recovery, migration, well-architected, safe lab",
      "Capstone store architecture with a 100-point rubric and certificate",
    ],
    lessons: [...cloudUnit1Lessons, ...cloudUnit2Lessons, ...cloudUnit3Lessons],
  },
  {
    slug: "aws",
    code: "AWS",
    playgroundMode: "readonly",
    languageLabel: "AWS CLI / Cloud Architecture",
    titleAr:
      "أساسيات AWS (AWS Fundamentals): من نموذج السحابة والهوية إلى تطبيق ويب إنتاجي كامل",
    titleEn:
      "AWS Fundamentals: From the Cloud Model and Identity to a Complete Production Web Application",
    descriptionAr:
      "مسار جامعي تأسيسي إلى إنتاجي في Amazon Web Services ضمن عائلة الحوسبة السحابية، 24 درسا في أربع وحدات متناسبة مع حجم المنصة: نموذج سحابة ومسؤولية مشتركة وبنية عالمية وحساب ومنظمات وحواجز فوترة وهوية IAM أساسية ومتقدمة وحوسبة EC2 وموازنة حمل وتوسع تلقائي، ثم تخزين S3 وEBS وEFS ونسخ احتياطي وشبكة VPC أساسية ومتقدمة وRoute 53 وCloudFront وقواعد RDS وAurora وElastiCache، ثم DynamoDB وLambda وبوابة API ورسائل SQS وSNS وEventBridge وحاويات ECS وEKS وبنية ككود وتكامل ونشر مستمران، وصولا إلى أمن KMS وأسرار وكشف تهديدات ومراقبة CloudWatch وتدقيق CloudTrail وموثوقية واسترداد كوارث وتحسين كلفة وإطار معمارية جيدة ومشروع ختامي تطبيق ويب إنتاجي بروبريك 100 نقطة وتمرين فشل واسترداد، بمحاكاة تفاعلية لكل درس وأول درس حتما واختبارات متوازنة وبوابات وحدات 60% وشهادة إتمام.",
    descriptionEn:
      "A university-level foundations-to-production track in Amazon Web Services within the cloud computing family: 24 lessons in four units proportioned to the platform's size—cloud model, shared responsibility, global infrastructure, account/organizations/billing guardrails, core and advanced IAM, EC2 compute, load balancing and Auto Scaling; then S3/EBS/EFS storage and backup, core and advanced VPC networking, Route 53/CloudFront, and RDS/Aurora/ElastiCache; then DynamoDB, Lambda/API Gateway, SQS/SNS/EventBridge messaging, ECS/EKS containers, infrastructure as code, and CI/CD; through KMS/secrets/threat-detection security, CloudWatch monitoring and CloudTrail audit, reliability and disaster recovery, cost optimization, the Well-Architected Framework, and a production web-app capstone with a 100-point rubric and failure/recovery drill—with an interactive simulation in every lesson including the first, balanced quizzes, 60% unit gates, and a completion certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نموذج سحابة ومسؤولية مشتركة وبنية عالمية وحساب ومنظمات وفوترة",
      "هوية IAM أساسية ومتقدمة واتحاد OIDC وحدود صلاحيات وتدقيق",
      "حوسبة EC2 وموازنة حمل ALB وتوسع تلقائي عبر منطقتي توافر",
      "تخزين S3 وEBS وEFS ونسخ احتياطي وشبكة VPC وRoute 53 وCloudFront",
      "قواعد RDS وAurora وDynamoDB وذاكرة ElastiCache وتصميم وصول",
      "بلا خوادم Lambda وبوابة API ورسائل وحاويات ECS وEKS",
      "بنية ككود CloudFormation وCDK ونشر كناري وتراجع تلقائي",
      "أمن KMS وأسرار ومراقبة وتدقيق وموثوقية وكلفة ومعمارية جيدة",
      "مشروع تطبيق ويب إنتاجي بروبريك 100 وتمرين فشل واسترداد وشهادة",
    ],
    roadmapEn: [
      "Cloud model, shared responsibility, global infrastructure, account, organizations, billing",
      "Core and advanced IAM, OIDC federation, permissions boundaries, and audit",
      "EC2 compute, ALB load balancing, and Auto Scaling across two AZs",
      "S3/EBS/EFS storage and backup, VPC networking, Route 53, and CloudFront",
      "RDS/Aurora/DynamoDB databases, ElastiCache, and access-pattern design",
      "Serverless Lambda/API Gateway, messaging, and ECS/EKS containers",
      "Infrastructure as code with CloudFormation/CDK, canary deployment, auto-rollback",
      "KMS/secrets security, monitoring and audit, reliability, cost, Well-Architected",
      "Production web-app capstone with 100-point rubric, failure/recovery drill, and certificate",
    ],
    lessons: [
      ...awsUnit1Lessons,
      ...awsUnit2Lessons,
      ...awsUnit3Lessons,
      ...awsUnit4Lessons,
    ],
  },
  {
    slug: "azure",
    code: "Azure",
    playgroundMode: "readonly",
    languageLabel: "Azure CLI / Cloud Architecture",
    titleAr:
      "أساسيات Microsoft Azure (Microsoft Azure Fundamentals): من نموذج السحابة والهوية إلى تطبيق ويب إنتاجي كامل",
    titleEn:
      "Microsoft Azure Fundamentals: From the Cloud Model and Identity to a Complete Production Web Application",
    descriptionAr:
      "مسار جامعي تأسيسي إلى إنتاجي في Microsoft Azure ضمن عائلة الحوسبة السحابية، 24 درسًا في أربع وحدات متناسبة مع حجم المنصة: نموذج سحابة ومسؤولية مشتركة وبنية عالمية بمناطق ومناطق توافر وأزواج مناطق، اشتراكات ومجموعات إدارة وموارد وARM، هوية Entra ID وRBAC وهويات مُدارة ووصول مشروط وPIM، حوكمة Azure Policy وكلفة وميزانيات، آلات افتراضية ومجموعات مقياس وموازنة حمل وبوابة تطبيقات وFront Door، ثم تخزين Blob وFiles وأقراص ونسخ احتياطي واسترداد وشبكات افتراضية وNSG واتصال هجين VPN وExpressRoute ونقاط نهاية خاصة وDNS وتوزيع محتوى وقواعد Azure SQL وCosmos DB وRedis، ثم App Service وStatic Web Apps وFunctions وLogic Apps وEvent Grid وService Bus وEvent Hubs وحاويات AKS وContainer Apps وبنية ككود Bicep وTerraform وتكامل ونشر مستمران بـOIDC وكناري، وصولًا إلى Key Vault وDefender وSentinel ومراقبة Monitor وLog Analytics وApplication Insights وموثوقية واسترداد كوارث وتحسين كلفة وFinOps وإطار معمارية جيدة واعتماد سحابة ومنطقة هبوط ومشروع ختامي تطبيق ويب إنتاجي بروبرك 100 نقطة وتمرين فشل وعرض حي، بمحاكاة تفاعلية لكل درس وأول درس حتمًا و96 اختبارًا متوازنًا وبوابات وحدات 60% وشهادة إتمام.",
    descriptionEn:
      "A university-level foundations-to-production track in Microsoft Azure within the cloud computing family: 24 lessons in four units proportioned to the platform size—cloud model, shared responsibility, and global infrastructure with Regions, Availability Zones, and Region Pairs; subscriptions, management groups, resource groups, and ARM; Entra ID, RBAC, managed identities, Conditional Access, and PIM; Azure Policy governance and cost budgets; virtual machines, scale sets, load balancing, Application Gateway, and Front Door; then Blob and Files storage, disks, backup and recovery, virtual networks and NSGs, hybrid VPN and ExpressRoute connectivity, private endpoints, DNS and content delivery, and Azure SQL, Cosmos DB, and Redis; then App Service and Static Web Apps, Functions, Logic Apps, Event Grid, Service Bus and Event Hubs, AKS and Container Apps, infrastructure as code with Bicep and Terraform, and CI/CD with OIDC and canary releases; through Key Vault, Defender, and Sentinel, Monitor, Log Analytics, and Application Insights observability, reliability and disaster recovery, cost optimization and FinOps, the Well-Architected and Cloud Adoption Frameworks with landing zones, and a production web-app capstone with a 100-point rubric, failure drill, and live demo—with an interactive simulation in every lesson including the first, 96 balanced quizzes, 60% unit gates, and a completion certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نموذج سحابة ومسؤولية مشتركة وبنية عالمية واشتراكات ومجموعات إدارة وموارد",
      "هوية Entra ID وRBAC وهويات مُدارة ووصول مشروط وحوكمة Policy وكلفة",
      "آلات افتراضية ومجموعات مقياس وموازنة حمل وFront Door عبر مناطق توافر",
      "تخزين Blob وFiles وأقراص ونسخ احتياطي وشبكات VNet وNSG واتصال هجين خاص",
      "DNS وتوزيع محتوى وقواعد Azure SQL وCosmos DB وذاكرة Redis",
      "App Service وFunctions وLogic Apps ورسائل Service Bus وحاويات AKS وContainer Apps",
      "بنية ككود Bicep وTerraform ونشر CI/CD بـOIDC وكناري وتراجع تلقائي",
      "أمن Key Vault وDefender وSentinel ومراقبة وموثوقية وكلفة ومعمارية جيدة",
      "مشروع تطبيق ويب إنتاجي بروبرك 100 وتمرين فشل وعرض حي وشهادة",
    ],
    roadmapEn: [
      "Cloud model, shared responsibility, global infrastructure, subscriptions, management and resource groups",
      "Entra ID, RBAC, managed identities, Conditional Access, Policy governance, and cost",
      "Virtual machines, scale sets, load balancing, and Front Door across Availability Zones",
      "Blob and Files storage, disks, backup, VNet and NSG networking, private hybrid connectivity",
      "DNS, content delivery, Azure SQL and Cosmos DB databases, and Redis cache",
      "App Service, Functions, Logic Apps, Service Bus messaging, AKS and Container Apps",
      "Infrastructure as code with Bicep and Terraform, OIDC CI/CD, canary, automatic rollback",
      "Key Vault, Defender, and Sentinel security, observability, reliability, cost, Well-Architected",
      "Production web-app capstone with 100-point rubric, failure drill, live demo, and certificate",
    ],
    lessons: [
      ...azureUnit1Lessons,
      ...azureUnit2Lessons,
      ...azureUnit3Lessons,
      ...azureUnit4Lessons,
    ],
  },
  {
    slug: "docker",
    code: "Docker",
    playgroundMode: "readonly",
    languageLabel: "Docker / Compose",
    titleAr:
      "الحاويات وDocker (Containers and Docker): من ما التطبيق والخادم؟ إلى متجر إنتاجي منشور",
    titleEn:
      "Containers and Docker: From What Is an App and a Server? to a Published Production Store",
    descriptionAr:
      "مسار DevOps من الصفر المطلق بلا خبرة سابقة: ما التطبيق والخادم والعميل والحاوية والصورة بلغة بسيطة، تثبيت Docker والتحقق، أول حاوية وخادم Nginx والمنافذ، دورة حياة وسجلات ودخول، صور ووسوم وطبقات، خدمات حقيقية ومتغيرات بيئة وأسرار، تشخيص وتنظيف آمن، ثم Dockerfile وبناء تطبيقك وتعليمات وذاكرة بناء و.dockerignore وبناء متعدد المراحل صغير غير جذري، حجوم وربط مجلدات ونسخ احتياطي، شبكات أسماء DNS وفخ localhost، Compose بمكدس صحي متعدد الخدمات، وصولًا إلى مستودع صور وإصدارات وتراجع، أمن أقل امتياز وفحص ثغرات، صحة وموارد وسجلات مدوّرة وإيقاف رشيق، Buildx متعدد معماريات وCI، تشخيص إنتاج برموز خروج، قرار Compose أم Kubernetes وقائمة إطلاق، ومشروع ختامي متجر كامل بروبرك 100 نقطة وبوابات وحدات 60% وشهادة ومحاكاة تفاعلية لكل درس.",
    descriptionEn:
      "A DevOps track from absolute zero with no prior experience: what application, server, client, container, and image mean in plain words; installing and verifying Docker; first container, Nginx web server, and ports; lifecycle, logs, and exec; images, tags, and layers; real services, environment variables, and secrets; troubleshooting and safe cleanup; then Dockerfile, building your app, instructions, build cache, .dockerignore, and small non-root multi-stage builds; volumes, bind mounts, and backup; name-DNS networks and the localhost trap; healthy multi-service Compose; through image registry, versions, and rollback; least-privilege security and vulnerability scanning; health, resources, rotated logs, and graceful shutdown; multi-architecture Buildx and CI; production debugging by exit codes; Compose-versus-Kubernetes decision and launch checklist; and a complete store capstone with a 100-point rubric, 60% unit gates, certificate, and an interactive simulation in every lesson.",
    levelAr: "من الصفر إلى متوسط · أول كورسات DevOps",
    levelEn: "Zero to intermediate · first DevOps course",
    roadmapAr: [
      "ما التطبيق والخادم والحاوية؟ تثبيت وأول حاوية ومنافذ",
      "دورة حياة وصور وخدمات حقيقية وتشخيص آمن",
      "Dockerfile وبناء متعدد المراحل وحجوم وشبكات",
      "Compose صحي متعدد الخدمات بفحص صحة",
      "مستودع وإصدارات وتراجع وأمن وفحص ثغرات",
      "صحة وموارد وسجلات وBuildx وCI وتشخيص إنتاج",
      "قرار تنسيق وقائمة إطلاق ومشروع متجر بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "What are app, server, container? Install, first container, ports",
      "Lifecycle, images, real services, safe troubleshooting",
      "Dockerfile, multi-stage builds, volumes, networks",
      "Healthy multi-service Compose with healthchecks",
      "Registry, versions, rollback, security, vulnerability scanning",
      "Health, resources, logs, Buildx, CI, production debugging",
      "Orchestration decision, launch checklist, store capstone rubric 100, certificate",
    ],
    lessons: [
      ...dockerUnit1Lessons,
      ...dockerUnit2Lessons,
      ...dockerUnit3Lessons,
    ],
  },
  {
    slug: "ci-cd",
    code: "CI/CD",
    playgroundMode: "readonly",
    languageLabel: "CI/CD / GitHub Actions & YAML",
    titleAr:
      "التكامل والنشر المستمران (CI/CD): من أول دفعة (Push) إلى نشر إنتاج مراقب قابل للتراجع",
    titleEn:
      "Continuous Integration and Delivery (CI/CD): From First Push to Monitored, Reversible Production Deployment",
    descriptionAr:
      "مسار جامعي عملي في التكامل والتسليم والنشر المستمر أول كورسات مجال DevOps والموثوقية، يبني على Git وGitHub ويمهّد للحاويات وDocker وKubernetes وTerraform وهندسة موثوقية المواقع، على تطبيق متجر يرافقك طوال الكورس: نموذج ذهني ومقاييس DORA، تطوير على الجذع وفروع قصيرة وأعلام ميزات وطابور دمج، خط أنابيب ككود بـGitHub Actions من حدث لوظيفة وخطوة، بناء حتمي وهرم اختبار وتقسيم ومتذبذب، آثار وذاكرة مؤقتة وتبعيات، بوابات جودة وأسلوب وأنواع وSAST وSCA وأسرار وتغطية، ثم إصدارات دلالية وسجل تغييرات، صور حاويات متعددة المراحل ومسح وسجل، بيئات محمية وأسرار وهوية OIDC قصيرة العمر، استراتيجيات نشر متدحرج وأزرق-أخضر وكناري وظل، ترحيلات قاعدة بيانات توسعة-انكماش بلا توقف، GitOps وتسوية مستمرة بـArgo CD، وصولًا إلى مراقبة نشر وفحوص صحة ودخان وتراجع آلي، أمن سلسلة إمداد وSBOM وتوقيع ومصدر بناء وSLSA، مستودع أحادي ومصفوفات وسير عمل قابل لإعادة الاستخدام، مشغّلات ذاتية مؤقتة معزولة وتوسع، تشخيص خط وتحسينه بمقاييس DORA، ومشروع ختامي خط إنتاج كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level practical track in continuous integration, delivery, and deployment, first in the DevOps and reliability domain, building on Git and GitHub and paving the way for Docker, Kubernetes, Terraform, and SRE, on a store app accompanying you throughout: mental model and DORA metrics; trunk-based development, short branches, feature flags, and merge queues; pipeline as code with GitHub Actions from event to job and step; deterministic builds, test pyramid, sharding, and flaky tests; artifacts, caching, and dependencies; quality gates with lint, types, SAST, SCA, secrets, and coverage; then semantic versioning and changelog; multi-stage container images, scanning, and registry; protected environments, secrets, and short-lived OIDC identity; rolling, blue-green, canary, and shadow deployment strategies; zero-downtime expand-contract database migrations; GitOps continuous reconciliation with Argo CD; through deployment observability, health and smoke checks, and automatic rollback; supply-chain security with SBOM, signing, provenance, and SLSA; monorepo affected detection, matrices, and reusable workflows; ephemeral isolated self-hosted runners and scaling; pipeline troubleshooting and optimization by DORA metrics; and a complete production-pipeline capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "نموذج CI/CD ذهني ومقاييس DORA وجذع وأعلام ميزات",
      "خط أنابيب ككود GitHub Actions وبناء وهرم اختبار",
      "آثار وذاكرة وتبعيات وبوابات جودة وأمان ساكن",
      "إصدارات دلالية وصور حاويات وبيئات وهوية OIDC",
      "نشر كناري وترحيلات توسعة-انكماش وGitOps",
      "مراقبة نشر وتراجع آلي وأمن سلسلة إمداد SBOM وتوقيع",
      "مستودع أحادي ومصفوفات ومشغّلات ذاتية وتشخيص خط",
      "مشروع ختامي خط إنتاج كامل بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "CI/CD mental model, DORA metrics, trunk, and feature flags",
      "Pipeline as code with GitHub Actions, builds, and test pyramid",
      "Artifacts, cache, dependencies, quality gates, static security",
      "Semantic releases, container images, environments, OIDC identity",
      "Canary deployment, expand-contract migrations, and GitOps",
      "Deployment observability, automatic rollback, SBOM and signing",
      "Monorepo, matrices, self-hosted runners, pipeline diagnosis",
      "Complete production-pipeline capstone, 100-point rubric, certificate",
    ],
    lessons: [...cicdUnit1Lessons, ...cicdUnit2Lessons, ...cicdUnit3Lessons],
  },
  {
    slug: "kubernetes",
    code: "K8s",
    playgroundMode: "readonly",
    languageLabel: "Kubernetes / YAML",
    titleAr:
      "Kubernetes: من أول حاوية (Container) إلى منصة متجر إنتاجية (Production Store Platform)",
    titleEn:
      "Kubernetes: From Your First Container to a Production Store Platform",
    descriptionAr:
      "مسار من الصفر تمامًا في مجال DevOps والموثوقية، بلا خبرة حاويات سابقة، على متجر تجريبي يرافقك طوال الكورس: ما الحاوية والصورة والمنسّق بلغة بسيطة، تثبيت عنقود محلي بـkind وأداة kubectl، معمارية مستوى التحكم والعقد وحلقة المصالحة، أول Pod بملف YAML يشرح سطرًا سطرًا، مساحات أسماء ووسوم ومحددات، نشر بنسخ وتحديث تدريجي وتراجع، خدمات واكتشاف أسماء DNS، ثم إعدادات وأسرار آمنة، فحوص صحة وموارد، تخزين دائم وStatefulSet لقاعدة البيانات، بوابة Ingress وتشفير TLS، مهام ومجدولة ووكلاء عقد، حزم Helm بقيم وإصدارات، ومنهج استكشاف أخطاء مرتب، وصولًا إلى مراقبة بمقاييس وسجلات وتتبع وتنبيهات، أمن بصلاحيات RBAC وجدران شبكة ونسخ مقيدة، توسع تلقائي وجدولة انتشار، ترقيات ونسخ احتياطي واستعادة مجربة، تسليم CI/CD وGitOps، جاهزية إنتاج وتكلفة، ومشروع ختامي منصة متجر كاملة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A from-absolute-zero track in the DevOps and reliability domain, with no prior container experience, on a practice store accompanying you throughout: what a container, image, and orchestrator are in plain language; installing a local kind cluster and kubectl; control-plane and node architecture with the reconciliation loop; your first Pod with YAML explained line by line; namespaces, labels, and selectors; deployments with replicas, rolling updates, and rollback; services and DNS discovery; then safe config and secrets, health probes and resources, persistent storage and a database StatefulSet, Ingress gateway with TLS, jobs, schedules, and node agents, Helm charts with values and releases, and an ordered troubleshooting method; through observability with metrics, logs, traces, and alerts, security with RBAC, network walls, and restricted copies, autoscaling and spread scheduling, upgrades, backup and drilled restore, CI/CD and GitOps delivery, production readiness and cost, and a complete store-platform capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى إنتاجي · بلا خبرة حاويات سابقة",
    levelEn: "Zero to production · no prior container experience",
    roadmapAr: [
      "حاويات بلغة بسيطة وعنقود محلي ومعمارية وأول Pod",
      "مساحات ووسوم ونشر بنسخ وخدمات واكتشاف أسماء",
      "إعدادات وأسرار وفحوص وموارد وتخزين دائم وقاعدة بهوية",
      "بوابة TLS ومهام وHelm واستكشاف أخطاء مرتب",
      "مراقبة وأمن RBAC وجدران شبكة وتوسع وجدولة",
      "ترقيات ونسخ واستعادة وتسليم GitOps وجاهزية إنتاج",
      "مشروع منصة متجر كاملة بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Containers in plain language, local cluster, architecture, first Pod",
      "Namespaces, labels, replica deployments, services, name discovery",
      "Config, secrets, probes, resources, persistent storage, identity database",
      "TLS gateway, jobs, Helm, ordered troubleshooting",
      "Observability, RBAC security, network walls, autoscaling, scheduling",
      "Upgrades, backup, restore, GitOps delivery, production readiness",
      "Complete store-platform capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...kubernetesUnit1Lessons,
      ...kubernetesUnit2Lessons,
      ...kubernetesUnit3Lessons,
    ],
  },
  {
    slug: "terraform",
    code: "IaC",
    playgroundMode: "readonly",
    languageLabel: "Terraform / HCL",
    titleAr:
      "البنية التحتية ككود باستخدام Terraform: من أول مورد إلى منصة إنتاج (Infrastructure as Code with Terraform)",
    titleEn:
      "Infrastructure as Code with Terraform: From First Resource to Production Platform",
    descriptionAr:
      "مسار عملي متخصص في البنية التحتية ككود (Infrastructure as Code) بأداة Terraform ولغة HCL: عقلية تصريحية وانحراف وتقارب، تثبيت وأول مورد آمن، كتل ووسائط وبيانات وصفية، متغيرات بأنواع وتحقق ومخرجات ومحليات، تعبيرات ودوال ومراجع ورسم اعتماديات، تكرار count وfor_each وكتل dynamic ونقل عناوين moved، حالة بعمق وجراحة آمنة واستيراد، خلفيات بعيدة مقفلة مشفرة وفصل بيئات وحسابات، وحدات بعقود واختبارات ومصادر بيانات ومزودات متعددة المناطق، إعادة هيكلة ودورة حياة، اختبارات محاكاة وفحص أمني وسياسات، هوية OIDC مؤقتة وأقل امتياز وأسرار بلا مفاتيح دائمة، خط CI/CD بخطة منشورة وترقية بيئات وكشف انحراف، معمارية حالات مقسمة ونصف قطر انفجار وكلفة، عمليات وتشخيص تطبيق فاشل وترقية آمنة، ومشروع ختامي منصة إنتاج كاملة بروبرك 100 نقطة، بمحاكاة تفاعلية في كل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A specialized hands-on Infrastructure as Code track with Terraform and HCL: declarative mindset, drift, and convergence; setup and a first safe resource; blocks, arguments, and meta-arguments; typed validated variables, outputs, and locals; expressions, functions, references, and the dependency graph; count, for_each, dynamic blocks, and moved addresses; state in depth with safe surgery and import; locked encrypted remote backends and separate environments and accounts; modules with contracts and tests, data sources, and multi-region providers; refactoring and lifecycle; mock tests, security scanning, and policies; temporary OIDC identity, least privilege, and secrets with no permanent keys; a CI/CD pipeline with published plans, environment promotion, and drift detection; partitioned-state architecture, blast radius, and cost; operations, failed-apply troubleshooting, and safe upgrades; and a complete production-platform capstone with a 100-point rubric, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "عقلية تصريحية وانحراف وتقارب وأول مورد (Declarative Mindset and First Resource)",
      "HCL ومتغيرات وتعبيرات ورسم اعتماديات (HCL, Variables, Expressions, Graph)",
      "تكرار for_each وحالة وخلفيات بعيدة مقفلة (For Each, State, Remote Backends)",
      "وحدات ومصادر بيانات ومزودات متعددة (Modules, Data Sources, Providers)",
      "إعادة هيكلة واختبار وسياسات وأمن هوية (Refactoring, Testing, Policy, Identity)",
      "CI/CD وترقية بيئات وكشف انحراف (CI/CD, Promotion, Drift Detection)",
      "معمارية حالات وعمليات وترقية آمنة (Architecture, Operations, Upgrades)",
      "مشروع منصة إنتاج بروبرك 100 وشهادة (Production Platform Capstone)",
    ],
    roadmapEn: [
      "Declarative mindset, drift, convergence, and first resource",
      "HCL, variables, expressions, and dependency graph",
      "For each, state, and locked remote backends",
      "Modules, data sources, and multiple providers",
      "Refactoring, testing, policy, and identity security",
      "CI/CD, environment promotion, and drift detection",
      "State architecture, operations, and safe upgrades",
      "Production platform capstone with a 100-point rubric",
    ],
    lessons: [
      ...terraformUnit1Lessons,
      ...terraformUnit2Lessons,
      ...terraformUnit3Lessons,
    ],
  },
  {
    slug: "observability",
    code: "O11y",
    playgroundMode: "readonly",
    languageLabel: "OpenTelemetry / Prometheus / Grafana / PromQL",
    titleAr:
      "قابلية الملاحظة والمراقبة (Observability and Monitoring): من أول إشارة إلى منظومة إنتاج وحادث محاكى",
    titleEn:
      "Observability and Monitoring: From Your First Signal to a Production System and Simulated Incident",
    descriptionAr:
      "مسار عملي متخصص في قابلية الملاحظة والمراقبة ضمن عائلة DevOps والموثوقية، من الصفر إلى منظومة إنتاج: ملاحظة مقابل مراقبة وإشارات ذهبية وRED وUSE، مقاييس بأنواعها ووسوم وعددية، سجلات منظمة وربط وخصوصية، تتبع موزع وامتدادات وسياق، OpenTelemetry بAPI وSDK ومجمّع وقياس داخل الكود وأمثلة رابطة، معمارية خط قياس موثوق، ثم Prometheus بسحب ومصدّرات واكتشاف خدمات، PromQL أساسي ومتقدم بمدرّجات وقواعد تسجيل وتنبيه، Grafana بلوحات أسئلة ومتغيرات وعلامات نشر وتوفير ككود، Alertmanager بتوجيه وتجميع وتثبيط وكتم وتنبيهات أعراض إنتاجية، سجلات ELK وOpenSearch بفهرسة وILM وLoki بLogQL ووسوم، تتبع Jaeger وTempo وTraceQL وتبعيات ومقاييس امتدادات، SLI وSLO وميزانية خطأ واحتراق متعدد النوافذ، كلفة واحتفاظ وعينات رأس وذيل وخفض تجميع وضبط عددية، ملاحظة Kubernetes بطبقات عقد وحاويات وكائنات ومستوى تحكم وeBPF، استكشاف أعطال بالبيانات بمنهج عرض ونطاق وفرضية وتخفيف وتحقق، تشغيل منظومة وأمن وفحص اصطناعي وبروفايلينغ مستمر، ومشروع ختامي منظومة ملاحظة كاملة بحادث محاكى وسلّم تقييم 100 نقطة وبوابات وحدات 60% وشهادة ومحاكاة تفاعلية في الدرس الأول. فيديو مقدمة الكورس مطلوب قبل دروسه وفق خطة الفيديو.",
    descriptionEn:
      "A specialized hands-on observability and monitoring track in the DevOps and reliability family, from zero to a production system: observability versus monitoring with golden signals, RED and USE; metrics types, labels, and cardinality; structured correlated private logging; distributed tracing with spans and context; OpenTelemetry API, SDK, Collector, in-code instrumentation, and exemplars; reliable telemetry pipeline architecture; then Prometheus pulling, exporters, and service discovery; basic and advanced PromQL with histograms and recording/alerting rules; Grafana question dashboards, variables, deploy annotations, and provisioning as code; Alertmanager routing, grouping, inhibition, silences, and production symptom alerting; ELK/OpenSearch log indexing and ILM plus Loki LogQL labels; Jaeger/Tempo tracing, TraceQL, dependencies, and span metrics; SLI/SLO, error budget, and multi-window burn; cost, retention, head/tail sampling, downsampling, and cardinality control; Kubernetes observability across node, container, object, and control-plane layers plus eBPF; data-driven troubleshooting by symptom, scope, hypothesis, mitigation, and verification; platform operations, security, synthetic checks, and continuous profiling; and a complete observability-system capstone with simulated incident, 100-point rubric, 60% unit gates, certificate, and an interactive simulation in the first lesson. A course intro video is required before its lessons per the video plan.",
    levelAr: "من الصفر إلى إنتاجي · يفيد خبرة تشغيل أو تطوير خدمات",
    levelEn:
      "Zero to production · service operations or development experience helps",
    roadmapAr: [
      "ملاحظة مقابل مراقبة وإشارات ذهبية وركائز ثلاث (Observability vs Monitoring)",
      "مقاييس وسجلات وتتبع وOpenTelemetry وقياس مترابط (Pillars and OpenTelemetry)",
      "Prometheus وPromQL وGrafana وتنبيهات إنتاجية (Prometheus, Grafana, Alerting)",
      "ELK وOpenSearch وLoki وJaeger وTempo (Logs and Traces Backends)",
      "SLI وSLO واحتراق وكلفة وعينات واحتفاظ (SLO, Burn, Cost, Sampling)",
      "Kubernetes واستكشاف أعطال وتشغيل وأمن وفحص اصطناعي (Kubernetes, Incidents, Platform)",
      "مشروع منظومة كاملة بحادث محاكى وسلّم 100 وشهادة (Capstone and Rubric)",
    ],
    roadmapEn: [
      "Observability versus monitoring, golden signals, three pillars",
      "Metrics, logs, traces, OpenTelemetry, correlated instrumentation",
      "Prometheus, PromQL, Grafana, production alerting",
      "ELK, OpenSearch, Loki, Jaeger, Tempo backends",
      "SLI, SLO, burn, cost, sampling, retention",
      "Kubernetes, troubleshooting, platform ops, security, synthetic checks",
      "Complete-system capstone with simulated incident, rubric 100, certificate",
    ],
    lessons: [
      ...observabilityUnit1Lessons,
      ...observabilityUnit2Lessons,
      ...observabilityUnit3Lessons,
    ],
  },
  {
    slug: "ansible",
    code: "Ansible",
    playgroundMode: "readonly",
    languageLabel: "Ansible / YAML / Jinja2",
    titleAr:
      "أتمتة الخوادم وإدارة الإعدادات بـAnsible: من أول ping إلى منصة خوادم إنتاجية (Ansible Configuration Management)",
    titleEn:
      "Ansible Configuration Management: From First Ping to a Production Server Platform",
    descriptionAr:
      "مسار عملي من الصفر المطلق في أتمتة الخوادم وإدارة الإعدادات بـAnsible: لماذا البنية التحتية ككود والانحراف وعدم التكرار المؤذي، تثبيت وأول ping بلا وكيل عبر SSH، YAML وansible.cfg، مخزون مضيفين ومجموعات، أوامر فورية ووحدات، playbooks وbecome بأقل صلاحية، وحدات أساسية للملفات والحزم والخدمات والمستخدمين، تشغيل آمن بفحص وفرق ووسوم وتحديد، متغيرات وgroup_vars وregister وأسبقية، حقائق وشروط when، حلقات وكتل ومعالجة أخطاء، قوالب Jinja2 ومرشحات، معالجات وإشعار إعادة تشغيل، أدوار قابلة لإعادة الاستخدام، مجموعات Galaxy بمتطلبات مثبتة، أسرار Vault مع no_log، مخزون ديناميكي سحابي بالوسوم، مدخل AWX بقوالب مهام وRBAC، اختبار ansible-lint وMolecule، أنابيب CI ونشر متدحرج وأداء، استكشاف أعطال وتحصين أمني، ومشروع ختامي منصة إدارة خوادم ويب كاملة بروبرك 100 نقطة، بأمثلة YAML سهلة مشروحة سطرًا سطرًا ومخرجات حرفية ومحاكاة تفاعلية وبوابات وحدات 60% وشهادة. فيديو مقدمة الكورس مطلوب لاحقًا قبل دروسه في خط إنتاج الفيديو.",
    descriptionEn:
      "A hands-on track from absolute zero in server automation and configuration management with Ansible: why Infrastructure as Code, drift, and idempotency; install and first agentless ping over SSH; YAML and ansible.cfg; host and group inventory; ad-hoc commands and modules; playbooks and least-privilege become; core modules for files, packages, services, and users; safe runs with check, diff, tags, and limit; variables, group_vars, register, and precedence; facts and when conditions; loops, blocks, and error handling; Jinja2 templates and filters; handlers and restart notification; reusable roles; Galaxy collections with pinned requirements; Vault secrets with no_log; tag-built dynamic cloud inventory; an AWX introduction with job templates and RBAC; ansible-lint and Molecule testing; CI pipelines, rolling deployment, and performance; troubleshooting and security hardening; and a complete web server management platform capstone with a 100-point rubric, with easy YAML examples explained line by line, literal outputs, interactive simulation, 60% unit gates, and a certificate. A course intro video is required later before its lessons in the video production pipeline.",
    levelAr: "من الصفر إلى إنتاجي · بلا خلفية سابقة",
    levelEn: "Zero to production · no prior background",
    roadmapAr: [
      "لماذا IaC وأول ping وYAML والمخزون (Why IaC, First Ping, YAML, Inventory)",
      "أوامر فورية وplaybooks ووحدات أساسية وتشغيل آمن (Ad-hoc, Playbooks, Core Modules, Safe Runs)",
      "متغيرات وحقائق وشروط وحلقات وكتل (Variables, Facts, Conditions, Loops, Blocks)",
      "قوالب Jinja2 ومعالجات وأدوار وGalaxy (Templates, Handlers, Roles, Galaxy)",
      "Vault ومخزون ديناميكي وAWX (Vault, Dynamic Inventory, AWX)",
      "اختبار Molecule وCI/CD ونشر متدحرج (Molecule, CI/CD, Rolling Deployment)",
      "استكشاف أعطال وتحصين ومشروع منصة خوادم (Troubleshooting, Hardening, Capstone)",
    ],
    roadmapEn: [
      "Why IaC, first ping, YAML, and inventory",
      "Ad-hoc commands, playbooks, core modules, and safe runs",
      "Variables, facts, conditions, loops, and blocks",
      "Jinja2 templates, handlers, roles, and Galaxy",
      "Vault, dynamic inventory, and AWX",
      "Molecule testing, CI/CD, and rolling deployment",
      "Troubleshooting, hardening, and server-platform capstone",
    ],
    lessons: [
      ...ansibleUnit1Lessons,
      ...ansibleUnit2Lessons,
      ...ansibleUnit3Lessons,
    ],
  },
  {
    slug: "agile",
    code: "Agile",
    playgroundMode: "readonly",
    languageLabel: "Agile / Scrum / Kanban / Python",
    titleAr:
      "Agile وإدارة المشاريع البرمجية (Agile and Software Project Management): من رؤية المنتج إلى إطلاق تدريجي ومشروع ختامي",
    titleEn:
      "Agile and Software Project Management: From Product Vision to Progressive Launch and Capstone",
    descriptionAr:
      "مسار عملي متكامل في Agile وإدارة المشاريع البرمجية لفرق تبني منتجات حقيقية تحت عدم يقين: عقلية Agile وقيم البيان واختيار النهج، رؤية منتج ونتائج وخارطة طريق الآن/التالي/لاحقًا، اكتشاف مستخدم ومقابلات سلوكية وشجرة فرص وحلول وتجارب افتراض، قصص مستخدم ومعايير قبول وتعريف إنجاز، قائمة منتج وتنقيح وأولويات بكلفة تأخير وديون تقنية، أدوار فريق وأمان نفسي، ثم Scrum كاملًا من هدف منتج وسبرنت وتخطيط وسعة وتنبؤ احتمالي واجتماع يومي وعوائق ومراجعة وريتروسبكتيف، Kanban وتدفق وحدود عمل جارٍ وقانون ليتل، ممارسات XP من TDD وتكامل مستمر وإعادة هيكلة وملكية جماعية، وصولًا إلى تقدير نسبي وبوكر تخطيط ومحاكاة مونت كارلو لإصدارات، مخاطر واعتماديات وسجل RAID، أصحاب مصلحة وتواصل وحوكمة خفيفة، مقاييس DORA وتدفق ونتائج بلا تشويه، جودة وأمن وامتثال مبكر، أدوات ملموسة Jira وGitHub Projects وTrello وAzure Boards، توسيع Agile بLeSS وSAFe وNexus، إدارة تقليدية وهجينة بميثاق وWBS ومسار حرج وقيمة مكتسبة وعقود، قيادة وخلاف وتفاوض وتغيير، محفظة مشاريع وعمل عن بعد وذكاء اصطناعي مسؤول، ومشروع ختامي محاكاة كاملة بأربعة سبرنتات وإطلاق تدريجي وروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A complete practical track in Agile and software project management for teams building real products under uncertainty: Agile mindset, Manifesto values, and approach choice; product vision, outcomes, and Now/Next/Later roadmaps; user discovery, behavioral interviews, opportunity-solution trees, and assumption tests; user stories, acceptance criteria, and Definition of Done; product backlog, refinement, and prioritization with cost of delay and technical debt; team roles and psychological safety; then full Scrum from Product Goal and Sprint through planning, capacity, probabilistic forecasting, Daily Scrum, impediments, Review, and Retrospective; Kanban, flow, WIP limits, and Little's Law; XP practices from TDD and continuous integration to refactoring and collective ownership; through relative estimation, planning poker, and Monte Carlo release forecasting; risk, dependencies, and RAID logs; stakeholders, communication, and lightweight governance; DORA, flow, and outcome metrics without distortion; early quality, security, and compliance; concrete tools Jira, GitHub Projects, Trello, and Azure Boards; scaling with LeSS, SAFe, and Nexus; traditional and hybrid management with charter, WBS, critical path, earned value, and contracts; leadership, conflict, negotiation, and change; portfolio, remote work, and responsible AI; and a full capstone simulation across four Sprints with progressive launch and a 100-point rubric, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم · يفيد خبرة بناء برمجية أو عمل جماعي",
    levelEn: "Beginner to advanced · software or team experience helps",
    roadmapAr: [
      "عقلية Agile ورؤية ونتائج واكتشاف مستخدم (Agile Mindset, Vision, Discovery)",
      "قصص وقائمة منتج وأولويات وأدوار فريق (Stories, Backlog, Team Roles)",
      "Scrum كاملًا: سبرنت وتخطيط ويومي ومراجعة وريترو (Full Scrum Cycle)",
      "Kanban وتدفق وXP وجودة هندسية (Kanban, Flow, XP Quality)",
      "تقدير ومونت كارلو ومخاطر وأصحاب مصلحة (Estimation, Risk, Stakeholders)",
      "DORA وجودة وأمن وامتثال وأدوات Jira وGitHub (Metrics, Security, Tools)",
      "توسيع وهجين وقيادة ومحفظة وعمل عن بعد (Scaling, Hybrid, Leadership)",
      "مشروع ختامي أربعة سبرنتات وروبرك 100 نقطة (Capstone and Rubric)",
    ],
    roadmapEn: [
      "Agile mindset, vision, outcomes, and user discovery",
      "Stories, product backlog, priorities, and team roles",
      "Full Scrum: Sprint, planning, Daily, Review, Retrospective",
      "Kanban, flow, XP, and engineering quality",
      "Estimation, Monte Carlo, risk, and stakeholders",
      "DORA, quality, security, compliance, Jira and GitHub tools",
      "Scaling, hybrid, leadership, portfolio, and remote work",
      "Four-Sprint capstone with a 100-point rubric",
    ],
    lessons: [
      ...agileUnit1Lessons,
      ...agileUnit2Lessons,
      ...agileUnit3Lessons,
      ...agileUnit4Lessons,
    ],
  },
  {
    slug: "software-testing",
    code: "QA",
    playgroundMode: "readonly",
    languageLabel:
      "Software Testing & QA / Python · pytest · Playwright · Postman · k6",
    titleAr:
      "اختبار البرمجيات وضمان الجودة (Software Testing & QA): من أول خطأ برمجي إلى تدقيق إطلاق كامل",
    titleEn:
      "Software Testing & QA: From Your First Bug to a Complete Release Audit",
    descriptionAr:
      "مسار من الصفر تمامًا في اختبار البرمجيات وضمان الجودة على متجر سند الجاري: ما الخطأ البرمجي والاختبار بلغة بسيطة، دورة حياة واختبار مبكر، أدوات المختبر وإعداد بيئته، أول حالة اختبار، خطة واستراتيجية ومخاطر وتتبع، مستويات وحدة وتكامل ونظام وقبول وهرم اختبار، أنواع وظيفية وغير وظيفية وتراجع ودخان واستكشافي، ثم تصميم حالات تكافؤ وحدود وقرار وحالة، اختبار وحدة بـpytest وتكامل وعقود، واجهات API بـPostman، واجهة مستخدم E2E بـPlaywright، توافق جوال ومتصفحات، بيانات وبيئات وبوابات CI، وصولًا إلى أداء وحمل بـk6، أمان OWASP مصرح، إتاحة WCAG، استكشاف وقابلية استخدام وقبول مستخدم BDD، تقارير عيوب ودورة حياتها، مقاييس وتقرير إطلاق، ومشروع ختامي تدقيق جودة وإطلاق كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A from-absolute-zero Software Testing & QA track on the running Sanad Store: what a bug and a test are in plain language, lifecycle and shift-left, tester tools and setup, your first test case, plan, strategy, risk, and traceability, unit/integration/system/acceptance levels and the test pyramid, functional and non-functional types with regression, smoke, and exploratory; then equivalence, boundary, decision, and state test design, pytest unit testing, integration and contracts, API testing with Postman, UI end-to-end with Playwright, mobile and browser compatibility, test data, environments, and CI gates; through k6 performance and load, authorized OWASP security, WCAG accessibility, exploratory, usability, and BDD user acceptance, defect reporting and lifecycle, QA metrics and release reporting, and a complete quality and release audit capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى متوسط",
    levelEn: "From zero to intermediate",
    roadmapAr: [
      "ما الخطأ والاختبار ودورة حياة واختبار مبكر وأدوات",
      "أول حالة اختبار وخطة ومخاطر وتتبع ومستويات وأنواع",
      "تصميم تكافؤ وحدود وقرار وحالة ووحدة pytest وتكامل",
      "واجهات API وواجهة Playwright وتوافق وبيانات وبوابات CI",
      "أداء k6 وأمان OWASP وإتاحة WCAG واستكشاف وقبول",
      "عيوب وفرز ومقاييس وتقرير إطلاق وتدقيق ختامي بروبرك 100",
    ],
    roadmapEn: [
      "Bug, test, lifecycle, shift-left, and tools",
      "First test case, plan, risk, traceability, levels, types",
      "Equivalence, boundary, decision, state design; pytest unit; integration",
      "API, Playwright UI, compatibility, data, and CI gates",
      "k6 performance, OWASP security, WCAG accessibility, exploratory, acceptance",
      "Defects, triage, metrics, release report, capstone audit rubric 100",
    ],
    lessons: [
      ...softwareTestingUnit1Lessons,
      ...softwareTestingUnit2Lessons,
      ...softwareTestingUnit3Lessons,
    ],
  },
  {
    slug: "test-automation",
    code: "TestAuto",
    playgroundMode: "readonly",
    languageLabel: "Vitest / Playwright / TypeScript",
    titleAr:
      "أتمتة الاختبارات (Test Automation): من أول اختبار وحدة (Unit Test) إلى مجموعة إنتاجية بـCI وبوابات جودة",
    titleEn:
      "Test Automation: From Your First Unit Test to a Production Suite with CI and Quality Gates",
    descriptionAr:
      "مسار جامعي متخصص في أتمتة الاختبارات ضمن عائلة اختبار البرمجيات وضمان الجودة، على متجر سند يرافقك طوال الكورس: هرم الاختبار واستراتيجية عائد، اختبارات وحدة بـVitest وتصميم حدود وفئات تكافؤ وخصائص بـfast-check، بدائل وجواسيس ووقت وهمي، مكونات بـTesting Library بسلوك مستخدم، تكامل API وقاعدة معزولة بحاويات، تغطية وطفرات Stryker وبوابات جودة، ثم نهاية-لنهاية بـPlaywright بمحددات دور وانتظار تلقائي وأفعال نماذج وحاورات وملفات، تجهيزات وكائنات صفحات وحالة مصادقة، عقود API ومخططات، محاكاة شبكة وHAR، انحدار بصري وaxe، متصفحات وجوال محاكاة، وصولًا إلى بيانات مصنوعة بمصانع وFaker ببذرة، تشخيص تقلّب وعزل مؤقت، توازٍ وتجزئة وGitHub Actions وحماية فرع، تقارير وتتبّع ومقاييس مجموعة، حمل k6 بعتبات وفحص OWASP ZAP مصرح، BDD واستراتيجية مخاطر، ومشروع ختامي مجموعة إنتاجية بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized test-automation track in the software testing and QA family, on the Sanad store accompanying you throughout: test pyramid and return-on-investment strategy; Vitest unit tests with boundary, equivalence, and fast-check property design; doubles, spies, and fake timers; Testing Library components by user behavior; API and container-isolated database integration; coverage, Stryker mutation, and quality gates; then Playwright end-to-end with role locators, auto-wait, and form, dialog, and file actions; fixtures, page objects, and auth state; API contracts and schemas; network mocking and HAR; visual regression and axe; cross-browser and mobile emulation; through fabricated data with factories and seeded Faker, flakiness diagnosis and quarantine, parallelism, sharding, GitHub Actions, and branch protection, reporting, traces, and suite metrics, k6 load thresholds and authorized OWASP ZAP scanning, BDD and risk strategy, and a production-suite capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم · بعد JavaScript أو TypeScript",
    levelEn: "Intermediate to advanced · after JavaScript or TypeScript",
    roadmapAr: [
      "هرم واستراتيجية ووحدة Vitest وتصميم حالات وخصائص",
      "بدائل ووقت وهمي ومكونات وتكامل قاعدة معزولة",
      "تغطية وطفرات Stryker وبوابات جودة",
      "Playwright محددات وأفعال وتجهيزات وحالة مصادقة",
      "عقود API ومحاكاة شبكة وبصري وaxe ومتصفحات وجوال",
      "بيانات مصنوعة وتقلّب وتوازٍ وتجزئة وCI وتقارير",
      "حمل k6 وZAP مصرح وBDD واستراتيجية مخاطر",
      "مشروع مجموعة إنتاجية بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Pyramid, strategy, Vitest unit tests, case and property design",
      "Doubles, fake timers, components, isolated-database integration",
      "Coverage, Stryker mutation, and quality gates",
      "Playwright locators, actions, fixtures, and auth state",
      "API contracts, network mocking, visual, axe, browsers, mobile",
      "Fabricated data, flakiness, parallelism, sharding, CI, reports",
      "k6 load, authorized ZAP, BDD, and risk strategy",
      "Production-suite capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...testAutomationUnit1Lessons,
      ...testAutomationUnit2Lessons,
      ...testAutomationUnit3Lessons,
    ],
  },
  {
    slug: "android-kotlin",
    code: "Android",
    playgroundMode: "readonly",
    languageLabel: "Kotlin / Jetpack Compose",
    titleAr:
      "تطوير تطبيقات أندرويد الأصلي بـKotlin وJetpack Compose (Native Android with Kotlin & Jetpack Compose)",
    titleEn: "Native Android development with Kotlin and Jetpack Compose",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات أندرويد الأصلي بـKotlin وJetpack Compose ضمن عائلة تطبيقات الهاتف وسطح المكتب، بعد أساسيات برمجة أولى ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات: نموذج ذهني للمنصة وأول تطبيق وKotlin آمن من null ودورة حياة نشاط وحالة Compose وإعادة تركيب وتخطيط Material 3 وقوائم ونماذج وتنقل آمن النوع وروابط عميقة وعروض تقليدية وشظايا وتشغيل بيني، ثم معمارية MVVM وتدفق أحادي وكوروتينات وFlow وشبكات Retrofit وOkHttp وقاعدة Room وDataStore ومستودع دون اتصال أولًا ومزامنة WorkManager وحقن Hilt واختبارات هرمية، وصولًا إلى أذونات وخصوصية وإشعارات وFCM وخدمات خلفية وكاميرا CameraX ووسائط Media3 وموقع وحساسات وأمن Keystore وPlay Integrity وأداء وملفات أساس وإتاحة وتدويل RTL وتخطيط متكيف ونشر Google Play بتوقيع وAAB وCI/CD ومشروع ختامي إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level native Android track with Kotlin and Jetpack Compose in the mobile/desktop family, after a first programming course with REST/OpenAPI recommended before the data unit: platform mental model and first app, null-safe Kotlin, activity lifecycle, Compose state and recomposition, Material 3 layout, lists and forms, type-safe navigation and deep links, legacy Views, Fragments, and interop; then MVVM architecture and unidirectional flow, coroutines and Flow, Retrofit/OkHttp networking, Room database, DataStore, offline-first repository and WorkManager sync, Hilt injection, and pyramid testing; through permissions and privacy, notifications, FCM, and background services, CameraX camera, Media3 media, location and sensors, Keystore security and Play Integrity, performance and Baseline Profiles, accessibility, i18n, RTL, and adaptive layouts, Google Play release with signing, AAB, and CI/CD, and a production capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني وأول تطبيق وKotlin آمن من null ودورة حياة نشاط",
      "حالة Compose وإعادة تركيب وتخطيط Material 3 وقوائم ونماذج",
      "تنقل آمن النوع وروابط عميقة وعروض تقليدية وشظايا ومشروع وحدة",
      "MVVM وتدفق أحادي وكوروتينات وFlow وشبكات Retrofit وOkHttp",
      "Room وDataStore ودون اتصال أولًا ومزامنة WorkManager",
      "حقن Hilt وتقسيم وحدات واختبارات هرمية ومشروع وحدة",
      "أذونات وإشعارات FCM وكاميرا ووسائط وموقع وحساسات وأمن Keystore",
      "أداء وملفات أساس وإتاحة RTL متكيفة ونشر Play ومشروع ختامي روبرك 100",
    ],
    roadmapEn: [
      "Mental model, first app, null-safe Kotlin, activity lifecycle",
      "Compose state, recomposition, Material 3 layout, lists, forms",
      "Type-safe navigation, deep links, legacy Views, Fragments, unit project",
      "MVVM, unidirectional flow, coroutines, Flow, Retrofit/OkHttp networking",
      "Room, DataStore, offline-first, WorkManager sync",
      "Hilt injection, modularization, pyramid testing, unit project",
      "Permissions, FCM notifications, camera, media, location, sensors, Keystore security",
      "Performance, Baseline Profiles, RTL accessibility, adaptive layouts, Play release, 100-point capstone",
    ],
    lessons: [
      ...androidKotlinUnit1Lessons,
      ...androidKotlinUnit2Lessons,
      ...androidKotlinUnit3Lessons,
    ],
  },
  {
    slug: "ios-swift",
    code: "iOS",
    playgroundMode: "readonly",
    languageLabel: "Swift / SwiftUI / Xcode",
    titleAr:
      "تطوير تطبيقات iOS بـSwift وSwiftUI (iOS Development with Swift & SwiftUI)",
    titleEn: "iOS development with Swift and SwiftUI",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات iOS الأصلية بـSwift وSwiftUI ضمن عائلة تطبيقات الهاتف وسطح المكتب، تخصص منصة Apple بعد كورس برمجة أول ويتطلب جهاز Mac لـXcode: أول تطبيق ومحاكي ومعاينة، لغة Swift بمتغيرات وأنواع واختياري ومجموعات ودوال وإغلاقات وبنى وأصناف وتعدادات وبروتوكولات، عروض SwiftUI وتخطيط ومعدِّلات وحالة وربط ونموذج قابل للمراقبة وقوائم وتنقل ونماذج، ثم معمارية MVVM واعتماديات، تزامن async/await وممثلون، شبكات URLSession وCodable، حفظ SwiftData وإعدادات وKeychain، وسائط وصور وملفات ومشاركة، خرائط وموقع وإشعارات، إتاحة وتعريب عربي واتجاه RTL، اختبارات وحدة وواجهة، وصولًا إلى حركة وإيماءات، دورة حياة وودجت ونوايا تطبيق، أمن وخصوصية وأذونات، أداء Instruments، حزم SPM ووحدات، تكامل مستمر وتوقيع وTestFlight، نشر App Store ومراجعة، ومشروع ختامي إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: تخصص هاتف أصلي بجانب Flutter وReact Native وTauri، ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات.",
    descriptionEn:
      "A university-level track in native iOS development with Swift and SwiftUI in the mobile and desktop family, an Apple-platform specialization after a first programming course requiring a Mac for Xcode: first app, Simulator, and Preview; the Swift language with variables, types, optionals, collections, functions, closures, structs, classes, enums, and protocols; SwiftUI views, layout, modifiers, state, binding, observable models, lists, navigation, and forms; then MVVM architecture and dependencies, async/await concurrency and actors, URLSession networking and Codable, SwiftData persistence, settings, and Keychain, media, photos, files, and sharing, maps, location, and notifications, accessibility, Arabic localization, and RTL, unit and UI testing, through to animation and gestures, lifecycle, widgets, and app intents, security, privacy, and permissions, Instruments performance, SPM packages and modules, CI/CD, signing, and TestFlight, App Store release and review, and a production capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate. Guided-path placement: a native mobile specialization beside Flutter, React Native, and Tauri, with the REST/OpenAPI course recommended before the data unit.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة وجهاز Mac",
    levelEn: "Intermediate to advanced · requires programming basics and a Mac",
    roadmapAr: [
      "أول تطبيق Xcode ومحاكي ومعاينة وبنية مشهد وعرض",
      "Swift: أنواع واختياري ومجموعات ودوال وبنى وتعدادات وبروتوكولات",
      "SwiftUI: تخطيط ومعدِّلات وحالة وربط وقوائم وتنقل ونماذج",
      "معمارية MVVM وتزامن async وشبكات Codable وحفظ SwiftData وKeychain",
      "وسائط وخرائط وإشعارات وإتاحة وتعريب عربي واختبارات",
      "حركة وإيماءات ودورة حياة وودجت ونوايا وأمن وخصوصية",
      "أداء Instruments وحزم SPM وتكامل وتوقيع وTestFlight",
      "نشر App Store ومراجعة ومشروع ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "First Xcode app, Simulator, Preview, scene and view structure",
      "Swift: types, optionals, collections, functions, structs, enums, protocols",
      "SwiftUI: layout, modifiers, state, binding, lists, navigation, forms",
      "MVVM architecture, async concurrency, Codable networking, SwiftData and Keychain",
      "Media, maps, notifications, accessibility, Arabic localization, testing",
      "Animation, gestures, lifecycle, widgets, intents, security, privacy",
      "Instruments performance, SPM packages, CI/CD, signing, TestFlight",
      "App Store release and review, capstone with 100-point rubric and certificate",
    ],
    lessons: [...iosUnit1Lessons, ...iosUnit2Lessons, ...iosUnit3Lessons],
  },
  {
    slug: "compilers",
    code: "COMP",
    playgroundMode: "readonly",
    languageLabel: "Compilers / Python & LLVM",
    titleAr:
      "المترجمات (Compilers): من النص المصدري (Source Code) إلى شيفرة آلة ومترجم لغة مصغرة كامل",
    titleEn:
      "Compilers: From Source Code to Machine Code and a Complete Mini-Language Compiler",
    descriptionAr:
      "مسار جامعي متخصص في المترجمات ضمن عائلة علوم الحاسوب، بعد الخوارزميات وهياكل البيانات ومعمارية الحاسوب: نموذج ذهني لخط الأنابيب، تحليل معجمي بأتمتة منتهية، قواعد حرة السياق وغموض وأسبقية، انحدار تكراري وبرات، تحليل LL وLR ومولدات، تحليل دلالي بجداول رموز ونطاقات، أنظمة أنواع واستنتاج وتوحيد، ثم تمثيل وسيط وSSA ورسم تدفق، بيئة تشغيل وإطارات مكدس وإغلاقات، تحليل تدفق بيانات وحياة متغيرات، تحسينات محلية وحلقات وتضمين وتوجيه متجهي، اختيار تعليمات وجدولة، توزيع سجلات بتلوين رسم وتسريب، وصولًا إلى ربط وتحميل وABI، آلات افتراضية وJIT وإزالة تحسين، جمع قمامة بأجيال، تشخيصات وخوادم لغة وتحليل تزايدي، لغات مجال ومحوّلات وماكرو صحي، صحّة واختبار وفازينغ وإنتاج LLVM، ومشروع ختامي مترجم لغة مصغرة كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized compilers track in the computer science family, after algorithms, data structures, and computer architecture: pipeline mental model, lexical analysis with finite automata, context-free grammars, ambiguity, and precedence, recursive descent and Pratt parsing, LL and LR analysis and generators, semantic analysis with symbol tables and scopes, type systems, inference, and unification, then intermediate representation, SSA, and control-flow graphs, runtime, stack frames, and closures, dataflow analysis and liveness, local and loop optimizations, inlining, and vectorization, instruction selection and scheduling, register allocation by graph coloring and spilling, through linking, loading, and ABI, virtual machines, JIT, and deoptimization, generational garbage collection, diagnostics, language servers, and incremental analysis, DSLs, transpilers, and hygienic macros, correctness, testing, fuzzing, and production LLVM, and a complete mini-language compiler capstone with a 100-point rubric, interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "خط أنابيب ومعجمي وقواعد وتحليل نحوي ودلالي وأنواع",
      "تمثيل وسيط SSA وبيئة تشغيل وتدفق بيانات",
      "تحسينات محلية وحلقات وتضمين وتوجيه متجهي",
      "اختيار تعليمات وجدولة وتوزيع سجلات وتسريب",
      "ربط وتحميل وABI وآلات افتراضية وJIT وجمع قمامة",
      "تشخيصات وخوادم لغة وDSL ومحوّلات وماكرو",
      "صحّة واختبار وفازينغ وإنتاج LLVM",
      "مشروع ختامي مترجم لغة مصغرة بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Pipeline, lexer, grammars, parsing, semantics, and types",
      "SSA intermediate representation, runtime, and dataflow",
      "Local and loop optimizations, inlining, and vectorization",
      "Instruction selection, scheduling, register allocation, and spilling",
      "Linking, loading, ABI, virtual machines, JIT, and garbage collection",
      "Diagnostics, language servers, DSLs, transpilers, and macros",
      "Correctness, testing, fuzzing, and production LLVM",
      "Mini-language compiler capstone with 100-point rubric and certificate",
    ],
    lessons: [
      ...compilersUnit1Lessons,
      ...compilersUnit2Lessons,
      ...compilersUnit3Lessons,
    ],
  },
  {
    slug: "software-engineering",
    code: "SE",
    playgroundMode: "readonly",
    languageLabel: "Software Engineering / Python",
    titleAr:
      "هندسة البرمجيات: من المتطلبات والتصميم إلى منتج يعيش ويتطور (Software Engineering)",
    titleEn:
      "Software Engineering: From Requirements and Design to a Product That Lives and Evolves",
    descriptionAr:
      "مسار جامعي تأسيسي يفتتح عائلة هندسة البرمجيات قبل كورساتها المتخصصة: ما هندسة البرمجيات وأزمة البرمجيات وخصائص الجودة، دورة حياة تطوير البرمجيات وبواباتها والتحقق والمصادقة، نماذج عمليات شلال وV وحلزوني ورشيق واختيار النموذج، هندسة متطلبات وظيفية وغير وظيفية واستنباط أصحاب مصلحة، قصص مستخدم ومعايير قبول وقائمة منتج، مواصفة SRS وحالات استخدام وتتبع وإدارة تغيير، ثم مبادئ تصميم تماسك واقتران وSOLID، نمذجة UML أصناف وتسلسل وحالات، أساسيات معمارية ومونوليث معياري وخدمات مصغرة وسجلات قرار ADR، شيفرة نظيفة وإعادة هيكلة ودين تقني، تحكم إصدارات وتعاون فروع وطلبات دمج ومراجعة شيفرة، اختبار برمجيات وهرم اختبارات وقيم حدية وتغطية، وصولًا إلى جودة ومقاييس وتحليل ساكن وبوابات جودة، تقدير وتخطيط وإدارة مخاطر، Agile وScrum وKanban وتدفق، تكامل ونشر مستمرين وDevOps وموثوقية SLI/SLO، صيانة وتطور وأنظمة قديمة وخنق تدريجي وتوثيق حي، ومشروع ختامي منتج كامل بسلّم التقييم 100 نقطة وخارطة تعمق مهنية، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level foundations track opening the software engineering family before its specialized courses: what software engineering, the software crisis, and quality attributes are; the software development life cycle with gates, verification, and validation; process models waterfall, V-model, spiral, and agile with model choice; requirements engineering, functional and non-functional, with stakeholder elicitation; user stories, acceptance criteria, and product backlog; SRS specification, use cases, traceability, and change management; then design principles of cohesion, coupling, and SOLID; UML modeling of classes, sequence, and states; architecture essentials, modular monolith, microservices, and ADR decision records; clean code, refactoring, and technical debt; version control and collaboration with branches, pull requests, and code review; software testing, test pyramid, boundary values, and coverage; through quality, metrics, static analysis, and quality gates; estimation, planning, and risk management; Agile, Scrum, Kanban, and flow; continuous integration and delivery, DevOps, and SLI/SLO reliability; maintenance, evolution, legacy systems, gradual strangling, and living documentation; and a complete-product capstone with a 100-point rubric and career deepening roadmap, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "هندسة برمجيات ودورة حياة ونماذج عمليات (Foundations, SDLC, Process Models)",
      "متطلبات وقصص مستخدم ومواصفة وتتبع (Requirements, Stories, Specification)",
      "تصميم SOLID ونمذجة UML ومعمارية وADR (Design, UML, Architecture)",
      "شيفرة نظيفة وتعاون Git واختبار برمجيات (Clean Code, Collaboration, Testing)",
      "جودة ومقاييس وتقدير ومخاطر وAgile وتدفق (Quality, Estimation, Agile Flow)",
      "CI/CD وDevOps وموثوقية وصيانة وأنظمة قديمة (Delivery, Reliability, Legacy)",
      "مشروع ختامي منتج كامل وسلّم 100 وخارطة مهنة (Capstone and Career Roadmap)",
    ],
    roadmapEn: [
      "Software engineering, life cycle, and process models",
      "Requirements, user stories, specification, and traceability",
      "SOLID design, UML modeling, architecture, and ADR",
      "Clean code, Git collaboration, and software testing",
      "Quality, metrics, estimation, risk, Agile, and flow",
      "CI/CD, DevOps, reliability, maintenance, and legacy systems",
      "Complete-product capstone, 100-point rubric, and career roadmap",
    ],
    lessons: [
      ...softwareEngineeringUnit1Lessons,
      ...softwareEngineeringUnit2Lessons,
      ...softwareEngineeringUnit3Lessons,
    ],
  },
  {
    slug: "ui-ux-design",
    code: "UI/UX",
    playgroundMode: "readonly",
    languageLabel: "UI/UX Design / Figma",
    titleAr:
      "تصميم واجهات وتجربة المستخدم (UI/UX Design): من بحث المستخدم إلى منتج مختبر ومسلّم",
    titleEn: "UI/UX Design: From User Research to a Tested, Handed-Off Product",
    descriptionAr:
      "مسار جامعي في تصميم واجهات وتجربة المستخدم يفتتح عائلة التصميم وتجربة المستخدم في الكتالوج، مناسبًا للمبتدئ وذا قيمة للمطور: فرق UI وUX وتفكير تصميمي وقابلية استخدام، بحث مستخدم مقابلات واستبيانات وتحليلات بلا انحياز، شخصيات وخرائط تعاطف ورحلة، تعريف مشكلة ووظائف مطلوبة JTBD وعرض قيمة ومقاييس، معمارية معلومات وتنقل وبحث وفرز بطاقات واختبار شجرة، تدفقات مستخدم وحالات حافة، إطارات سلكية، ثم تسلسل بصري وغشتالت وطباعة عربية وألوان أدوار وتباين ووضع داكن، شبكات ومسافات وتجاوب واتجاهان، أنظمة تصميم ومكونات Figma برموز ومتغيرات وحالات، تفاعل وتفاعلات دقيقة وتغذية وتراجع، نمذجة تفاعلية بمتغيرات، إمكانية وصول WCAG وتصميم شامل، وصولًا إلى اختبار قابلية استخدام وتقييم إرشادي نيلسن ومقاييس HEART واختبار A/B أخلاقي، منصات هاتف وويب Material وHIG، تسليم وتعاون مطورين ومراجعة بناء، معرض أعمال ودراسة حالة ومسار مهني، ومشروع ختامي إعادة تصميم منتج كامل بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level UI/UX design track opening the Design & User Experience family in the catalog, beginner-friendly and valuable for developers: UI vs UX, design thinking, and usability; user research via interviews, surveys, and analytics without bias; personas, empathy and journey maps; problem definition, Jobs To Be Done, value proposition, and metrics; information architecture, navigation, search, card sorting, and tree testing; user flows and edge cases; wireframing; then visual hierarchy and Gestalt, Arabic typography, role colors, contrast, and dark mode; grids, spacing, responsiveness, and both directions; design systems and Figma components with tokens, variants, and states; interaction, microinteractions, feedback, and undo; interactive prototyping with variables; WCAG accessibility and inclusive design; through usability testing, Nielsen heuristic evaluation, HEART metrics and ethical A/B testing, mobile/web platforms with Material and HIG, handoff and developer collaboration with design QA, portfolio and case study with career path, and a capstone full product redesign with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "للمبتدئ إلى المتوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "UI وUX وتفكير تصميمي وقابلية استخدام ومقاييس",
      "بحث مستخدم وشخصيات ورحلات وتعريف مشكلة وJTBD",
      "معمارية معلومات وتدفقات وإطارات سلكية",
      "تسلسل بصري وطباعة عربية وألوان وشبكات وتجاوب",
      "أنظمة تصميم ومكونات Figma وتفاعل ونمذجة",
      "إمكانية وصول WCAG وتصميم شامل",
      "اختبار قابلية وإرشادي وHEART وA/B ومنصات",
      "تسليم ومعرض أعمال ومشروع ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "UI/UX, design thinking, usability, and metrics",
      "User research, personas, journeys, problem definition, JTBD",
      "Information architecture, flows, and wireframes",
      "Visual hierarchy, Arabic typography, color, grids, responsiveness",
      "Design systems, Figma components, interaction, prototyping",
      "WCAG accessibility and inclusive design",
      "Usability and heuristic testing, HEART, A/B, platforms",
      "Handoff, portfolio, and capstone with 100-point rubric and certificate",
    ],
    lessons: [...uiUxUnit1Lessons, ...uiUxUnit2Lessons, ...uiUxUnit3Lessons],
  },
  {
    slug: "computer-architecture",
    code: "ARCH",
    playgroundMode: "readonly",
    languageLabel: "Computer Architecture / RISC-V & Systems",
    titleAr:
      "معمارية الحاسوب (Computer Architecture): من البت والبوابات إلى المعالج والذاكرة والمسرّعات",
    titleEn:
      "Computer Architecture: From Bits and Gates to Processor, Memory, and Accelerators",
    descriptionAr:
      "مسار جامعي في معمارية الحاسوب من الصفر بلا خلفية، على حاسوب مصغر تبنيه قطعة قطعة طوال الكورس: ما المعمارية وأدواتها وأول نجاح بسجلّ يجمع، بتات وبايتات وأنظمة أعداد، متمم ثنائي وتجاوز، فاصلة عائمة IEEE 754، منطق بولياني وبوابات، دوائر توافقية وجامعات وALU، سجلات وساعة وآلات حالة، ثم فون نيومان ودورة جلب وفك وتنفيذ، ISA وسجلات وأنماط عنونة، لغة تجميع RISC-V عملية، مسار بيانات ووحدة تحكم، خط أنابيب ومخاطر وتنبؤ تفرع، أداء CPI وقانون أمدال، مقاطعات وإدخال/إخراج وDMA، وصولًا إلى هرمية ذاكرة ومحلية، مخبئية بتخطيط وسياسات وAMAT، ذاكرة افتراضية وTLB، تعدد أنوية واتساق مخبئيات، وحدات رسوم وSIMD ومسرّعات ذكاء اصطناعي، طاقة وموثوقية وأمن عتاد، ومشروع ختامي تصميم حاسوب مصغر كامل بروبرك 100 نقطة وبوابات وحدات 60% وشهادة، مع محاكاة تفاعلية في كل درس وأمثلة Python محاكاة بمخرجات حرفية.",
    descriptionEn:
      "A university-level computer architecture track from zero with no background, on a miniature computer you build piece by piece throughout: what architecture is, its tools, and a first register-addition success; bits, bytes, and number systems; two's complement and overflow; IEEE 754 floating point; Boolean logic and gates; combinational circuits, adders, and ALU; registers, clock, and state machines; then von Neumann fetch-decode-execute, ISA, registers, and addressing modes, hands-on RISC-V assembly, datapath and control unit, pipelining, hazards, and branch prediction, CPI performance and Amdahl's law, interrupts, I/O, and DMA, through memory hierarchy and locality, cache mapping, policies, and AMAT, virtual memory and TLB, multicore and cache coherence, GPUs, SIMD, and AI accelerators, power, reliability, and hardware security, ending in a complete miniature-computer design capstone with a 100-point rubric, 60% unit gates, a certificate, an interactive simulation in every lesson, and Python simulation examples with literal outputs.",
    levelAr: "مبتدئ إلى متوسط · من الصفر بلا خلفية",
    levelEn: "Beginner to intermediate · from zero, no background",
    roadmapAr: [
      "بتات وأعداد ومتمم ثنائي وفاصلة عائمة وبوابات ودوائر وسجلات",
      "فون نيومان وISA وتجميع RISC-V ومسار بيانات وتحكم",
      "خط أنابيب ومخاطر وأداء CPI وأمدال ومقاطعات وDMA",
      "هرمية ذاكرة ومخبئية وذاكرة افتراضية وTLB",
      "تعدد أنوية واتساق ووحدات رسوم وSIMD ومسرّعات",
      "طاقة وموثوقية وأمن عتاد وقنوات جانبية",
      "مشروع حاسوب مصغر كامل بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Bits, numbers, two's complement, floating point, gates, circuits, registers",
      "Von Neumann, ISA, RISC-V assembly, datapath, and control",
      "Pipelining, hazards, CPI performance, Amdahl, interrupts, DMA",
      "Memory hierarchy, cache, virtual memory, and TLB",
      "Multicore, coherence, GPUs, SIMD, and accelerators",
      "Power, reliability, hardware security, and side channels",
      "Complete miniature-computer capstone, 100-point rubric, certificate",
    ],
    lessons: [...archUnit1Lessons, ...archUnit2Lessons, ...archUnit3Lessons],
  },
  {
    slug: "assembly-fundamentals",
    code: "ASM",
    playgroundMode: "readonly",
    languageLabel: "Assembly / x86-64 & ARM64",
    titleAr:
      "أساسيات لغة التجميع (Assembly Fundamentals): من دورة جلب وفك وتنفيذ إلى مكتبة مختبرة ومقاسة",
    titleEn:
      "Assembly Fundamentals: From Fetch-Decode-Execute to a Tested, Measured Library",
    descriptionAr:
      "مسار جامعي في لغة التجميع بمدخل فهم آلة يخدم C والمترجمات والأمن الدفاعي، على x86-64 أساسًا مع مقارنة ARM64: دورة جلب وفك وتنفيذ وأول دالة تجمع سجلين، تمثيل بيانات ست عشري ومتمم ثنائي وترتيب بايتات وتوسيع إشارة، سجلات وأحجام فرعية، تعليمات حساب ومنطق وإزاحات وأعلام، ذاكرة وأنماط عنونة وRIP-relative، ثم مقارنة وقفز موقع وغير موقع، حلقات ومصفوفات وقراءة مخرجات مترجم -O2، مكدس ومنطقة حمراء، نداءات واتفاقية System V ومحاذاة، إطارات ومحليات، نصوص وبنى وحشو محاذاة، وصولًا إلى نداءات نظام لينكس write وexit بلا مكتبة، أدوات nasm وgcc وobjdump وreadelf وقراءة ELF، ربط بـC باتجاهين وقراءة -O0 مقابل -O2، تصحيح gdb وأمان دفاعي NX وكناري وASLR في مختبرات مصرحة، SIMD وأداء وقياس، ومشروع ختامي مكتبة تجميع وبرنامج سطر أوامر باختبارات آلية وسلّم 100 نقطة، بمحاكاة تنفيذ تعليمات تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة، وأمثلة مجمعة ومشغلة فعليًا بـgcc حيث صرح بذلك.",
    descriptionEn:
      "A university-level assembly track with a machine-understanding entry serving C, compilers, and defensive security, primarily x86-64 with ARM64 comparison: fetch-decode-execute and a first register-add function, hex data representation, two's complement, byte order and sign extension, registers and sub-sizes, arithmetic, logic, shifts and flags, memory addressing modes and RIP-relative, then signed vs unsigned comparison and jumps, loops and arrays reading -O2 compiler output, stack and red zone, calls, System V convention and alignment, frames and locals, strings, structs and alignment padding, through Linux syscalls write and exit without libc, nasm, gcc, objdump, readelf tools and ELF reading, two-way C interop reading -O0 vs -O2, gdb debugging and defensive NX, canary and ASLR security in authorised labs, SIMD performance and measurement, and a capstone assembly library and CLI with automated tests and a 100-point rubric, an interactive instruction-execution simulation in lesson one, 60% unit gates, a certificate, and examples actually assembled and run with gcc where stated.",
    levelAr: "من الصفر في التجميع إلى متوسط متقدم",
    levelEn: "From zero in assembly to upper-intermediate",
    roadmapAr: [
      "جلب وفك وتنفيذ وأول دالة تجمع سجلين",
      "تمثيل بيانات وسجلات x86-64 ومقارنة ARM64",
      "تعليمات وأعلام وعنونة ذاكرة وRIP-relative",
      "قفز وحلقات ومصفوفات وقراءة مخرجات مترجم",
      "مكدس ونداءات واتفاقية System V وإطارات",
      "نصوص وبنى ونداءات نظام وأدوات ELF",
      "ربط C وتصحيح وأمان دفاعي وSIMD وقياس",
      "مشروع مكتبة وCLI مختبر بسلم 100 وشهادة",
    ],
    roadmapEn: [
      "Fetch-decode-execute and first register-add function",
      "Data representation, x86-64 registers, ARM64 comparison",
      "Instructions, flags, memory addressing, RIP-relative",
      "Jumps, loops, arrays, reading compiler output",
      "Stack, calls, System V convention, frames",
      "Strings, structs, syscalls, ELF tools",
      "C interop, debugging, defensive security, SIMD, measurement",
      "Tested library and CLI capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...assemblyUnit1Lessons,
      ...assemblyUnit2Lessons,
      ...assemblyUnit3Lessons,
    ],
  },
  {
    slug: "logic",
    code: "LOG",
    playgroundMode: "python",
    languageLabel: "Mathematical Logic / Proof & Verification",
    titleAr:
      "المنطق الرياضي (Mathematical Logic): من القضايا والبراهين إلى النماذج والتحقق",
    titleEn:
      "Mathematical Logic: From Propositions and Proofs to Models and Verification",
    descriptionAr:
      "مسار جامعي في المنطق الرياضي من الصفر بلا خلفية، على فاحص منطقي تبنيه خطوة خطوة طوال الكورس: ما المنطق وأدواته وأول نجاح بفاحص جدول حقيقة، قضايا وروابط وترجمة دقيقة، جداول حقيقة وتحصيل وتناقض، استلزام وتكافؤ وعكس نقيض وضروري وكافٍ، قوانين تكافؤ ودي مورغان وتبسيط، صيغ طبيعية DNF وCNF وقابلية إرضاء SAT، ثم محمولات ومكممات ومجالات، نفي مكممات وتداخل وترتيب واعتماد شاهد، حجج وقواعد استدلال ومغالطات، طرق برهان مباشر وعكس نقيض وتناقض وحالات، استقراء رياضي ضعيف وقوي وبنيوي وثوابت حلقات، استنتاج طبيعي وبرهان صوري ومدقق آلي، وصولًا إلى جبر بولياني ودوائر، منطق أولي ونماذج ودلالة ونماذج مضادة، قابلية حسم وتوقف وغودل، منطق شرطي وزمني وأمان وحيوية، منطق في برمجة ومواصفات وتحقق، ومشروع ختامي مواصفة وبرهان وفاحص منطقي بروبرك 100 نقطة وبوابات وحدات 60% وشهادة، مع محاكاة تفاعلية في كل درس وأمثلة Python بمخرجات حرفية.",
    descriptionEn:
      "A university-level mathematical logic track from zero with no background, on a logic checker you build step by step throughout: what logic is, its tools, and a first truth-table-checker success; propositions, connectives, and accurate translation; truth tables, tautology, and contradiction; implication, equivalence, contrapositive, necessary and sufficient; equivalence laws, De Morgan, and simplification; DNF and CNF normal forms and SAT satisfiability; then predicates, quantifiers, and domains, quantifier negation, nesting, order, and witness dependence, arguments, inference rules, and fallacies, direct, contrapositive, contradiction, and case proofs, weak, strong, and structural induction with loop invariants, natural deduction, formal proof, and automatic checking, through Boolean algebra and circuits, first-order logic, models, semantics, and countermodels, decidability, halting, and Gödel, modal and temporal logic with safety and liveness, logic in programming, specifications, and verification, ending in a specification, proof, and logic-checker capstone with a 100-point rubric, 60% unit gates, a certificate, an interactive simulation in every lesson, and Python examples with literal outputs.",
    levelAr: "مبتدئ إلى متوسط · من الصفر بلا خلفية",
    levelEn: "Beginner to intermediate · from zero, no background",
    roadmapAr: [
      "قضايا وروابط وجداول حقيقة واستلزام ودي مورغان وSAT",
      "محمولات ومكممات ونفي وتداخل وترتيب واعتماد شاهد",
      "حجج وقواعد استدلال وطرق برهان واستقراء بأنواعه",
      "استنتاج طبيعي وبرهان صوري ومدقق آلي",
      "جبر بولياني ومنطق أولي ونماذج وحسم وغودل",
      "منطق زمني وأمان وحيوية ومواصفات وتحقق برامج",
      "مشروع مواصفة وبرهان وفاحص بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Propositions, connectives, truth tables, implication, De Morgan, SAT",
      "Predicates, quantifiers, negation, nesting, order, witness dependence",
      "Arguments, inference rules, proof methods, induction kinds",
      "Natural deduction, formal proof, automatic checker",
      "Boolean algebra, first-order logic, models, decidability, Gödel",
      "Temporal logic, safety, liveness, specifications, program verification",
      "Specification, proof, and checker capstone, 100-point rubric, certificate",
    ],
    lessons: [...logicUnit1Lessons, ...logicUnit2Lessons, ...logicUnit3Lessons],
  },
  {
    slug: "probability-statistics",
    code: "STAT",
    playgroundMode: "python",
    languageLabel: "Python / Statistics",
    titleAr:
      "الاحتمالات والإحصاء (Probability and Statistics): من أول نرد إلى دراسة استدلالية كاملة",
    titleEn:
      "Probability and Statistics: From Your First Die Roll to a Complete Inferential Study",
    descriptionAr:
      "مسار جامعي في الرياضيات من الصفر بلا أي خلفية سابقة، ضمن مجال الرياضيات: تجربة عشوائية وفضاء عينة وحدث، عدّ وتباديل وتوافيق، قواعد احتمال واحتمال شرطي واستقلال وقاعدة بايز وأشجار، وصف بيانات بجداول ورسوم، مقاييس مركز وانتشار ودرجات معيارية، متغيرات عشوائية وقيمة متوقعة، توزيعات ذات حدين وبواسون وهندسية ومنتظمة وأسية وطبيعية، توزيعات عينات ونظرية حد مركزي ومحاكاة مونت كارلو، ثم استدلال كامل: تقدير وفترات ثقة لمتوسطات ونسب، اختبار فرضيات وقيم p، اختبارات t ومربع كاي وتحليل تباين، ارتباط وانحدار خطي ومتعدد واختيار نموذج، ومشروع ختامي دراسة إحصائية كاملة بروبرك 100 نقطة، بأمثلة Python بمخرجات حرفية ومحاكاة تفاعلية وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university mathematics track from zero with no prior background, in the Mathematics domain: random experiments, sample spaces, and events; counting, permutations, and combinations; probability rules, conditional probability, independence, Bayes' rule, and trees; describing data with tables and charts; measures of center and spread and z-scores; random variables and expected value; binomial, Poisson, geometric, uniform, exponential, and normal distributions; sampling distributions, the central limit theorem, and Monte Carlo simulation; then full inference: estimation and confidence intervals for means and proportions, hypothesis testing and p-values, t-tests, chi-square, and ANOVA, correlation and linear and multiple regression with model choice, and a complete statistical study capstone with a 100-point rubric, Python examples with literal outputs, interactive simulations, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "تجربة عشوائية وفضاء عينة وعدّ وتباديل وتوافيق",
      "قواعد احتمال وشرطي واستقلال وبايز وأشجار",
      "وصف بيانات ومركز وانتشار ودرجات معيارية ومشروع وحدة",
      "متغيرات عشوائية وقيمة متوقعة وتوزيعات منفصلة ومتصلة",
      "توزيع طبيعي وعينات وحد مركزي ومونت كارلو",
      "تقدير وفترات ثقة لمتوسطات ونسب",
      "فرضيات وقيم p واختبارات t ومربع كاي وتباين",
      "ارتباط وانحدار ودراسة ختامية بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Random experiments, sample spaces, counting, permutations, combinations",
      "Probability rules, conditional, independence, Bayes, trees",
      "Describing data, center, spread, z-scores, unit project",
      "Random variables, expected value, discrete and continuous distributions",
      "Normal distribution, sampling, central limit, Monte Carlo",
      "Estimation and confidence intervals for means and proportions",
      "Hypotheses, p-values, t-tests, chi-square, ANOVA",
      "Correlation, regression, capstone study rubric 100, certificate",
    ],
    lessons: [
      ...probabilityUnit1Lessons,
      ...probabilityUnit2Lessons,
      ...probabilityUnit3Lessons,
    ],
  },
  {
    slug: "calculus",
    code: "CALC",
    playgroundMode: "python",
    languageLabel: "Python / Calculus",
    titleAr:
      "التفاضل والتكامل (Calculus): من أول معدل تغير إلى نمذجة رياضية كاملة",
    titleEn:
      "Calculus: From Your First Rate of Change to Complete Mathematical Modeling",
    descriptionAr:
      "مسار جامعي في الرياضيات من الصفر بلا أي خلفية سابقة، ضمن مجال الرياضيات: دوال ومعدلات تغير، نهايات حدسًا وحسابًا، اتصال وقيمة وسيطة، تعريف مشتقة ومماس، قواعد قوة وضرب وقسمة وسلسلة ومثلثات وأسية ولوغاريتمية، تطبيقات مشتقة وتحسين، مشتقات عكسية وتكاملات غير محددة، مجاميع ريمان وتكامل محدد، نظرية أساسية للتفاضل والتكامل، تعويض وتجزئة، مساحة وحجم، تكاملات معتلة ولوبيتال، معادلات تفاضلية ونمو، متتاليات ومتسلسلات وتقارب وتايلور، مشتقات جزئية وتدرج وتكاملات مزدوجة وتحسين متعدد، تطبيقات تعلم آلة وفيزياء، ومشروع ختامي نموذج رياضي كامل بروبرك 100 نقطة، بأمثلة Python بمخرجات حرفية ومحاكاة تفاعلية وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university mathematics track from zero with no prior background, in the Mathematics domain: functions and rates of change; limits by intuition and computation; continuity and intermediate value; derivative definition and tangent; power, product, quotient, chain, trigonometric, exponential, and logarithmic rules; derivative applications and optimization; antiderivatives and indefinite integrals; Riemann sums and definite integral; the fundamental theorem of calculus; substitution and parts; area and volume; improper integrals and L'Hôpital; differential equations and growth; sequences, series, convergence, and Taylor; partial derivatives, gradient, double integrals, and multivariable optimization; machine learning and physics applications; and a complete mathematical model capstone with a 100-point rubric, Python examples with literal outputs, interactive simulations, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "دوال ومعدلات ونهايات واتصال وقيمة وسيطة",
      "تعريف مشتقة وقواعد وسلسلة ومثلثات وأسية ولوغاريتمية",
      "تطبيقات مشتقة وتحسين ومشروع وحدة",
      "مشتقات عكسية وريمان وتكامل محدد ونظرية أساسية",
      "تعويض وتجزئة ومساحة وحجم ومعتلة ولوبيتال",
      "معادلات تفاضلية ونمو ومشروع وحدة",
      "متتاليات ومتسلسلات وتايلور وجزئية وتدرج ومزدوجة",
      "تعلم آلة وفيزياء ونموذج ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Functions, rates, limits, continuity, intermediate value",
      "Derivative definition, rules, chain, trig, exp, log",
      "Derivative applications, optimization, unit project",
      "Antiderivatives, Riemann, definite integral, fundamental theorem",
      "Substitution, parts, area, volume, improper, L'Hôpital",
      "Differential equations, growth, unit project",
      "Sequences, series, Taylor, partials, gradient, double integrals",
      "Machine learning, physics, capstone model rubric 100, certificate",
    ],
    lessons: [
      ...calculusUnit1Lessons,
      ...calculusUnit2Lessons,
      ...calculusUnit3Lessons,
    ],
  },
  {
    slug: "data-science",
    code: "DSci",
    playgroundMode: "python",
    languageLabel: "Python / pandas / Statistics",
    titleAr:
      "علوم البيانات (Data Science): من الصفر بلا خلفية إلى نموذج متحقق ومشروع محفظة",
    titleEn:
      "Data Science: From Zero With No Background to a Validated Model and Portfolio Project",
    descriptionAr:
      "مسار جامعي في علوم البيانات من الصفر بلا أي خلفية، بأدوات Python وجداول بيانات وأول نجاح من الدرس الأول: أساس Python للبيانات، جداول وCSV وpandas، تنظيف مفقود ومكرر وأنواع، تجميع وربط وSQL، إحصاء وصفي وتوزيعات وتصور صادق، ثم احتمالات وعينات وتحيز، استدلال وفترات ثقة وقيمة p، ارتباط وانحدار خطي ومتعدد وتقييم وتسرب، تصنيف لوجستي ومصفوفة ارتباك، أشجار وغابات، تجميع وPCA، وصولًا إلى هندسة خصائص وخطوط معالجة وضبط نماذج وسلاسل زمنية وتصنيف نصوص عربية وتجارب A/B ونشر ومراقبة وأخلاقيات، ومشروع ختامي محفظة بسلم تقييم 100 نقطة، بمحاكاة تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level data science track from zero with no background, using Python and spreadsheets with a first success in lesson one: Python essentials for data, tables, CSV and pandas, cleaning missing, duplicates and types, groupby, merge and SQL, descriptive statistics, distributions and honest visualisation, then probability, sampling and bias, inference with confidence intervals and p-values, correlation, linear and multiple regression with evaluation and leakage, logistic classification and confusion matrices, trees and forests, clustering and PCA, through feature engineering and pipelines, model tuning, time series, Arabic text classification, A/B testing, deployment, monitoring and ethics, ending in a portfolio capstone with a 100-point rubric, an interactive simulation in the first lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر بلا خلفية إلى متوسط متقدم",
    levelEn: "From zero, no background, to upper-intermediate",
    roadmapAr: [
      "أدوات Python وجداول وأول نجاح بمتوسط مبيعات",
      "pandas وتنظيف وتجميع وربط وSQL وإحصاء وتصور",
      "احتمالات وعينات واستدلال وفترات ثقة وقيمة p",
      "انحدار وتصنيف وأشجار وتجميع بلا تسرب",
      "خصائص وخطوط معالجة وضبط وتحقق متقاطع",
      "سلاسل زمنية ونصوص عربية وتجارب A/B سببية",
      "نشر ومراقبة انحراف وأخلاقيات وعدالة",
      "مشروع محفظة ختامي بسلم 100 وشهادة",
    ],
    roadmapEn: [
      "Python and spreadsheet tools, first average-sales success",
      "pandas, cleaning, groupby, merge, SQL, statistics, visualisation",
      "Probability, sampling, inference, confidence intervals, p-values",
      "Regression, classification, trees, clustering without leakage",
      "Features, pipelines, tuning, and cross-validation",
      "Time series, Arabic text, and causal A/B testing",
      "Deployment, drift monitoring, ethics, and fairness",
      "Portfolio capstone with 100-point rubric and certificate",
    ],
    lessons: [
      ...dataScienceUnit1Lessons,
      ...dataScienceUnit2Lessons,
      ...dataScienceUnit3Lessons,
    ],
  },
  {
    slug: "business-intelligence",
    code: "BI",
    playgroundMode: "python",
    languageLabel: "BI / SQL / DAX / Dashboards",
    titleAr:
      "ذكاء الأعمال (Business Intelligence): من الصفر بلا خلفية إلى لوحة تنفيذية معتمدة",
    titleEn:
      "Business Intelligence: From Zero With No Background to a Certified Executive Dashboard",
    descriptionAr:
      "مسار جامعي في ذكاء الأعمال من الصفر بلا أي خلفية، بجدول بيانات وأدوات لوحات وأول لوحة مبيعات من الدرس الأول: أسئلة أعمال ومؤشرات KPI وتعريفات مقاييس، مصادر CSV وSQL وواجهات، نمذجة نجمية حقائق وأبعاد وحبيبية، تنظيف وتحويل Power Query وETL، حسابات DAX وسياق تصفية، تصميم لوحات وتجربة بصرية، ثم SQL تحليلي ونوافذ، مستودع وطبقات ميدالية، جودة ونسب وتوثيق، أمن صفوف وحوكمة، أداء وتجميعات وتحديث تزايدي، تحليلات مبيعات وتسويق قمع وأفواج واحتفاظ ومالية وعمليات هامش ومخزون، وصولًا إلى تنبؤ وسيناريوهات وتنبيهات وتقارير مجدولة وخدمة ذاتية وطبقة دلالية وقصة بيانات ومقارنة أدوات وحوكمة وتبني وقيمة، ومشروع ختامي لوحة تنفيذية معتمدة بسلم تقييم 100 نقطة، بمحاكاة تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level business intelligence track from zero with no background, using spreadsheets and dashboard tools with a first sales dashboard in lesson one: business questions, KPIs and metric definitions, CSV, SQL and API sources, star-schema fact and dimension modelling with grain, Power Query and ETL cleaning and transformation, DAX measures and filter context, dashboard design and visual UX, then analytical SQL and windows, warehouse medallion layers, data quality, lineage and documentation, row-level security and governance, performance, aggregations and incremental refresh, sales and marketing funnel, cohort and retention analytics and finance and operations margin and inventory, through forecasting and what-if scenarios, alerts and scheduled reports, self-service semantic layers, data storytelling, tool comparison, governance, adoption and value, ending in a certified executive-dashboard capstone with a 100-point rubric, an interactive simulation in the first lesson, 60% unit gates, and a certificate.",
    levelAr: "من الصفر بلا خلفية إلى متوسط متقدم",
    levelEn: "From zero, no background, to upper-intermediate",
    roadmapAr: [
      "جدول بيانات وأداة لوحات وأول لوحة مبيعات",
      "مؤشرات KPI وتعريفات مقاييس ومصادر بيانات",
      "نمذجة نجمية وتنظيف ETL وحسابات DAX",
      "تصميم لوحات وSQL تحليلي ومستودع طبقات",
      "جودة ونسب وأمن صفوف وأداء وتجميعات",
      "قمع وأفواج وهامش ومخزون وتنبؤ وسيناريوهات",
      "تنبيهات وخدمة ذاتية وقصة بيانات وأدوات وحوكمة",
      "مشروع لوحة تنفيذية معتمدة بسلم 100 وشهادة",
    ],
    roadmapEn: [
      "Spreadsheet, dashboard tool, and first sales dashboard",
      "KPIs, metric definitions, and data sources",
      "Star schema, ETL cleaning, and DAX measures",
      "Dashboard design, analytical SQL, and layered warehouse",
      "Quality, lineage, row security, performance, aggregations",
      "Funnel, cohorts, margin, inventory, forecast, scenarios",
      "Alerts, self-service, storytelling, tools, and governance",
      "Certified executive-dashboard capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...businessIntelligenceUnit1Lessons,
      ...businessIntelligenceUnit2Lessons,
      ...businessIntelligenceUnit3Lessons,
    ],
  },
  {
    slug: "data-engineering",
    code: "DE",
    playgroundMode: "readonly",
    languageLabel: "Data Engineering / Python · SQL · Spark · Kafka",
    titleAr:
      "هندسة البيانات (Data Engineering): من أول خط بيانات (Pipeline) إلى منصة متجر إنتاجية موثوقة",
    titleEn:
      "Data Engineering: From Your First Pipeline to a Reliable Production Store Platform",
    descriptionAr:
      "مسار جامعي متخصص في هندسة البيانات ضمن مجال تحليل وهندسة البيانات بعد أساسيات SQL وPython وقواعد البيانات، على متجر سند يرافقك طوال الكورس ومن الصفر بأدوات مجانية محلية: دور مهندس البيانات وأول خط DuckDB، صيغ CSV وJSON وParquet وAvro ومخططات، SQL تحويلات CTE ونوافذ وإزالة تكرار ودمج، ETL بـPython بمعالجة أخطاء وسجلات، استقبال API وملفات ومنطقة هبوط، قواعد بيانات وCDC وعلامات مائية، نمذجة مستودع نجمي وSCD، ثم ELT وdbt مختبر، Spark دفعي وخلط وانحراف، Kafka أحداث وتسليم موثوق، معالجة تدفق بنوافذ وعلامات، بحيرة Delta وIceberg وسفر زمني، جودة وعقود وحجر، تنسيق Airflow وملء خلفي، وصولًا إلى اختبار ونشر مستمر ومراقبة وسلالة وSLA وأمن وخصوصية وحوكمة وأداء وكلفة ومنصات سحابية وتصميم معمارية بمقايضات وADR، ومشروع ختامي منصة بيانات متكاملة بروبرك 100 نقطة، بمحاكاة تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized data engineering track in the data analysis and engineering domain after SQL, Python, and database fundamentals, on the Sanad Store accompanying you throughout and from zero with free local tools: the data engineer role and first DuckDB pipeline; CSV, JSON, Parquet, Avro formats and schemas; SQL transforms with CTEs, windows, deduplication, and merge; Python ETL with error handling and logging; API and file ingestion with a landing zone; databases, CDC, and watermarks; star-schema warehouse modeling and SCD; then tested ELT with dbt, batch Spark with shuffle and skew, Kafka events and reliable delivery, stream processing with windows and watermarks, Delta and Iceberg lakehouse with time travel, quality, contracts, and quarantine, Airflow orchestration and backfill; through testing and CI/CD, observability, lineage and SLAs, security, privacy, and governance, performance and cost, cloud data platforms, and architecture design with trade-offs and ADRs, ending in a complete data platform capstone with a 100-point rubric, an interactive simulation in the first lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم · من الصفر بأدوات مجانية",
    levelEn: "Beginner to advanced · from zero with free tools",
    roadmapAr: [
      "دور مهندس البيانات وأول خط DuckDB وصيغ ومخططات",
      "SQL تحويلات وETL Python واستقبال وCDC وعلامات",
      "نمذجة نجمي وSCD وdbt مختبر وسلالة",
      "Spark وKafka وتدفق نوافذ وبحيرة Delta وIceberg",
      "جودة وعقود وحجر وتنسيق Airflow وملء خلفي",
      "اختبار ونشر ومراقبة وSLA وأمن وخصوصية وحوكمة",
      "أداء وكلفة ومنصات سحابية وتصميم ADR",
      "مشروع منصة بيانات بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Data engineer role, first DuckDB pipeline, formats, schemas",
      "SQL transforms, Python ETL, ingestion, CDC, watermarks",
      "Star modeling, SCD, tested dbt, and lineage",
      "Spark, Kafka, stream windows, Delta and Iceberg lakehouse",
      "Quality, contracts, quarantine, Airflow orchestration, backfill",
      "Testing, delivery, observability, SLA, security, privacy, governance",
      "Performance, cost, cloud platforms, ADR architecture design",
      "Data platform capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...dataEngineeringUnit1Lessons,
      ...dataEngineeringUnit2Lessons,
      ...dataEngineeringUnit3Lessons,
    ],
  },
  {
    slug: "google-cloud",
    code: "GCP",
    playgroundMode: "readonly",
    languageLabel: "Google Cloud / GCP · gcloud · Cloud Run · BigQuery",
    titleAr:
      "أساسيات Google Cloud (Google Cloud Fundamentals): من أول مشروع وميزانية إلى منصة متجر آمنة موثوقة",
    titleEn:
      "Google Cloud Fundamentals: From Your First Project and Budget to a Secure, Reliable Store Platform",
    descriptionAr:
      "مسار جامعي في أساسيات Google Cloud ضمن مجال الحوسبة السحابية، على منصة متجر سند ترافقك طوال الكورس ومن الصفر بحساب ومتصفح وميزانية تحميك قبل أي مورد مدفوع: مشروع وفوترة وgcloud وCloud Shell، تسلسل هرمي وIAM وحسابات خدمة بأقل امتياز، Compute Engine وCloud Storage وVPC وجدار ناري وقواعد Cloud SQL وFirestore وBigtable ونشر Cloud Run بمراجعات وحركة تدريجية، ثم GKE Autopilot ودوال أحداث وPub/Sub وBigQuery مقسم مجمع وDataflow وDataproc وComposer وحافة موازنة وCDN وDNS وArmor وبنية Terraform ككود، وصولًا إلى مراقبة وسجلات وSLO وأمن KMS وSecret Manager وسياسات منظمة ونشر Cloud Build وArtifact Registry وموثوقية واسترداد RTO وRPO وكلفة FinOps وتصميم معمارية وترحيل مرحلي وADR، ومشروع ختامي منصة متجر سحابية كاملة بروبرك 100 نقطة، بمحاكاة تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level Google Cloud fundamentals track in the cloud computing domain, on the Sanad Store platform accompanying you throughout and from zero with an account, a browser, and a budget protecting you before any paid resource: project, billing, gcloud, and Cloud Shell; hierarchy, IAM, and least-privilege service accounts; Compute Engine, Cloud Storage, VPC and firewall, Cloud SQL, Firestore, and Bigtable databases, and Cloud Run deployment with revisions and gradual traffic; then GKE Autopilot, event functions, Pub/Sub, partitioned and clustered BigQuery, Dataflow, Dataproc, and Composer, load-balancing, CDN, DNS, and Armor edge, and Terraform infrastructure as code; through observability, logging, and SLOs, KMS and Secret Manager security with organization policies, Cloud Build and Artifact Registry delivery, reliability and RTO/RPO recovery, FinOps cost, and architecture design with phased migration and ADRs, ending in a complete cloud store platform capstone with a 100-point rubric, an interactive simulation in the first lesson, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم · من الصفر بميزانية تحميك",
    levelEn: "Beginner to advanced · from zero with a protective budget",
    roadmapAr: [
      "مشروع وميزانية وgcloud وIAM وحسابات خدمة",
      "حوسبة وتخزين وVPC وقواعد مدارة وCloud Run",
      "GKE ودوال وPub/Sub وBigQuery وخطوط مدارة",
      "حافة موازنة وCDN وDNS وArmor وTerraform",
      "مراقبة وSLO وأمن KMS وأسرار وسياسات منظمة",
      "نشر مستمر وموثوقية واسترداد وكلفة FinOps",
      "تصميم معمارية وترحيل مرحلي وADR",
      "مشروع منصة سحابية بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Project, budget, gcloud, IAM, service accounts",
      "Compute, storage, VPC, managed databases, Cloud Run",
      "GKE, functions, Pub/Sub, BigQuery, managed pipelines",
      "Load-balancing, CDN, DNS, Armor edge, Terraform",
      "Observability, SLO, KMS security, secrets, org policies",
      "Continuous delivery, reliability, recovery, FinOps cost",
      "Architecture design, phased migration, ADRs",
      "Cloud platform capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...googleCloudUnit1Lessons,
      ...googleCloudUnit2Lessons,
      ...googleCloudUnit3Lessons,
    ],
  },
  {
    slug: "site-reliability-engineering",
    code: "SRE",
    playgroundMode: "readonly",
    languageLabel: "SRE / Python & Prometheus",
    titleAr:
      "هندسة موثوقية المواقع (Site Reliability Engineering): من أول قياس نجاح إلى جاهزية إنتاج موسم ذروة",
    titleEn:
      "Site Reliability Engineering: From Your First Success Measurement to Peak-Season Production Readiness",
    descriptionAr:
      "مسار جامعي من الصفر في هندسة موثوقية المواقع ضمن عائلة DevOps والموثوقية، على خدمة متجر ترافقك طوال الكورس: موثوقية من منظور مستخدم وعمل يدوي متكرر Toil، رياضيات توافر ومئويات، مؤشرات وأهداف وميزانية خطأ SLI/SLO، إشارات ذهبية وRED/USE بـPrometheus وGrafana، قابلية ملاحظة مقاييس وسجلات وتتبعات OpenTelemetry، تنبيه معدل احتراق ومناوبة وكتيبات، ثم إدارة حوادث وخطورة وأدوار، منهجية استكشاف أخطاء وتخفيف، مراجعة بلا لوم، تخطيط سعة واختبار حمل، أداء وكاش وطوابير وفشل متسلسل، أنماط مهلات وإعادة وقاطع دائرة، إطلاق Canary وأعلام ميزات ورجوع، أتمتة وبنية ككود، هندسة فوضى وأيام محاكاة، استعادة كوارث RTO/RPO متعددة مناطق، أمن أقل امتياز وأسرار، كلفة موثوقية FinOps، تنظيم SRE ومراجعة جاهزية PRR، ومشروع ختامي جاهزية إنتاج موسم ذروة بمحاكاة حادثة وروبرك 100 نقطة، بتفاعلية درس أول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level from-zero SRE track in the DevOps and reliability family, on a store service accompanying you throughout: user-perspective reliability and toil; availability and percentile math; SLI/SLO and error budgets; golden signals and RED/USE with Prometheus and Grafana; observability metrics, logs, and OpenTelemetry traces; burn-rate alerting, on-call, and runbooks; then incident management, severity and roles; troubleshooting and mitigation methodology; blameless postmortems; capacity planning and load testing; performance, caching, queues, and cascading failure; timeout, retry, and circuit-breaker patterns; canary releases, feature flags, and rollback; automation and infrastructure as code; chaos engineering and game days; multi-region disaster recovery RTO/RPO; least-privilege and secrets security; reliability cost FinOps; SRE organization and production readiness review; and a peak-season production-readiness capstone with incident simulation and 100-point rubric, first-lesson interactive, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم · من الصفر",
    levelEn: "Beginner to advanced · from zero",
    roadmapAr: [
      "موثوقية وToil وتوافر ومئويات وSLI/SLO وميزانية خطأ",
      "إشارات ذهبية وملاحظة وتنبيه احتراق ومناوبة ولوحات",
      "حوادث واستكشاف أخطاء ومراجعة بلا لوم وسعة وحمل",
      "أداء وكاش وطوابير وأنماط موثوقية وإطلاق Canary",
      "أتمتة وفوضى واستعادة كوارث وأمن وكلفة وتنظيم",
      "مشروع جاهزية إنتاج موسم ذروة بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Reliability, toil, availability, percentiles, SLI/SLO, error budget",
      "Golden signals, observability, burn alerting, on-call, dashboards",
      "Incidents, troubleshooting, blameless review, capacity, load",
      "Performance, cache, queues, reliability patterns, canary release",
      "Automation, chaos, disaster recovery, security, cost, organization",
      "Peak-season production-readiness capstone, rubric 100, certificate",
    ],
    lessons: [...sreUnit1Lessons, ...sreUnit2Lessons, ...sreUnit3Lessons],
  },
  {
    slug: "object-oriented-programming",
    code: "OOP",
    playgroundMode: "python",
    languageLabel: "OOP / Python",
    titleAr:
      "البرمجة كائنية التوجه (Object-Oriented Programming): من أول كائن Python إلى نظام مكتبة كامل",
    titleEn:
      "Object-Oriented Programming: From Your First Python Object to a Complete Library System",
    descriptionAr:
      "مسار جامعي من الصفر في البرمجة كائنية التوجه ضمن عائلة هندسة البرمجيات بلغة Python، على نظام مكتبة يرافقك طوال الكورس: كائنات وفئات وخصائص وتوابع وself، منشئات وثوابت كائن، تغليف وproperty، تجريد وواجهات ABC وProtocol، وراثة وsuper وتعدد أشكال وكتابة بطة، ثم تركيب فوق وراثة وحقن اعتماديات، مبادئ SOLID الخمسة، فئات بيانات وكائنات قيمة مجمدة، توابع خاصة مساواة وتجزئة وحاويات، استثناءات مجال ومديرو سياق وانتقالات حالة، أنواع عامة Generics، أنماط تصميم إنشائية وهيكلية وسلوكية، نمذجة مجال ومجمعات ومستودعات، اختبار وهميات ومحاكاة وعقود، إعادة هيكلة وأنماط مضادة، ومشروع ختامي نظام مكتبة إعارة وحجز وغرامات بروبرك 100 نقطة، بتفاعلية درس أول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level from-zero OOP track in the software engineering family in Python, on a library system accompanying you throughout: objects, classes, attributes, methods, and self; constructors and invariants; encapsulation and property; abstraction with ABC and Protocol interfaces; inheritance, super, polymorphism, and duck typing; then composition over inheritance and dependency injection; the five SOLID principles; dataclasses and frozen value objects; dunder equality, hashing, and containers; domain exceptions, context managers, and state transitions; generics; creational, structural, and behavioral design patterns; domain modeling, aggregates, and repositories; testing with fakes, mocks, and contracts; refactoring and anti-patterns; and a library lending, reservation, and fines capstone with 100-point rubric, first-lesson interactive, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم · من الصفر",
    levelEn: "Beginner to advanced · from zero",
    roadmapAr: [
      "كائنات وفئات وخصائص ومنشئات وثوابت وتغليف",
      "تجريد وواجهات ووراثة وتعدد أشكال وكتابة بطة",
      "تركيب وحقن وSOLID وقيم مجمدة وتوابع خاصة",
      "استثناءات وسياق وأنواع عامة وأنماط تصميم",
      "نمذجة مجال ومجمعات واختبار وإعادة هيكلة",
      "مشروع مكتبة كامل بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Objects, classes, attributes, constructors, invariants, encapsulation",
      "Abstraction, interfaces, inheritance, polymorphism, duck typing",
      "Composition, injection, SOLID, frozen values, dunder methods",
      "Exceptions, context, generics, design patterns",
      "Domain modeling, aggregates, testing, refactoring",
      "Complete library capstone, rubric 100, certificate",
    ],
    lessons: [...oopUnit1Lessons, ...oopUnit2Lessons, ...oopUnit3Lessons],
  },
  {
    slug: "design-patterns",
    code: "Patterns",
    playgroundMode: "readonly",
    languageLabel: "Python / Design Patterns",
    titleAr:
      "أنماط التصميم (Design Patterns): من الاقتران والتماسك وSOLID إلى أنماط GoF الثلاثة والعشرين ومشروع دفع ختامي",
    titleEn:
      "Design Patterns: From Coupling, Cohesion, and SOLID to All 23 GoF Patterns and a Checkout Capstone",
    descriptionAr:
      "مسار جامعي في أنماط التصميم ضمن هندسة البرمجيات يبدأ من الصفر بمثال سهل في كل درس: اقتران وتماسك وتركيب مقابل وراثة، مبادئ SOLID الخمسة، ثم أنماط إنشاء (مفرد ومصنع ومصنع مجرد وباني ونموذج أولي)، وأنماط بنية (محوّل وجسر ومركّب ومزخرف وواجهة مبسطة ووزن خفيف ووكيل)، وأنماط سلوك (استراتيجية وقالب ومراقب ووسيط وحالة وأمر وتذكار ومكرر وسلسلة مسؤولية وزائر ومفسر)، بأمثلة Python مشروحة سطرًا سطرًا بمخرجات حرفية واختبارات متوازنة وبوابات وحدات 60%، ومشروع ختامي نظام دفع يجمع ستة أنماط بروبرك 100 نقطة وشهادة.",
    descriptionEn:
      "A university-level design patterns track in software engineering starting from zero with an easy example in every lesson: coupling, cohesion, and composition over inheritance; the five SOLID principles; then creational patterns (Singleton, Factory, Abstract Factory, Builder, Prototype), structural patterns (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy), and behavioral patterns (Strategy, Template Method, Observer, Mediator, State, Command, Memento, Iterator, Chain of Responsibility, Visitor, Interpreter), with line-by-line explained Python examples with literal outputs, balanced quizzes, 60% unit gates, and a checkout capstone combining six patterns with a 100-point rubric and certificate.",
    levelAr: "مبتدئ في الأنماط إلى متقدم · أساسيات Python",
    levelEn: "Patterns beginner to advanced · basic Python",
    roadmapAr: [
      "اقتران وتماسك وتركيب ومبادئ SOLID الخمسة",
      "إنشاء: مفرد ومصنع ومصنع مجرد وباني ونموذج أولي",
      "بنية: محوّل وجسر ومركّب ومزخرف وواجهة ووزن خفيف ووكيل",
      "سلوك: استراتيجية وقالب ومراقب ووسيط وحالة",
      "أمر وتذكار ومكرر وسلسلة مسؤولية وزائر ومفسر",
      "مشروع دفع ختامي بستة أنماط وروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Coupling, cohesion, composition, and the five SOLID principles",
      "Creational: Singleton, Factory, Abstract Factory, Builder, Prototype",
      "Structural: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy",
      "Behavioral: Strategy, Template Method, Observer, Mediator, State",
      "Command, Memento, Iterator, Chain of Responsibility, Visitor, Interpreter",
      "Checkout capstone with six patterns, rubric 100, certificate",
    ],
    lessons: [
      ...patternsUnit1Lessons,
      ...patternsUnit2Lessons,
      ...patternsUnit3Lessons,
    ],
  },
  {
    slug: "software-architecture",
    code: "Arch",
    playgroundMode: "readonly",
    languageLabel: "Python / Software Architecture",
    titleAr:
      "معمارية البرمجيات (Software Architecture): من سمات الجودة والمقايضات إلى أنظمة موزعة موثوقة ومشروع منصة تجارة ختامي",
    titleEn:
      "Software Architecture: From Quality Attributes and Trade-offs to Reliable Distributed Systems and a Commerce Platform Capstone",
    descriptionAr:
      "مسار جامعي في معمارية البرمجيات ضمن هندسة البرمجيات يبدأ من الصفر بمثال سهل في كل درس: سمات جودة مرقمة ومتطلبات معمارية مهمة وقيود ومقايضات وقانون كونواي، أنماط بنية داخلية (طبقية وأحادي معياري وسداسية ونظيفة وMVC وعميل وخادم وDDD بسياقات محددة)، أنظمة موزعة (خدمات مصغرة وأحداث ورسائل وطوابير وتصميم API ومعمارية بيانات وCQRS ومصدر أحداث وتخزين مؤقت وتوسع وموازنة حمل)، وتشغيل وتطور (موثوقية وقاطع دائرة وأمن بطبقات ومراقبة ونشر وسحابة وCI/CD ووثائق ADR وC4 ومراجعة وخنق تدريجي)، بأمثلة Python مشروحة سطرًا سطرًا بمخرجات حرفية واختبارات متوازنة وبوابات وحدات 60%، ومشروع ختامي منصة تجارة موثقة القرارات بروبرك 100 نقطة وشهادة.",
    descriptionEn:
      "A university-level software architecture track in software engineering starting from zero with an easy example in every lesson: numbered quality attributes, architecturally significant requirements, constraints, trade-offs, and Conway's law; internal structure styles (layered, modular monolith, hexagonal and clean, MVC and client-server, DDD bounded contexts); distributed systems (microservices, events, messaging and queues, API design, data architecture with CQRS and event sourcing, caching, scalability and load balancing); and operations and evolution (reliability and circuit breakers, layered security, observability, deployment, cloud and CI/CD, ADR and C4 documentation, review and gradual strangling), with line-by-line explained Python examples with literal outputs, balanced quizzes, 60% unit gates, and a decision-documented commerce platform capstone with a 100-point rubric and certificate.",
    levelAr: "مبتدئ في المعمارية إلى متقدم · أساسيات Python",
    levelEn: "Architecture beginner to advanced · basic Python",
    roadmapAr: [
      "سمات جودة مرقمة ومتطلبات وقيود ومقايضات",
      "طبقية وأحادي معياري وسداسية وMVC وDDD",
      "خدمات مصغرة وأحداث ورسائل وتصميم API",
      "بيانات وCQRS وتخزين مؤقت وتوسع وموازنة حمل",
      "موثوقية وأمن ومراقبة ونشر وسحابة وCI/CD",
      "ADR وC4 ومراجعة وخنق ومشروع تجارة بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Numbered quality attributes, requirements, constraints, trade-offs",
      "Layered, modular monolith, hexagonal, MVC, DDD",
      "Microservices, events, messaging, API design",
      "Data, CQRS, caching, scalability, load balancing",
      "Reliability, security, observability, deployment, cloud, CI/CD",
      "ADR, C4, review, strangling, commerce capstone rubric 100, certificate",
    ],
    lessons: [
      ...swArchUnit1Lessons,
      ...swArchUnit2Lessons,
      ...swArchUnit3Lessons,
    ],
  },
  {
    slug: "system-design",
    code: "SysDesign",
    playgroundMode: "readonly",
    languageLabel: "System Design",
    titleAr:
      "تصميم الأنظمة (System Design): من أول نظام صغير إلى معمارية تخدم الملايين",
    titleEn:
      "System Design: From Your First Small System to Architecture Serving Millions",
    descriptionAr:
      "مسار جامعي في تصميم الأنظمة ضمن مجال هندسة البرمجيات يبدأ من الصفر بلا أي خلفية وكل مصطلح مشروح عند أول ظهوره: ما النظام والمقايضات، متطلبات وظيفية وغير وظيفية وتقدير حمل وتخزين وذروة، رحلة طلب عبر DNS وHTTP وواجهات API، توسع عمودي وأفقي وموازنة حمل وخوادم بلا حالة، قواعد SQL وNoSQL وفهارس ومعاملات، تخزين مؤقت وCDN، طوابير ومعالجة غير متزامنة وثبات عند التكرار، ثم قلب الأنظمة الموزعة: تكرار واتساق قوي ونهائي ونظرية CAP، تجزئة وتجزئة متسقة ونقاط ساخنة، تحديد معدل وإعادة محاولة وقاطع دائرة، متراص وخدمات مصغرة وبوابة API، بحث بفهرس معكوس وخلاصات هجينة، تخزين كائنات ووسائط وروابط موقعة، موثوقية ومراقبة وSLO وميزانية خطأ، وصولًا إلى تصميم أنظمة كاملة: مختصر روابط ومحادثة فورية وخلاصة اجتماعية ومتجر ودفع وبث فيديو ومشاركة ملفات، وأمن وتكلفة ومقايضات ومنهجية مقابلة، ومشروع ختامي تصميم منصة تعليم كاملة بملف تصميم وسلّم تقييم 100 نقطة ودفاع، بمحاكاة تفاعلية وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level system design track in the software engineering domain starting from zero with no background, every term explained at first use: what a system is and trade-offs; functional and non-functional requirements with load, storage, and peak estimation; the request journey through DNS, HTTP, and APIs; vertical and horizontal scaling, load balancing, and stateless servers; SQL and NoSQL databases, indexes, and transactions; caching and CDN; queues, asynchronous processing, and idempotency; then the distributed core: replication, strong and eventual consistency, and the CAP theorem; sharding, consistent hashing, and hot spots; rate limiting, retries, and circuit breakers; monolith, microservices, and API gateway; inverted-index search and hybrid feeds; object storage, media, and signed URLs; reliability, observability, SLOs, and error budgets; through designing complete systems: URL shortener, instant chat, social feed, e-commerce and payments, video streaming and file sharing; security, cost, trade-offs, and interview method; and a capstone designing a complete learning platform with a design document, 100-point rubric, and defense, with interactive simulations, 60% unit gates, and a certificate.",
    levelAr: "من الصفر إلى متقدم · بلا خلفية سابقة",
    levelEn: "Zero to advanced · no prior background",
    roadmapAr: [
      "ما النظام والمقايضات ومتطلبات وتقدير حمل وذروة",
      "رحلة طلب DNS وHTTP وAPI وتوسع وموازنة حمل",
      "قواعد SQL وNoSQL وفهارس وذاكرة مؤقتة وCDN وطوابير",
      "تكرار واتساق وCAP وتجزئة متسقة وحد معدل وثبات",
      "خدمات مصغرة وبوابة وبحث وخلاصات ووسائط وموثوقية",
      "تصميم روابط ومحادثة وخلاصة اجتماعية ومتجر ودفع",
      "بث فيديو وأمن وتكلفة ومقايضات ومنهجية مقابلة",
      "مشروع ختامي منصة تعليم كاملة بروبرك 100 ودفاع وشهادة",
    ],
    roadmapEn: [
      "What a system is, trade-offs, requirements, load and peak estimation",
      "Request journey DNS, HTTP, API, scaling, load balancing",
      "SQL and NoSQL databases, indexes, cache, CDN, queues",
      "Replication, consistency, CAP, consistent hashing, rate limits, idempotency",
      "Microservices, gateway, search, feeds, media, reliability",
      "Designing links, chat, social feed, store, payments",
      "Video streaming, security, cost, trade-offs, interview method",
      "Complete learning-platform capstone, rubric 100, defense, certificate",
    ],
    lessons: [
      ...systemDesignUnit1Lessons,
      ...systemDesignUnit2Lessons,
      ...systemDesignUnit3Lessons,
    ],
  },
  {
    slug: "network-security",
    code: "NetSec",
    playgroundMode: "readonly",
    languageLabel: "Network Security / Wireshark · pfSense · Suricata · Zeek",
    titleAr:
      "هندسة أمن الشبكات (Network Security): من أول حزمة في مختبر معزول إلى شبكة شركة مدققة",
    titleEn:
      "Network Security Engineering: From Your First Packet in an Isolated Lab to an Audited Company Network",
    descriptionAr:
      "مسار جامعي متخصص في هندسة أمن الشبكات ضمن عائلة الأمن السيبراني يبدأ من الصفر المطلق بلا خلفية وكل مصطلح مشروح عند أول ظهوره، وتدريبه العملي في مختبرات مصرحة أو معزولة فقط صراحة: ما الشبكة والحزمة ومختبر افتراضي معزول وأول ping، طبقات OSI/TCP-IP وسطح هجوم كل طبقة، عنونة وCIDR وتقسيم وVLAN، رؤية الحزم بـWireshark وtcpdump بفلاتر ومخرجات حرفية، هجمات ARP وDHCP وDNS دفاعيًا وحمايات محول ونمذجة تهديد STRIDE، ثم جدار حالتي وpfSense بمناطق وسجلات وNGFW بتطبيق وهوية وفحص TLS بوعي، تجزئة وDMZ وتجزئة دقيقة ضد حركة جانبية، تحكم وصول NAC و802.1X وRADIUS وشهادات، لاسلكي WPA3 ومؤسسات وفصل ضيوف، كشف IDS/IPS وقواعد Snort وSuricata بسجلات EVE وZeek بسجلات بروتوكول، VPN وIPsec موقعًا لموقع ووصول عن بعد WireGuard وOpenVPN وZTNA وMFA، أمن DNS بـDNSSEC وDoH/DoT وفلترة وبريد SPF وDKIM وDMARC، تخفيف DDoS بحافة CDN/Anycast وWAF، مراقبة SNMP وNetFlow وSIEM، تحصين محولات وموجهات SSH وAAA، استجابة حوادث شبكة باحتواء وحفظ دليل، ومشروع ختامي تصميم شبكة شركة آمنة وتدقيقها بروبرك 100 نقطة واختبارات قبول، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة إتمام تحضيري. فيديو مقدمة الكورس مطلوب إنتاجيًا قبل دروسه وموثق في متتبع الإكمال حتى يجهز.",
    descriptionEn:
      "A university-level network security engineering track in the cybersecurity family starting from absolute zero with every term explained at first use, hands-on practice only in explicitly authorized or isolated labs: what a network and packet are, an isolated virtual lab and first ping; OSI/TCP-IP layers and each layer's attack surface; addressing, CIDR, subnetting, and VLANs; packet visibility with Wireshark and tcpdump, filters, and literal outputs; ARP/DHCP/DNS attacks defensively, switch protections, and STRIDE threat modeling; then stateful firewall and pfSense zones/logs, NGFW application/identity and conscious TLS inspection, segmentation, DMZ, and microsegmentation against lateral movement, NAC 802.1X/RADIUS/certificates, WPA3 enterprise wireless and guest separation, IDS/IPS detection with Snort rules, Suricata EVE logs, and Zeek protocol logs, site-to-site VPN/IPsec and remote access WireGuard/OpenVPN/ZTNA/MFA, DNS security with DNSSEC, DoH/DoT, filtering and email SPF/DKIM/DMARC, DDoS mitigation with CDN/Anycast/WAF edge, SNMP/NetFlow/SIEM monitoring, switch/router hardening with SSH/AAA, network incident response with containment and evidence preservation, and a capstone designing and auditing a secure company network with a 100-point rubric and acceptance tests, an interactive simulation in every lesson, 60% unit gates, and a preparatory completion certificate. A course intro video is required in production before its lessons and tracked in the completion tracker until ready.",
    levelAr: "من الصفر إلى متخصص · بلا خلفية سابقة",
    levelEn: "Zero to specialist · no prior background",
    roadmapAr: [
      "أول حزمة ومختبر معزول وطبقات وسطح هجوم وعنونة وVLAN",
      "Wireshark وtcpdump رؤية حزم وهجمات بروتوكول ونمذجة تهديد",
      "جدار حالتي وpfSense وNGFW تطبيق وهوية وفحص TLS",
      "تجزئة وDMZ ودقيقة وNAC ‏802.1X ولاسلكي WPA3",
      "IDS/IPS وSnort وSuricata EVE وZeek سجلات بروتوكول",
      "VPN/IPsec وWireGuard وOpenVPN وZTNA وMFA",
      "DNSSEC وبريد SPF/DKIM/DMARC وDDoS ومراقبة SIEM",
      "تحصين أجهزة واستجابة حوادث ومشروع شبكة مدققة روبرك 100",
    ],
    roadmapEn: [
      "First packet, isolated lab, layers, attack surface, addressing, VLANs",
      "Wireshark/tcpdump packet visibility, protocol attacks, threat modeling",
      "Stateful firewall, pfSense, NGFW application/identity, TLS inspection",
      "Segmentation, DMZ, microsegmentation, NAC 802.1X, WPA3 wireless",
      "IDS/IPS, Snort, Suricata EVE, Zeek protocol logs",
      "VPN/IPsec, WireGuard, OpenVPN, ZTNA, MFA",
      "DNSSEC, email SPF/DKIM/DMARC, DDoS, SIEM monitoring",
      "Device hardening, incident response, audited-network capstone rubric 100",
    ],
    lessons: [
      ...networkSecurityUnit1Lessons,
      ...networkSecurityUnit2Lessons,
      ...networkSecurityUnit3Lessons,
      ...networkSecurityUnit4Lessons,
    ],
  },
  {
    slug: "dart",
    code: "Dart",
    playgroundMode: "readonly",
    languageLabel: "Dart 3",
    titleAr: "لغة Dart من الصفر (Dart from Zero)",
    titleEn: "Dart from Zero",
    descriptionAr:
      "كورس مستقل كامل في لغة Dart 3 من الصفر قبل Flutter: لماذا Dart ومتى تُستخدم وعلاقتها بـFlutter وإعداد DartPad وSDK، متغيرات وأنواع واستنتاج، أمان من null بعمق (late وrequired و! و?. و??)، تحكم وحلقات وتعبير switch، دوال وإغلاقات ومعاملات مسماة واختيارية، مجموعات list وset وmap وعملياتها الوظيفية، برمجة كائنية classes وconstructors ووراثة وabstract وinterfaces وmixins وextensions، enums وrecords وpatterns حديثة، generics، معالجة أخطاء، async وfutures وstreams وawait، ملفات وJSON، حزم pub وإدارة تبعيات، اختبار بـpackage:test، أدوات تحليل وتنسيق، جسر صريح إلى Flutter يفرّق اللغة عن الإطار، ومشروع ختامي وحدة تحكم مدير مهام بسلّم تقييم 100 نقطة، بمحاكاة تفاعلية في الدرس الأول وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A complete standalone Dart 3 course from zero before Flutter: why Dart, when to use it, its relationship to Flutter, DartPad and SDK setup, variables, types and inference, deep null safety (late, required, !, ?. and ??), control flow, loops and switch expressions, functions, closures and named/optional parameters, list/set/map collections and functional operations, OOP with classes, constructors, inheritance, abstract classes, interfaces, mixins and extensions, modern enums, records and patterns, generics, error handling, async, futures, streams and await, files and JSON, pub packages and dependency management, testing with package:test, analysis and formatting tools, an explicit bridge to Flutter separating language from framework, and a console task-manager capstone with a 100-point rubric, with a first-lesson interactive simulation, 60% unit gates and a certificate.",
    levelAr: "من الصفر إلى متقدم · قبل Flutter",
    levelEn: "Zero to advanced · before Flutter",
    roadmapAr: [
      "لماذا Dart وإعداد DartPad ومتغيرات وأنواع واستنتاج",
      "أمان null بعمق وتحكم وحلقات ودوال وإغلاقات ومعاملات",
      "مجموعات list وset وmap وعمليات وظيفية",
      "OOP: classes ووراثة وinterfaces وmixins وextensions",
      "enums وrecords وpatterns وgenerics وأخطاء وasync",
      "streams وملفات JSON وحزم pub واختبار وتحليل وتنسيق",
      "جسر Flutter ومشروع وحدة تحكم ختامي بسلّم 100",
    ],
    roadmapEn: [
      "Why Dart, DartPad setup, variables, types, inference",
      "Deep null safety, control flow, loops, functions, closures",
      "list/set/map collections and functional operations",
      "OOP: classes, inheritance, interfaces, mixins, extensions",
      "Enums, records, patterns, generics, errors, async",
      "Streams, files/JSON, pub packages, testing, analysis tools",
      "Flutter bridge and console capstone with 100-point rubric",
    ],
    lessons: [...dartUnit1Lessons, ...dartUnit2Lessons, ...dartUnit3Lessons],
  },
  {
    slug: "web-performance",
    code: "Perf",
    playgroundMode: "readonly",
    languageLabel:
      "Web Performance / Core Web Vitals · Lighthouse · DevTools · WebPageTest · k6",
    titleAr:
      "أداء الويب وتحسينه (Web Performance and Optimization): من أول قياس إلى تدقيق إنتاجي وميزانية أداء",
    titleEn:
      "Web Performance and Optimization: From Your First Measurement to a Production Audit and Performance Budget",
    descriptionAr:
      "مسار متخصص في أداء الويب وتحسينه ضمن عائلة تطوير الويب، بعد HTML وCSS وJavaScript وأساسيات HTTP: لماذا الأداء وكلفته على العمل والمستخدم بلا أرقام مخترعة، خط أنابيب العرض والمسار الحرج، مقاييس Core Web Vitals ‏LCP وINP وCLS بحدودها وتفكيك مراحلها، قياس ميداني ومخبري ونسب مئوية وCrUX وweb-vitals، Lighthouse ولوحة Performance في DevTools وWebPageTest وقراءة شلال، ثم تحليل حزمة وتقسيم كود وتحميل كسول وهز شجرة، صور حديثة متجاوبة وخطوط وتلميحات موارد، مهام JavaScript طويلة وخيط رئيسي وعمال ويب، تخزين HTTP وCDN وحافة وعمال خدمة، ضغط وبروتوكولات HTTP/2 وHTTP/3، أداء API وقاعدة بيانات من N+1 وفهارس وتجميع اتصالات، اختبار حمل k6 بعتبات، مراقبة مستخدم حقيقي RUM وبروفايل إنتاجي، ميزانيات أداء وبوابات CI، ومشروع ختامي تدقيق أداء موقع حقيقي البنية بسلّم تقييم مئة نقطة، بمحاكاة تفاعلية في دروس مفتاحية وبوابات وحدات 60% وشهادة. فيديو مقدمة الكورس مطلوب قبل دروسه في خط إنتاج الفيديو.",
    descriptionEn:
      "A specialized Web Performance and Optimization track in the web development family, after HTML, CSS, JavaScript, and HTTP basics: why performance matters and its business and user cost without invented numbers, the rendering pipeline and critical rendering path, Core Web Vitals LCP, INP, and CLS with thresholds and phase decomposition, field versus lab measurement with percentiles, CrUX, and web-vitals, Lighthouse, the DevTools Performance panel, WebPageTest, and waterfall reading; then bundle analysis, code splitting, lazy loading, and tree shaking, modern responsive images, fonts, and resource hints, long JavaScript tasks, the main thread, and web workers, HTTP caching, CDN edge, and service workers, compression and HTTP/2 and HTTP/3, API and database performance from N+1, indexes, and connection pooling, k6 load testing with thresholds, real-user monitoring and production profiling, performance budgets and CI gates, and a capstone audit of a real-structured site with a 100-point rubric, interactive simulations in key lessons, 60% unit gates, and a certificate. A course intro video is required before its lessons in the video pipeline.",
    levelAr: "متوسط إلى متقدم · بعد HTML وCSS وJavaScript",
    levelEn: "Intermediate to advanced · after HTML, CSS, and JavaScript",
    roadmapAr: [
      "لماذا الأداء وكلفته ومسار حرج ومقاييس Core Web Vitals",
      "قياس ميداني ومخبري وLighthouse وDevTools وWebPageTest",
      "حزمة وتقسيم كود وكسل وهز شجرة وصور وخطوط",
      "مهام طويلة وخيط رئيسي وعمال ويب وكاش HTTP",
      "CDN وعمال خدمة وضغط وHTTP/2-3 وأداء API وقاعدة",
      "حمل k6 ومراقبة RUM وميزانيات وبوابات CI وتدقيق ختامي",
    ],
    roadmapEn: [
      "Why performance, its cost, critical path, and Core Web Vitals",
      "Field and lab measurement, Lighthouse, DevTools, WebPageTest",
      "Bundle, code splitting, laziness, tree shaking, images, fonts",
      "Long tasks, main thread, web workers, and HTTP caching",
      "CDN, service workers, compression, HTTP/2-3, API and database",
      "k6 load, RUM monitoring, budgets, CI gates, capstone audit",
    ],
    lessons: [
      ...webPerformanceUnit1Lessons,
      ...webPerformanceUnit2Lessons,
      ...webPerformanceUnit3Lessons,
    ],
  },
  {
    slug: "ai-fundamentals",
    code: "AI",
    playgroundMode: "readonly",
    languageLabel: "Python / AI",
    titleAr: "أساسيات الذكاء الاصطناعي (Artificial Intelligence Fundamentals)",
    titleEn: "Artificial Intelligence Fundamentals (أساسيات الذكاء الاصطناعي)",
    descriptionAr:
      "الذكاء الكلاسيكي من الصفر قبل تعلم الآلة: وكلاء عقلانيون وبيئات وPEAS، صياغة مسائل بحث، BFS وDFS وUCS وبحث جشع وA* بهيورستك مقبول ومتسق، بحث محلي وتسلق تلال، Minimax وألفا-بيتا، منطق قضايا ومنطق أول واستدلال وحلّ وتوحيد، قواعد معرفة وشبكات دلالية وأنطولوجيات، قواعد وأنظمة خبيرة، تخطيط STRIPS، استدلال آلي SAT وSMT، وجسر إلى تعلم الآلة، بأمثلة Python قابلة تشغيل ومحاكاة تفاعلية لكل درس ومشروع ختامي وكيل توصيل متكامل بسلّم تقييم 100 نقطة وبوابات وحدات 60%.",
    descriptionEn:
      "Classical AI from zero before machine learning: rational agents, environments and PEAS; search problem formulation; BFS, DFS, UCS, greedy search and A* with admissible and consistent heuristics; local search and hill climbing; minimax and alpha-beta; propositional and first-order logic with inference, resolution and unification; knowledge bases, semantic networks and ontologies; rules and expert systems; STRIPS planning; SAT and SMT automated reasoning; and the bridge to machine learning, with runnable Python examples, an interactive simulation per lesson, and an integrated delivery-agent capstone with a 100-point rubric and 60% unit gates.",
    levelAr: "من الصفر إلى متقدم · بلا خلفية سابقة",
    levelEn: "Zero to advanced · no prior background",
    roadmapAr: [
      "تعريف وتاريخ وأنواع ضيق/عام ووكلاء وPEAS",
      "صياغة بحث وBFS وDFS وUCS وجشع وA*",
      "هيورستك مقبول وبحث محلي وMinimax وألفا-بيتا",
      "منطق قضايا وأول واستدلال وتوحيد",
      "معرفة وأنطولوجيات وأنظمة خبيرة وتخطيط",
      "SAT وSMT وجسر تعلم الآلة ومشروع ختامي",
    ],
    roadmapEn: [
      "Definition, history, narrow/general types, agents and PEAS",
      "Search formulation, BFS, DFS, UCS, greedy and A*",
      "Admissible heuristics, local search, minimax, alpha-beta",
      "Propositional and first-order logic, inference, unification",
      "Knowledge, ontologies, expert systems, planning",
      "SAT, SMT, ML bridge and capstone project",
    ],
    lessons: [...aiUnit1Lessons, ...aiUnit2Lessons, ...aiUnit3Lessons],
  },
  {
    slug: "english-for-ai",
    code: "EN-AI",
    playgroundMode: "readonly",
    languageLabel: "English for AI",
    titleAr: "الإنجليزية للذكاء الاصطناعي (برنامج مكثف)",
    titleEn: "English for AI (Intensive Program)",
    descriptionAr:
      "برنامج مكثف من 16 درسًا يأخذك من إنجليزية المدرسة الأساسية إلى قراءة التوثيق والأوراق البحثية ورسائل الأخطاء، وكتابة البرومبتات وطلبات الدمج والبريد المهني وملفات README، والاستماع للمحاضرات، وعرض مشروعك واجتياز مقابلات الذكاء الاصطناعي، وينتهي بمشروع ختامي بمعيار تقييم من مئة نقطة.",
    descriptionEn:
      "A 16-lesson intensive program taking you from basic school English to reading documentation, research papers, and error messages; writing prompts, pull requests, professional email, and READMEs; listening to talks; presenting your project and passing AI interviews; ending with a capstone scored by a 100-point rubric.",
    levelAr: "مبتدئ إلى متوسط مهني",
    levelEn: "Beginner to professional intermediate",
    roadmapAr: [
      "الوحدة 1: أساسيات القراءة — مفردات الذكاء الاصطناعي والتوثيق والأخطاء والأوراق والرموز الرياضية",
      "الوحدة 2: الكتابة والاستماع — البرومبتات وGitHub والبريد والمحاضرات والبطاقات التعليمية",
      "الوحدة 3: الاحتراف والمشروع الختامي — العرض والمقابلات وREADME والنظام اليومي والمشروع الختامي",
    ],
    roadmapEn: [
      "Unit 1: Reading foundations — AI vocabulary, documentation, errors, papers, math notation",
      "Unit 2: Writing and listening — prompts, GitHub, email, talks, flashcards",
      "Unit 3: Professional capstone — presenting, interviews, README, daily system, capstone",
    ],
    lessons: [
      ...englishForAiUnit1Lessons,
      ...englishForAiUnit2Lessons,
      ...englishForAiUnit3Lessons,
    ],
  },
  {
    slug: "red-team",
    code: "RedTeam",
    playgroundMode: "readonly",
    languageLabel: "MITRE ATT&CK / Python",
    titleAr: "الفريق الأحمر ومحاكاة الخصم",
    titleEn: "Red Team and Adversary Emulation",
    descriptionAr:
      "كورس منهجي من الصفر في الفريق الأحمر ومحاكاة الخصم بتصريح مكتوب فقط: قواعد اشتباك ونطاق، نمذجة تهديد وملفات خصوم، MITRE ATT&CK وسلسلة القتل، بناء مختبر معزول، مفاهيم وصول واستمرارية وصلاحية وحركة وقيادة وتحكم من منظور كشف دفاعي، Atomic Red Team وCALDERA في مختبر، تحقق من كشف ومصفوفة تغطية، تمرين بنفسجي، قراءة BloodHound دفاعية، تقارير تنفيذية وتقنية، معالجة وإعادة اختبار، أخلاقيات وقانون ومسار مهني، ومشروع ختامي كامل بتقييم مئة نقطة. كل تدريب في مختبر معزول تملكه أو نطاق مصرح مكتوب.",
    descriptionEn:
      "A from-zero methodology course in red teaming and adversary emulation under written authorization only: rules of engagement and scope, threat modeling and adversary profiles, MITRE ATT&CK and the kill chain, building an isolated lab, initial access, persistence, privilege, lateral movement, and C2 concepts from a defensive detection view, Atomic Red Team and CALDERA in a lab, detection validation and coverage matrix, purple-team exercise, defensive BloodHound reading, executive and technical reporting, remediation and retest, ethics, law, and careers, and a full capstone graded out of 100. All practice in an isolated lab you own or written authorized scope.",
    levelAr:
      "متقدم منهجي — يبدأ من الصفر في مفاهيم المحاكاة ويفترض فضولًا منظمًا، ويبني نحو تخصص مصرح",
    levelEn:
      "Advanced methodology — starts from zero in emulation concepts, builds toward authorized specialization",
    roadmapAr: [
      "الوحدة 1: أساسيات اشتباك مصرح وتخطيط محاكاة ومختبر معزول",
      "الوحدة 2: مفاهيم مراحل خصم من منظور كشف دفاعي وأدوات محاكاة مختبر",
      "الوحدة 3: تحقق كشف وبنفسجي وتقارير ومعالجة وكابستون",
    ],
    roadmapEn: [
      "Unit 1: Authorized engagement foundations, emulation planning, isolated lab",
      "Unit 2: Adversary-phase concepts from a defensive detection view, lab emulation tools",
      "Unit 3: Detection validation, purple team, reporting, remediation, capstone",
    ],
    lessons: [
      ...redTeamUnit1Lessons,
      ...redTeamUnit2Lessons,
      ...redTeamUnit3Lessons,
    ],
  },
  {
    slug: "data-warehousing",
    code: "DW",
    playgroundMode: "readonly",
    languageLabel: "SQL",
    titleAr: "مستودعات البيانات والنمذجة البعدية",
    titleEn: "Data Warehousing and Dimensional Modeling",
    descriptionAr:
      "كورس كامل من الصفر المطلق في مستودعات البيانات: الفرق بين OLTP وOLAP، معمارية التجهيز والقلب والأسواق الفرعية، النمذجة البعدية بأسلوب كيمبال من حقائق وأبعاد وحبيبية ونجمة وأبعاد متوافقة، مفاتيح بديلة وبُعد تاريخ، أبعاد بطيئة التغير بأنواعها 0 إلى 6 مع تنفيذ عملي للأنواع 1 و2 و3، أنواع جداول الحقائق، التحميل التزايدي وETL وELT والتقاط تغييرات البيانات CDC، جودة البيانات والمطابقة، الطبقة الدلالية والمقاييس، الأداء بالتقسيم والتجميع والتجسيد، البيانات المتأخرة وإعادة الملء، وdbt والمنصات الحديثة DuckDB وSnowflake وBigQuery، وينتهي بمشروع ختامي تصميمًا وبناءً لمستودع متجر وهمي بمعيار تقييم 100 نقطة. كل الأمثلة SQL تعمل محليًا على SQLite أو DuckDB بمخرجات حرفية.",
    descriptionEn:
      "A complete course from absolute zero in data warehousing: OLTP versus OLAP, staging/core/mart architecture, Kimball dimensional modeling with facts, dimensions, grain, star schemas, and conformed dimensions, surrogate keys and the date dimension, slowly changing dimensions types 0 to 6 with hands-on SQL for types 1, 2, and 3, fact table types, incremental loading, ETL and ELT, change data capture (CDC), data quality and reconciliation, the semantic layer and metrics, performance through partitioning, clustering, and materialization, late-arriving data and backfills, dbt and modern platforms DuckDB, Snowflake, and BigQuery, ending with a capstone design-and-build warehouse for a fictional store graded by a 100-point rubric. Every SQL example runs locally on SQLite or DuckDB with literal outputs.",
    levelAr: "من الصفر إلى متوسط متقدم",
    levelEn: "From zero to upper-intermediate",
    roadmapAr: [
      "الوحدة الأولى: الأساس والنمذجة البعدية — OLTP مقابل OLAP، طبقات المستودع، الحقائق والأبعاد، الحبيبية، النجمة مقابل الندفة، الأبعاد المتوافقة ومصفوفة الحافلة، ومشروع نجمة مبيعات متجر",
      "الوحدة الثانية: التاريخ والتحميل — المفاتيح البديلة وبُعد التاريخ، الأبعاد بطيئة التغير 0 إلى 6 وتنفيذ 1 و2 و3، أنواع جداول الحقائق، ETL وELT والتحميل التزايدي، التقاط تغييرات البيانات CDC، ومشروع تحميل تاريخي كامل",
      "الوحدة الثالثة: الجودة والمقاييس والأداء والختامي — جودة البيانات والمطابقة، الطبقة الدلالية والمقاييس، التقسيم والتجميع والتجسيد، البيانات المتأخرة وإعادة الملء، dbt والمنصات الحديثة، ومشروع ختامي تصميمًا وبناءً بمعيار 100 نقطة",
    ],
    roadmapEn: [
      "Unit 1: Foundations and dimensional modeling — OLTP vs OLAP, warehouse layers, facts and dimensions, grain, star vs snowflake, conformed dimensions and the bus matrix, and a retail star-schema project",
      "Unit 2: History and loading — surrogate keys and the date dimension, slowly changing dimensions 0 to 6 with hands-on types 1, 2, and 3, fact table types, ETL and ELT with incremental loading, change data capture (CDC), and a full historical-load project",
      "Unit 3: Quality, metrics, performance, and capstone — data quality and reconciliation, the semantic layer and metrics, partitioning, clustering, and materialization, late-arriving data and backfills, dbt and modern platforms, and a capstone design-and-build project with a 100-point rubric",
    ],
    lessons: [
      ...dataWarehousingUnit1Lessons,
      ...dataWarehousingUnit2Lessons,
      ...dataWarehousingUnit3Lessons,
    ],
  },
  {
    slug: "platform-engineering",
    code: "Platform",
    playgroundMode: "readonly",
    languageLabel: "YAML / GitOps / Kubernetes",
    titleAr: "هندسة المنصات وGitOps",
    titleEn: "Platform Engineering and GitOps",
    descriptionAr:
      "كورس من الصفر المطلق في هندسة المنصات: منصات مطور داخلية ومسارات ذهبية وBackstage وتجربة مطور، GitOps مع Argo CD وFlux وتغليف Helm وKustomize وترويج بيئات، أسرار وشهادات وسياسات ضوابط، بنية ذاتية الخدمة وتسليم تدريجي وملاحظة منصة وتعدد مستأجرين وكلفة وقياسات DORA وSPACE، بمشاريع وحدات ومشروع ختامي لتصميم IDP وGitOps لشركة خيالية.",
    descriptionEn:
      "A from-absolute-zero course in platform engineering: internal developer platforms, golden paths, Backstage, and developer experience; GitOps with Argo CD and Flux, Helm and Kustomize packaging, and environment promotion; secrets, certificates, and policy guardrails; self-service infrastructure, progressive delivery, platform observability, multi-tenancy and cost, and DORA and SPACE metrics, with unit projects and a capstone IDP and GitOps design for a fictional company.",
    levelAr: "من الصفر إلى متقدم",
    levelEn: "From zero to advanced",
    roadmapAr: [
      "أساسيات المنصة وIDP والمسارات الذهبية وGitOps",
      "تغليف وترويج وأسرار وسياسات ضوابط",
      "بنية ذاتية وتسليم تدريجي وقياسات ومشروع ختامي",
    ],
    roadmapEn: [
      "Platform foundations, IDP, golden paths, and GitOps",
      "Packaging, promotion, secrets, and policy guardrails",
      "Self-service infrastructure, progressive delivery, metrics, and capstone",
    ],
    lessons: [
      ...platformEngineeringUnit1Lessons,
      ...platformEngineeringUnit2Lessons,
      ...platformEngineeringUnit3Lessons,
    ],
  },
  {
    slug: "ai-safety-ethics",
    code: "Safety",
    playgroundMode: "readonly",
    languageLabel: "Python",
    titleAr: "أمان وأخلاقيات الذكاء الاصطناعي",
    titleEn: "AI Safety and Ethics",
    descriptionAr:
      "كورس من الصفر في أمان وأخلاقيات ومواءمة الذكاء الاصطناعي: تصنيف فشل، تحيز وعدالة بمقاييس محسوبة، أخلاقيات بيانات وخصوصية، متانة وحقن تعليمات وتضليل، تقييم وفريق أحمر دفاعي، حدود RLHF وDPO، إشراف بشري وشفافية، عمل وبيئة، تنظيم ومعايير، حوكمة وحوادث، ومشروع ختامي قضية أمان كاملة لمنتج خيالي. نبرة متوازنة مبنية على الأدلة وأمثلة عربية السياق.",
    descriptionEn:
      "A from-zero course in AI safety, ethics, and alignment: failure taxonomy, bias and fairness with computed metrics, data ethics and privacy, robustness, prompt injection and misinformation, evaluation and defensive red teaming, RLHF and DPO limits, human oversight and transparency, labor and environment, regulation and standards, governance and incidents, and a capstone safety case for a fictional product. Balanced evidence-based tone with Arabic-context examples.",
    levelAr: "متوسط إلى متقدم، يبدأ من الصفر في مفاهيم الأمان",
    levelEn: "Intermediate to advanced, starting from zero in safety concepts",
    roadmapAr: [
      "الأمان والأخلاقيات والمواءمة ودورة حياة الضرر",
      "تصنيف الفشل والتحيز والعدالة بمقاييس محسوبة",
      "أخلاقيات البيانات والخصوصية والحفظ",
      "متانة وحقن تعليمات وتضليل وتزييف عميق",
      "تقييم ومعايير وفريق أحمر دفاعي",
      "مواءمة وحدود RLHF وDPO وإشراف بشري وشفافية",
      "عمل وبيئة وتنظيم وحوكمة وحوادث",
      "مشروع ختامي: قضية أمان وتقييم مخاطر كاملان",
    ],
    roadmapEn: [
      "Safety, ethics, alignment, and the harm lifecycle",
      "Failure taxonomy and bias/fairness with computed metrics",
      "Data ethics, privacy, and memorization",
      "Robustness, prompt injection, misinformation, deepfakes",
      "Evaluation, benchmarks, and defensive red teaming",
      "Alignment, RLHF/DPO limits, human oversight, transparency",
      "Labor, environment, regulation, governance, incidents",
      "Capstone: complete safety case and risk assessment",
    ],
    lessons: [
      ...aiSafetyEthicsUnit1Lessons,
      ...aiSafetyEthicsUnit2Lessons,
      ...aiSafetyEthicsUnit3Lessons,
    ],
  },
  {
    slug: "big-data-spark",
    code: "Spark",
    playgroundMode: "readonly",
    languageLabel: "PySpark / Spark SQL",
    titleAr: "البيانات الضخمة وApache Spark",
    titleEn: "Big Data and Apache Spark",
    descriptionAr:
      "كورس من الصفر المطلق إلى خط أنابيب دفعي إنتاجي: لماذا تفشل آلة واحدة، ومعمارية Spark والسائق والمنفذون، وDataFrame API وSpark SQL ومحسّنا Catalyst وTungsten، والتقسيم والخلط والربط والانحراف، وصيغ Parquet وDelta Lake وApache Iceberg، والمعالجة التدفقية المنظمة، وضبط الأداء بواجهة Spark، وجودة البيانات والاختبار والنشر والأمن، ومشروع ختامي كامل بتقرير أداء وتقييم بمئة نقطة.",
    descriptionEn:
      "A course from absolute zero to a production batch pipeline: why one machine fails, Spark architecture with driver and executors, DataFrame API and Spark SQL with Catalyst and Tungsten, partitioning, shuffle, joins and skew, Parquet, Delta Lake and Apache Iceberg formats, Structured Streaming, performance tuning with the Spark UI, data quality, testing, deployment and security, and a full capstone with performance report and 100-point rubric.",
    levelAr: "من الصفر إلى متقدم",
    levelEn: "Zero to advanced",
    roadmapAr: [
      "الوحدة الأولى: أساسيات البيانات الضخمة ومعمارية Spark وأول مشروع PySpark",
      "الوحدة الثانية: DataFrame وSpark SQL والتقسيم والربط والنوافذ وصيغ الملفات والتخزين المؤقت",
      "الوحدة الثالثة: تدفق وأداء وجودة واختبار ونشر ومشروع ختامي بتقييم مئة نقطة",
    ],
    roadmapEn: [
      "Unit 1: Big-data foundations, Spark architecture, and a first PySpark project",
      "Unit 2: DataFrame, Spark SQL, partitioning, joins, windows, file formats, and caching",
      "Unit 3: Streaming, performance, quality, testing, deployment, and a 100-point capstone",
    ],
    lessons: [
      ...bigDataSparkUnit1Lessons,
      ...bigDataSparkUnit2Lessons,
      ...bigDataSparkUnit3Lessons,
    ],
  },
  {
    slug: "grc",
    code: "GRC",
    playgroundMode: "readonly",
    languageLabel: "GRC",
    titleAr: "الحوكمة والمخاطر والامتثال (GRC)",
    titleEn: "Governance, Risk, and Compliance (GRC)",
    descriptionAr:
      "كورس من الصفر في الحوكمة والمخاطر والامتثال بمثال متجر إلكتروني خيالي واحد: سياسات وسجل مخاطر وتقييم نوعي وكمي وأصول وتصنيف بيانات وضوابط وربط أطر ISO 27001 وNIST CSF وSOC 2 وPCI DSS وخصوصية وموردون وتدقيق ومؤشرات واستمرارية، ينتهي بنظام إدارة أمن معلومات مدمج كامل.",
    descriptionEn:
      "A from-zero course in governance, risk, and compliance through one fictional online store: policies, risk register, qualitative and quantitative assessment, assets and data classification, controls and mapping across ISO 27001, NIST CSF, SOC 2, and PCI DSS, privacy, suppliers, audit, metrics, and continuity, ending in a complete mini-ISMS.",
    levelAr: "من الصفر إلى تأسيس مهني",
    levelEn: "From zero to professional foundation",
    roadmapAr: [
      "الحوكمة والسياسات والأدوار وخطوط الدفاع الثلاثة",
      "إدارة مخاطر: تعرف وتقييم نوعي وكمي ومعالجة ومراقبة",
      "أصول وتصنيف بيانات ومشروع سجل مخاطر متجر خيالي",
      "ضوابط وربط أطر CIS وNIST 800-53 وCOBIT وISO وCSF وSOC 2 وPCI",
      "خصوصية وموردون وتدقيق وأدلة ومؤشرات KRI واستمرارية أعمال",
      "مشروع ختامي: نظام إدارة أمن معلومات مدمج بمعايير مئة نقطة",
    ],
    roadmapEn: [
      "Governance, policies, roles, and the Three Lines",
      "Risk management: identify, qualitative/quantitative assessment, treatment, monitoring",
      "Assets, data classification, and a fictional-store risk-register project",
      "Controls and mapping across CIS, NIST 800-53, COBIT, ISO, CSF, SOC 2, PCI",
      "Privacy, suppliers, audit and evidence, KRIs, and business continuity",
      "Capstone: a mini-ISMS graded by a 100-point rubric",
    ],
    lessons: [...grcUnit1Lessons, ...grcUnit2Lessons, ...grcUnit3Lessons],
  },
  {
    slug: "data-governance",
    code: "Gov",
    playgroundMode: "readonly",
    languageLabel: "Python / SQL / YAML",
    titleAr: "حوكمة وأمن وخصوصية البيانات",
    titleEn: "Data Governance, Security, and Privacy",
    descriptionAr:
      "كورس كامل من الصفر في حوكمة البيانات وأمنها وخصوصيتها: جرد وكتالوج وتصنيف ونسب وجودة ووصول وإخفاء وتشفير وخصوصية وموافقة وقوانين واحتفاظ وعقود بيانات وحوكمة ذكاء اصطناعي ومقاييس، بأمثلة عملية من متجر خيالي ومشروع ختامي لبرنامج حوكمة كامل.",
    descriptionEn:
      "A complete from-zero course in data governance, security, and privacy: inventory, catalog, classification, lineage, quality, access, masking, encryption, privacy, consent, laws, retention, data contracts, AI governance, and metrics, with worked examples from a fictional store and a complete governance-program capstone.",
    levelAr: "من الصفر إلى الاحتراف",
    levelEn: "From zero to professional",
    roadmapAr: [
      "الأساس والاكتشاف: لماذا الحوكمة والأدوار والجرد والتصنيف والنسب والجودة",
      "الوصول والخصوصية والأمن: RBAC/ABAC والإخفاء والتشفير والحقوق والموافقة والقوانين والاستجابة للاختراق",
      "التشغيل والمشاركة والمستقبل: الاحتفاظ وعقود البيانات وحوكمة AI والمقاييس والتدقيق وبرنامج ختامي",
    ],
    roadmapEn: [
      "Foundations and discovery: why governance, roles, inventory, classification, lineage, quality",
      "Access, privacy, and security: RBAC/ABAC, masking, encryption, rights, consent, laws, breach response",
      "Operations, sharing, and future: retention, data contracts, AI governance, metrics, audit, capstone program",
    ],
    lessons: [
      ...dataGovernanceUnit1Lessons,
      ...dataGovernanceUnit2Lessons,
      ...dataGovernanceUnit3Lessons,
    ],
  },
  {
    slug: "blue-team-detection",
    code: "BlueTeam",
    playgroundMode: "readonly",
    languageLabel: "Sigma / SIEM / Python",
    titleAr: "الفريق الأزرق وهندسة الكشف (Blue Team and Detection Engineering)",
    titleEn: "Blue Team and Detection Engineering",
    descriptionAr:
      "كورس دفاعي من الصفر المطلق إلى مهندس كشف يبني ويختبر ويصون قواعد ترصد مهاجمًا حقيقيًا: أدوار الفريق الأزرق ومركز العمليات الأمنية، ومصادر قياس Windows وSysmon وLinux والشبكة، ومعمارية SIEM بأدوات Wazuh وElastic وSplunk، وإطار MITRE ATT&CK وخريطة تغطية صادقة، وقواعد Sigma ولغات استعلام KQL وLucene وSPL، وتصميم حالات استخدام وضبط إيجابيات كاذبة، وكشف هوية Active Directory وشبكة Zeek وSuricata ونقطة طرفية EDR وVelociraptor، وصيد تهديدات بفرضيات، وكشف كشيفرة بـGit وCI واختبار Atomic Red Team في مختبر معزول مصرح فقط، وفرز تنبيهات وكتيبات تشغيل، ومقاييس زمن اكتشاف واستجابة، وفريق بنفسجي وجودة بيانات وكلفة، ويُختم بحزمة كشف كاملة وخريطة تغطية مثبتة لسيناريو مختبر بروبرك مئة نقطة. كل محاكاة في مختبر تملكه أو بتصريح مكتوب، وبلا بيانات حقيقية.",
    descriptionEn:
      "A defensive course from absolute zero to a detection engineer who builds, tests, and maintains rules that catch a real attacker: blue-team and SOC roles, Windows, Sysmon, Linux, and network telemetry sources, SIEM architecture with Wazuh, Elastic, and Splunk, the MITRE ATT&CK framework with an honest coverage map, Sigma rules and KQL, Lucene, and SPL query languages, use-case design and false-positive tuning, Active Directory identity detection, Zeek and Suricata network detection, EDR and Velociraptor endpoint hunting, hypothesis-led threat hunting, detection as code with Git, CI, and Atomic Red Team testing in an authorized isolated lab only, alert triage and playbooks, detection and response time metrics, purple teaming, data quality and cost, closing with a complete detection pack and proven coverage map for a lab scenario graded by a 100-point rubric. Every simulation runs in a lab you own or with written authorization, with no real data.",
    levelAr:
      "من الصفر إلى متوسط متقدم: يبدأ بلا خلفية أمنية ويصل لبناء حزمة كشف مختبَرة",
    levelEn:
      "Zero to upper-intermediate: starts with no security background, ends building a tested detection pack",
    roadmapAr: [
      "الوحدة الأولى: أدوار الفريق الأزرق وSOC ومصادر القياس وSIEM وMITRE ATT&CK ودورة حياة الكشف ومشروع مختبر SOC منزلي",
      "الوحدة الثانية: قواعد Sigma ولغات الاستعلام وضبط الإيجابيات الكاذبة وكشف الهوية والشبكة والنقطة الطرفية ومشروع حزمة كشف أولى",
      "الوحدة الثالثة: صيد التهديدات والكشف كشيفرة وفرز التنبيهات والمقاييس والفريق البنفسجي وجودة البيانات ومشروع تخرج بخريطة تغطية مثبتة",
    ],
    roadmapEn: [
      "Unit 1: Blue team and SOC roles, telemetry sources, SIEM, MITRE ATT&CK, detection lifecycle, and a home SOC lab project",
      "Unit 2: Sigma rules, query languages, false-positive tuning, identity, network, and endpoint detection, and a first detection pack project",
      "Unit 3: Threat hunting, detection as code, alert triage, metrics, purple teaming, data quality, and a capstone with proven coverage map",
    ],
    lessons: [
      ...blueTeamDetectionUnit1Lessons,
      ...blueTeamDetectionUnit2Lessons,
      ...blueTeamDetectionUnit3Lessons,
    ],
  },
  {
    slug: "transformers-llms",
    code: "LLM",
    playgroundMode: "readonly",
    languageLabel: "Python / NumPy",
    titleAr: "المحولات والنماذج اللغوية الكبيرة",
    titleEn: "Transformers and Large Language Models",
    descriptionAr:
      "كورس كامل من الصفر المطلق إلى بناء كتلة محوّل وتقييم نموذج لغوي: النمذجة اللغوية والتقطيع BPE والتضمينات والانتباه الذاتي متعدد الرؤوس والتدريب المسبق وقوانين القياس وضبط التعليمات والمواءمة بالتفضيلات وكفاءة LoRA والتكميم والاستدلال بذاكرة KV وأخذ العينات والتقييم والهلوسة والنماذج متعددة الوسائط، بأمثلة Python وNumPy مشغلة ومخرجات حرفية ومشروع تخرج بمعايير 100 نقطة.",
    descriptionEn:
      "A complete course from absolute zero to building a transformer block and evaluating a language model: language modeling, BPE tokenization, embeddings, multi-head self-attention, pretraining, scaling laws, instruction tuning, preference alignment, LoRA and quantization efficiency, KV-cache inference, sampling, evaluation and hallucination, and multimodal models, with run Python/NumPy examples, literal outputs, and a 100-point capstone.",
    levelAr: "متوسط إلى متقدم، يبدأ من الصفر المطلق",
    levelEn: "Intermediate to advanced, starting from absolute zero",
    roadmapAr: [
      "الوحدة 1: أسس النمذجة اللغوية — الرمز التالي والشبكات العصبية والتقطيع والتضمينات والموضع والخسارة",
      "الوحدة 2: معمارية المحوّل — الانتباه الذاتي والقناع السببي والرؤوس المتعددة والمتبقي والتطبيع وMLP ومشروع كتلة كاملة",
      "الوحدة 3: التدريب والمواءمة — بيانات التدريب المسبق وقوانين القياس وSFT وRLHF/DPO وLoRA وQLoRA والتكميم",
      "الوحدة 4: الاستدلال والتقييم والتخرج — ذاكرة KV ونافذة السياق وأخذ العينات والتقييم والأمان وتعدد الوسائط ومشروع التخرج",
    ],
    roadmapEn: [
      "Unit 1: Language modeling foundations — next token, neural networks, tokenization, embeddings, position, loss",
      "Unit 2: Transformer architecture — self-attention, causal mask, multi-head, residual, LayerNorm, MLP, full block project",
      "Unit 3: Training and alignment — pretraining data, scaling laws, SFT, RLHF/DPO, LoRA, QLoRA, quantization",
      "Unit 4: Inference, evaluation, capstone — KV cache, context window, sampling, evaluation and safety, multimodal, capstone",
    ],
    lessons: [
      ...transformersLlmsUnit1Lessons,
      ...transformersLlmsUnit2Lessons,
      ...transformersLlmsUnit3Lessons,
      ...transformersLlmsUnit4Lessons,
    ],
  },
  {
    slug: "optimization-math",
    code: "OPT",
    playgroundMode: "readonly",
    languageLabel: "Python / Gradient Descent / Adam / BFGS",
    titleAr:
      "رياضيات التحسين (Optimization Mathematics): من أول وادٍ إلى محسنات تعلم آلة ومشروع ختامي",
    titleEn:
      "Optimization Mathematics: From Your First Valley to Machine Learning Optimizers and a Capstone",
    descriptionAr:
      "مسار رياضيات تحسين عملي من الصفر المطلق دون افتراض تفاضل سابق، قلب تدريب نماذج تعلم آلة والذكاء الاصطناعي: ما التحسين ودالة هدف وخسارة وبحث شبكي، دوال وقيم صغرى وعظمى وخطوط كنتور، مشتقة من حدس ميل وسرعة وقواعد قوة وسلسلة وفروق منتهية، تدرج وهيسيان وانحناء ورقم شرط، تحدب وضمان حل عالمي، انحدار تدرجي ومعدل تعلم ومشروع محرك تحسين من الصفر، ثم جداول معدل تعلم وإحماء وتناقص جيبي، نزول عشوائي ودفعات صغيرة وضجيج مفيد، زخم ونستيروف في وديان ضيقة، طرق تكيفية AdaGrad وRMSProp وآدم بتصحيح انحياز، نيوتن وشبه نيوتن BFGS بانحناء مستنتج، أسطح غير محدبة وسروج وتهيئة زافييه وهي ومشروع سباق محسنات عادل، ثم تحسين مقيد ومضاعفات لاغرانج وسعر ظلي، شروط KKT شهادة أمثلية وندرة L1 ومتجهات داعمة، برمجة خطية وسمبلكس أركان، تنظيم L1 وL2 وإيقاف وزن كقيد ناعم، بحث معاملات فائقة شبكي وعشوائي وبايزي بلا تسرب تحقق، ومشروع ختامي تدريب ومقارنة محسنات على مسألة حقيقية بتقرير مهني ومعايير قبول قابلة للقياس وسلّم تقييم موزون مئة نقطة وبوابات وحدات ومحاكاة تفاعلية في الدرس الأول. كل درس أمثلة Python من الصفر بمخرجات حرفية متحقق منها وتمارين بحلول ومسرد مصطلحات عربي إنجليزي واختبار متوازن.",
    descriptionEn:
      "A hands-on optimization mathematics track from absolute zero assuming no prior calculus, the heart of training machine learning and AI models: what optimization, objective and loss functions, and grid search are; functions, minima, maxima, and contour lines; derivatives from slope and speed intuition with power and chain rules and finite differences; gradient, Hessian, curvature, and condition number; convexity and the global optimum guarantee; gradient descent and learning rate with a from-scratch optimization engine project; then learning rate schedules, warmup, and cosine decay; stochastic descent, mini-batches, and useful noise; momentum and Nesterov in narrow valleys; adaptive AdaGrad, RMSProp, and Adam with bias correction; Newton and quasi-Newton BFGS with inferred curvature; non-convex landscapes, saddles, Xavier and He initialization, and a fair optimizer-race project; then constrained optimization, Lagrange multipliers, and shadow prices; KKT optimality certificates, L1 sparsity, and support vectors; linear programming and simplex corners; L1 and L2 regularization and weight decay as soft constraints; grid, random, and Bayesian hyperparameter search without validation leakage; and a capstone training and comparing optimizers on a real problem with a professional report, measurable acceptance criteria, weighted 100-point rubric, unit gates, and an interactive simulation in the first lesson. Every lesson has from-scratch Python examples with verified literal outputs, solved exercises, an Arabic-English glossary, and a balanced quiz.",
    levelAr: "من الصفر إلى متقدم · لا تفاضل سابقًا، أساسيات Python فقط",
    levelEn: "Zero to advanced · No prior calculus, basic Python only",
    roadmapAr: [
      "الوحدة الأولى: أسس التحسين — هدف وخسارة وكنتور ومشتقة وتدرج وهيسيان وتحدب وانحدار تدرجي ومشروع محرك من الصفر",
      "الوحدة الثانية: المحسنات الحديثة — جداول معدل وSGD وزخم وآدم ونيوتن وBFGS وسروج وتهيئة وسباق محسنات",
      "الوحدة الثالثة: قيود وممارسة — لاغرانج وKKT وبرمجة خطية وتنظيم وبحث معاملات فائقة ومشروع ختامي بتقرير",
    ],
    roadmapEn: [
      "Unit 1: Optimization foundations — objective, loss, contours, derivative, gradient, Hessian, convexity, gradient descent, from-scratch engine project",
      "Unit 2: Modern optimizers — schedules, SGD, momentum, Adam, Newton, BFGS, saddles, initialization, optimizer race",
      "Unit 3: Constraints and practice — Lagrange, KKT, linear programming, regularization, hyperparameter search, capstone report",
    ],
    lessons: [
      ...optimizationMathUnit1Lessons,
      ...optimizationMathUnit2Lessons,
      ...optimizationMathUnit3Lessons,
    ],
  },
  {
    slug: "kafka-streaming",
    code: "Kafka",
    playgroundMode: "readonly",
    languageLabel: "Apache Kafka · Python · CLI",
    titleAr: "المعالجة اللحظية بـKafka",
    titleEn: "Real-time streaming with Kafka",
    descriptionAr:
      "من الصفر المطلق: ما الحدث وطابور الرسائل، ثم موضوعات Apache Kafka وأقسامها وإزاحاتها، والمنتجون والمستهلكون ومجموعاتهم، وضمانات التسليم والمعاملات، ومخططات Avro وسجل المخططات، وKafka Connect والتقاط تغييرات البيانات، ومعالجة التدفقات بالنوافذ والعلامات المائية والربط، والأمن والتشغيل ومراقبة التأخر، وصولًا إلى مشروع ختامي: خط طلبات مدفوع بالأحداث بمخطط وعدم تكرار أثر وقائمة رسائل ميتة ومراقبة.",
    descriptionEn:
      "From absolute zero: what an event and a message queue are, then Apache Kafka topics, partitions and offsets, producers, consumers and groups, delivery guarantees and transactions, Avro schemas and Schema Registry, Kafka Connect and change data capture, stream processing with windows, watermarks and joins, security, operations and lag monitoring, ending in a capstone event-driven order pipeline with schema, idempotency, a dead-letter queue and monitoring.",
    levelAr: "متوسط إلى متقدم — يبدأ من الصفر ويفترض أساسيات Python فقط",
    levelEn:
      "Intermediate to advanced — starts from zero, assumes only basic Python",
    roadmapAr: [
      "الوحدة 1: الأساسيات — الأحداث والموضوعات والأقسام والمنتجون والمستهلكون والاحتفاظ والنسخ وKRaft ومشروع وحدة",
      "الوحدة 2: الموثوقية والتكامل — ضمانات التسليم والمعاملات والمخططات وConnect وCDC ومعالجة التدفقات ومشروع كشف احتيال",
      "الوحدة 3: الإنتاج والمشروع الختامي — الأمن والتشغيل والأداء والاسترداد والمقارنة بالبدائل وخط طلبات مدفوع بالأحداث",
    ],
    roadmapEn: [
      "Unit 1: Foundations — events, topics, partitions, producers, consumers, retention, replication, KRaft, unit project",
      "Unit 2: Reliability and integration — delivery guarantees, transactions, schemas, Connect, CDC, stream processing, fraud-detection project",
      "Unit 3: Production and capstone — security, operations, performance, recovery, alternatives compared, event-driven order pipeline",
    ],
    lessons: [
      ...kafkaStreamingUnit1Lessons,
      ...kafkaStreamingUnit2Lessons,
      ...kafkaStreamingUnit3Lessons,
    ],
  },
  {
    slug: "modern-data-stack",
    code: "MDS",
    playgroundMode: "readonly",
    languageLabel: "SQL / dbt / YAML",
    titleAr: "منظومة البيانات الحديثة (Modern Data Stack)",
    titleEn: "The Modern Data Stack",
    descriptionAr:
      "كورس كامل من الصفر المطلق في منظومة البيانات الحديثة: إدخال Fivetran وAirbyte وCDC، مستودعات Snowflake وBigQuery وDuckDB، تحويل dbt بنماذج واختبارات ولقطات وتزايدي، تنسيق Airflow وDagster، جودة Great Expectations، ذكاء أعمال Metabase وLooker، طبقة دلالية، تفعيل عكسي Census وHightouch، وحوكمة كلفة وأمن وخصوصية، بمشروع ختامي متكامل لمتجر خيالي.",
    descriptionEn:
      "A complete from-zero course in the modern data stack: Fivetran/Airbyte ingestion and CDC, Snowflake/BigQuery/DuckDB warehouses, dbt transformation with models, tests, snapshots and incremental builds, Airflow/Dagster orchestration, Great Expectations quality, Metabase/Looker BI, semantic layer, Census/Hightouch reverse ETL, and cost/security/privacy governance, with an integrated fictional-store capstone.",
    levelAr: "من الصفر إلى احتراف تشغيل منظومة بيانات",
    levelEn: "From zero to operating a professional data stack",
    roadmapAr: [
      "خريطة المنظومة وELT مقابل ETL وأول خط أنابيب",
      "الإدخال والموصلات وCDC والمستودع السحابي وSQL التحليلي والعقود",
      "مشروع وحدة: إدخال متجر إلى مستودع موثوق",
      "dbt من الصفر: مصادر ونماذج واختبارات ونمذجة طبقات",
      "لقطات SCD ونماذج تزايدية وتنسيق Airflow وDagster",
      "مشروع وحدة: أسواق dbt وتنسيق ليلي",
      "جودة ومراقبة وذكاء أعمال وطبقة دلالية",
      "تفعيل عكسي وحوكمة كلفة وأمن وخصوصية وGit/CI",
      "مشروع ختامي: منظومة كاملة من مصدر إلى فعل",
    ],
    roadmapEn: [
      "Stack map, ELT vs ETL, and a first pipeline",
      "Ingestion, connectors, CDC, cloud warehouse, analytical SQL, and contracts",
      "Unit project: ingesting a store into a trusted warehouse",
      "dbt from zero: sources, models, tests, and layered modelling",
      "SCD snapshots, incremental models, Airflow/Dagster orchestration",
      "Unit project: dbt marts and nightly orchestration",
      "Quality, observability, BI, and the semantic layer",
      "Reverse ETL, cost/security/privacy governance, and Git/CI",
      "Capstone: a complete stack from source to action",
    ],
    lessons: [
      ...modernDataStackUnit1Lessons,
      ...modernDataStackUnit2Lessons,
      ...modernDataStackUnit3Lessons,
    ],
  },
  {
    slug: "digital-forensics",
    code: "Forensics",
    playgroundMode: "readonly",
    languageLabel: "FTK Imager · Autopsy · Volatility 3 · Wireshark",
    titleAr:
      "الجنائيات الرقمية (Digital Forensics): من الدليل الأول إلى تقرير المحكمة",
    titleEn: "Digital Forensics: From First Evidence to Court Report",
    descriptionAr:
      "كورس من الصفر المطلق في الجنائيات الرقمية (Digital Forensics): الإطار القانوني وسلسلة الحيازة (Chain of Custody)، جمع الأدلة وتصوير الأقراص والبصمات، أنظمة الملفات وآثار Windows والمتصفح والبريد، ذاكرة Volatility، شبكة Wireshark، الخطوط الزمنية، والتقارير والشهادة الخبيرة — بأدوات حقيقية: FTK Imager وAutopsy وKAPE وأدوات Eric Zimmerman، ومشروع حالة كامل في النهاية. كل التدريب على أجهزة وصور تملكها أو لديك تصريح صريح بفحصها فقط.",
    descriptionEn:
      "A from-zero digital forensics course: legal frame and chain of custody, evidence acquisition, disk imaging and hashing, file systems, Windows/browser/email artifacts, Volatility memory forensics, Wireshark network forensics, timelines, reporting and expert testimony — with real tools (FTK Imager, Autopsy, KAPE, Eric Zimmerman tools) and a full capstone case. All practice is on devices and images you own or are explicitly authorized to examine.",
    levelAr: "من الصفر إلى متوسط متقدم",
    levelEn: "From zero to upper-intermediate",
    roadmapAr: [
      "الوحدة 1: الأسس والقانون وجمع الأدلة — ما الجنائيات الرقمية، ترتيب التطاير، التصوير والبصمات وأنظمة الملفات",
      "الوحدة 2: الآثار والذاكرة — الملفات المحذوفة والنحت، آثار Windows والسجلات والمتصفح والبريد، وVolatility",
      "الوحدة 3: الشبكة والخط الزمني والقضية الكاملة — pcap، الجوال والسحابة، ضد-الجنائيات، التقرير والشهادة، ومشروع ختامي",
    ],
    roadmapEn: [
      "Unit 1: Foundations, law, and acquisition — what forensics is, order of volatility, imaging, hashing, file systems",
      "Unit 2: Artifacts and memory — deleted files and carving, Windows/log/browser/email artifacts, Volatility",
      "Unit 3: Network, timeline, and the full case — pcap, mobile/cloud, anti-forensics, reporting/testimony, capstone",
    ],
    lessons: [
      ...digitalForensicsUnit1Lessons,
      ...digitalForensicsUnit2Lessons,
      ...digitalForensicsUnit3Lessons,
    ],
  },
  {
    slug: "devsecops",
    code: "DevSecOps",
    playgroundMode: "readonly",
    languageLabel: "GitHub Actions / YAML / Python",
    titleAr: "DevSecOps وأمن سلسلة الإمداد",
    titleEn: "DevSecOps and Supply Chain Security",
    descriptionAr:
      "كورس كامل من الصفر المطلق في DevSecOps (دمج الأمن في التطوير والتشغيل) وأمن سلسلة إمداد البرمجيات: ثقافة الإزاحة لليسار ونمذجة التهديدات، وفحص الشيفرة والتبعيات والأسرار والحاويات والبنية التحتية كشيفرة، وتحصين أنابيب CI/CD، وقوائم مكونات البرمجيات SBOM وتوقيع القطع وإثبات المنشأ SLSA، والفحص الديناميكي والتحكم في القبول والأمن أثناء التشغيل وإدارة الثغرات، ودراسات هجمات سلسلة الإمداد، ومشروع ختامي: أنبوب آمن كامل ببوابات وSBOM وتوقيع.",
    descriptionEn:
      "A complete from-zero course in DevSecOps (development, security, and operations) and software supply chain security: shift-left culture and threat modeling; scanning code, dependencies, secrets, containers, and infrastructure as code; hardening CI/CD pipelines; software bills of materials (SBOM), artifact signing, and SLSA provenance; dynamic testing, admission control, runtime security, and vulnerability management; supply-chain attack case studies; and a capstone secure pipeline with gates, SBOM, and signing.",
    levelAr: "من الصفر إلى الاحتراف",
    levelEn: "From zero to professional",
    roadmapAr: [
      "الوحدة الأولى: الأساسيات وأمن الشيفرة — الإزاحة لليسار، نمذجة التهديدات، SAST، SCA، الأسرار، الحاويات، ومشروع تأمين مستودع",
      "الوحدة الثانية: الأنبوب وسلسلة الإمداد — فحص IaC، تحصين CI، SBOM، التوقيع، SLSA، DAST، ومشروع ثقة القطع",
      "الوحدة الثالثة: التشغيل والسياسات والحوكمة — القبول، الأمن أثناء التشغيل، إدارة الثغرات، دراسات الهجمات، الاستجابة، والمشروع الختامي",
    ],
    roadmapEn: [
      "Unit 1: Foundations and code security — shift-left, threat modeling, SAST, SCA, secrets, containers, and a repo-hardening project",
      "Unit 2: Pipeline and supply chain — IaC scanning, CI hardening, SBOM, signing, SLSA, DAST, and an artifact-trust project",
      "Unit 3: Runtime, policy, and governance — admission control, runtime security, vulnerability management, attack case studies, response, and the capstone",
    ],
    lessons: [
      ...devsecopsUnit1Lessons,
      ...devsecopsUnit2Lessons,
      ...devsecopsUnit3Lessons,
    ],
  },
  {
    slug: "malware-analysis",
    code: "Malware",
    playgroundMode: "readonly",
    languageLabel: "REMnux · FLARE VM · Ghidra · x64dbg · YARA",
    titleAr:
      "تحليل البرمجيات الضارة والهندسة العكسية (Malware Analysis and Reverse Engineering): من الفرز الثابت إلى تقرير الكشف",
    titleEn:
      "Malware Analysis and Reverse Engineering: From Static Triage to Detection Report",
    descriptionAr:
      "كورس من الصفر المطلق في تحليل البرمجيات الضارة (Malware Analysis) والهندسة العكسية الدفاعية: أنواع البرمجيات الضارة ودورة حياتها، بناء مختبر معزول آمن بـREMnux وFLARE VM، الفرز الثابت بالبصمات والنصوص وبنية PE والحزم والإنتروبيا، التحليل الديناميكي بـProcess Monitor والشبكة بـWireshark وINetSim، لغة التجميع x86 من الصفر، الهندسة العكسية بـGhidra والتنقيح بـx64dbg، بيئات الاختبار والمستندات والنصوص البرمجية، قواعد YARA ومؤشرات الاختراق وELF وتقارير MITRE ATT&CK، ومشروع ختامي بتقرير كامل. كل الأمثلة القابلة للتشغيل برامج حميدة محاكاة من صنعنا، ولا عينات حقيقية على أجهزة حقيقية أبدًا؛ الهدف الفهم والكشف والحماية فقط.",
    descriptionEn:
      "A from-zero course in defensive malware analysis and reverse engineering: malware types and lifecycle, building a safe isolated lab with REMnux and FLARE VM, static triage with hashes, strings, PE structure, packers and entropy, dynamic analysis with Process Monitor, network behavior with Wireshark and INetSim, x86 assembly from zero, reverse engineering with Ghidra and debugging with x64dbg, sandboxes, document and script malware, YARA rules, IOCs, ELF, and MITRE ATT&CK reporting, ending in a full capstone report. Every runnable example is a harmless simulated program of our own making, never real samples on real machines; the goal is understanding, detection, and protection only.",
    levelAr: "من الصفر إلى متوسط متقدم",
    levelEn: "From zero to upper-intermediate",
    roadmapAr: [
      "الوحدة 1: الأساسيات والفرز الثابت — الأنواع ودورة الحياة، المختبر المعزول، البصمات والنصوص وبنية PE والحزم والإنتروبيا، ومشروع تقرير فرز ثابت",
      "الوحدة 2: التحليل الديناميكي والهندسة العكسية — Process Monitor والشبكة وINetSim، تجميع x86 من الصفر، Ghidra وx64dbg، ومشروع تقرير سلوك وهندسة عكسية",
      "الوحدة 3: الكشف والتقارير والمشروع الختامي — بيئات الاختبار، مستندات ونصوص برمجية، YARA ومؤشرات اختراق وELF وتقارير MITRE ATT&CK، ومشروع ختامي بتقرير كامل",
    ],
    roadmapEn: [
      "Unit 1: Foundations and static triage — types and lifecycle, isolated lab, hashes, strings, PE structure, packers and entropy, static triage report project",
      "Unit 2: Dynamic analysis and reverse engineering — Process Monitor, network and INetSim, x86 assembly from zero, Ghidra and x64dbg, behavior and reversing report project",
      "Unit 3: Detection, reporting, and capstone — sandboxes, document and script malware, YARA, IOCs, ELF, MITRE ATT&CK reporting, and a full capstone report",
    ],
    lessons: [
      ...malwareAnalysisUnit1Lessons,
      ...malwareAnalysisUnit2Lessons,
      ...malwareAnalysisUnit3Lessons,
    ],
  },
  {
    slug: "ai-research",
    code: "Research",
    playgroundMode: "readonly",
    languageLabel: "Python / Research",
    titleAr: "البحث العلمي في الذكاء الاصطناعي",
    titleEn: "AI Research",
    descriptionAr:
      "كورس بحثي كامل من الصفر المطلق: عقلية الباحث وحلقة البحث، العثور على الأوراق وقراءتها بالمرورات الثلاث، مراجعة الأدبيات وصياغة الأسئلة والفرضيات، البيانات والمقاييس المرجعية، خطوط الأساس والاستئصال، المقاييس والإحصاء بالبذور وفترات الثقة، قابلية إعادة الإنتاج وتتبع التجارب والنتائج السلبية، كتابة الأوراق والرسوم والملصقات، التقديم والتحكيم والرد على المحكمين، أخلاقيات البحث والإفصاح عن استخدام الذكاء الاصطناعي، المجتمع البحثي العربي والمسارات المهنية، ومشروع ختامي بحثي صغير كامل بسلّم تقييم من مئة نقطة.",
    descriptionEn:
      "A complete research course from absolute zero: researcher mindset and the research loop, finding papers and reading them with the three-pass method, literature review, research questions and hypotheses, datasets and benchmarks, baselines and ablations, metrics and statistics with seeds and confidence intervals, reproducibility, experiment tracking and negative results, writing papers, figures and posters, submitting, peer review and rebuttal, research ethics and AI-use disclosure, the Arabic research community and career paths, and a complete capstone mini research project with a 100-point rubric.",
    levelAr:
      "متقدم بحثي — يبدأ من الصفر في مهارات البحث ويفترض أساسيات ذكاء اصطناعي وPython",
    levelEn:
      "Advanced research — starts from zero in research skills, assumes AI and Python basics",
    roadmapAr: [
      "الوحدة الأولى: عقلية الباحث وقراءة الأدبيات — حلقة البحث، العثور على الأوراق، القراءة بالمرورات الثلاث، مراجعة الأدبيات، الأسئلة والفرضيات، البيانات والمقاييس المرجعية ومشروع وحدة",
      "الوحدة الثانية: تصميم التجارب والإحصاء — خطوط الأساس والاستئصال، المقاييس والتقييم، البذور وفترات الثقة والدلالة، إعادة الإنتاج، تتبع التجارب، النتائج السلبية ومشروع وحدة",
      "الوحدة الثالثة: الكتابة والنشر والمسار — كتابة الأوراق، الرسوم والملصقات، التقديم والتحكيم والرد، الأخلاقيات والإفصاح، المجتمع العربي والمسارات، والمشروع الختامي الكامل",
    ],
    roadmapEn: [
      "Unit 1: Researcher mindset and reading the literature — research loop, finding papers, three-pass reading, literature review, questions and hypotheses, datasets and benchmarks, unit project",
      "Unit 2: Experiment design and statistics — baselines and ablations, metrics and evaluation, seeds, confidence and significance, reproducibility, experiment tracking, negative results, unit project",
      "Unit 3: Writing, publishing, and career — writing papers, figures and posters, submitting, peer review and rebuttal, ethics and disclosure, Arabic community and paths, complete capstone",
    ],
    lessons: [
      ...aiResearchUnit1Lessons,
      ...aiResearchUnit2Lessons,
      ...aiResearchUnit3Lessons,
    ],
  },
  {
    slug: "ai-agents",
    code: "Agents",
    playgroundMode: "readonly",
    languageLabel: "Python · AI Agents",
    titleAr: "وكلاء الذكاء الاصطناعي",
    titleEn: "AI Agents",
    descriptionAr:
      "كورس كامل من الصفر المطلق لبناء وكلاء ذكاء اصطناعي محروسين: حلقة إدراك وتخطيط وفعل وملاحظة، استدعاء أدوات بمخططات JSON، تخطيط وذاكرة، RAG وكيلي، أنظمة متعددة الوكلاء، أطر LangGraph وCrewAI وAutoGen، بروتوكول MCP، وكلاء متصفح وحاسوب، دفاع ضد حقن الموجه، موافقات بشرية، تقييم ذهبي، قابلية ملاحظة وكلفة، معمارية إنتاج، ومشروع ختامي بسلّم 100 نقطة. كل الأمثلة Python بالمكتبة القياسية ونموذج مبرمج دون مفاتيح واجهة.",
    descriptionEn:
      "A complete course from absolute zero for building guarded AI agents: the perceive-plan-act-observe loop, tool calling with JSON schemas, planning and memory, agentic RAG, multi-agent systems, LangGraph, CrewAI, and AutoGen frameworks, the MCP protocol, browser and computer-use agents, prompt-injection defense, human approvals, golden evaluation, observability and cost, production architecture, and a capstone with a 100-point rubric. All examples are standard-library Python with a scripted model and no API keys.",
    levelAr: "من الصفر إلى الإنتاج",
    levelEn: "From zero to production",
    roadmapAr: [
      "الوحدة الأولى: أساسيات الوكيل — تعريف وحلقة ReAct وأدوات وتخطيط وذاكرة ومشروع وكيل بحث تجريبي",
      "الوحدة الثانية: بناء الأنظمة — RAG وكيلي وتعدد وكلاء وأطر وMCP ومتصفح وحقن موجه ومشروع فريق بحث",
      "الوحدة الثالثة: إنتاج وأمان — موافقات بشرية وتقييم وملاحظة ومعمارية نشر وتأمل ومشروع ختامي محروس",
    ],
    roadmapEn: [
      "Unit 1: Agent foundations — definition, ReAct loop, tools, planning, memory, and a toy research-agent project",
      "Unit 2: Building systems — agentic RAG, multi-agent patterns, frameworks, MCP, browser agents, prompt injection, and a research-team project",
      "Unit 3: Production and safety — human approvals, evaluation, observability, deployment architecture, reflection, and a guarded capstone",
    ],
    lessons: [
      ...aiAgentsUnit1Lessons,
      ...aiAgentsUnit2Lessons,
      ...aiAgentsUnit3Lessons,
    ],
  },
  {
    slug: "reinforcement-learning",
    code: "RL",
    playgroundMode: "readonly",
    languageLabel: "Python",
    titleAr: "التعلم المعزز (Reinforcement Learning)",
    titleEn: "Reinforcement Learning",
    descriptionAr:
      "كورس كامل من الصفر المطلق: وكيل وبيئة ومكافأة، قطاع طرق متعدد الأذرع واستكشاف، عمليات قرار ماركوف وقيمة وبلمان، برمجة ديناميكية ومونت كارلو وTD وSARSA وQ-learning، ثم تقريب دوال وDQN وتدرجات سياسة وممثل-ناقد وPPO وتعلم بنموذج وRLHF وأمان مكافأة، بمشاريع وحدات ومشروع ختامي يقارن وكلاء بتقرير قابل للتكرار. كل الأمثلة Python بمكتبة قياسية ومخرجات حرفية موثقة.",
    descriptionEn:
      "A complete course from absolute zero: agent, environment and reward; multi-armed bandits and exploration; Markov decision processes, value and Bellman equations; dynamic programming, Monte Carlo, TD, SARSA and Q-learning; then function approximation, DQN, policy gradients, actor-critic, PPO, model-based RL, RLHF and reward safety, with unit projects and a capstone comparing agents in a reproducible report. All examples are standard-library Python with verified literal outputs.",
    levelAr: "من الصفر إلى متقدم",
    levelEn: "From zero to advanced",
    roadmapAr: [
      "الوحدة 1: أساسيات — وكيل وباندت وMDP وقيمة وبلمان ومشروع نمذجة",
      "الوحدة 2: طرق جدولية — برمجة ديناميكية ومونت كارلو وTD وSARSA وQ-learning وتقييم ومشروع مقارنة",
      "الوحدة 3: تعلم عميق وحديث — تقريب دوال وDQN وتدرجات سياسة وممثل-ناقد وPPO وبنموذج وRLHF ومشروع ختامي",
    ],
    roadmapEn: [
      "Unit 1: Foundations — agent, bandits, MDP, value, Bellman, modeling project",
      "Unit 2: Tabular methods — dynamic programming, Monte Carlo, TD, SARSA, Q-learning, evaluation, comparison project",
      "Unit 3: Deep and modern RL — function approximation, DQN, policy gradients, actor-critic, PPO, model-based, RLHF, capstone",
    ],
    lessons: [
      ...reinforcementLearningUnit1Lessons,
      ...reinforcementLearningUnit2Lessons,
      ...reinforcementLearningUnit3Lessons,
    ],
  },
  {
    slug: "rag-systems",
    code: "RAG",
    playgroundMode: "readonly",
    languageLabel: "Python",
    titleAr: "أنظمة الاسترجاع المعزز بالتوليد (RAG)",
    titleEn: "Retrieval-Augmented Generation (RAG) Systems",
    descriptionAr:
      "كورس كامل من الصفر المطلق لبناء أنظمة استرجاع معزز بالتوليد تجيب عن أسئلة حول وثائقك العربية بإجابات موثقة منسوبة لمصادرها: تحميل وتقطيع وتضمين وفهرسة، بحث هجين وإعادة ترتيب وصياغة استعلام وموجّهات إخلاص واستشهادات، خصوصيات نص عربي، تقييم صارم وإنتاج وأمان حقن موجّه وصلاحيات، ومشروع ختامي نظام أسئلة وأجوبة عن وثائق عربية بسلّم تقييم من 100 نقطة. أمثلة Python بمكتبة قياسية تنفذ فعليًا، وأدوات LangChain وLlamaIndex وpgvector وQdrant وFAISS كأمثلة موثقة.",
    descriptionEn:
      "A complete course from absolute zero for building retrieval-augmented generation systems that answer questions about your Arabic documents with grounded, source-cited answers: loading, chunking, embeddings, indexing; hybrid search, reranking, query rewriting, faithfulness prompts and citations; Arabic-text specifics; strict evaluation, production, prompt-injection security and permissions; and a capstone Arabic document QA system with a 100-point rubric. Standard-library Python examples actually run; LangChain, LlamaIndex, pgvector, Qdrant, and FAISS appear as documented examples.",
    levelAr: "متوسط إلى متقدم، يبدأ من الصفر المطلق في مفاهيم RAG",
    levelEn:
      "Intermediate to advanced, starting from absolute zero in RAG concepts",
    roadmapAr: [
      "الوحدة الأولى: أساسيات RAG وخط الفهرسة — لماذا RAG، تحميل الوثائق، التقطيع، التضمينات، مخازن المتجهات، مشروع فهرس صغير مقاس",
      "الوحدة الثانية: جودة الاسترجاع — بحث هجين BM25 ومتجهي، إعادة ترتيب، صياغة استعلام وHyDE، موجّهات واستشهادات، نص عربي، أطر LangChain وLlamaIndex، مشروع مسترجع هجين",
      "الوحدة الثالثة: تقييم وإنتاج وأمان ومشروع ختامي — إخلاص وRecall@k وRAGAS، حداثة وصلاحيات وكلفة، حقن موجّه، تشخيص أعطال، نظام أسئلة عربي بسلّم 100 نقطة",
    ],
    roadmapEn: [
      "Unit 1: RAG foundations and the indexing pipeline — why RAG, document loading, chunking, embeddings, vector stores, measured miniature index project",
      "Unit 2: Retrieval quality — BM25+vector hybrid search, reranking, query rewriting and HyDE, prompts and citations, Arabic text, LangChain and LlamaIndex frameworks, hybrid retriever project",
      "Unit 3: Evaluation, production, security, capstone — faithfulness, Recall@k and RAGAS, freshness, permissions and cost, prompt injection, failure diagnosis, Arabic QA system with a 100-point rubric",
    ],
    lessons: [
      ...ragSystemsUnit1Lessons,
      ...ragSystemsUnit2Lessons,
      ...ragSystemsUnit3Lessons,
    ],
  },
];
