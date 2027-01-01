import type { LessonQuizQuestion } from "@/data/course-types";
import { courseCatalog } from "@/data/course-catalog";
import { htmlLessons } from "@/data/html-course";
import { dayZeroUnit1Lessons } from "@/data/courses/day-zero/unit-1";
import { htmlUnit1Lessons } from "@/data/courses/html/unit-1-foundations";
import { htmlUnit2Lessons } from "@/data/courses/html/unit-2-structure-media";
import { htmlUnit3Lessons } from "@/data/courses/html/unit-3-advanced-projects";
import { htmlUnit4Lessons } from "@/data/courses/html/unit-4-mastery-capstone";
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
import { ccnpUnit1Lessons } from "@/data/courses/ccnp/unit-1-enterprise-switching";
import { ccnpUnit2Lessons } from "@/data/courses/ccnp/unit-2-advanced-routing";
import { ccnpUnit3Lessons } from "@/data/courses/ccnp/unit-3-wan-security-qos";
import { ccnpUnit4Lessons } from "@/data/courses/ccnp/unit-4-automation-operations-capstone";
import { databaseUnit1Lessons } from "@/data/courses/database-fundamentals/unit-1-modeling-relational-theory";
import { databaseUnit2Lessons } from "@/data/courses/database-fundamentals/unit-2-storage-query-transactions";
import { databaseUnit3Lessons } from "@/data/courses/database-fundamentals/unit-3-distributed-nosql-operations-capstone";
import { postgresqlUnit1Lessons } from "@/data/courses/postgresql/unit-1-foundations-modeling";
import { postgresqlUnit2Lessons } from "@/data/courses/postgresql/unit-2-performance-concurrency";
import { postgresqlUnit3Lessons } from "@/data/courses/postgresql/unit-3-operations-production";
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
import { aiUnit1Lessons } from "@/data/courses/ai-fundamentals/unit-1-agents-search";
import { aiUnit2Lessons } from "@/data/courses/ai-fundamentals/unit-2-adversarial-logic";
import { aiUnit3Lessons } from "@/data/courses/ai-fundamentals/unit-3-knowledge-planning-capstone";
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

/** Minimum percentage required to pass any module exam or final course exam. */
export const PASS_SCORE_THRESHOLD = 60;

export type CourseModule = {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  lessonSlugs: string[];
};

export type CourseLessonSummary = {
  slug: string;
  titleAr: string;
  titleEn: string;
  duration: string;
  quiz: LessonQuizQuestion[];
};

const MODULES_BY_COURSE: Record<string, CourseModule[]> = {
  "day-zero": [
    {
      id: "module-1",
      order: 1,
      titleAr: "اليوم صفر: من أول طلب إلى أول رابط منشور",
      titleEn: "Day Zero: From First Request to First Published Link",
      descriptionAr:
        "كيف يعمل الويب، والملفات والطرفية، وVS Code وأدوات المطور، ونشر أول صفحة حقيقية. بوابة اجتياز 60%.",
      descriptionEn:
        "How the web works, files and terminal, VS Code and DevTools, and publishing your first real page. 60% pass gate.",
      lessonSlugs: dayZeroUnit1Lessons.map((l) => l.slug),
    },
  ],
  html: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات HTML وبنية المستند",
      titleEn: "HTML Fundamentals & Document Structure",
      descriptionAr:
        "بنية الصفحة، البيانات الوصفية، العناوين، الروابط، والقوائم.",
      descriptionEn: "Syntax, metadata, headings, links, and lists.",
      lessonSlugs: htmlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الوسائط والجداول والدلالة",
      titleEn: "Media, Tables & Semantic HTML",
      descriptionAr:
        "الصور المتجاوبة، الصوت والفيديو، الجداول المتاحة، والوسوم الدلالية.",
      descriptionEn:
        "Responsive images, audio/video, accessible tables, and semantics.",
      lessonSlugs: htmlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "النماذج المتقدمة والتفاعل والمشاريع",
      titleEn: "Advanced Forms, Interaction & Projects",
      descriptionAr: "التحقق من النماذج، الحوارات، وإتاحة عناصر التحكم.",
      descriptionEn:
        "Form validation, dialogs, and accessible interactive controls.",
      lessonSlugs: htmlUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "الإتقان والمشروع الختامي",
      titleEn: "Mastery, Security & Capstone",
      descriptionAr: "تحسين الأداء وSEO والأمن والمشروع الختامي الكامل.",
      descriptionEn:
        "Performance, SEO, security hygiene, and the final capstone.",
      lessonSlugs: htmlUnit4Lessons.map((l) => l.slug),
    },
  ],
  css: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات CSS والمحددات والصندوق",
      titleEn: "CSS Fundamentals, Selectors & Box Model",
      descriptionAr: "تركيب CSS، المحددات، الألوان، والخطوط، ونموذج الصندوق.",
      descriptionEn: "Syntax, selectors, colors, typography, and box model.",
      lessonSlugs: cssUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التتالي والأحجام والخلفيات والجداول",
      titleEn: "Cascade, Sizing, Backgrounds & Tables",
      descriptionAr: "الأسبقية، الوحدات الحديثة، Flexbox، وCSS Grid.",
      descriptionEn: "Specificity, modern units, Flexbox, and CSS Grid.",
      lessonSlugs: cssUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الطبقات والاتجاهات والطباعة والسمات",
      titleEn: "Layers, Writing Modes, Typography & Themes",
      descriptionAr:
        "`@layer`، الخصائص المنطقية (RTL/LTR)، الدوال، والمتغيرات.",
      descriptionEn:
        "`@layer`, logical properties (RTL/LTR), functions, and custom properties.",
      lessonSlugs: cssUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "الحاويات والحركة والأداء والمشروع الختامي",
      titleEn: "Containers, Motion, Performance & Capstone",
      descriptionAr:
        "`@container`، الحركة، التحويلات، إتاحة WCAG، والمشروع الختامي.",
      descriptionEn:
        "`@container`, animations, transforms, WCAG a11y, and capstone.",
      lessonSlugs: cssUnit4Lessons.map((l) => l.slug),
    },
  ],
  "tailwind-css": [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات utility-first والتخطيط",
      titleEn: "Utility-First Foundations & Layout",
      descriptionAr:
        "الفلسفة مقابل CSS وBEM، إعداد v4 مع Vite وNext.js، المسافات والألوان والخطوط والحدود والظلال، وflex وgrid. بوابة اجتياز 60%.",
      descriptionEn:
        "Philosophy vs CSS and BEM, v4 setup with Vite and Next.js, spacing, colors, typography, borders, shadows, flex, and grid. 60% pass gate.",
      lessonSlugs: tailwindUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التجاوب والحالات والمكونات",
      titleEn: "Responsive, States & Components",
      descriptionAr:
        "نقاط التحول mobile-first وحاويات، hover/focus/group/peer، الوضع الداكن، الحركة، الأزرار والبطاقات والتنقل والجداول والنوافذ والنماذج. بوابة اجتياز 60%.",
      descriptionEn:
        "Mobile-first breakpoints and containers, hover/focus/group/peer, dark mode, motion, buttons, cards, navigation, tables, modals, and forms. 60% pass gate.",
      lessonSlugs: tailwindUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "النظام والإنتاج والمشروع الختامي",
      titleEn: "System, Production & Capstone",
      descriptionAr:
        "استخراج المكونات و@apply، الثيم ومتغيرات CSS وRTL العربي، shadcn/ui، أنظمة التصميم والرموز، الأداء وحجم CSS، إمكانية الوصول، ومشروع واجهة كاملة بسلّم تقييم. بوابة اجتياز 60%.",
      descriptionEn:
        "Component extraction and @apply, theming, CSS variables and Arabic RTL, shadcn/ui, design systems and tokens, performance and CSS size, accessibility, and a full-interface capstone with rubric. 60% pass gate.",
      lessonSlugs: tailwindUnit3Lessons.map((l) => l.slug),
    },
  ],
  javascript: [
    {
      id: "module-1",
      order: 1,
      titleAr: "نموذج التنفيذ والأنواع والدوال والإغلاقات",
      titleEn: "Execution Model, Types, Functions & Closures",
      descriptionAr:
        "الأنواع، التحويل الضمني، العوامل، النطاق، `this`، والأصناف.",
      descriptionEn:
        "Types, coercion, operators, scope, closures, `this`, and classes.",
      lessonSlugs: jsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "هياكل البيانات والمولّدات ومعالجة الأخطاء",
      titleEn: "Data Structures, Generators & Error Handling",
      descriptionAr:
        "المصفوفات، الدوال الوظيفية، الكائنات، `Map`/`Set`، والأخطاء.",
      descriptionEn:
        "Arrays, functional pipelines, objects, `Map`/`Set`, and errors.",
      lessonSlugs: jsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "المتصفح وDOM و`fetch` وأمن الواجهة",
      titleEn: "Browser, DOM, `fetch` & Frontend Security",
      descriptionAr: "شجرة DOM، تفويض الأحداث، النماذج، التخزين، وحماية XSS.",
      descriptionEn:
        "DOM traversal, event delegation, forms, storage, and XSS defense.",
      lessonSlugs: jsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "التزامن ووحدات ES والأداء والمشروع الختامي",
      titleEn: "Async, ES Modules, Performance & Capstone",
      descriptionAr:
        "حلقة الأحداث، الوعود، `async/await`، الاختبار، والمشروع الختامي.",
      descriptionEn:
        "Event loop, Promises, `async/await`, testing, and capstone.",
      lessonSlugs: jsUnit4Lessons.map((l) => l.slug),
    },
    {
      id: "module-5",
      order: 5,
      titleAr: "وحدة متقدمة: أنماط التصميم وSOLID وService Workers",
      titleEn: "Advanced Unit: Design Patterns, SOLID & Service Workers",
      descriptionAr:
        "Strategy وObserver وFactory وحقن الاعتماديات، ودورة حياة Service Worker واستراتيجيات الكاش والعمل دون اتصال.",
      descriptionEn:
        "Strategy, Observer, Factory, and dependency injection, plus the Service Worker lifecycle, cache strategies, and offline support.",
      lessonSlugs: jsUnit5Lessons.map((l) => l.slug),
    },
  ],
  react: [
    {
      id: "module-1",
      order: 1,
      titleAr: "النموذج الذهني وJSX والحالة والنماذج",
      titleEn: "Mental Model, JSX, State & Forms",
      descriptionAr: "Fiber، المكوّنات وProps، المفاتيح، الأحداث، و`useState`.",
      descriptionEn: "Fiber, components & props, keys, events, and `useState`.",
      lessonSlugs: reactUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الغوص العميق في Hooks وReact 19 Actions",
      titleEn: "Hooks Deep Dive & React 19 Actions",
      descriptionAr:
        "`useEffect`، `useRef`، `useReducer`/`Context`، وخطافات Actions.",
      descriptionEn:
        "`useEffect`, `useRef`, `useReducer`/`Context`, and Action hooks.",
      lessonSlugs: reactUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "المعمارية ومكوّنات الخادم والأداء والمشروع الختامي",
      titleEn: "Architecture, Server Components, Performance & Capstone",
      descriptionAr:
        "RSC، `Suspense`، التوجيه، الاختبار، الأمان، والمشروع الختامي.",
      descriptionEn:
        "RSC, `Suspense`, routing, testing, security, and capstone.",
      lessonSlugs: reactUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "منظومة الإنتاج المتقدمة: التوجيه والبيانات والحالة والنماذج والأنماط",
      titleEn:
        "Advanced Production Ecosystem: Routing, Data, State, Forms & Patterns",
      descriptionAr:
        "React Router بعمق، TanStack Query، Redux Toolkit وZustand، React Hook Form مع Zod، Portals والمكوّنات المركّبة، وTypeScript مع React.",
      descriptionEn:
        "React Router in depth, TanStack Query, Redux Toolkit & Zustand, React Hook Form with Zod, portals & compound components, and TypeScript with React.",
      lessonSlugs: reactUnit4Lessons.map((l) => l.slug),
    },
  ],
  python: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات والتحكم بالتدفّق والدوال وهياكل البيانات",
      titleEn: "Foundations, Control Flow, Functions & Data Structures",
      descriptionAr:
        "الأنواع، العوامل، `match/case`، الدوال، والقوائم والقواميس والمجموعات.",
      descriptionEn:
        "Types, operators, `match/case`, functions, lists, tuples, dicts, and sets.",
      lessonSlugs: pythonUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "البرمجة الكائنية والوحدات والملفات والمولّدات",
      titleEn: "OOP, Modules, Files, Exceptions & Generators",
      descriptionAr:
        "الأصناف و`dataclass` والوراثة والملفات (`pathlib`) والاستثناءات والمولّدات والمزخرفات.",
      descriptionEn:
        "Classes, `dataclass`, inheritance, `pathlib`, exceptions, generators, and decorators.",
      lessonSlugs: pythonUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأنواع والاختبار والتزامن والأمن والمشروع الختامي",
      titleEn: "Typing, Testing, Asyncio, Security & Capstone",
      descriptionAr:
        "`typing`، `pytest`، `asyncio`، `sqlite3` والأمن، الأداء، ومعمارية APIs والمشروع الختامي.",
      descriptionEn:
        "Modern typing, `pytest`, `asyncio`, `sqlite3`/security, profiling, APIs, and capstone.",
      lessonSlugs: pythonUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "جسر Python إلى الذكاء الاصطناعي",
      titleEn: "Python Bridge to Artificial Intelligence",
      descriptionAr:
        "النصوص بعمق ومعالجة البيانات النصية، تصحيح الأخطاء واختبار الوحدات، التوازي العملي وبيئة `Jupyter` والحزم العلمية — بوابة اجتياز 60%.",
      descriptionEn:
        "Strings in depth and text processing, debugging and unit testing, practical parallelism, and the `Jupyter`/scientific-stack environment — 60% pass gate.",
      lessonSlugs: pythonUnit4Lessons.map((l) => l.slug),
    },
  ],
  angular: [
    {
      id: "module-1",
      order: 1,
      titleAr: "TypeScript والمكوّنات المستقلة وSignals",
      titleEn: "TypeScript, Standalone Components & Signals",
      descriptionAr:
        "المكوّنات المستقلة، `@if`/`@for`، Signals، `input()`/`output()`، والأنابيب والتوجيهات.",
      descriptionEn:
        "Standalone components, `@if`/`@for`, Signals, `input()`/`output()`, pipes, and directives.",
      lessonSlugs: angularUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الخدمات والنماذج التفاعلية والتوجيه و`HttpClient`",
      titleEn: "Services, DI, Forms, Routing, RxJS & HTTP",
      descriptionAr:
        "`inject()`، Reactive Forms، التوجيه وGuards، RxJS + Signals، و`HttpClient`.",
      descriptionEn:
        "`inject()`, Reactive Forms, routing & guards, RxJS interop, and `HttpClient`.",
      lessonSlugs: angularUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء وSSR والاختبار والأمان والمشروع الختامي",
      titleEn: "Performance, SSR, Testing, Security & Capstone",
      descriptionAr:
        "`@defer`، SSR، الاختبار، الإتاحة، الأمن، معمارية الحالة، والمشروع الختامي.",
      descriptionEn:
        "`@defer`, SSR, testing, a11y, security, state architecture, and capstone.",
      lessonSlugs: angularUnit3Lessons.map((l) => l.slug),
    },
  ],
  java: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات وJVM والبرمجة الكائنية الحديثة",
      titleEn: "JVM Foundations, Control Flow & Modern OOP",
      descriptionAr:
        "بنية JVM، الأنواع، `switch` ومطابقة الأنماط، النصوص، التغليف، الأنواع المختومة، السجلات، والاستثناءات.",
      descriptionEn:
        "JVM internals, types, pattern `switch`, strings, encapsulation, sealed types, records, and exceptions.",
      lessonSlugs: javaUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "المجموعات وGenerics وStreams والواجهات الأساسية",
      titleEn: "Collections, Generics, Streams & Core APIs",
      descriptionAr:
        "إطار عمل المجموعات، `Generics` وPECS، `Lambdas`، `Streams`، `Optional`، `NIO.2` وأمن الملفات، و`java.time`.",
      descriptionEn:
        "Collections, Generics & PECS, lambdas, Streams, `Optional`, NIO.2 file security, and `java.time`.",
      lessonSlugs: javaUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التزامن والخيوط الافتراضية وJVM والأمن والمشروع الختامي",
      titleEn: "Concurrency, Virtual Threads, JVM, Security & Capstone",
      descriptionAr:
        "الأقفال و`CompletableFuture`، الخيوط الافتراضية، GC، `HttpClient`، `JDBC` الآمن، `JUnit 5`، والمشروع الختامي.",
      descriptionEn:
        "Locks, `CompletableFuture`, virtual threads, GC, `HttpClient`, secure JDBC, JUnit 5, and capstone.",
      lessonSlugs: javaUnit3Lessons.map((l) => l.slug),
    },
  ],
  typescript: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات ونظام الأنواع وGenerics",
      titleEn: "Foundations, Narrowing & Generics",
      descriptionAr:
        "`tsconfig.json`، الأنواع الأساسية، `unknown`، تضييق النوع، الواجهات، الأصناف و`#private`، و`Generics`.",
      descriptionEn:
        "`tsconfig.json`, primitives, `unknown`, narrowing, interfaces, `#private` classes, and generics.",
      lessonSlugs: tsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الأنواع المتقدمة والتحقق وقت التشغيل",
      titleEn: "Advanced Types & Runtime Validation",
      descriptionAr:
        "`Utility Types`، `Mapped Types`، الأنواع الشرطية و`infer`، القوالب النصية، `.d.ts`، `as const`، وأمن الأنواع.",
      descriptionEn:
        "Utility, mapped, conditional (`infer`), template literal types, `.d.ts`, `as const`, and runtime validation.",
      lessonSlugs: tsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التطبيقات وعقود OpenAPI والاختبار والمشروع الختامي",
      titleEn: "Apps, OpenAPI Contracts, Testing & Capstone",
      descriptionAr:
        "React وNext.js، Node.js، توليد أنواع OpenAPI، معالجة الأخطاء غير المتزامنة، Vitest، Project References، والمشروع الختامي.",
      descriptionEn:
        "React/Next.js, Node.js, OpenAPI type generation, async errors, Vitest, Project References, and capstone.",
      lessonSlugs: tsUnit3Lessons.map((l) => l.slug),
    },
  ],
  vue: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات والتفاعلية والمكوّنات وComposables",
      titleEn: "Foundations, Reactivity, Components & Composables",
      descriptionAr:
        "`SFC` و`<script setup>`، `ref`/`reactive`، التوجيهات و`v-model`، `computed`/`watch`، `Slots`، دورة الحياة، و`Composables`.",
      descriptionEn:
        "`SFC` & `<script setup>`, `ref`/`reactive`, directives & `v-model`, `computed`/`watch`, slots, lifecycle, and composables.",
      lessonSlugs: vueUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التوجيه وPinia والنماذج وHTTP والإتاحة",
      titleEn: "Vue Router, Pinia, Forms, HTTP & Accessibility",
      descriptionAr:
        "`Vue Router 4` وحراس التنقل، `Pinia`، النماذج الميسّرة، `fetch` و`<Suspense>`، `Teleport`، والتدويل `i18n` و`RTL`.",
      descriptionEn:
        "`Vue Router 4` guards, `Pinia`, accessible forms, `fetch` & `<Suspense>`, `Teleport`, and `i18n` + `RTL`.",
      lessonSlugs: vueUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء وSSR وVitest والأمان والمشروع الختامي",
      titleEn: "Performance, SSR, Vitest, Security & Capstone",
      descriptionAr:
        "`v-memo` و`shallowRef`، التصيير الخادمي `SSR`، الاختبار بـ`Vitest`، أمن `XSS`/`CSP`/`CSRF`، معمارية المزايا، والمشروع الختامي.",
      descriptionEn:
        "`v-memo` & `shallowRef`, `SSR`/hydration, `Vitest`, `XSS`/`CSP`/`CSRF` security, architecture, and capstone.",
      lessonSlugs: vueUnit3Lessons.map((l) => l.slug),
    },
  ],
  nextjs: [
    {
      id: "module-1",
      order: 1,
      titleAr: "معمارية App Router ومكوّنات الخادم وRoute Handlers",
      titleEn: "App Router, Server Components & Route Handlers",
      descriptionAr:
        "بنية `app/`، مكوّنات الخادم والعميل، التوجيه الديناميكي، `loading`/`error`، التخزين المؤقت، `Metadata`، و`route.ts`.",
      descriptionEn:
        "`app/` conventions, RSC vs Client Components, dynamic routes, streaming/error boundaries, caching, Metadata, and Route Handlers.",
      lessonSlugs: nextjsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "Server Actions والمصادقة وDAL والتدويل واستراتيجيات التصيير",
      titleEn: "Server Actions, Auth DAL, i18n & Rendering Strategies",
      descriptionAr:
        "`Server Actions`، `Middleware`/`Proxy`، الجلسات و`DAL`، التدويل و`RTL`، المسارات المتوازية، `SSG`/`ISR`، وقواعد البيانات.",
      descriptionEn:
        "Server Actions, Proxy/Middleware, HttpOnly sessions & DAL, i18n/RTL, parallel routes, SSG/ISR, and DB transactions.",
      lessonSlugs: nextjsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء والأمن والاختبار والمراقبة والنشر والمشروع الختامي",
      titleEn: "Performance, Security, Testing, Deployment & Capstone",
      descriptionAr:
        "`Core Web Vitals`، أمن `CSP`/`CSRF`/`SSRF`، `Vitest` و`Playwright`، `Instrumentation`، `Monorepo`، Docker/Pages، والمشروع الختامي.",
      descriptionEn:
        "Core Web Vitals, CSP/CSRF/SSRF hardening, Vitest/Playwright, instrumentation, pnpm monorepo, Docker/Pages, and capstone.",
      lessonSlugs: nextjsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "متقدم: طبقات التخزين المؤقت وCache Components وتعديلات الإنتاج",
      titleEn: "Advanced: Caching Layers, Cache Components & Production Mutations",
      descriptionAr:
        "طبقات التخزين المؤقت الأربع (`Router Cache` و`Full Route Cache` و`staleTimes`)، ومكوّنات التخزين المؤقت في Next.js 16 (`'use cache'` و`cacheLife` و`updateTag`)، وواجهة متفائلة وتحديد معدل وعدم تكرار و`after()`. بوابة اجتياز 60%.",
      descriptionEn:
        "The four caching layers (Router Cache, Full Route Cache, staleTimes), Next.js 16 Cache Components ('use cache', cacheLife, updateTag), and optimistic UI, rate limiting, idempotency, and after(). 60% pass gate.",
      lessonSlugs: nextjsUnit4Lessons.map((l) => l.slug),
    },
  ],
  nodejs: [
    {
      id: "module-1",
      order: 1,
      titleAr: "المعمارية وحلقة الأحداث والملفات والتدفقات وخوادم HTTP",
      titleEn: "Architecture, Event Loop, Files, Streams & HTTP Servers",
      descriptionAr:
        "معمارية `Node.js` و`libuv`، وحدات `ESM`/`CommonJS`، `fs/promises` و`Buffer`، `Streams` و`pipeline`، `EventEmitter`، خادم `node:http`، والإعدادات والعمليات الفرعية الآمنة.",
      descriptionEn:
        "Node.js/libuv architecture, ESM vs CommonJS, fs/promises and Buffer, Streams and pipeline, EventEmitter, node:http servers, and safe configuration/child processes.",
      lessonSlugs: nodejsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "واجهات REST وقواعد البيانات والمصادقة والتشفير وRedis والتحصين",
      titleEn: "REST APIs, Databases, Auth, Crypto, Redis & Hardening",
      descriptionAr:
        "تصميم `REST` والتحقق من المدخلات، `PostgreSQL` والمعاملات، الجلسات و`CSRF`، `node:crypto`، التخزين المؤقت وتحديد المعدل بـ`Redis`، المهام الخلفية، وتحصين الخوادم.",
      descriptionEn:
        "REST design and validation, PostgreSQL pools/transactions, sessions and CSRF, node:crypto, Redis caching/rate limiting, background jobs, and backend hardening.",
      lessonSlugs: nodejsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الاختبار والمراقبة والأداء والتوسّع والنشر والمشروع الختامي",
      titleEn:
        "Testing, Observability, Performance, Scaling, Deployment & Capstone",
      descriptionAr:
        "`node:test` واختبار التكامل و`CI`، السجلات المنظّمة والمقاييس والتتبع، التنميط وتسربات الذاكرة، `Worker Threads` و`Cluster`، النشر الإنتاجي والإيقاف الرشيق، والمشروع الختامي.",
      descriptionEn:
        "node:test, integration testing and CI, structured logging/metrics/tracing, profiling and memory leaks, Worker Threads and cluster scaling, production deployment with graceful shutdown, and the capstone.",
      lessonSlugs: nodejsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "متقدم Full Stack: Express وORM والزمن الحقيقي وJWT",
      titleEn: "Advanced Full Stack: Express, ORM, Real-Time & JWT",
      descriptionAr:
        "`Express 5` بعمق (وسائط وتوجيه وأخطاء و`helmet`/`cors`/حدّ معدل)، طبقة بيانات `Prisma`/`Drizzle` والهجرات وتجميع الاتصالات، `WebSockets` و`SSE` ورفع ملفات آمن بـ`multer`، ومصادقة `JWT` بتدوير رموز التحديث وكشف إعادة الاستخدام واختبار واجهات بـ`supertest`. بوابة وحدة 60%.",
      descriptionEn:
        "Express 5 in depth (middleware, routing, errors, helmet/cors/rate limiting), a Prisma/Drizzle data layer with migrations and connection pooling, WebSockets, SSE, and safe multer uploads, plus JWT auth with refresh-token rotation, reuse detection, and supertest API testing. 60% unit gate.",
      lessonSlugs: nodejsUnit4Lessons.map((l) => l.slug),
    },
  ],
  nestjs: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات (Foundations): لماذا NestJS وCLI ووحدات ومتحكمات ومزودون وحقن تبعيات",
      titleEn:
        "Foundations: Why NestJS, CLI, Modules, Controllers, Providers & Dependency Injection",
      descriptionAr:
        "لماذا NestJS فوق Express وTypeScript وأول API، أداة CLI وبنية مشروع وإقلاع وبادئة وإصدارات، وحدات وحدود ميزات وتصدير ومشترك وعالمي، متحكمات وتوجيه ومعاملات وحالات، مزودون وخدمات بمسؤولية واحدة، وحقن تبعيات برموز ومصانع ونطاقات ودورة حياة. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "Why NestJS over Express and TypeScript with a first API; CLI, project structure, bootstrap, prefix, and versioning; modules, feature boundaries, exports, shared and global; controllers, routing, params, and statuses; single-responsibility providers and services; and dependency injection with tokens, factories, scopes, and lifecycle. Interactive simulation in lesson one and a 60% unit gate.",
      lessonSlugs: nestjsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "نواة API والأمن (API Core & Security): DTOs وتحقق وأنابيب وJWT وأدوار ومعترضات ومرشحات",
      titleEn:
        "API Core & Security: DTOs, Validation, Pipes, JWT, Roles, Interceptors & Filters",
      descriptionAr:
        "DTOs وتحقق ValidationPipe وقائمة بيضاء ضد تعيين جماعي، أنابيب تحويل وتسلسل مخرج آمن، حراس JWT وتجزئة كلمات مرور ومسارات عامة، تفويض أدوار وصلاحيات وملكية ضد IDOR، معترضات تسجيل وتغليف ومهلة، ومرشحات استثناءات ووسائط وخريطة دورة طلب. بوابة وحدة 60%.",
      descriptionEn:
        "DTOs and ValidationPipe with whitelist against mass assignment; transformation pipes and safe output serialization; JWT guards, password hashing, and public routes; role and permission authorization with ownership against IDOR; logging, envelope, and timeout interceptors; and exception filters, middleware, and the request lifecycle map. 60% unit gate.",
      lessonSlugs: nestjsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "البيانات والمنصة (Data & Platform): قاعدة وهجرات وإعدادات وملفات وتخزين وطوابير",
      titleEn:
        "Data & Platform: Database, Migrations, Configuration, Files, Caching & Queues",
      descriptionAr:
        "مقارنة TypeORM وPrisma واختيار وإعداد PostgreSQL وتجميع اتصالات، مستودعات وعلاقات وترقيم مؤشر ومعاملات ذرية، هجرات وبذر آمن وتوسع وانكماش، إعدادات بيئات وأسرار وتحقق إقلاع، رفع ملفات ببصمة محتوى وتخزين كائنات وروابط موقعة، وتخزين مؤقت Redis وطوابير BullMQ بإعادة محاولة وعدم تكرار أثر. بوابة وحدة 60%.",
      descriptionEn:
        "TypeORM vs Prisma comparison and choice with PostgreSQL setup and connection pooling; repositories, relations, cursor pagination, and atomic transactions; migrations, idempotent seeding, and expand-contract; environment configuration, secrets, and startup validation; file uploads with content signatures, object storage, and signed URLs; and Redis caching with BullMQ queues, retries, and idempotency. 60% unit gate.",
      lessonSlugs: nestjsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): اختبار وتوثيق ومعمارية ونشر ومشروع API",
      titleEn:
        "Production & Capstone: Testing, Documentation, Architecture, Deployment & API Project",
      descriptionAr:
        "اختبار وحدة Jest بوهميات حقن وتغطية ذات معنى، اختبار e2e بـSupertest وقاعدة اختبار معزولة، توثيق Swagger/OpenAPI بعقد أخطاء ومصادقة Bearer، معمارية Modular Monolith وحدود نظيفة قبل Microservices، نشر حاوية وفحص صحة وسجلات ومراقبة وتحصين، ومشروع API متجر إنتاجي ختامي بسلّم تقييم 100 نقطة. بوابة وحدة 60% وإتقان 85%.",
      descriptionEn:
        "Jest unit testing with DI mocks and meaningful coverage; e2e testing with Supertest and an isolated test database; Swagger/OpenAPI documentation with error contract and Bearer auth; modular-monolith architecture and clean boundaries before microservices; container deployment, health checks, logs, observability, and hardening; and a production store API capstone with a 100-point rubric. 60% unit gate, 85% mastery.",
      lessonSlugs: nestjsUnit4Lessons.map((l) => l.slug),
    },
  ],
  django: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "معمارية MVT والإعدادات والروابط والقوالب والنماذج والنماذج التفاعلية",
      titleEn: "MVT Architecture, Settings, URLs, Templates, Models & Forms",
      descriptionAr:
        "معمارية `MVT` وإنشاء المشروع، الإعدادات والبيئات وبنية التطبيقات، توجيه الروابط والعروض، القوالب والملفات الثابتة، النماذج والهجرات، استعلامات `ORM` والإدارة، والنماذج والتحقق.",
      descriptionEn:
        "MVT architecture and project setup, settings/environments/apps, URL routing and views, templates and static files, models and migrations, ORM queries and admin, and forms with validation.",
      lessonSlugs: djangoUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "المصادقة والجلسات والصلاحيات وORM المتقدم وتحصين الأمان",
      titleEn: "Authentication, Sessions, Permissions, Advanced ORM & Security",
      descriptionAr:
        "المستخدمون وتجزئة كلمات المرور، الجلسات وتدفقات الدخول والتسجيل، الصلاحيات والمجموعات، العروض الأصنافية والخلائط، `ORM` المتقدم وأداء الاستعلامات، الوسائط والإشارات والتخزين المؤقت، والتحصين الأمني.",
      descriptionEn:
        "Users and password hashing, sessions and login/registration flows, permissions and groups, class-based views and mixins, advanced ORM and query performance, middleware/signals/caching, and security hardening.",
      lessonSlugs: djangoUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "واجهات Django Ninja والاختبار والنشر الإنتاجي والمشروع الختامي",
      titleEn: "Django Ninja APIs, Testing, Production Deployment & Capstone",
      descriptionAr:
        "أساسيات Django Ninja والمصادقة و`CSRF` و`OpenAPI`، اختبار Django والتغطية، المهام الخلفية والبريد، النشر الإنتاجي بـ`Gunicorn` و`HTTPS`، المراقبة وتصليب الواجهة، والمشروع الختامي.",
      descriptionEn:
        "Django Ninja foundations, API auth/CSRF/OpenAPI, Django testing and coverage, background tasks and email, production deployment with Gunicorn and HTTPS, observability and API hardening, and the capstone.",
      lessonSlugs: djangoUnit3Lessons.map((l) => l.slug),
    },
  ],
  "rest-openapi": [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات REST ودلالات HTTP وتصميم الموارد والأخطاء",
      titleEn: "REST Foundations, HTTP Semantics, Resources & Errors",
      descriptionAr:
        "دلالات HTTP وأسلوب REST، نمذجة الموارد وتصميم الروابط، المناهج ورموز الحالة، الترويسات والتفاوض على المحتوى، تصميم الطلب والاستجابة، نموذج الأخطاء RFC 9457، والإصدارات والترقيم والترشيح.",
      descriptionEn:
        "HTTP semantics and the REST style, resource modeling and URI design, methods and status codes, headers and content negotiation, request/response design, the RFC 9457 error model, and versioning, pagination, and filtering.",
      lessonSlugs: restOpenapiUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "حرفة عقد OpenAPI 3.1 والمخططات والأمان والتحقق",
      titleEn: "OpenAPI 3.1 Contract Craft, Schemas, Security & Validation",
      descriptionAr:
        "تشريح مستند OpenAPI 3.1، المخططات والمكونات وإعادة الاستخدام، المعاملات وأجسام الطلب، الاستجابات وأنواع الوسائط، مخططات الأمان، الأمثلة والتحقق والفحص، وتوليد الشيفرة واختبار العقد والمحاكاة.",
      descriptionEn:
        "OpenAPI 3.1 document anatomy, schemas, components and reuse, parameters and request bodies, responses and media types, security schemes, examples, validation and linting, and code generation, contract testing, and mocking.",
      lessonSlugs: restOpenapiUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "واجهات إنتاجية: مصادقة وحدود وتخزين وأمان ومشروع ختامي",
      titleEn: "Production APIs: Auth, Limits, Caching, Security & Capstone",
      descriptionAr:
        "أنماط المصادقة OAuth2 وJWT ومفاتيح API، تحديد المعدل والحصص، التخزين المؤقت وETag، عدم التكرار وWebhooks، المراقبة ودورة الحياة والإهمال، تحصين OWASP، والمشروع الختامي.",
      descriptionEn:
        "OAuth2, JWT, and API-key authentication patterns, rate limiting and quotas, caching and ETag, idempotency and webhooks, observability, lifecycle and deprecation, OWASP hardening, and the capstone.",
      lessonSlugs: restOpenapiUnit3Lessons.map((l) => l.slug),
    },
  ],
  graphql: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات GraphQL: مخطط واستعلامات وطفرات ومحللات وDataLoader",
      titleEn: "GraphQL Foundations: Schema, Queries, Mutations, Resolvers & DataLoader",
      descriptionAr:
        "لماذا GraphQL ومشكلتا الإفراط في الجلب ونقصه، المخطط والأنواع والقياسات والتعدادات، الاستعلامات والوسائط والأسماء المستعارة والشظايا والمتغيرات، الطفرات وأنواع الإدخال، المحللات والسياق، والعلاقات ومشكلة N+1 وDataLoader. بوابة اجتياز 60%.",
      descriptionEn:
        "Why GraphQL and over/under-fetching, schema, types, scalars, and enums, queries, arguments, aliases, fragments, and variables, mutations and input types, resolvers and context, and relations, the N+1 problem, and DataLoader. 60% pass gate.",
      lessonSlugs: graphqlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "خادم إنتاجي: تفويض حقلي وأخطاء وترقيم واشتراكات وأمان وتخزين",
      titleEn: "Production Server: Field Authorization, Errors, Pagination, Subscriptions, Security & Caching",
      descriptionAr:
        "المصادقة والتفويض على مستوى الحقل، الأخطاء والتحقق والردود الجزئية، الترقيم بالاتصالات والمؤشرات، الاشتراكات اللحظية، أمان العمق والتعقيد والاستعلامات المحفوظة وتعطيل الاستبطان إنتاجيًا، والتخزين المؤقت وحدوده. بوابة اجتياز 60%.",
      descriptionEn:
        "Authentication and field-level authorization, errors, validation, and partial responses, connection and cursor pagination, realtime subscriptions, depth and complexity security with persisted queries and production introspection disabled, and caching and its limits. 60% pass gate.",
      lessonSlugs: graphqlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "منظومة وعميل ومقارنات ومشروع ختامي",
      titleEn: "Ecosystem, Client, Comparisons & Capstone",
      descriptionAr:
        "أدوات Apollo وYoga وPothos مقارنة واختيارًا، عميل React بـApollo Client وurql، مقارنة REST وGraphQL، مدخل gRPC ومقارنته، الاختبار وتطور المخطط والمراقبة، ومشروع API ختامي بسلّم تقييم. بوابة اجتياز 60%.",
      descriptionEn:
        "Apollo, Yoga, and Pothos tooling compared and chosen, a React client with Apollo Client and urql, REST vs GraphQL, a gRPC introduction and comparison, testing, schema evolution, and observability, and a capstone API with an assessment rubric. 60% pass gate.",
      lessonSlugs: graphqlUnit3Lessons.map((l) => l.slug),
    },
  ],
  flutter: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات Dart وشجرة الودجت والتخطيط وMaterial والتنقل",
      titleEn: "Dart Essentials, Widget Tree, Layout, Material & Navigation",
      descriptionAr:
        "لغة Dart للمطورين، شجرة الودجت ودورة حياة الحالة، التخطيط والقيود، سمات Material 3، القوائم والنماذج والإدخال، التنقل والتوجيه، ومشروع الوحدة.",
      descriptionEn:
        "Dart for Flutter developers, the widget tree and state lifecycle, layout and constraints, Material 3 theming, lists, forms and input, navigation and routing, and the unit project.",
      lessonSlugs: flutterUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "إدارة الحالة والبيانات وFirebase والاختبارات",
      titleEn: "State Management, Data, Firebase & Testing",
      descriptionAr:
        "قرار إدارة الحالة بين Provider وRiverpod وBloc، البرمجة غير المتزامنة، HTTP وJSON والنماذج، التخزين المحلي، تكامل Firebase، الاختبارات، ومشروع الوحدة.",
      descriptionEn:
        "The state-management decision across Provider, Riverpod, and Bloc, async programming, HTTP, JSON and models, local persistence, Firebase integration, testing, and the unit project.",
      lessonSlugs: flutterUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حركة وأداء ونشر وإتاحة ومشروع ختامي",
      titleEn:
        "Production: Animation, Performance, Release, Accessibility & Capstone",
      descriptionAr:
        "الرسوم المتحركة والرسم المخصص، القنوات الأصلية والأذونات، الأداء والتنميط، النكهات والبيئات، CI/CD والنشر على المتاجر، الإتاحة وi18n وRTL، والمشروع الختامي الإنتاجي.",
      descriptionEn:
        "Animations and custom painters, platform channels and permissions, performance and profiling, flavors and environments, CI/CD and store release, accessibility, i18n and RTL, and the production capstone.",
      lessonSlugs: flutterUnit3Lessons.map((l) => l.slug),
    },
  ],
  "react-native": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وExpo والمكونات والتخطيط والتنقل",
      titleEn:
        "Foundations: Mental Model, Expo, Components, Layout & Navigation",
      descriptionAr:
        "النموذج الذهني والمعمارية الجديدة، قرار Expo مقابل bare، المكونات الأساسية، StyleSheet وFlexbox، القوائم، النماذج ولوحة المفاتيح، التنقل، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and New Architecture, the Expo-versus-bare decision, core components, StyleSheet and Flexbox, lists, forms and keyboard, navigation, and the unit project.",
      lessonSlugs: reactNativeUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الحالة والبيانات والمصادقة والاختبارات والمزامنة",
      titleEn: "State, Data, Authentication, Testing & Sync",
      descriptionAr:
        "قرار إدارة الحالة، الشبكات وجلب البيانات، التخزين MMKV وSQLite، تدفقات المصادقة الآمنة، الوحدات الأصلية، الاختبارات، والمزامنة دون اتصال ومشروع الوحدة.",
      descriptionEn:
        "The state-management decision, networking and data fetching, MMKV and SQLite storage, secure authentication flows, native modules, testing, and offline sync with the unit project.",
      lessonSlugs: reactNativeUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حركة وأداء وEAS ونشر وإتاحة ومشروع ختامي",
      titleEn:
        "Production: Animation, Performance, EAS, Release, Accessibility & Capstone",
      descriptionAr:
        "الرسوم المتحركة والإيماءات، الأذونات والكاميرا والموقع، الأداء وHermes، بناء EAS والتحديثات الهوائية، النشر على المتاجر، الإتاحة وi18n وRTL، والمشروع الختامي الإنتاجي.",
      descriptionEn:
        "Animations and gestures, permissions, camera and location, performance and Hermes, EAS builds and over-the-air updates, store release, accessibility, i18n and RTL, and the production capstone.",
      lessonSlugs: reactNativeUnit3Lessons.map((l) => l.slug),
    },
  ],
  "git-github": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والتجهيز والتفرع والتراجع الآمن",
      titleEn: "Foundations: Mental Model, Staging, Branching & Safe Undoing",
      descriptionAr:
        "النموذج الذهني والكائنات، الإعداد وأول مستودع، منطقة التجهيز والكوميتات، فحص التاريخ، التفرع والدمج، التراجع الآمن، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and objects, setup and first repository, staging and commits, history inspection, branching and merging, safe undoing, and the unit project.",
      lessonSlugs: gitGithubUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التعاون: الريموتات وطلبات السحب والتعارضات وCI والإصدارات",
      titleEn:
        "Collaboration: Remotes, Pull Requests, Conflicts, CI & Releases",
      descriptionAr:
        "الريموتات وGitHub، طلبات السحب والمراجعات، حل التعارضات، إعادة الأساس، GitHub Actions، القضايا والمشاريع والإصدارات، ومشروع الوحدة.",
      descriptionEn:
        "Remotes and GitHub, pull requests and reviews, conflict resolution, rebasing, GitHub Actions, issues, projects and releases, and the unit project.",
      lessonSlugs: gitGithubUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الاحتراف: الاسترداد والأمن وسير العمل والمشروع الختامي",
      titleEn: "Professional: Recovery, Security, Workflows & Capstone",
      descriptionAr:
        "استرداد reflog، المستودعات الكبيرة، الأمن والأسرار والتوقيع، سير العمل، المساهمة مفتوحة المصدر، الأتمتة والخطافات، والمشروع الختامي.",
      descriptionEn:
        "Reflog recovery, large repositories, security, secrets and signing, workflows, open-source contribution, automation and hooks, and the capstone.",
      lessonSlugs: gitGithubUnit3Lessons.map((l) => l.slug),
    },
  ],
  "c-programming": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات من الصفر: أدوات وأنواع وتحكم ودوال",
      titleEn: "Foundations from Zero: Tools, Types, Control & Functions",
      descriptionAr:
        "ما البرمجة وما C، تثبيت gcc والمحرر، Hello World وخط التجميع، متغيرات وأنواع وعوامل وتحويلات، إدخال وإخراج آمن، شروط وحلقات ودوال، ومشروع آلة حاسبة. بوابة وحدة 60%.",
      descriptionEn:
        "What programming and C are, installing gcc and an editor, Hello World and the compilation pipeline, variables, types, operators and conversions, safe I/O, conditions, loops, functions, and a calculator project. 60% unit gate.",
      lessonSlugs: cUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "المؤشرات والذاكرة: مصفوفات وسلاسل وهياكل وملفات",
      titleEn: "Pointers & Memory: Arrays, Strings, Structs & Files",
      descriptionAr:
        "مصفوفات وسلاسل بخاتمة صفرية، مؤشرات وحسابها ومؤشرات لمؤشرات ودوال مؤشرية وqsort، ذاكرة ديناميكية مكدّس وكومة، هياكل واتحادات وتعدادات، ملفات، ومعالج قبلي وماكرو وعمليات بتية. بوابة وحدة 60%.",
      descriptionEn:
        "Arrays and null-terminated strings, pointers and pointer arithmetic, pointers to pointers, function pointers and qsort, dynamic memory across stack and heap, structs, unions and enums, files, and the preprocessor, macros, and bitwise operations. 60% unit gate.",
      lessonSlugs: cUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأمان والأدوات وهياكل البيانات",
      titleEn: "Safety, Tools & Data Structures",
      descriptionAr:
        "سلوك غير معرّف وأمان ذاكرة، محاذاة وتمثيل وترتيب بايتات، GDB ومعقّمات وValgrind، Makefiles وربط ومكتبات، مكتبة قياسية بعمق، قائمة مترابطة ومكدّس وطابور وجدول تجزئة، استدعاء ذاتي وفرز وبحث، ومعالجة أخطاء وerrno وC آمنة. بوابة وحدة 60%.",
      descriptionEn:
        "Undefined behavior and memory safety, alignment, representation and byte order, GDB, sanitizers and Valgrind, Makefiles, linking and libraries, the standard library in depth, linked lists, stacks, queues and hash tables, recursion, sorting and searching, and error handling with errno and secure C. 60% unit gate.",
      lessonSlugs: cUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "برمجة الأنظمة والمشاريع: POSIX وخيوط ومقابس",
      titleEn: "Systems Programming & Projects: POSIX, Threads & Sockets",
      descriptionAr:
        "نداءات نظام وواصفات ملفات، عمليات fork وexec وwait، إشارات وأنابيب IPC، خيوط pthreads ومزامنة بقفل ومتغير شرط وذريات، مقابس TCP عميل وخادم، أداء وذاكرة مؤقتة وتنميط، ومشاريع صدفة ومخصّص ذاكرة وخادم TCP ختامي بسلّم 100 نقطة. بوابة وحدة 60%.",
      descriptionEn:
        "System calls and file descriptors, processes with fork, exec and wait, signals and pipe IPC, pthreads and synchronization with mutexes, condition variables and atomics, TCP client/server sockets, performance, cache and profiling, and shell, allocator, and capstone TCP server projects with a 100-point rubric. 60% unit gate.",
      lessonSlugs: cUnit4Lessons.map((l) => l.slug),
    },
  ],
  cpp: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع وRAII",
      titleEn: "Foundations: Mental Model, Toolchain, Types & RAII",
      descriptionAr:
        "النموذج الذهني وخط التجميع، سلسلة الأدوات وCMake، الأنواع وconst، التحكم والدوال، النصوص والحاويات، الأصناف وRAII، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and compilation pipeline, toolchain and CMake, types and const, control flow and functions, strings and containers, classes and RAII, and the unit project.",
      lessonSlugs: cppUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الملكية وSTL: المؤشرات الذكية والنقل والقوالب والأخطاء",
      titleEn: "Ownership & STL: Smart Pointers, Move, Templates & Errors",
      descriptionAr:
        "الملكية والمؤشرات الذكية، دلالات النقل، حاويات STL، الخوارزميات ولامبدا، القوالب والمفاهيم، معالجة الأخطاء، ومشروع الوحدة.",
      descriptionEn:
        "Ownership and smart pointers, move semantics, STL containers, algorithms and lambdas, templates and concepts, error handling, and the unit project.",
      lessonSlugs: cppUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأنظمة والإنتاج: أداء وتزامن واختبار وبناء ومشروع ختامي",
      titleEn:
        "Systems & Production: Performance, Concurrency, Testing, Builds & Capstone",
      descriptionAr:
        "الأداء والذاكرة المؤقتة، التزامن والخيوط، الملفات والتسلسل، الاختبار والمعقّمات، CMake والحزم، C++ الحديثة والأمان، والمشروع الختامي.",
      descriptionEn:
        "Performance and cache locality, concurrency and threads, files and serialization, testing and sanitizers, CMake and packages, modern C++ and safety, and the capstone.",
      lessonSlugs: cppUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "وحدة متقدمة: وراثة وتعدد أشكال ونموذج ذاكرة ونطاقات وقرار اللغة",
      titleEn:
        "Advanced Unit: Inheritance, Memory Model, Ranges & the Language Decision",
      descriptionAr:
        "الوراثة وتعدد الأشكال وvtable والقطع، نموذج الذاكرة وترتيبات الذرّيات وhappens-before، فئات المكرّر وخوارزميات ranges وعروض C++23، ولماذا C++ ومتى بنقاط قوة وضعف ونظام بيئي.",
      descriptionEn:
        "Inheritance, polymorphism, the vtable and slicing; the memory model, atomic orderings and happens-before; iterator categories, ranges algorithms and C++23 views; and why C++ and when, with strengths, weaknesses, and ecosystem.",
      lessonSlugs: cppUnit4Lessons.map((l) => l.slug),
    },
  ],
  csharp: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع والمجموعات",
      titleEn: "Foundations: Mental Model, Toolchain, Types & Collections",
      descriptionAr:
        "النموذج الذهني لـ.NET وCLR وJIT وجمع القمامة، سلسلة أدوات dotnet وNuGet، الأنواع القابلة للخلوّ والنصوص، التحكم ومطابقة الأنماط، الدوال والصفوف، المجموعات، ومشروع الوحدة.",
      descriptionEn:
        "The .NET mental model with CLR, JIT and garbage collection, the dotnet toolchain and NuGet, nullable types and strings, control flow and pattern matching, methods and tuples, collections, and the unit project.",
      lessonSlugs: csharpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الكائنات وLINQ وasync: سجلات وواجهات وعموميات وتزامن",
      titleEn: "OOP, LINQ & Async: Records, Interfaces, Generics & Concurrency",
      descriptionAr:
        "الأصناف والسجلات والهياكل، الوراثة والواجهات وتعدد الأشكال، العموميات والمفوضات والأحداث، LINQ العميق، الاستثناءات والتخلص، async/await، ومشروع الوحدة.",
      descriptionEn:
        "Classes, records and structs, inheritance, interfaces and polymorphism, generics, delegates and events, deep LINQ, exceptions and disposal, async/await, and the unit project.",
      lessonSlugs: csharpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "خدمات الإنتاج: ASP.NET Core وEF Core وأمان واختبار ونشر",
      titleEn:
        "Production Services: ASP.NET Core, EF Core, Security, Testing & Deployment",
      descriptionAr:
        "ASP.NET Core وحقن التبعيات، EF Core والبيانات، المصادقة والأمان، اختبار xUnit، الأداء والذاكرة، النشر بـDocker وCI، والمشروع الختامي بسلّم 100 نقطة.",
      descriptionEn:
        "ASP.NET Core and dependency injection, EF Core data access, authentication and security, xUnit testing, performance and memory, Docker and CI deployment, and the 100-point capstone.",
      lessonSlugs: csharpUnit3Lessons.map((l) => l.slug),
    },
  ],
  go: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع والشرائح والخرائط",
      titleEn: "Foundations: Mental Model, Toolchain, Types, Slices & Maps",
      descriptionAr:
        "النموذج الذهني وبساطة متعمدة وثنائي واحد، سلسلة أدوات ووحدات، أنواع وقيم صفرية، تحكم ودوال وdefer وإغلاقات، شرائح وخرائط، ومشروع محلل سجلات.",
      descriptionEn:
        "The mental model with deliberate simplicity and a single binary, toolchain and modules, types and zero values, control flow, functions, defer and closures, slices and maps, and the log analyzer project.",
      lessonSlugs: goUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الواجهات والتزامن: تراكيب وأخطاء وعموميات وgoroutines وسياق",
      titleEn:
        "Interfaces & Concurrency: Structs, Errors, Generics, Goroutines & Context",
      descriptionAr:
        "تراكيب ومؤشرات وتضمين، واجهات ضمنية، أخطاء مغلفة، عموميات وقيود، goroutines وقنوات وselect، سياق إلغاء وتجميعات عمال، ومشروع فاحص متزامن.",
      descriptionEn:
        "Structs, pointers and embedding, implicit interfaces, wrapped errors, generics and constraints, goroutines, channels and select, cancellation context and worker pools, and the concurrent checker project.",
      lessonSlugs: goUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "خدمات الإنتاج: HTTP وبيانات واختبار وأداء وأمان ونشر",
      titleEn:
        "Production Services: HTTP, Data, Testing, Performance, Security & Deployment",
      descriptionAr:
        "خوادم HTTP حديثة ووسطاء ومهلات، JSON وقواعد ومعاملات، اختبار وضبابي، أداء وتنميط، مراقبة وأمان، نشر بحاويات وCI، والمشروع الختامي بسلّم 100 نقطة.",
      descriptionEn:
        "Modern HTTP servers with middleware and timeouts, JSON, databases and transactions, testing and fuzzing, performance and profiling, observability and security, container and CI deployment, and the 100-point capstone.",
      lessonSlugs: goUnit3Lessons.map((l) => l.slug),
    },
  ],
  rust: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وCargo والملكية والاستعارة",
      titleEn: "Foundations: Mental Model, Cargo, Ownership & Borrowing",
      descriptionAr:
        "النموذج الذهني وسلامة ذاكرة بلا جامع، سلسلة أدوات Cargo وإصدارات، أنواع وثبات، تحكم ودوال، ملكية ونقل ونسخ، استعارة وشرائح، ومشروع محلل نصوص.",
      descriptionEn:
        "The mental model and GC-free memory safety, Cargo toolchain and editions, types and immutability, control flow and functions, ownership, move and copy, borrowing and slices, and the text analyzer project.",
      lessonSlugs: rustUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "النمذجة والأخطاء: تعدادات ومجموعات وسمات وأعمار",
      titleEn: "Modeling & Errors: Enums, Collections, Traits & Lifetimes",
      descriptionAr:
        "بنى وتعدادات غنية ومطابقة شاملة، Option وResult وأخطاء مكتوبة، مجموعات ومكرِّرات وإغلاقات، سمات وعموميات وإرسال، أعمار، ومشروع محرك مهام.",
      descriptionEn:
        "Structs, rich enums and exhaustive matching, Option, Result and typed errors, collections, iterators and closures, traits, generics and dispatch, lifetimes, and the task engine project.",
      lessonSlugs: rustUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "أنظمة الإنتاج: مؤشرات ذكية وتزامن وasync وWASM",
      titleEn: "Production Systems: Smart Pointers, Concurrency, Async & WASM",
      descriptionAr:
        "مؤشرات ذكية وخلايا داخلية، خيوط وقنوات وSend وSync، async وTokio ومهلات، وحدات واختبار وتوثيق، unsafe بوعي وأداء مقاس، WebAssembly وأدوات سطر أوامر، والمشروع الختامي بسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Smart pointers and interior mutability, threads, channels, Send and Sync, async, Tokio and timeouts, modules, testing and documentation, conscious unsafe and measured performance, WebAssembly and CLI tools, and the 100-point capstone.",
      lessonSlugs: rustUnit3Lessons.map((l) => l.slug),
    },
  ],
  tauri: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والإعداد والأوامر والحالة والنوافذ",
      titleEn: "Foundations: Mental Model, Setup, Commands, State & Windows",
      descriptionAr:
        "معمارية نواة Rust وWebView نظام مقابل Electron، إعداد المشروع وCLI، تكامل الواجهة وCSP، أوامر وinvoke مكتوبة، حالة مدارة آمنة، نوافذ وقوائم وصينية، ومشروع تطبيق ملاحظات محلي.",
      descriptionEn:
        "Rust-core and system-WebView architecture versus Electron, project setup and CLI, frontend integration and CSP, typed commands and invoke, safe managed state, windows, menus and tray, and the local notes app project.",
      lessonSlugs: tauriUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "قوة النواة: أحداث وإضافات وصلاحيات وتخزين",
      titleEn: "Core Power: Events, Plugins, Permissions & Storage",
      descriptionAr:
        "أحداث وقنوات، إضافات رسمية ملفات وحوارات وإشعارات، صلاحيات Capabilities وأمان أقل امتياز، عمق IPC، إضافات مخصصة وSidecar، تخزين دائم وSQLite، ومشروع مدير ملفات مدقق الصلاحيات.",
      descriptionEn:
        "Events and channels, official file/dialog/notification plugins, capabilities permissions and least-privilege security, IPC in depth, custom plugins and sidecars, durable storage and SQLite, and the permission-audited file manager project.",
      lessonSlugs: tauriUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: تغليف وتوقيع وتحديثات وجوال وختامي مشحون",
      titleEn:
        "Production: Bundling, Signing, Updates, Mobile & Shipped Capstone",
      descriptionAr:
        "مثبّتات Windows وmacOS وLinux، توقيع كود وتوثيق، تحديثات موقعة وCI بمصفوفة منصات، جوال iOS وAndroid، أداء وحجم مقاسان، اختبار هرمي، والمشروع الختامي منتج مشحون بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Windows, macOS and Linux installers, code signing and notarization, signed updates and platform-matrix CI, iOS and Android mobile, measured performance and size, pyramid testing, and the shipped-product capstone with a 100-point rubric and certificate.",
      lessonSlugs: tauriUnit3Lessons.map((l) => l.slug),
    },
  ],
  php: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وComposer والأنواع والكائنات",
      titleEn: "Foundations: Mental Model, Composer, Types & OOP",
      descriptionAr:
        "نموذج لا شيء مشترك ودورة طلب، سلسلة أدوات Composer وبنية PSR-4، أنواع صارمة ومصفوفات ونصوص عربية، تحكم match ودوال ومولدات، كائنات وواجهات وحقن وتعدادات، استثناءات وتواريخ وملفات، ومشروع مكتبة مصروفات CLI.",
      descriptionEn:
        "The shared-nothing model and request lifecycle, Composer toolchain and PSR-4 layout, strict types, arrays and Arabic strings, match control flow, functions and generators, OOP with interfaces, injection and enums, exceptions, dates and files, and the CLI expense-tracker project.",
      lessonSlugs: phpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الويب والبيانات والأمان: HTTP وMVC وPDO وجلسات وAPIs",
      titleEn: "Web, Data & Security: HTTP, MVC, PDO, Sessions & APIs",
      descriptionAr:
        "HTTP ونماذج وتحقق خادمي، توجيه MVC ووسطاء، قواعد PDO بعبارات مهيأة ومعاملات ومستودعات، جلسات ومصادقة وCSRF، أمن ويب شامل XSS وحقن ورفع ملفات، واجهات JSON وREST، ومشروع مدونة MVC محمية.",
      descriptionEn:
        "HTTP, forms and server validation, MVC routing and middleware, PDO databases with prepared statements, transactions and repositories, sessions, authentication and CSRF, comprehensive web security against XSS, injection and uploads, JSON/REST APIs, and the protected MVC blog project.",
      lessonSlugs: phpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حزم وأطر واختبار وأداء وطوابير ونشر وختامي",
      titleEn:
        "Production: Packages, Frameworks, Testing, Performance, Queues, Deployment & Capstone",
      descriptionAr:
        "حزم Composer ومعايير PSR وأطر Laravel وSymfony، اختبار PHPUnit وتحليل ثابت وحاويات حقن، أداء OPcache وكاش وبلا N+1، طوابير عمال وجدولة وألياف، نشر Nginx وPHP-FPM وDocker وCI/CD ومراقبة، والمشروع الختامي بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Composer packages, PSR standards and Laravel/Symfony frameworks, PHPUnit testing, static analysis and DI containers, OPcache performance and caching without N+1, job queues, scheduling and fibers, Nginx/PHP-FPM/Docker deployment with CI/CD and monitoring, and the 100-point capstone with certificate.",
      lessonSlugs: phpUnit3Lessons.map((l) => l.slug),
    },
  ],
  laravel: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: نموذج ذهني وتوجيه وBlade وEloquent وتحقق ومدونة",
      titleEn:
        "Foundations: Mental Model, Routing, Blade, Eloquent, Validation & Blog",
      descriptionAr:
        "نموذج Laravel 11/12 وبنية نحيفة وArtisan انطلاقًا من PHP، توجيه ومتحكمات موارد وربط نماذج، قوالب Blade ومكونات وVite، هجرات وEloquent وعلاقات وتحميل مسبق بلا N+1، تحقق وطلبات نموذج عربية، ومشروع مدونة CRUD كاملة.",
      descriptionEn:
        "The Laravel 11/12 model, slim structure, and Artisan building on PHP, routing, resource controllers and model binding, Blade templates, components and Vite, migrations, Eloquent, relations and eager loading without N+1, Arabic validation and form requests, and a complete CRUD blog project.",
      lessonSlugs: laravelUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المصادقة وAPI والعمل الخلفي: سياسات وSanctum وطوابير وكاش وتخزين",
      titleEn:
        "Auth, API & Background Work: Policies, Sanctum, Queues, Cache & Storage",
      descriptionAr:
        "مصادقة Breeze/Fortify وتأكيد بريد، وسطاء وسياسات ملكية وبوابات، واجهات API بـSanctum وموارد وعقود JSON، طوابير مهام وأحداث وإشعارات، كاش وجدولة وتحديد معدل، تخزين ورفع وسائط وروابط مؤقتة، ومشروع منصة محتوى.",
      descriptionEn:
        "Breeze/Fortify authentication and email verification, middleware, ownership policies and gates, Sanctum APIs with resources and JSON contracts, job queues, events and notifications, caching, scheduling and rate limiting, storage, media uploads and temporary URLs, and a content-platform project.",
      lessonSlugs: laravelUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: اختبار وتفاعلية وحاوية وأداء وأمان ونشر وختامي",
      titleEn:
        "Production: Testing, Interactivity, Container, Performance, Security, Deployment & Capstone",
      descriptionAr:
        "اختبار Pest/PHPUnit بوهميات وقاعدة معزولة، لمحة Livewire/Inertia وقرار واجهة، حاوية خدمات ومعمارية بلا إفراط، أداء مقاس وOctane بانضباط حالة، أمان عميق CSRF/XSS وحقن وتشفير، نشر CI/CD ومراقبة ونسخ وتراجع، والمشروع الختامي بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Pest/PHPUnit testing with fakes and an isolated database, a Livewire/Inertia overview and frontend decision, service container and architecture without excess, measured performance and Octane with state discipline, deep CSRF/XSS/injection/encryption security, CI/CD deployment with monitoring, backups and rollback, and the 100-point capstone with certificate.",
      lessonSlugs: laravelUnit3Lessons.map((l) => l.slug),
    },
  ],
  "networking-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والعنونة: طبقات وEthernet وIPv4 وتقسيم وVLSM وتصميم مكتب",
      titleEn:
        "Foundations & Addressing: Layers, Ethernet, IPv4, Subnetting, VLSM & Office Design",
      descriptionAr:
        "رحلة حزمة ونموذج ذهني، طبقات OSI وTCP/IP والتغليف، Ethernet وعناوين MAC وبروتوكول ARP، عنونة IPv4 والثنائي والخاص والعام، تقسيم فرعي Subnetting وCIDR بحسابات متحقق منها، VLSM وتخطيط عنونة موثق، ومشروع تصميم شبكة مكتب بفصل وظيفي وسياسات وسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Packet journey and mental model, OSI and TCP/IP layers with encapsulation, Ethernet, MAC addresses and ARP, IPv4 addressing with binary and private/public ranges, subnetting and CIDR with verified calculations, VLSM and documented address planning, and an office network design project with functional separation, policies, and a 100-point rubric.",
      lessonSlugs: networkingUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "البروتوكولات والخدمات: TCP وDNS وDHCP وHTTP وتوجيه وNAT ومختبر",
      titleEn: "Protocols & Services: TCP, DNS, DHCP, HTTP, Routing, NAT & Lab",
      descriptionAr:
        "TCP وUDP والمنافذ والمقابس ومصافحة ثلاثية، DNS بعمق بسجلات وTTL وأمن، DHCP برقصة DORA وإيجارات وخيارات، HTTP وHTTPS وTLS وشهادات ورموز حالة، توجيه وتبديل وVLAN وحلقات STP، NAT وPAT وإعادة توجيه منافذ بوعي أمني، ومشروع مختبر خدمات وتشخيص أعطال مزروعة.",
      descriptionEn:
        "TCP, UDP, ports, sockets and the three-way handshake; DNS in depth with records, TTL and security; DHCP with DORA dance, leases and options; HTTP, HTTPS, TLS, certificates and status codes; routing, switching, VLANs and STP loops; NAT, PAT and security-aware port forwarding; and a services lab project with planted-fault diagnosis.",
      lessonSlugs: networkingUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التشغيل والختامي: Wi-Fi وVPN وIPv6 وتشخيص وWireshark وسحابة",
      titleEn:
        "Operations & Capstone: Wi-Fi, VPN, IPv6, Diagnosis, Wireshark & Cloud",
      descriptionAr:
        "Wi-Fi بنطاقات وقنوات وأمن WPA3 وتغطية، VPN بأنفاق وبروتوكولات وحدود ثقة ووصول موظفين آمن، IPv6 بأنواع عناوين وSLAAC وNDP وأمن بلا NAT، أدوات تشخيص ping وtraceroute وdig وss بمنهج طبقات، Wireshark وتحليل حزم بأخلاقياته، شبكات سحابية VPC ومجموعات أمن وموازنات وCDN، والمشروع الختامي المتكامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Wi-Fi bands, channels, WPA3 security and coverage; VPN tunnels, protocols, trust limits and secure employee access; IPv6 address types, SLAAC, NDP and NAT-free security; diagnostic tools ping, traceroute, dig and ss by layer method; Wireshark packet analysis with its ethics; cloud networking with VPC, security groups, load balancers and CDN; and the integrated capstone with a 100-point rubric and certificate.",
      lessonSlugs: networkingUnit3Lessons.map((l) => l.slug),
    },
  ],
  linux: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات: توزيعات وشجرة ملفات وأوامر ونصوص وصلاحيات وعمليات ومحطة عمل",
      titleEn:
        "Foundations: Distributions, Filesystem, Commands, Text, Permissions, Processes & Workstation",
      descriptionAr:
        "نموذج ذهني ونواة وتوزيعات، شجرة FHS و/proc و/dev، أوامر أساسية ومساعدة ذاتية، معالجة نصوص وأنابيب grep وsed وawk، صلاحيات ومستخدمون وsudo بأقل امتياز، عمليات وإشارات ووظائف، ومشروع محطة عمل مهيأة موثقة بسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Mental model, kernel and distributions; FHS tree with /proc and /dev; essential commands and self-help; text processing and pipes with grep, sed, awk; permissions, users, least-privilege sudo; processes, signals, jobs; and a configured documented workstation project with a 100-point rubric.",
      lessonSlugs: linuxUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الإدارة والبرمجة: Bash وcron وحزم وsystemd وشبكات وSSH وسجلات",
      titleEn:
        "Administration & Scripting: Bash, cron, Packages, systemd, Networking, SSH & Logs",
      descriptionAr:
        "Bash بمتغيرات وشروط وحلقات ووسائط، دوال ومعالجة أخطاء وtrap وcron بقفل، حزم apt وdnf ومستودعات موقعة وتحديث آمن، خدمات systemd ووحدات مقيدة وjournal، شبكات لينكس ip وss وdig وجدار رفض افتراضي، SSH بمفاتيح Ed25519 وتحصين بلا قفل ذاتي، وسجلات ومراقبة عتبات وتنبيه.",
      descriptionEn:
        "Bash variables, conditions, loops, arguments; functions, error handling, trap, and locked cron; apt and dnf packages, signed repositories, safe updates; systemd services, restricted units, journal; Linux networking with ip, ss, dig, default-deny firewall; SSH Ed25519 keys and lockout-proof hardening; logs and threshold monitoring with alerting.",
      lessonSlugs: linuxUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التشغيل والختامي: أقراص ونسخ وأمان وتشخيص وأداء وخادم ويب",
      titleEn:
        "Operations & Capstone: Disks, Backup, Security, Troubleshooting, Performance & Web Server",
      descriptionAr:
        "أقراص وأنظمة ملفات وتركيب وfstab بـUUID، نسخ احتياطي rsync وtar وقاعدة 3-2-1 واستعادة مختبرة، أمان أساسي وتحصين طبقات وتدقيق سطح هجوم، منهج استكشاف أخطاء من عرض لسبب جذري، أداء وسعة بقياس عنق زجاجة، نشر nginx ووكيل عكسي وTLS بتجديد تلقائي، والمشروع الختامي خادم إنتاجي متكامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Disks, filesystems, mounts, UUID fstab; rsync and tar backup, 3-2-1 rule, tested restore; basic security, layered hardening, attack-surface audit; troubleshooting from symptom to root cause; performance and capacity by bottleneck measurement; nginx deployment with reverse proxy and auto-renewing TLS; and the integrated production-server capstone with a 100-point rubric and certificate.",
      lessonSlugs: linuxUnit3Lessons.map((l) => l.slug),
    },
  ],
  "cybersecurity-foundations": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والتهديدات: CIA ومهاجمون وبرمجيات خبيثة وهوية وتشفير وتصيد",
      titleEn:
        "Foundations & Threats: CIA, Attackers, Malware, Identity, Cryptography & Phishing",
      descriptionAr:
        "ثلاثية CIA ومخاطر ودفاع بطبقات وانعدام ثقة، فاعلو تهديد وسطح هجوم وسلسلة هجوم وMITRE ATT&CK دفاعيًا، برمجيات خبيثة وفدية وعلامات إصابة واستجابة أولى، هوية وكلمات مرور وMFA ومفاتيح مرور واستعادة حساب، تشفير تطبيقي وتجزئة كلمات مرور وTLS وشهادات، وتصيد وهندسة اجتماعية وتحقق بقناة ثانية وثقافة إبلاغ بلا لوم.",
      descriptionEn:
        "CIA triad, risk, defense in depth, and Zero Trust; threat actors, attack surface, attack chain, and defensive MITRE ATT&CK; malware, ransomware, infection signs, and first response; identity, passwords, MFA, passkeys, and account recovery; applied cryptography, password hashing, TLS, and certificates; and phishing, social engineering, second-channel verification, and blame-free reporting.",
      lessonSlugs: cybersecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الضوابط الدفاعية: شبكات ونقاط نهاية وويب وثغرات وبيانات وكشف",
      titleEn:
        "Defensive Controls: Networks, Endpoints, Web, Vulnerabilities, Data & Detection",
      descriptionAr:
        "أمن شبكات وتجزئة وجدار رفض افتراضي وVPN وDNS مفلتر وWi-Fi محصن، تحصين نقاط نهاية وتحديث وEDR وأقل امتياز وتشفير قرص، أمن ويب وOWASP وتحكم وصول وحقن وXSS وقائيًا، إدارة ثغرات CVE وCVSS وKEV وأولويات تصحيح، حماية بيانات وتصنيف ونسخ 3-2-1 وخصوصية، وسجلات ومراقبة وتنبيهات حاسمة وSIEM.",
      descriptionEn:
        "Network security, segmentation, default-deny firewall, VPN, filtered DNS, and hardened Wi-Fi; endpoint hardening, patching, EDR, least privilege, and disk encryption; web security, OWASP, access control, and preventive injection/XSS; vulnerability management with CVE, CVSS, KEV, and patch priorities; data protection, classification, 3-2-1 backup, and privacy; and logging, monitoring, decisive alerts, and SIEM.",
      lessonSlugs: cybersecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "العمليات والختامي: حوادث وحوكمة ومختبر وتقييم ومنظمة آمنة ومهنة",
      titleEn:
        "Operations & Capstone: Incidents, Governance, Lab, Assessment, Secure Org & Career",
      descriptionAr:
        "استجابة حوادث وبلاي بوك وتمارين طاولة واتصالات أزمة، حوكمة NIST CSF وISO 27001 وسياسات وسجل مخاطر وموردون، مختبر آمن معزول وقواعد اشتباك وإفصاح مسؤول، تقييم وتدقيق عملي بأدلة وأولويات، مشروع ختامي تأمين منظمة صغيرة بخطة 90 يومًا وسلّم التقييم 100 نقطة، ومسار مهني بأدوار وشهادات ومعرض أعمال وخطة تعلم.",
      descriptionEn:
        "Incident response, playbooks, tabletop exercises, and crisis communications; NIST CSF and ISO 27001 governance, policies, risk register, and suppliers; a safe isolated lab, rules of engagement, and responsible disclosure; practical assessment and audit with evidence and priorities; a small-organization capstone with a 90-day plan and 100-point rubric; and a career path with roles, certifications, portfolio, and learning plan.",
      lessonSlugs: cybersecurityUnit3Lessons.map((l) => l.slug),
    },
  ],
  ccna: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات الشبكات: مكونات وتغليف وكابلات وIOS وتقسيم وعنونة IPv6",
      titleEn:
        "Network Fundamentals: Components, Encapsulation, Cabling, IOS, Subnetting & IPv6",
      descriptionAr:
        "خارطة CCNA 200-301 ومكونات وطوبولوجيا ومعماريات، OSI وTCP/IP وتغليف ونقل TCP وUDP، كابلات وواجهات وازدواج وPoE، CLI نظام IOS وتهيئة أولية وحفظ، عنونة IPv4 وتقسيم فرعي بحسابات متحقق منها، VLSM وتخطيط عناوين وتلخيص، وعنونة IPv6 وأنواعها وSLAAC وNDP وEUI-64.",
      descriptionEn:
        "CCNA 200-301 roadmap, components, topologies, and architectures; OSI/TCP-IP, encapsulation, TCP/UDP transport; cabling, interfaces, duplex, and PoE; IOS CLI, initial configuration, and saving; IPv4 addressing and subnetting with verified calculations; VLSM, address planning, and summarization; and IPv6 addressing, SLAAC, NDP, and EUI-64.",
      lessonSlugs: ccnaUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "وصول الشبكة: VLANs وجذوع وتوجيه بين VLANs وEtherChannel وSTP ولاسلكي",
      titleEn:
        "Network Access: VLANs, Trunks, Inter-VLAN Routing, EtherChannel, STP & Wireless",
      descriptionAr:
        "VLANs وتجزئة وصوت، جذوع 802.1Q وVLAN أصلية وقوائم مسموحة وDTP، توجيه بين VLANs بSVI وRouter-on-a-Stick، EtherChannel بLACP وPAgP، STP وRSTP وانتخاب جذر وPortFast وBPDU Guard، ومعماريات لاسلكية ونقاط وصول ووحدات تحكم وCAPWAP وافتراضية وسحابة.",
      descriptionEn:
        "VLANs, segmentation, and voice; 802.1Q trunks, native VLAN, allowed lists, and DTP; inter-VLAN routing with SVIs and router-on-a-stick; EtherChannel with LACP/PAgP; STP/RSTP, root election, PortFast, and BPDU Guard; and wireless architectures, access points, controllers, CAPWAP, virtualization, and cloud.",
      lessonSlugs: ccnaUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "اتصال IP: جدول توجيه وثابت وOSPF وبوابات HSRP وIPv6",
      titleEn:
        "IP Connectivity: Routing Table, Static Routes, OSPF, HSRP Gateways & IPv6",
      descriptionAr:
        "جدول توجيه وأطول بادئة ومسافة إدارية ومقاييس، توجيه ثابت وافتراضي ومضيف وعائم وملخص، OSPF منطقة واحدة وتكلفة مرجعية، جوار OSPF وحالاته وDR/BDR وتشخيص أعطال، بوابات احتياطية HSRP وVRRP وGLBP، وتوجيه IPv6 ثابت وOSPFv3 ومزدوج مكدس.",
      descriptionEn:
        "Routing table, longest prefix, administrative distance, and metrics; static, default, host, floating, and summary routes; single-area OSPF and reference cost; OSPF adjacency states, DR/BDR, and troubleshooting; HSRP/VRRP/GLBP gateway redundancy; and IPv6 static routing, OSPFv3, and dual stack.",
      lessonSlugs: ccnaUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "خدمات IP: NAT وDHCP وDNS وNTP ومراقبة وQoS وSSH",
      titleEn: "IP Services: NAT, DHCP, DNS, NTP, Monitoring, QoS & SSH",
      descriptionAr:
        "ترجمة NAT وPAT وجداول جلسات، DHCP وDORA ومرحّل وDNS وNTP، SNMP وSyslog ونقل ملفات FTP وTFTP وSCP، مفاهيم QoS وعلامات DSCP وطوابير وشرطة وتشكيل، وإدارة بعيدة آمنة SSH وقوائم مصدر VTY.",
      descriptionEn:
        "NAT/PAT translation and session tables; DHCP/DORA/relay, DNS, and NTP; SNMP, Syslog, and FTP/TFTP/SCP file transfer; QoS concepts, DSCP marking, queuing, policing, and shaping; and secure SSH remote management with VTY source ACLs.",
      lessonSlugs: ccnaUnit4Lessons.map((l) => l.slug),
    },
    {
      id: "module-5",
      order: 5,
      titleAr:
        "أساسيات الأمن: تهديدات وتحصين وAAA وACLs وطبقة ثانية ولاسلكي وعمليات",
      titleEn:
        "Security Fundamentals: Threats, Hardening, AAA, ACLs, Layer 2, Wireless & Operations",
      descriptionAr:
        "تهديدات وتخفيف ودفاع بطبقات وانعدام ثقة، تحصين أجهزة وAAA وRADIUS وTACACS+، قوائم ACL قياسية وموسعة وأول تطابق، أمن طبقة ثانية بPort Security وDHCP Snooping وDAI وحراس STP، أمن لاسلكي WPA2 وWPA3 و802.1X وVPN، ومختبر عمليات أمنية واستجابة حوادث متكامل.",
      descriptionEn:
        "Threats, mitigation, defense in depth, and Zero Trust; device hardening, AAA, RADIUS, and TACACS+; standard/extended ACLs and first-match; Layer-2 security with port security, DHCP snooping, DAI, and STP guards; WPA2/WPA3/802.1X wireless security and VPN; and an integrated security-operations and incident-response lab.",
      lessonSlugs: ccnaUnit5Lessons.map((l) => l.slug),
    },
    {
      id: "module-6",
      order: 6,
      titleAr:
        "الأتمتة والختامي: SDN وREST وبيانات وAnsible وPython ومشروع شركة",
      titleEn:
        "Automation & Capstone: SDN, REST, Data Formats, Ansible, Python & Company Project",
      descriptionAr:
        "أتمتة وSDN ووحدات تحكم ومستويات تحكم وبيانات، واجهات REST وCRUD ورموز حالة ومصادقة، صيغ JSON وYAML وXML وتحقق مخططات، إدارة تهيئة Ansible وحالة مرغوبة وقوالب Jinja2، أتمتة Python بNetmiko وrequests، ومشروع ختامي شركة كاملة بسلّم التقييم 100 نقطة وخطة استعداد امتحان 200-301.",
      descriptionEn:
        "Automation, SDN controllers, and control/data planes; REST APIs, CRUD, status codes, and authentication; JSON/YAML/XML formats and schema validation; Ansible configuration management, desired state, and Jinja2 templates; Python automation with Netmiko/requests; and a full-company capstone with 100-point rubric and 200-301 readiness plan.",
      lessonSlugs: ccnaUnit6Lessons.map((l) => l.slug),
    },
  ],
  sql: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات الاستعلام (Querying Foundations): نموذج علائقي (Relational Model) وتصفية (Filtering) وفرز (Sorting) وتجميع (Aggregation) وربط (Joins)",
      titleEn:
        "Querying Foundations: Relational Model, Filtering, Sorting, Aggregation & Joins",
      descriptionAr:
        "النموذج العلائقي والمفاتيح وبناء قاعدة متجر SQLite، SELECT وWHERE ومنطق AND وOR وIN وBETWEEN وLIKE، فرز حتمي وترقيم صفحات وDISTINCT ومنطق NULL الثلاثي، تعابير ودوال نصية وتاريخية وCASE، تجميع GROUP BY وHAVING ومتوسط مرجح، وربط INNER وLEFT وحساب إجمالي الطلبات وإيراد العملاء.",
      descriptionEn:
        "The relational model, keys, and building an SQLite store database; SELECT and WHERE with AND, OR, IN, BETWEEN, and LIKE logic; deterministic sorting, pagination, DISTINCT, and NULL three-valued logic; expressions, text and date functions, and CASE; GROUP BY aggregation, HAVING, and weighted averages; and INNER and LEFT joins computing order totals and customer revenue.",
      lessonSlugs: sqlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "استعلامات متقدمة (Advanced Querying): ربط متقدم وفرعيات (Subqueries) وCTE ونوافذ (Window Functions) وتقارير",
      titleEn:
        "Advanced Querying: Advanced Joins, Subqueries, CTEs, Windows & Reports",
      descriptionAr:
        "ربط ذاتي لشجرة مديرين وضدّي بـNOT EXISTS ومتقاطع وكامل، استعلامات فرعية قياسية ومشتقة ومرتبطة، CTE بخطوات مسماة وتكرارية لسلاسل وتقويمات وشجرات، دوال نافذة ترتيب ومجموع جارٍ وLAG، عمليات مجموعات وتجميع شرطي محوري، ومشروع تقارير تحليلية متسقة الإجماليات بسلّم التقييم.",
      descriptionEn:
        "Self-join manager trees, anti-join with NOT EXISTS, cross and full joins; scalar, derived, and correlated subqueries; named-step and recursive CTEs for series, calendars, and trees; window ranking, running totals, and LAG; set operations and pivot conditional aggregation; and an analytics report project with consistent totals and a rubric.",
      lessonSlugs: sqlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التصميم والتشغيل (Design & Operations): DDL وDML وتطبيع (Normalization) وفهارس (Indexes) ومعاملات (Transactions) وختامي (Capstone)",
      titleEn:
        "Design & Operations: DDL, DML, Normalization, Indexes, Transactions & Capstone",
      descriptionAr:
        "DDL بأنواع وقيود سلامة ومفاتيح مركبة وسلوك حذف وترحيلات آمنة، DML إدخال وتعديل وحذف محروس وUPSERT وRETURNING، تطبيع 1NF إلى 3NF وتصميم مخطط من متطلبات، فهارس وخطط EXPLAIN وأنماط تقتل الفهرس، معاملات ACID ومستويات عزل وجمود وإعادة محاولة، ومشروع ختامي قاعدة متجر إنتاجية بأمن معاملات مربوطة ضد الحقن وأقل امتياز ونسخ مجرب وسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "DDL types, integrity constraints, composite keys, delete behavior, and safe migrations; guarded DML insert, update, delete, UPSERT, and RETURNING; normalization 1NF to 3NF and schema design from requirements; indexes, EXPLAIN plans, and index-killing patterns; ACID transactions, isolation levels, deadlocks, and retry; and a production store capstone with bound-parameter injection security, least privilege, tested backup, 100-point rubric, and certificate.",
      lessonSlugs: sqlUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "SQL تحليلي متقدم (Advanced Analytical SQL): مؤشرات (KPIs) وأفواج (Cohorts) وقمع (Funnel) وإطارات نوافذ (Window Frames)",
      titleEn:
        "Advanced Analytical SQL: KPIs, Cohorts, Funnels & Window Frames",
      descriptionAr:
        "مؤشرات أداء بتعريفات موثقة ومعدل تحويل ومتوسط قيمة طلب واحتفاظ وفقدان مثبتة في طرق عادية، تحليل أفواج شهرية بفارق زمني وجدول مثلثي، تحليل قمع بترتيب صارم وتحويل كل خطوة، وإطارات نوافذ صريحة وLEAD ومتوسط متحرك ورباعيات NTILE. بوابة الوحدة 60% ككل وحدات المنصة.",
      descriptionEn:
        "KPIs with documented definitions, conversion rate, average order value, retention and churn fixed in regular views; monthly cohort analysis with month offsets and triangular tables; strict-order funnel analysis with per-step conversion; and explicit window frames, LEAD, moving averages, and NTILE quartiles. The unit gate is 60% like every platform unit.",
      lessonSlugs: sqlUnit4Lessons.map((l) => l.slug),
    },
  ],
  "web-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والحقن (Foundations & Injection): تهديدات وOWASP وكوكيز وتحقق وSQLi وXSS وCSRF",
      titleEn:
        "Foundations & Injection: Threats, OWASP, Cookies, Validation, SQLi, XSS & CSRF",
      descriptionAr:
        "عقلية أمن ويب ونمذجة تهديدات وحدود ثقة وSTRIDE، خريطة OWASP Top 10 وASVS وCheat Sheets، HTTP وكوكيز وسياسة نفس الأصل وCORS آمن، تحقق مدخلات بقوائم سماح وترميز مخرجات بحسب السياق، وقاية حقن SQL باستعلامات مُعامَلة وأقل امتياز، وقاية XSS بترميز وتعقيم وCSP، ووقاية CSRF وخطف نقر برموز وSameSite وفحص أصل وframe-ancestors.",
      descriptionEn:
        "Web security mindset, threat modeling, trust boundaries, and STRIDE; the OWASP Top 10 map with ASVS and Cheat Sheets; HTTP, cookies, same-origin policy, and safe CORS; input validation with allowlists and contextual output encoding; SQL injection prevention with parameterized queries and least privilege; XSS prevention with encoding, sanitization, and CSP; and CSRF and clickjacking prevention with tokens, SameSite, Origin checks, and frame-ancestors.",
      lessonSlugs: webSecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الهوية والمتصفح والخادم (Identity, Browser & Server): مصادقة وجلسات وتفويض وترويسات وSSRF ورفع وأسرار",
      titleEn:
        "Identity, Browser & Server: Authentication, Sessions, Authorization, Headers, SSRF, Upload & Secrets",
      descriptionAr:
        "مصادقة وكلمات مرور وArgon2id وحد معدل وMFA ومفاتيح مرور واستعادة آمنة، جلسات ورموز وJWT وOAuth وOIDC بدورة حياة وإلغاء، تفويض وكسر تحكم وصول وIDOR وRBAC وABAC واختبارات حسابين، ترويسات أمان وCSP وHSTS وTLS، SSRF وقوائم سماح وعزل شبكي وبيانات وصفية، رفع ملفات واجتياز مسارات وتخزين معزول، وأسرار وتشفير وحماية بيانات وسجلات نظيفة.",
      descriptionEn:
        "Authentication, passwords, Argon2id, rate limiting, MFA, passkeys, and secure recovery; sessions, tokens, JWT, OAuth, and OIDC with lifecycle and revocation; authorization, broken access control, IDOR, RBAC, ABAC, and two-account tests; security headers, CSP, HSTS, and TLS; SSRF with allowlists, network isolation, and metadata protection; file upload, path traversal, and isolated storage; and secrets, cryptography, data protection, and clean logs.",
      lessonSlugs: webSecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "دورة تطوير آمنة وختامي (Secure SDLC & Capstone): تصميم وAPI وسلسلة إمداد وكشف واختبار ومختبر وتدقيق",
      titleEn:
        "Secure SDLC & Capstone: Design, API, Supply Chain, Detection, Testing, Lab & Audit",
      descriptionAr:
        "تصميم آمن ومنطق أعمال وحالات إساءة وسباقات معاملات وIdempotency وحدود معدل، أمن API وGraphQL بتفويض كائن وحدود وعقود، تبعيات وسلسلة إمداد وSBOM وSCA وبناء موثوق وإعدادات مقواة، تسجيل ومراقبة وكشف واستجابة حوادث ببلاي بوك، اختبار أمني SAST وDAST وSCA وفازينغ واختبار اختراق مصرح، مختبر آمن معزول وإفصاح مسؤول، ومشروع ختامي تدقيق وتحصين تطبيق كامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Secure design, business logic, abuse cases, transaction races, idempotency, and rate limits; API and GraphQL security with object authorization, limits, and contracts; dependencies, supply chain, SBOM, SCA, trusted builds, and hardened configuration; logging, monitoring, detection, and incident response with playbooks; SAST, DAST, SCA, fuzzing, and authorized penetration testing; a safe isolated lab and responsible disclosure; and a capstone auditing and hardening a complete app with a 100-point rubric and certificate.",
      lessonSlugs: webSecurityUnit3Lessons.map((l) => l.slug),
    },
  ],
  "computer-science-foundations": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "البيانات والمنطق والخوارزميات: حوسبة وتمثيل وعائم وبوابات وبحث وهياكل (Data, Logic & Algorithms)",
      titleEn:
        "Data, Logic & Algorithms: Computation, Representation, Floats, Gates, Search & Structures",
      descriptionAr:
        "ما علوم الحاسوب والحوسبة والتجريد وطبقات النظام، تمثيل بيانات بالبت والبايت والثنائي والسداسي عشر والمكمل الثنائي والفيض، أعداد عائمة ونصوص Unicode ووسائط وضغط، منطق بوليني وبوابات وجداول حقيقة ودائرة جمع، خوارزميات بحث وفرز وBig-O وتكرار وصحة، وهياكل بيانات ومكدسات وطوابير وأشجار وتجزئة وأنواع مجردة.",
      descriptionEn:
        "What computer science, computation, abstraction, and system layers are; data representation with bits, bytes, binary, hex, two's complement, and overflow; floating point, Unicode text, media, and compression; Boolean logic, gates, truth tables, and an adder circuit; search and sort algorithms, Big-O, recursion, and correctness; and data structures, stacks, queues, trees, hashing, and abstract types.",
      lessonSlugs: csFoundationsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الآلة والبرمجيات: معمارية وأنظمة تشغيل ولغات ومترجمات وشبكات وأمن (Machine & Software)",
      titleEn:
        "Machine & Software: Architecture, Operating Systems, Languages, Compilers, Networks & Security",
      descriptionAr:
        "معمارية حاسوب ومعالج ودورة تعليمة وهرم ذاكرة وكاش ونوى وتواز، أنظمة تشغيل ونواة وعمليات وخيوط وجدولة وذاكرة افتراضية وملفات وصلاحيات، لغات برمجة وأنماط وأنواع وإدارة ذاكرة واختيار لغة، مترجمات ومفسرات وAST وآلات افتراضية وJIT، شبكات وإنترنت وحزم وDNS وTCP وUDP وHTTPS، وأمن وخصوصية وتشفير وتجزئة ومصادقة وأقل امتياز.",
      descriptionEn:
        "Computer architecture, CPU, instruction cycle, memory hierarchy, cache, cores, and parallelism; operating systems, kernel, processes, threads, scheduling, virtual memory, files, and permissions; programming languages, paradigms, types, memory management, and language choice; compilers, interpreters, AST, virtual machines, and JIT; networks and internet, packets, DNS, TCP, UDP, and HTTPS; and security and privacy, encryption, hashing, authentication, and least privilege.",
      lessonSlugs: csFoundationsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "النظرية والمجتمع والختامي: تورينغ وقواعد بيانات وتاريخ وأخلاق وحاسوب مصغر ومهنة (Theory, Society & Capstone)",
      titleEn:
        "Theory, Society & Capstone: Turing, Databases, History, Ethics, Mini Computer & Career",
      descriptionAr:
        "نظرية حوسبة وآلة تورينغ ومشكلة توقف وP مقابل NP وحوسبة كمومية، قواعد بيانات وجداول وSQL وفهارس ومعاملات ACID وNoSQL، تاريخ حوسبة من الخوارزمي وآدا لوفلايس إلى ويب وذكاء اصطناعي، أخلاقيات خصوصية وتحيز وإتاحة واستدامة ومسؤولية، مشروع ختامي محاكاة حاسوب مصغر بسلّم التقييم 100 نقطة، وخارطة طريق مهنية وخطة 90 يومًا ومعرض أعمال.",
      descriptionEn:
        "Theory of computation, Turing machine, halting problem, P versus NP, and quantum computing; databases, tables, SQL, indexes, ACID transactions, and NoSQL; history of computing from al-Khwarizmi and Ada Lovelace to web and AI; ethics of privacy, bias, accessibility, sustainability, and responsibility; a mini-computer capstone with a 100-point rubric; and a career roadmap with a 90-day plan and portfolio.",
      lessonSlugs: csFoundationsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ethical-security-labs": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أخلاقيات وبناء المختبر (Ethics & Lab Building): تفويض وعزل وأهداف محلية ومنهجية وأدوات وحركة",
      titleEn:
        "Ethics & Lab Building: Authorization, Isolation, Local Targets, Methodology, Tools & Traffic",
      descriptionAr:
        "أخلاقيات وتفويض وقواعد اشتباك ونطاق مكتوب وخطة إيقاف وإفصاح مسؤول، معمارية مختبر معزول بشبكة مضيف فقط ولقطات واختبار عزل سلبي وإيجابي، أهداف تدريبية ضعيفة عمدًا بربط محلي وإعادة بناء نظيف، منهجية اختبار واستطلاع وتوثيق أدلة قابلة لإعادة الإنتاج، محطة أدوات من مصادر رسمية بتحقق بصمة وسجل أدوات، ومراقبة حركة ووكيل اعتراض مضبوط النطاق على هدفك المحلي.",
      descriptionEn:
        "Ethics, authorization, rules of engagement, written scope, stop plan, and responsible disclosure; isolated lab architecture with host-only networking, snapshots, and negative-positive isolation testing; deliberately weak training targets with local binding and clean rebuild; testing methodology, reconnaissance, and reproducible evidence; a tooling workstation from official sources with checksum verification and a tool log; and traffic observation with a scope-configured intercepting proxy against your local target.",
      lessonSlugs: ethicalUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "مهارات مختبر عملية (Hands-On Lab Skills): جرد وويب ومدخلات وكلمات مرور وسجلات وفحص ثغرات",
      titleEn:
        "Hands-On Lab Skills: Inventory, Web, Inputs, Passwords, Logs & Vulnerability Scanning",
      descriptionAr:
        "اكتشاف شبكة وجرد خدمات وتقليص سطح هجوم، مختبر ويب مصادقة وجلسات وتفويض كائنات ووظائف بحسابَي اختبار وكشف IDOR، تحقق مدخلات بعلامات آمنة وإصلاح حقن وXSS بفصل بنيوي، كلمات مرور وتجزئة بملح وبطء وسياسات حديثة وعامل ثانٍ ومفاتيح مرور، سجلات وكشف أزرق وخط زمني وضبط تنبيهات، وفحص ثغرات وتحقق يدوي وفرز CVSS بسياق محلي وخطة إصلاح.",
      descriptionEn:
        "Network discovery, service inventory, and attack-surface shrinking; a web lab for authentication, sessions, and object and function authorization with two test accounts detecting IDOR; input validation with safe markers and structural injection and XSS fixes; passwords with salted slow hashing, modern policies, second factors, and passkeys; logs, blue-team detection, timelines, and alert tuning; and vulnerability scanning with manual verification, local-context CVSS triage, and a fix plan.",
      lessonSlugs: ethicalUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "Kali والهندسة الاجتماعية عمليًا (Kali & Social Engineering in Practice): تثبيت واستطلاع وNmap وWireshark وMetasploit وأدوات ومحاكاة أخلاقية",
      titleEn:
        "Kali & Social Engineering in Practice: Installation, Recon, Nmap, Wireshark, Metasploit, Tools & Ethical Simulation",
      descriptionAr:
        "تثبيت Kali Linux في آلة افتراضية معزولة بتحقق بصمة SHA-256 ولقطة نظيفة، استطلاع Recon وOSINT سلبي ونشط بحدود مصرحة وبلا بيانات أفراد، Nmap لاكتشاف مضيفين ومنافذ وخدمات وقراءة حالات وإغلاق سطح، Wireshark لالتقاط مختبرك وفلاتر عرض وتتبع محادثات واكتشاف نص صريح وفحص، Metasploit بتحقق آمن check وإثبات أثر محدود وإصلاح وإعادة تحقق على هدف ضعيف عمدًا، أدوات ويب وكلمات مرور Burp وGobuster وNikto وJohn وHashcat وHydra ضد أهدافك المحلية وتجزئاتك المولدة، وهندسة اجتماعية بأنواعها ومبادئها النفسية ودفاع تحقق بقناة ثانية ومحاكاة أخلاقية وتمارين طاولة بلا خداع حقيقي ولا جمع أسرار ولا إحراج.",
      descriptionEn:
        "Installing Kali Linux in an isolated VM with SHA-256 verification and a clean snapshot; passive and active Recon and OSINT within authorized limits and without individuals' data; Nmap for host, port, and service discovery, state reading, and surface closing; Wireshark for lab capture, display filters, conversation following, and cleartext and scan spotting; Metasploit with safe check verification, limited impact proof, remediation, and re-verification on a deliberately weak target; web and password tools Burp, Gobuster, Nikto, John, Hashcat, and Hydra against your local targets and self-generated hashes; and social engineering types and psychological principles with second-channel verification defense, ethical simulation, and tabletop exercises without real deception, secret collection, or embarrassment.",
      lessonSlugs: ethicalUnit4Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "تحصين وتقارير وختامي (Hardening, Reporting & Capstone): معايير وتوعية وسحابة وإفصاح وتقييم مصرح",
      titleEn:
        "Hardening, Reporting & Capstone: Benchmarks, Awareness, Cloud, Disclosure & Authorized Assessment",
      descriptionAr:
        "تحصين بمعايير مرجعية وأقل امتياز وترقيع مجدول وقياس قبل وبعد، محاكاة توعية وتصيد أخلاقية بإذن وبلا جمع أسرار وقياس إبلاغ جماعي مجهول، سلامة مختبر سحابي بحساب منفصل وحواجز وميزانية وسجلات تدقيق، تقارير بملخص تنفيذي وملاحظات كاملة وأدلة نظيفة وإعادة اختبار، مكافآت ثغرات وملاذ آمن وإفصاح مسؤول، ومشروع ختامي تقييم مختبر مصرح وتحصينه بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Benchmark hardening with least privilege, scheduled patching, and before-after measurement; ethical awareness and phishing simulation with permission, no secret collection, and anonymous aggregate reporting measurement; cloud lab safety with a separate account, guardrails, budget, and audit logs; reporting with executive summary, complete findings, clean evidence, and retesting; bug bounty, safe harbor, and responsible disclosure; and a capstone authorized lab assessment and hardening with a 100-point rubric and certificate.",
      lessonSlugs: ethicalUnit3Lessons.map((l) => l.slug),
    },
  ],
  "soc-incident-response": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "العمليات والكشف (Operations & Detection): مهمة SOC وATT&CK وسجلات وSIEM وهندسة كشف وفرز وصيد",
      titleEn:
        "Operations & Detection: SOC Mission, ATT&CK, Logs, SIEM, Detection Engineering, Triage & Hunting",
      descriptionAr:
        "مهمة مركز عمليات الأمن وأدوار مستوياته ورحلة تنبيه من حدث إلى حادثة، مشهد تهديدات وإطار MITRE ATT&CK وسلسلة قتل وخريطة تغطية، مصادر سجلات وقياس عن بُعد وجودة حقول ومزامنة وقت UTC وNTP واحتفاظ، منصة SIEM بجمع وتطبيع مخطط موحد وربط وبحث وأعطال أنابيب، هندسة كشف بدورة حياة قاعدة ونشر صامت ودقة وإيجابيات كاذبة وضبط، فرز تنبيهات بمعادلة أولوية واتفاقيات خدمة وتوثيق وذروة، واستخبارات تهديدات وصيد بفرضية وأدوات EDR وXDR وNDR وSOAR بحدود موافقة.",
      descriptionEn:
        "SOC mission, tier roles, and the alert journey from event to incident; threat landscape, MITRE ATT&CK, kill chain, and coverage map; log sources, telemetry, field quality, UTC/NTP time synchronization, and retention; SIEM collection, common-schema normalization, correlation, search, and pipeline faults; detection engineering with rule lifecycle, silent deployment, precision, false positives, and tuning; alert triage with priority equation, SLAs, documentation, and surges; and threat intelligence, hypothesis hunting, and EDR/XDR/NDR/SOAR with approval limits.",
      lessonSlugs: socUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التحقيق والاستجابة (Investigation & Response): دورة NIST وخط زمني وحوادث هوية وجهاز وتصيد وشبكة وسحابة",
      titleEn:
        "Investigation & Response: NIST Lifecycle, Timeline, Identity, Endpoint, Phishing, Network & Cloud Incidents",
      descriptionAr:
        "دورة حياة استجابة NIST من استعداد مختبر إلى تعلم بلا لوم، سير تحقيق بفرضيات وبحث محاور وخط زمني UTC ونطاق مستقر وحقائق ومجهولات، حوادث اختراق هوية بإرهاق MFA وقتل جلسات وأبواب ثبات، برمجيات خبيثة بعزل حافظ للأدلة وترتيب تطاير وإعادة بناء نظيفة، تصيد بترويسات ومصادقة بريد وبحث حملة وتطهير وتصنيف أفعال، شبكة بقيادة وتحكم وإيقاع وتسريب وخط أساس واحتواء متدرج، وسحابة وSaaS بمفاتيح مسربة وسجل تدقيق ولقطات أدلة وانفجار صلاحيات.",
      descriptionEn:
        "NIST response lifecycle from tested preparation to blameless learning; investigation workflow with hypotheses, pivot search, UTC timeline, stable scope, facts and unknowns; identity compromise with MFA fatigue, session killing, and persistence doors; endpoint malware with evidence-preserving isolation, volatility order, and clean reimage; phishing with headers, mail authentication, campaign search/purge, and action classification; network C2 beaconing, exfiltration baselines, and graduated containment; and cloud/SaaS leaked keys, audit logs, evidence snapshots, and permission explosion.",
      lessonSlugs: socUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التعافي والختامي (Recovery & Capstone): قرارات وأدلة جنائية وتواصل وأدلة استجابة ومقاييس ومحاكاة كاملة",
      titleEn:
        "Recovery & Capstone: Decisions, Forensics, Communications, Playbooks, Metrics & Full Simulation",
      descriptionAr:
        "قرارات احتواء قصير وطويل واستئصال وتعافٍ بمقايضات وصلاحيات ومعايير انتقال وسجل قرارات، أدلة جنائية رقمية بنسخ وبصمات تحقق وسلسلة حيازة وحدود مهنية، تواصل حوادث بجمهور وإيقاع والتزامات إخطار قانونية وحوكمة فدية بلا ذعر، أدلة استجابة تنفيذية وتمارين محاكاة بحقنات وقياس، مقاييس زمن وجودة وتغطية وصحة ونضج عملية وإرهاق محللين، مختبر SOC منزلي معزول آمن بسجلات اصطناعية ومعرض أعمال ومسار مهني، ومشروع ختامي محاكاة حادثة متصاعدة كاملة بروبرك 100 نقطة وقبول ستين بلا صفر محور وشهادة.",
      descriptionEn:
        "Short/long containment, eradication, and recovery decisions with trade-offs, authorities, transition criteria, and decision log; digital forensics with imaging, hash verification, chain of custody, and professional boundaries; incident communications by audience and cadence, legal notification obligations, and panic-free ransomware governance; executable playbooks and measured tabletop exercises with injects; time, quality, coverage, and health metrics, process maturity, and analyst burnout; a safe isolated home SOC lab with synthetic logs, portfolio, and career path; and a capstone escalating full-incident simulation with a 100-point rubric, sixty to pass with no zero axis, and a certificate.",
      lessonSlugs: socUnit3Lessons.map((l) => l.slug),
    },
  ],
  "cloud-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والهوية والبيانات (Foundations, Identity & Data): مسؤولية مشتركة وIAM ومنظمات وشبكة وتشفير وأسرار وسجلات",
      titleEn:
        "Foundations, Identity & Data: Shared Responsibility, IAM, Organizations, Network, Encryption, Secrets & Logging",
      descriptionAr:
        "مسؤولية مشتركة ونماذج IaaS وPaaS وSaaS ومنطقة هبوط آمنة، هوية IAM وأقل امتياز وأدوار واتحاد SSO وMFA، منظمات وحسابات متعددة وحواجز وقائية وكاشفة، شبكة سحابية خاصة وتقسيم ونقاط نهاية خاصة وخروج مضبوط وحافة WAF، حماية بيانات وتصنيف وتشفير مغلف KMS وحظر تخزين عام، أسرار خزنة وهوية عبء عمل واتحاد OIDC ومسح أسرار، وسجلات تدقيق مركزية وجرد موارد وتنبيهات أفعال حساسة.",
      descriptionEn:
        "Shared responsibility across IaaS, PaaS, and SaaS with secure landing zones; IAM identity, least privilege, roles, SSO federation, and MFA; organizations, multi-account strategy, and preventive/detective guardrails; private cloud networking, segmentation, private endpoints, controlled egress, and WAF edge; data protection, classification, KMS envelope encryption, and public-storage blocking; vault secrets, workload identity, OIDC federation, and secret scanning; and central audit logging, asset inventory, and sensitive-action alerting.",
      lessonSlugs: cloudSecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المنصات وDevSecOps (Platforms & DevSecOps): حوسبة وحاويات وخادميات وبنية ككود وسلسلة إمداد ونسخ ومرونة",
      titleEn:
        "Platforms & DevSecOps: Compute, Containers, Serverless, IaC, Supply Chain, Backups & Resilience",
      descriptionAr:
        "تحصين حوسبة بصور ذهبية وتحديثات مقاسة وإدارة بالهوية وحماية IMDSv2 وبنية غير قابلة للتعديل، حاويات وKubernetes بصور موقعة ومعايير مقيدة وسياسات شبكة وRBAC ضيق ومراقبة وقت تشغيل، خادميات وخدمات مُدارة بأدوار ضيقة وتحقق أحداث وحدود كلفة وتتبع، بنية ككود وفحص IaC وسياسات ككود وحالة محمية وكشف انحراف، DevSecOps وبوابات فحص وSBOM وتوقيع ومصدر بناء SLSA، قواعد وتخزين ولقطات ونسخ مقفلة واستعادة زمنية ضد فدية، ومرونة مناطق توافر وحصص وميزانيات وتدهور رشيق واستعادة كوارث مجربة.",
      descriptionEn:
        "Compute hardening with golden images, measured patching, identity administration, IMDSv2 protection, and immutable infrastructure; containers and Kubernetes with signed images, Restricted standards, network policies, narrow RBAC, and runtime monitoring; serverless and managed services with narrow roles, event validation, cost limits, and tracing; infrastructure as code with IaC scanning, policy as code, protected state, and drift detection; DevSecOps scan gates, SBOM, signing, and SLSA provenance; databases, storage, snapshots, locked backups, and point-in-time recovery against ransomware; and availability-zone resilience, quotas, budgets, graceful degradation, and drilled disaster recovery.",
      lessonSlugs: cloudSecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والحوكمة والختامي (Operations, Governance & Capstone): وضعية وكشف واستجابة وامتثال وثقة معدومة ومعمارية",
      titleEn:
        "Operations, Governance & Capstone: Posture, Detection, Response, Compliance, Zero Trust & Architecture",
      descriptionAr:
        "إدارة وضعية CSPM وCNAPP ومسارات هجوم وإصلاح مصدر وحواجز، هندسة كشف مُدار وقواعد مخصصة وربط إشارات SIEM ومحاكاة آمنة، استجابة حوادث سحابية ببلاي بوك واحتواء هوية وحفظ أدلة واستعادة نظيفة، امتثال وحوكمة بأطر CIS وNIST وISO 27001 وSOC 2 وإقامة بيانات وأدلة مستمرة وسجل مخاطر، ثقة معدومة وZTNA وتعدد سحابات وSaaS ظل، مراجعة معمارية آمنة بحدود ثقة ونمذجة تهديدات وقرارات مقايضة واختبار مصرح، ومشروع ختامي منطقة هبوط آمنة مدققة بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "CSPM/CNAPP posture management, attack paths, source remediation, and guardrails; managed detection engineering, custom rules, SIEM signal correlation, and safe simulation; cloud incident response with playbooks, identity containment, evidence preservation, and clean recovery; compliance and governance across CIS, NIST, ISO 27001, and SOC 2 with data residency, continuous evidence, and a risk register; zero trust, ZTNA, multi-cloud, and shadow SaaS; secure architecture review with trust boundaries, threat modeling, trade-off decisions, and authorized testing; and a capstone audited secure landing zone with a 100-point rubric and certificate.",
      lessonSlugs: cloudSecurityUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "تعمّق تطبيقي ومختبرات حرفية (Applied Deep-Dive Labs): نائب مرتبك وحدود صلاحيات وقفل كائنات وAzure وGCP وجنائيات وkubectl",
      titleEn:
        "Applied Deep-Dive Labs: Confused Deputy, Permission Boundaries, Object Lock, Azure, GCP, Forensics & kubectl",
      descriptionAr:
        "وحدة بعدية بعد الدروس الأساسية والمشروع الختامي دون تغيير ترتيبها: مشكلة النائب المرتبك ودفاعا المعرّف الخارجي وشروط المصدر وحدود الصلاحيات بمحاكاة حرفية، قفل الكائنات بنمطي حوكمة وامتثال وحجز قانوني وMFA Delete مع تحذيرات كلفة، مختبرا Azure وGoogle Cloud بأوامر az وgcloud حرفية المخرجات لفحص الأدوار وحظر التخزين العام، وجنائيات سحابية بحفظ ولقطات وبصمات وسلسلة حيازة وتحقيق Kubernetes بأوامر kubectl من الخارج أولًا، وكل مختبر مصرح فقط وينتهي بحذف موارده والتحقق.",
      descriptionEn:
        "An appended unit after the core lessons and capstone without changing their order: the confused deputy problem with External ID and source-condition defenses and permission boundaries proven by literal simulation; Object Lock in governance and compliance modes with legal hold and MFA Delete plus cost warnings; Azure and Google Cloud labs with literal az and gcloud output for role inspection and public-storage blocking; and cloud forensics with preservation, snapshots, hashes, chain of custody, and outside-first kubectl Kubernetes investigation—every lab authorized-only and ending with resource deletion and verification.",
      lessonSlugs: cloudSecurityUnit4Lessons.map((l) => l.slug),
    },
  ],
  "identity-access-management": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والمصادقة (Foundations & Authentication): هوية وكلمات مرور وMFA وpasskeys وجلسات ونماذج تفويض",
      titleEn:
        "Foundations & Authentication: Identity, Passwords, MFA, Passkeys, Sessions & Authorization Models",
      descriptionAr:
        "مفاهيم هوية ومصادقة وتفويض ومحاسبة بسيناريو دخول حرفي وتفاعلي، سياسات كلمات مرور حديثة وتخزين Argon2id بملح وفلفل، MFA بأنواعه وإرهاقه واستعادته، FIDO2 وpasskeys مقاومة تصيد بربط أصل، دخول موحد وجلسات وكوكيز آمنة وتصعيد عند فعل حساس، ونماذج RBAC وABAC وReBAC هجينة برفض افتراضي وسياسات ككود. مختبرات مصرحة فقط وبوابة وحدة 60%.",
      descriptionEn:
        "Identity, authentication, authorization, and accounting concepts with a literal sign-in scenario and interactive; modern password policy and Argon2id storage with salt and pepper; MFA types, fatigue, and recovery; phishing-resistant FIDO2 and passkeys with origin binding; single sign-on, secure session cookies, and step-up at sensitive actions; and hybrid RBAC, ABAC, and ReBAC with default deny and policy as code. Authorized labs only and a 60% unit gate.",
      lessonSlugs: iamUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "بروتوكولات الاتحاد (Federation Protocols): OAuth وOIDC وSAML وLDAP وKerberos وAD وEntra ID",
      titleEn:
        "Federation Protocols: OAuth, OIDC, SAML, LDAP, Kerberos, AD & Entra ID",
      descriptionAr:
        "OAuth 2.0 بتدفق رمز تفويض وPKCE وبيانات اعتماد عميل وجهاز، رموز وصول وتحديث مدورة ونطاقات ضيقة وموافقة صادقة، OpenID Connect ورمز هوية وادعاءات وJWKS وnonce، SAML بتأكيدات موقعة وبيانات وصفية وتدوير شهادات، LDAP بدليل وبحث وربط LDAPS وحقن مصدود، Kerberos بتذاكر وSPN وحسابات خدمة مدارة، ومدخل أمن Active Directory وMicrosoft Entra ID بطبقات وامتياز مؤقت. بوابة وحدة 60%.",
      descriptionEn:
        "OAuth 2.0 authorization code flow with PKCE, client credentials, and device flow; rotating access and refresh tokens, narrow scopes, and honest consent; OpenID Connect ID tokens, claims, JWKS, and nonce; SAML signed assertions, metadata, and certificate rotation; LDAP directory search, LDAPS bind, and blocked injection; Kerberos tickets, SPNs, and managed service accounts; and an Active Directory and Microsoft Entra ID security intro with tiers and temporary privilege. A 60% unit gate.",
      lessonSlugs: iamUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الحوكمة والثقة المعدومة والختامي (Governance, Zero Trust & Capstone): PAM ودورة حياة ومراجعات وسياسات وآلات وتصميم شركة",
      titleEn:
        "Governance, Zero Trust & Capstone: PAM, Lifecycle, Reviews, Policies, Machines & Company Design",
      descriptionAr:
        "PAM بجرد وخزنة وحقن سر وجلسات مسجلة وكسر زجاج، حوكمة هوية ودورة حياة منضم ومنتقل ومغادر بتوفير وإلغاء مقاس، مراجعات وصول بلا ختم مطاطي وفصل مهام، وصول مشروط بإشارات جهاز وموقع وخطر ووضع تقرير قبل فرض، هوية ثقة معدومة وتحقق مستمر وإلغاء جلسات بإشارة خطر، هوية آلات وحسابات خدمة وأسرار برموز قصيرة واتحاد عبء عمل، ومشروع ختامي تصميم IAM لشركة كاملة بسلّم 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "PAM with inventory, vault, secret injection, recorded sessions, and break-glass; identity governance and joiner-mover-leaver lifecycle with measured provisioning and revocation; access reviews without rubber stamps and separation of duties; conditional access from device, location, and risk signals with report-only before enforcement; zero trust identity with continuous verification and risk-signal session revocation; machine identity, service accounts, and secrets with short tokens and workload federation; and a capstone company-wide IAM design with a 100-point rubric and certificate. A 60% unit gate.",
      lessonSlugs: iamUnit3Lessons.map((l) => l.slug),
    },
  ],
  "network-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والرؤية (Foundations & Visibility): مختبر معزول وطبقات وعنونة وWireshark وtcpdump ونمذجة تهديد",
      titleEn:
        "Foundations & Visibility: Isolated Lab, Layers, Addressing, Wireshark, tcpdump & Threat Modeling",
      descriptionAr:
        "أمن شبكات من الصفر ومختبر افتراضي معزول مصرح فقط وأول حزمة، طبقات OSI/TCP-IP وسطح هجوم كل طبقة، عنونة CIDR وتقسيم وVLAN، تحليل حزم Wireshark بفلاتر ومصافحة TCP، التقاط tcpdump بفلاتر BPF وpcap، وهجمات ARP وDHCP وDNS دفاعيًا وحمايات محول ونمذجة STRIDE. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Network security from zero, authorized isolated virtual lab and first packet; OSI/TCP-IP layers and attack surface; CIDR addressing, subnetting, VLANs; Wireshark packet analysis with filters and TCP handshake; tcpdump capture with BPF filters and pcap; ARP/DHCP/DNS attacks defensively, switch protections, STRIDE modeling. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: networkSecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المحيط والتجزئة (Perimeter & Segmentation): جدار وpfSense وNGFW وتجزئة وNAC ولاسلكي WPA3",
      titleEn:
        "Perimeter & Segmentation: Firewall, pfSense, NGFW, Segmentation, NAC & WPA3 Wireless",
      descriptionAr:
        "جدار حالتي برفض افتراضي وحالة وNAT، pfSense بمناطق وقواعد وسجلات ونسخ إعدادات، NGFW بتطبيق App-ID وهوية User-ID وفحص TLS بوعي خصوصية، تجزئة وDMZ وتجزئة دقيقة ضد حركة جانبية، تحكم وصول NAC و802.1X وRADIUS وشهادات وMAB مقيد، ولاسلكي WPA3 وEnterprise وفصل ضيوف ونقاط مارقة. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Stateful firewall with default deny, state, and NAT; pfSense zones, rules, logs, config backup; NGFW App-ID/User-ID and privacy-conscious TLS inspection; segmentation, DMZ, microsegmentation against lateral movement; NAC 802.1X/RADIUS/certificates and restricted MAB; WPA3 enterprise wireless, guest separation, rogue APs. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: networkSecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الكشف والاتصال الآمن (Detection & Secure Connectivity): IDS/IPS وSnort وSuricata وZeek وVPN وZTNA",
      titleEn:
        "Detection & Secure Connectivity: IDS/IPS, Snort, Suricata, Zeek, VPN & ZTNA",
      descriptionAr:
        "كشف IDS ومنع IPS بتوقيع وشذوذ ومواضع SPAN/TAP وInline وضبط إنذارات، قواعد Snort تكتب وتختبر pcap داخل مختبر، Suricata متعدد خيوط وسجلات EVE JSON بـjq، Zeek سجلات conn وdns وssl وuid تحقيق، VPN وIPsec بمفاوضة IKE وحمل ESP موقعًا لموقع، ووصول عن بعد WireGuard وOpenVPN وZTNA وMFA وإلغاء فوري. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "IDS detection and IPS prevention by signature/anomaly, SPAN/TAP/inline placement, alert tuning; Snort rules written and pcap-tested in lab; multi-threaded Suricata with EVE JSON via jq; Zeek conn/dns/ssl logs and uid investigation; site-to-site VPN/IPsec with IKE negotiation and ESP payload; remote access WireGuard/OpenVPN/ZTNA/MFA and instant revocation. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: networkSecurityUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "الدفاع والتشغيل والختامي (Defense, Operations & Capstone): DNS وبريد وDDoS وSIEM وتحصين واستجابة",
      titleEn:
        "Defense, Operations & Capstone: DNS, Email, DDoS, SIEM, Hardening & Response",
      descriptionAr:
        "أمن DNS بـDNSSEC وDoH/DoT وفلترة وبريد SPF وDKIM وDMARC تدريجي، تخفيف DDoS حجم وبروتوكول وتطبيق بحافة CDN/Anycast وWAF وSYN cookies بلا توليد هجوم، مراقبة SNMP وSyslog وNetFlow وSIEM بربط إشارات، تحصين محولات وموجهات SSH وAAA وحمايات طبقة ثانية، استجابة حوادث باحتواء وحفظ دليل ودروس، ومشروع ختامي تصميم شبكة شركة آمنة وتدقيقها بروبرك 100 واختبارات قبول وشهادة. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "DNS security with DNSSEC, DoH/DoT, filtering and gradual email SPF/DKIM/DMARC; DDoS volume/protocol/application mitigation with CDN/Anycast/WAF edge and SYN cookies, never generating attacks; SNMP/Syslog/NetFlow/SIEM monitoring with signal correlation; switch/router hardening with SSH/AAA and layer-2 protections; incident response with containment, evidence preservation, lessons; capstone designing/auditing a secure company network with 100 rubric, acceptance tests, certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: networkSecurityUnit4Lessons.map((l) => l.slug),
    },
  ],
  ccnp: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "تبديل مؤسسي وحرم (Enterprise Switching & Campus): معمارية وVLAN وSTP وحزم وبوابات وحمايات وNAC وبث متعدد",
      titleEn:
        "Enterprise Switching & Campus: Architecture, VLANs, STP, Bundles, Gateways, Protections, NAC & Multicast",
      descriptionAr:
        "معمارية حرم هرمية ثلاثية ومنهارة وتصميم على الورق، VLAN وجذوع مقيدة وVTP ومخاطره، STP وRSTP وMST وحمايات جذور، تجميع روابط EtherChannel وLACP وتجزئة تدفقات، بوابات FHRP متقاطعة بمحاذاة جذور وتتبع صعود، أمن منافذ وتجسس DHCP وفحص ARP، تحكم وصول 802.1X وNAC بهوية وVLAN ديناميكية، بث متعدد IGMP وPIM، ومشروع تصميم حرم مؤسسي باختبارات قبول وروبرك. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Hierarchical three-tier and collapsed-core campus architecture designed on paper; VLANs, restricted trunks, and VTP risks; STP, RSTP, and MST with root protections; EtherChannel and LACP link aggregation with flow hashing; crossed FHRP gateways with root alignment and uplink tracking; port security, DHCP snooping, and ARP inspection; 802.1X NAC with identity and dynamic VLANs; IGMP and PIM multicast; and an enterprise campus design project with acceptance tests and rubric. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "توجيه متقدم (Advanced Routing): جدول وCEF وEIGRP وOSPF وBGP وإعادة توزيع وVRF",
      titleEn:
        "Advanced Routing: Table & CEF, EIGRP, OSPF, BGP, Redistribution & VRF",
      descriptionAr:
        "جدول توجيه وترتيب اختيار مسار وCEF وECMP ومسارات عائمة، EIGRP بمقياس مركب وDUAL وخلف ممكن وتلخيص، OSPF متعدد المناطق وأنواع LSA ومناطق عنيدة وNSSA، توجيه IPv6 وOSPFv3 وNDP وحماياته، BGP أنظمة مستقلة وجيرة وسياسات سمات وهندسة مزودين، إعادة توزيع بوسوم وترشيح ضد تغذية راجعة، VRF وتوجيه سياساتي وIP SLA، ومشروع تصميم توجيه مؤسسي بتقارب مقاس. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Routing table, path-selection order, CEF, ECMP, and floating routes; EIGRP composite metric, DUAL, feasible successors, and summarization; multi-area OSPF, LSA types, stub and NSSA areas; IPv6 routing, OSPFv3, NDP, and its protections; BGP autonomous systems, peering, attribute policy, and provider engineering; tagged redistribution and filtering against feedback; VRF, policy-based routing, and IP SLA; and an enterprise routing design project with measured convergence. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "شبكات واسعة وأمن وجودة خدمة (WAN, Security & QoS): MPLS وSD-WAN وأنفاق وحافة وAAA ولاسلكي ومراقبة",
      titleEn:
        "WAN, Security & QoS: MPLS, SD-WAN, Tunnels, Edge, AAA, Wireless & Monitoring",
      descriptionAr:
        "شبكات واسعة MPLS وSD-WAN وسياسة تطبيق بروابط مستقلة، أنفاق GRE وIPsec وDMVPN بمركز وفروع، حافة NAT وACL وجدار مناطق وترشيح انتحال، AAA وRADIUS وTACACS+ وأدوار إدارة آمنة، جودة خدمة تصنيفًا ووسمًا وطوابير وشرطة وتشكيلًا وإسقاطًا مبكرًا، لاسلكي مؤسسي WLC وتجوال وWPA3 وفصل ضيوف، ضمان شبكة SNMP وNetFlow وسجلات وخطوط أساس، ومشروع فرع متكامل باختبارات سقوط وذروة ودخيل. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "WAN with MPLS, SD-WAN, and application policy over independent links; GRE, IPsec, and DMVPN hub-and-spoke tunnels; NAT, ACL, and zone-firewall edge with anti-spoofing; AAA, RADIUS, TACACS+, and secure management roles; QoS classification, marking, queuing, policing, shaping, and early drop; enterprise wireless with WLC, roaming, WPA3, and guest separation; network assurance with SNMP, NetFlow, logs, and baselines; and an integrated branch project with failure, peak, and intruder tests. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "أتمتة وتشغيل وختامي (Automation, Operations & Capstone): VXLAN وAPI وPython وGit وتشخيص وتوفر",
      titleEn:
        "Automation, Operations & Capstone: VXLAN, APIs, Python, Git, Troubleshooting & Availability",
      descriptionAr:
        "افتراضية VXLAN وEVPN وورقة وعمود مراكز بيانات، واجهات REST وNETCONF وRESTCONF ونماذج YANG وقياس تدفقي، أتمتة Python وNetmiko وNAPALM وAnsible قابلة تكرار، إدارة تهيئة Git ومصدر حقيقة وكشف انحراف واستعادة مختبرة، منهجية استكشاف أخطاء ومختبرات أعطال متعددة الطبقات، أداء وسعة وعنق زجاجة وتخطيط نمو، توفر عالٍ بلا نقطة فشل واحدة وأهداف RTO وRPO، ومشروع ختامي شبكة مؤسسة كاملة بروبرك 100 نقطة وشهادة. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "VXLAN and EVPN virtualization with leaf-spine data centers; REST, NETCONF, and RESTCONF APIs with YANG models and streaming telemetry; Python, Netmiko, NAPALM, and Ansible idempotent automation; Git configuration management, source of truth, drift detection, and tested restore; troubleshooting methodology and multi-layer fault labs; performance, capacity, bottlenecks, and growth planning; high availability with no single point of failure and RTO/RPO objectives; and a complete enterprise-network capstone with a 100-point rubric and certificate. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit4Lessons.map((l) => l.slug),
    },
  ],
  "windows-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أسس نقطة النهاية (Endpoint Foundations): معمارية وسجل وأحداث وPowerShell وDefender وجدار",
      titleEn:
        "Endpoint Foundations: Architecture, Registry, Events, PowerShell, Defender & Firewall",
      descriptionAr:
        "معمارية Windows وعمليات وخدمات ورحلة دخول تفاعلية، سجل Registry ومواضع ثبات، سجلات أحداث وقنوات ومعرفات ذهبية، PowerShell إدارة وتسجيل، Defender وقواعد ASR بتدقيق وحظر، وجدار Windows بملفات وقواعد ضيقة. بوابة وحدة 60%.",
      descriptionEn:
        "Windows architecture, processes, services, and an interactive logon journey; Registry and persistence locations; event logs, channels, and golden IDs; PowerShell administration and logging; Defender and ASR audit/block; and Windows Firewall profiles with narrow rules. 60% unit gate.",
      lessonSlugs: windowsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الصلاحيات والهوية والسياسات (Permissions, Identity & Policy): NTFS ومحلي وGPO وAD وبروتوكولات وتحصين",
      titleEn:
        "Permissions, Identity & Policy: NTFS, Local Accounts, GPO, AD, Protocols & Hardening",
      descriptionAr:
        "صلاحيات NTFS وACL ووراثة، مستخدمون ومجموعات محلية وأقل صلاحية، سياسات مجموعة وتشخيص gpresult، Active Directory وغابات ووحدات ومتحكمات، Kerberos وLDAP وNTLM بمقارنة دفاعية، وتحصين LAPS وطبقات إدارة وتعطيل بروتوكولات قديمة. بوابة وحدة 60%.",
      descriptionEn:
        "NTFS permissions, ACLs, and inheritance; local users/groups and least privilege; Group Policy with gpresult diagnosis; Active Directory forests, OUs, and DCs; Kerberos/LDAP/NTLM defensive comparison; and LAPS, tiering, and legacy-protocol hardening. 60% unit gate.",
      lessonSlugs: windowsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "المراقبة والخادم والاسترداد (Monitoring, Server & Recovery): تدقيق وSysmon وأدوار وDNS/DHCP ونسخ",
      titleEn:
        "Monitoring, Server & Recovery: Auditing, Sysmon, Roles, DNS/DHCP & Backup",
      descriptionAr:
        "سياسة تدقيق متقدمة وإعادة توجيه أحداث WEF، Sysmon بمدخل قياس أعمق، إدارة Windows Server وأدواره وتراخيص صادقة، DNS/DHCP بمدخل أمني، نسخ احتياطي واسترداد AD، وتحديثات وBitLocker وحماية اعتماد بحدود عتاد وترخيص. بوابة وحدة 60%.",
      descriptionEn:
        "Advanced audit policy and WEF event forwarding; Sysmon deeper-telemetry introduction; Windows Server roles with honest licensing; DNS/DHCP security introduction; backup and AD recovery; and patching, BitLocker, and credential protection with hardware/licensing limits. 60% unit gate.",
      lessonSlugs: windowsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "مختبر AD والمشروع الختامي (AD Lab & Capstone): بناء معزول وتمارين تحصين وكشف واسترداد",
      titleEn:
        "AD Lab & Capstone: Isolated Build, Hardening, Detection & Restore Exercises",
      descriptionAr:
        "بناء مختبر AD معزول خطوة خطوة، مستخدمون ووحدات وGPO تطبق وتتحقق بالأدلة، تمرين تحصين وتدقيق قبل/بعد، تمرين كشف وصيد بسيناريوهات مولدة ذاتيًا آمنة، تمرين نسخ واسترداد وتقرير، ومشروع تحصين ختامي بسلم 100 نقطة. بوابة وحدة 60%.",
      descriptionEn:
        "Step-by-step isolated AD lab build; users, OUs, and GPO applied and evidence-verified; before/after hardening and audit exercise; detection and hunt exercise with safe self-generated scenarios; backup/restore drill and report; and a capstone hardening project with a 100-point rubric. 60% unit gate.",
      lessonSlugs: windowsUnit4Lessons.map((l) => l.slug),
    },
  ],
  "database-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "النمذجة والنظرية العلائقية (Modeling & Relational Theory): نظام إدارة ونماذج وER وجبر وتبعيات وتطبيع",
      titleEn:
        "Modeling & Relational Theory: DBMS, Models, ER, Algebra, Dependencies & Normalization",
      descriptionAr:
        "لماذا قواعد البيانات ومعمارية المستويات الثلاثة، خريطة نماذج البيانات، نمذجة كيانات وعلاقات بكاردينالية ومشاركة، تحويل ER لجداول بمفاتيح وجداول ربط، جبر علائقي وقسمة، تبعيات وظيفية وإغلاق ومفاتيح مرشحة، وتطبيع من 1NF إلى BCNF بتفكيك بلا فقدان.",
      descriptionEn:
        "Why databases and three-level architecture, the data-model map, entity-relationship modeling with cardinality and participation, ER-to-table mapping with keys and junction tables, relational algebra and division, functional dependencies, closure and candidate keys, and normalization from 1NF to BCNF with lossless decomposition.",
      lessonSlugs: databaseUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التخزين والاستعلام والمعاملات (Storage, Query & Transactions): صفحات وفهارس وتحسين وACID وتزامن واسترجاع وسلامة",
      titleEn:
        "Storage, Query & Transactions: Pages, Indexes, Optimization, ACID, Concurrency, Recovery & Integrity",
      descriptionAr:
        "صفحات وسجلات وذاكرة مؤقتة، فهارس B+ وتجزئة ومركبة وجزئية ومغطية، معالجة استعلام وخطط وإحصائيات وخوارزميات ربط، معاملات ACID وقابلية تسلسل، أقفال وجمود ومستويات عزل وMVCC، استرجاع بسجل كتابة مسبقة ونقاط حفظ ونسخ مجرب، وسلامة بقيود وعروض ومحفزات.",
      descriptionEn:
        "Pages, records, and buffer pool; B+, hash, composite, partial, and covering indexes; query processing, plans, statistics, and join algorithms; ACID transactions and serializability; locking, deadlock, isolation levels, and MVCC; write-ahead-log recovery, checkpoints, and tested backup; and integrity with constraints, views, and triggers.",
      lessonSlugs: databaseUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التوزيع وNoSQL والتشغيل والختامي (Distributed, NoSQL, Operations & Capstone): أمن وCAP ومستودعات وتوافر واختيار وعيادة",
      titleEn:
        "Distributed, NoSQL, Operations & Capstone: Security, CAP, Warehousing, Availability, Choice & Clinic",
      descriptionAr:
        "أمن أدوار وأقل امتياز وأمن صفوف ومعاملات مربوطة وتشفير وتدقيق، توزيع ونسخ وتجزئة وCAP ونصاب، نمذجة NoSQL بحسب الاستعلام وتضمين وإشارة، OLTP وOLAP ومخطط نجمي وETL، تشغيل بتوافر عالٍ وترحيلات ومراقبة، اختيار قاعدة بمعايير ومراجعة تصميم، ومشروع ختامي قاعدة عيادة متكاملة بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Role security, least privilege, row-level security, bound parameters, encryption, and audit; distribution, replication, sharding, CAP, and quorum; query-driven NoSQL modeling with embedding and referencing; OLTP, OLAP, star schema, and ETL; high-availability operations, migrations, and monitoring; criteria-based database choice and design review; and a complete clinic database capstone with a 100-point rubric and certificate.",
      lessonSlugs: databaseUnit3Lessons.map((l) => l.slug),
    },
  ],
  postgresql: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والنمذجة (Foundations & Modeling): معمارية وأنواع وقيود واستعلام وJSONB وبحث وتحليلات",
      titleEn:
        "Foundations & Modeling: Architecture, Types, Constraints, Querying, JSONB, Search & Analytics",
      descriptionAr:
        "معمارية عنقود وقاعدة ومخطط ودور وpsql وبناء قاعدة متجر، أنواع مال ووقت وهوية وUUID وأعمدة مولّدة ونطاقات، DDL وقيود إقصاء وسلوك حذف وترحيلات توسع وانكماش وفهارس متزامنة، استعلامات ILIKE وDISTINCT ON وRETURNING وUPSERT وLATERAL وتقاويم، JSONB ومصفوفات ونطاقات بقرارات معمارية، بحث نصي كامل موزون وtrigram عربي وإنجليزي، وطرق مادية وCTE ونوافذ وتجميع متعدد في مشروع تحليلات متسق الإجماليات.",
      descriptionEn:
        "Cluster, database, schema, and role architecture with psql and building a store database; money, time, identity, and UUID types with generated columns and domains; DDL, exclusion constraints, delete behavior, expand-contract migrations, and concurrent indexes; ILIKE, DISTINCT ON, RETURNING, UPSERT, LATERAL, and calendar querying; JSONB, arrays, and ranges with architectural decisions; weighted full-text and trigram Arabic and English search; and materialized views, CTEs, windows, and multi-level grouping in a consistent-totals analytics project.",
      lessonSlugs: postgresqlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الأداء والتزامن والمنطق (Performance, Concurrency & Logic): فهارس وEXPLAIN وMVCC وقفل وPL/pgSQL ومشغلات",
      titleEn:
        "Performance, Concurrency & Logic: Indexes, EXPLAIN, MVCC, Locking, PL/pgSQL & Triggers",
      descriptionAr:
        "فهارس B-tree مركبة وجزئية وتعبيرية ومغطية وتدقيق ميتة، أنواع GIN وGiST وBRIN وHash بعملية استعلام، EXPLAIN ومخطط وإحصاءات وخطأ تقدير وربط، MVCC ونسخ ميتة وVACUUM وAutovacuum وانتفاخ وتجميد معرفات، معاملات وعزل ولقطات وSSI وقفل صف وطابور SKIP LOCKED وجمود وإعادة محاولة، دوال وإجراءات PL/pgSQL وتقلب وأمان DEFINER، ومشغلات تدقيق وقيد مؤجل وLISTEN/NOTIFY.",
      descriptionEn:
        "Composite, partial, expression, and covering B-tree indexes with dead-index auditing; GIN, GiST, BRIN, and Hash types by query operation; EXPLAIN, planner, statistics, estimation error, and joins; MVCC, dead versions, VACUUM, autovacuum, bloat, and ID freezing; transactions, isolation, snapshots, SSI, row locking, SKIP LOCKED queues, deadlocks, and retry; PL/pgSQL functions and procedures with volatility and DEFINER safety; and audit triggers, deferred constraints, and LISTEN/NOTIFY.",
      lessonSlugs: postgresqlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والأمن والإنتاج (Operations, Security & Production): RLS وTLS وPITR وتجاوز وتقسيم ومراقبة وختامي",
      titleEn:
        "Operations, Security & Production: RLS, TLS, PITR, Failover, Partitioning, Monitoring & Capstone",
      descriptionAr:
        "أدوار مالك وتطبيق وتقارير وصلاحيات وافتراضيات وRLS مستأجرين باختبار حسابين، pg_hba وTLS verify-full وSCRAM وأسرار ومعاملات مربوطة ضد حقن وتدقيق، نسخ منطقي وأساسية وWAL وPITR وتشفير خارج موقع وتمارين استعادة، نسخ متماثل فيزيائي ومنطقي وتأخر وفتحات وتجاوز فشل إجماع وعزل، تقسيم تصريحي وتقليم وPgBouncer وتوسع وتجزئة أخيرة، مراقبة pg_stat_statements وقفل وضبط ذاكرة وcheckpoint وترقيات وامتدادات، ومشروع ختامي متجر SaaS إنتاجي بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Owner, app, and reporting roles with privileges, defaults, and tenant RLS with two-account testing; pg_hba, TLS verify-full, SCRAM, secrets, bound parameters against injection, and auditing; logical and base backup with WAL PITR, encrypted offsite, and restore drills; physical and logical replication with lag, slots, and consensus fenced failover; declarative partitioning and pruning, PgBouncer, scaling, and last-resort sharding; pg_stat_statements monitoring, locks, memory and checkpoint tuning, upgrades, and extensions; and a production SaaS store capstone with a 100-point rubric and certificate.",
      lessonSlugs: postgresqlUnit3Lessons.map((l) => l.slug),
    },
  ],
  "computational-thinking": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "فهم المشكلة وتفكيكها (Understanding & Decomposing Problems): ركائز وصياغة وأنماط وتجريد وتمثيل",
      titleEn:
        "Understanding & Decomposing Problems: Pillars, Framing, Patterns, Abstraction & Representation",
      descriptionAr:
        "ما التفكير الحوسبي وركائزه الأربع، صياغة المشكلة بمدخلات ومخرجات وقيود وحالات حدية، التفكيك من الأعلى إلى الأسفل بواجهات واعتماديات، التعرف على الأنماط والتعميم واختبار النمط الوهمي، التجريد ومستوياته وتسربه، وتمثيل المشكلة بقائمة ومجموعة وقاموس ورسم بياني بحسب العملية المتكررة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "What computational thinking and its four pillars are; framing problems with inputs, outputs, constraints, and edge cases; top-down decomposition with interfaces and dependencies; pattern recognition, generalization, and testing illusory patterns; abstraction, its levels and leaks; and representing problems with lists, sets, dictionaries, and graphs by frequent operation. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ctUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الخوارزميات والمنطق (Algorithms & Logic): شبه شيفرة ولبنات وشروط وبحث وكفاءة وتصحيح",
      titleEn:
        "Algorithms & Logic: Pseudocode, Building Blocks, Conditions, Search, Efficiency & Debugging",
      descriptionAr:
        "خوارزميات دقيقة منتهية وشبه شيفرة ومخطط تدفق وتتبع يدوي، تسلسل واختيار وتكرار بأنماط عدّاد ومجمّع وأفضل قيمة، منطق بولياني وجدول حقيقة وحالات حدية وفروع مرتبة من الأخص، بحث خطي وثنائي وفرز استثماري، كفاءة Big-O ونمو الخطوات، وتصحيح منهجي من إعادة إنتاج وعزل بالتنصيف إلى سبب جذري واختبار منع تكرار. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Precise terminating algorithms with pseudocode, flowcharts, and manual tracing; sequence, selection, and iteration with counter, accumulator, and best-value patterns; Boolean logic, truth tables, edge cases, and specific-first branches; linear and binary search and sorting as investment; Big-O efficiency and step growth; and systematic debugging from reproduction and halving isolation to root cause and regression tests. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ctUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الاستراتيجيات والتقييم والختامي (Strategies, Evaluation & Capstone): مقايضات وتحقق وأتمتة ومشروع",
      titleEn:
        "Strategies, Evaluation & Capstone: Trade-offs, Verification, Automation & Project",
      descriptionAr:
        "استراتيجيات قوة غاشمة وجشعة وتقسيم وغزو ومحاكاة وعمل عكسيًا بحدود كل منها، قيود صلبة وتفضيلات ودالة هدف وحدود باريتو، اختبار حدود وفروع وتحقق بثابت حلقة وتعميم بحدود صلاحية، أتمتة وذكاء اصطناعي بطلب دقيق وتحقق مسؤول وحماية بيانات، دراسة حالة جدولة عيادة من فوضى إلى نظام مقاس، ومشروع ختامي كامل بروبرك 100 نقطة وشهادة إتمام. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Brute-force, greedy, divide-and-conquer, simulation, and working-backwards strategies with each one's limits; hard constraints, preferences, objective functions, and the Pareto frontier; boundary and branch testing, loop-invariant verification, and bounded generalization; automation and AI with precise requests, responsible verification, and data protection; a clinic-scheduling case study from chaos to measured system; and a complete capstone with a 100-point rubric and completion certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ctUnit3Lessons.map((l) => l.slug),
    },
  ],
  algorithms: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والبحث والفرز الأول (Foundations, Search & First Sorts): خوارزمية وتتبّع وصحة وBig-O وبحث وفرز بسيط",
      titleEn:
        "Foundations, Search & First Sorts: Algorithms, Tracing, Correctness, Big-O, Search & Simple Sorting",
      descriptionAr:
        "ما الخوارزمية بلغة يومية وأول مثال خطوة بخطوة، شيفرة زائفة ومتغيرات وحلقات وجدول تتبّع، صحة وحالات حدّية وثابت حلقة واختبارات، عدّ خطوات ونمو Big-O بلطف، بحث خطي بموضع وغياب وتكرارات، بحث ثنائي بحدود وثابت نطاق وbisect، وفرز بسيط فقاعي واختيار وإدراج واستقرار وكلفة تربيعية.",
      descriptionEn:
        "What an algorithm is in everyday words with a first step-by-step example; pseudocode, variables, loops, and trace tables; correctness, edge cases, loop invariants, and tests; counting steps and gentle Big-O growth; linear search with position, absence, and occurrences; binary search with bounds, range invariant, and bisect; and simple bubble, selection, and insertion sorts with stability and quadratic cost.",
      lessonSlugs: algorithmsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الاستدعاء الذاتي والأنماط (Recursion & Patterns): فرّق تسد وفرز سريع وتجزئة ومؤشران وتتبع عكسي وكومة",
      titleEn:
        "Recursion & Patterns: Divide and Conquer, Quicksort, Hashing, Two Pointers, Backtracking & Heaps",
      descriptionAr:
        "استدعاء ذاتي بحالة أساس ومكدس استدعاءات، فرّق تسد وفرز دمج بمستويات n log n، فرز سريع ومحور وتقسيم وفخ محور سيئ واختيار فرز، تجزئة وقاموس ومجموعة وعدّ تكرار ومجموع عددين، مؤشران ونافذة منزلقة ومجاميع بادئة، تتبع عكسي وشجرة قرارات وتقليم، وكومة وطابور أولوية وأكبر k وجدولة مهام.",
      descriptionEn:
        "Recursion with base cases and the call stack; divide and conquer and merge sort with n log n levels; quicksort, pivots, partitioning, the bad-pivot trap, and choosing sorts; hashing, dictionaries, sets, frequency counting, and two-sum; two pointers, sliding window, and prefix sums; backtracking, decision trees, and pruning; and heaps, priority queues, largest k, and task scheduling.",
      lessonSlugs: algorithmsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الرسوم والديناميكية والجشع والختامي (Graphs, DP, Greedy & Capstone): اجتياز وديكسترا وMST وحقيبة ومخطط رحلات",
      titleEn:
        "Graphs, DP, Greedy & Capstone: Traversal, Dijkstra, MST, Knapsack & Route Planner",
      descriptionAr:
        "رسوم بيانية عقد وحواف وموجه وموزون وقائمة جوار، اجتياز بحث بالعرض والعمق ومكونات وترتيب طوبولوجي، ديكسترا أقصر طريق موزون باسترخاء وكومة، شجرة امتداد دنيا كروسكال واتحاد-بحث بضغط مسار، برمجة ديناميكية تذكّر وجدولة وأقل عملات، حقيبة وأطول تتابع مشترك بجدول ثنائي، جشع جدولة أنشطة بحجة تبادل ومثال مضاد، ومشروع ختامي مخطط رحلات باختبارات حدّية وتقرير كلفة وسلّم 100 نقطة وشهادة.",
      descriptionEn:
        "Graphs with nodes, edges, directed and weighted types, and adjacency lists; breadth/depth traversal, components, and topological order; Dijkstra weighted shortest path with relaxation and a heap; Kruskal minimum spanning tree and union-find with path compression; dynamic programming memoization, tabulation, and minimum coins; knapsack and longest common subsequence with two-dimensional tables; greedy activity scheduling with exchange argument and counterexamples; and a route-planner capstone with edge tests, a cost report, a 100-point rubric, and a certificate.",
      lessonSlugs: algorithmsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "data-structures": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "من البيانات إلى الهياكل الخطية (From Data to Linear Structures): أول قائمة وBig-O ومصفوفات ومرتبطة ومكدسات",
      titleEn:
        "From Data to Linear Structures: First List, Big-O, Arrays, Linked Lists, Stacks",
      descriptionAr:
        "ما البيانات ولماذا ننظّمها وأول قائمة تسوّق بشرح كل رمز، عمليات وكلفة وBig-O بعدّ خطوات وأسوأ ومتوسط حالة، مصفوفات رف مرقم وبحث ثنائي، ديناميكية سعة ونمو مستهلَك ونسخ وتقطيع ونصوص، قوائم مرتبطة عقد وأسهم ورأس وNone، إدراج وحذف وعكس ومزدوجة وحارس، ومكدسات LIFO دفع وسحب ونظر وتراجع ومطابقة أقواس ومكدس استدعاءات.",
      descriptionEn:
        "What data is, why we organize it, and a first shopping list with every symbol explained; operations, cost, and Big-O by counting steps with worst and average cases; numbered-shelf arrays and binary search; dynamic capacity, amortized growth, copying, slicing, and strings; linked lists with nodes, arrows, head, and None; insertion, deletion, reversal, doubly linked lists and sentinels; and LIFO stacks with push, pop, peek, undo, bracket matching, and the call stack.",
      lessonSlugs: dataStructuresUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "طوابير وتجزئة وأشجار (Queues, Hashing & Trees): FIFO وتصادمات ومرور وبحث وتوازن",
      titleEn:
        "Queues, Hashing & Trees: FIFO, Collisions, Traversals, Search, and Balance",
      descriptionAr:
        "طوابير FIFO وdeque ودائري وضغط راجع، جداول تجزئة مفتاح لخانة وقواميس وعدّ تكرار، تصادمات تسلسل وعنونة مفتوحة وعامل حمل وإعادة تجزئة ومجموعات عضوية، أشجار جذر وأبناء وعمق وارتفاع، مرور قبل وبين وبعد ومستوى وتكرار ذاتي بحالة أساس، أشجار بحث ثنائية وخليفة وانحراف، ومتوازنة AVL وأحمر-أسود ودورانات وB-tree قرص وتراي بادئات وإكمال.",
      descriptionEn:
        "FIFO queues, deque, circular buffers, and backpressure; hash tables from key to slot, dictionaries, and frequency counting; collisions by chaining and open addressing, load factor, rehashing, and membership sets; trees with root, children, depth, and height; pre/in/post/level traversals and recursion with base cases; binary search trees, successors, and skew; and balanced AVL and red-black trees, rotations, disk B-trees, and prefix tries with autocomplete.",
      lessonSlugs: dataStructuresUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "رسوم وكومات واختيار ومشروع ختامي (Graphs, Heaps, Choice & Capstone): مسارات وأولوية ومكتبة ذكية",
      titleEn:
        "Graphs, Heaps, Choice & Capstone: Paths, Priority, and a Smart Library",
      descriptionAr:
        "رسوم عقد وحواف موجهة وموزونة وقائمة ومصفوفة مجاورة، بحث عرض وعمق ومُزارة ومكونات وأقصر بلا أوزان، أوزان وDijkstra واسترخاء وسالب وBellman-Ford وDAG وترتيب طوبولوجي وUnion-Find، كومات شجرة كاملة في مصفوفة وصعود ونزول وطوابير أولوية، أكبر K وجدولة مواعيد وحذف كسول وفرز كومة ودمج مرتب، اختيار هيكل بعمليات ومقايضات وقياس واقعي، ومشروع ختامي مكتبة ذكية بقاموس ومجموعة ومكدس وطابور وكومة ورسم بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Graphs with directed and weighted edges, adjacency lists and matrices; breadth/depth search, visited sets, components, and unweighted shortest paths; weights, Dijkstra, relaxation, negative weights and Bellman-Ford, DAGs, topological order, and union-find; heaps as complete trees in arrays with bubble up/down and priority queues; top-K, deadline scheduling, lazy deletion, heapsort, and sorted merging; structure choice by operations, trade-offs, and realistic benchmarking; and a smart-library capstone with dict, set, stack, queue, heap, and graph under a 100-point rubric and certificate.",
      lessonSlugs: dataStructuresUnit3Lessons.map((l) => l.slug),
    },
  ],
  "math-foundations": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأعداد والكسور والجبر الأول (Numbers, Fractions & First Algebra): من خط الأعداد إلى المعادلات",
      titleEn:
        "Numbers, Fractions & First Algebra: From the Number Line to Equations",
      descriptionAr:
        "أعداد وعائلاتها وخط أعداد وقيمة مطلقة مسافة، حساب موقّع وترتيب عمليات وتوزيع، كسور وأعداد عشرية ونسب مئوية بثلاث صور، نسب ومعدلات وحدة وتناسب وتحويل وحدات، متغيرات وتعبيرات وحدود متشابهة وتعويض، أسس وقوانينها وجذور وترميز علمي، ومعادلات خطية بمتغير واحد ميزانًا وعمليات عكسية وتحققًا. أمثلة Python مشغّلة بمخرجات حرفية ومحاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Numbers and their families, number line, and absolute value as distance; signed arithmetic, order of operations, and distribution; fractions, decimals, and percent in three forms; ratios, unit rates, proportions, and unit conversion; variables, expressions, like terms, and substitution; powers and their laws, roots, and scientific notation; and one-variable linear equations as a balance with inverse operations and verification. Runnable Python examples with literal outputs, an interactive simulation in every lesson, and a 60% unit gate.",
      lessonSlugs: mathFoundationsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المعادلات والدوال والرسوم (Equations, Functions & Graphs): متباينات وأنظمة وتربيعية",
      titleEn:
        "Equations, Functions & Graphs: Inequalities, Systems, and Quadratics",
      descriptionAr:
        "متباينات وقلب إشارة وفترات وقيمة مطلقة مسافة، مستوى إحداثي وميل معدل تغير ومعادلة خط، أنظمة معادلات تعويضًا وحذفًا وتصنيف حلول، دوال وترميز f(x) ومجال ومدى واختبار خط عمودي، رسوم وتحويلات إزاحة وتمديد وانعكاس وقمم وقيعان، معادلات تربيعية تحليلًا وصيغة عامة ومميزًا وقاع قطع، وكثيرات حدود وتحليل وتعبيرات نسبية بقيود مجال. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Inequalities, sign flipping, intervals, and absolute value as distance; coordinate plane, slope as rate of change, and line equations; systems of equations by substitution and elimination with solution classification; functions, f(x) notation, domain and range, and the vertical line test; graphs and transformations — shifts, stretches, reflections, peaks and valleys; quadratic equations by factoring and formula with discriminant and vertex; and polynomials, factoring, and rational expressions with domain restrictions. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: mathFoundationsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الأسية واللوغاريتمات والمتتاليات والمنطق والمجموعات (Exponentials, Logarithms, Sequences, Logic & Sets): عبور وخاتمة",
      titleEn:
        "Exponentials, Logarithms, Sequences, Logic & Sets: Crossing and Capstone",
      descriptionAr:
        "دوال أسية ونمو واضمحلال وفائدة مركبة ونصف عمر، لوغاريتمات عكسًا للأسية وقوانينها وحل معادلات، متتاليات حسابية وهندسية ومتسلسلات وترميز سيغما، مدخل منطق وقضايا وروابط وجداول صدق واستلزام ونقيض، مجموعات وعمليات ومخططات فن وشمول واستبعاد وعدّ، مثلثات ودائرة وحدة وراديان ومركّبتا متجه، ومشروع ختامي نمذجة من بيانات إلى نموذجين متنافسين وأخطاء وقرار مقيد بسلّم 100 نقطة وخريطة عبور للجبر الخطي والاحتمالات والتفاضل. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Exponential functions, growth and decay, compound interest and half-life; logarithms as the exponential inverse with their laws and equation solving; arithmetic and geometric sequences, series, and sigma notation; an introduction to logic, propositions, connectives, truth tables, implication, and contrapositive; sets, operations, Venn diagrams, inclusion-exclusion, and counting; trigonometry, unit circle, radians, and vector components; and a capstone modeling project from data to two competing models, errors, and a constrained decision with a 100-point rubric and a crossing map to linear algebra, probability, and calculus. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: mathFoundationsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "discrete-math": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "المنطق والمجموعات والبراهين (Logic, Sets & Proofs): قضايا واستلزام ومكمّمات ودوال وعلاقات",
      titleEn:
        "Logic, Sets & Proofs: Propositions, Implication, Quantifiers, Functions & Relations",
      descriptionAr:
        "قضايا وجداول حقيقة وروابط منطقية، استلزام وعكس ونقيض وتكافؤ ودي مورغان، مسندات ومكمّمات كلية ووجودية ونفيها وترتيبها، مجموعات واتحاد وتقاطع ومتممة ومجموعة قوى وفن، دوال حقن وشمول وتقابل وتركيب ومعكوس، علاقات تكافؤ وفئات وترتيب جزئي وهاسه وإغلاق متعدٍّ، وتقنيات برهان مباشر ونقيض وتناقض ومثال مضاد. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Propositions, truth tables, and connectives; implication, converse, contrapositive, equivalence, and De Morgan; predicates, universal and existential quantifiers, negation, and order; sets, union, intersection, complement, power set, and Venn; injective, surjective, bijective functions, composition, and inverse; equivalence relations, classes, partial orders, Hasse diagrams, and transitive closure; and direct, contrapositive, contradiction, and counterexample proof techniques. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: discreteUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الاستقراء والعدّ ونظرية الأعداد (Induction, Counting & Number Theory): تكرار واحتمالات وإقليدس ونمطية",
      titleEn:
        "Induction, Counting & Number Theory: Recursion, Probability, Euclid & Modularity",
      descriptionAr:
        "استقراء رياضي وقوي وثابت حلقة، تعريفات تكرارية ومتتاليات حسابية وهندسية وعلاقات تكرار وصيغ مغلقة، مبادئ جمع وضرب وشمول واستبعاد وبرج حمام وفضاء بحث، تباديل وتوافيق وباسكال وذات حدين، احتمالات متقطعة واستقلال وشرطي وبايز وقيمة متوقعة، قسمة وقاسم مشترك أكبر وإقليدس وبيزو وأولية نسبية، وحساب نمطي وتطابق ومعكوس وفيرما وتجزئة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Mathematical and strong induction with loop invariants; recursive definitions, arithmetic and geometric sequences, recurrences, and closed forms; sum and product rules, inclusion-exclusion, pigeonhole, and search space; permutations, combinations, Pascal, and the binomial theorem; discrete probability, independence, conditional probability, Bayes, and expected value; divisibility, GCD, Euclid, Bezout, and coprimality; and modular arithmetic, congruence, inverses, Fermat, and hashing. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: discreteUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الرسوم والأشجار والأوتوماتا والختامي (Graphs, Trees, Automata & Capstone): اجتياز وMST ودايكسترا وبولياني",
      titleEn:
        "Graphs, Trees, Automata & Capstone: Traversal, MST, Dijkstra & Boolean Algebra",
      descriptionAr:
        "رسوم ورؤوس وحواف ودرجات ومصافحة وتمثيلات مجاورة، اجتياز BFS وDFS ومكونات متصلة وتلوين ثنائي وفرز طوبولوجي، أشجار وخصائص واجتيازات متجذرة وشجرة ممتدة دنيا بكروسكال وبريم، رسوم موزونة وأقصر مسار بدايكسترا وحدود السالب وأويلر وهاميلتون، جبر بولياني وبوابات وصيغ طبيعية وكارنو وشمولية NAND، أوتوماتا DFA وNFA وبناء مجموعات جزئية وتعبيرات منتظمة وحدود ذاكرة، ومشروع ختامي نظام جدولة وشبكة حرم جامعي بروبرك 100 نقطة وشهادة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Graphs, vertices, edges, degrees, handshaking, and adjacency representations; BFS and DFS traversal, connected components, bipartite coloring, and topological sort; trees, properties, rooted traversals, and minimum spanning trees by Kruskal and Prim; weighted graphs, Dijkstra shortest paths, negative-weight limits, Euler and Hamiltonian; Boolean algebra, gates, normal forms, Karnaugh, and NAND universality; DFA and NFA automata, subset construction, regular expressions, and memory limits; and a campus scheduling and network capstone with a 100-point rubric and certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: discreteUnit3Lessons.map((l) => l.slug),
    },
  ],
  "linear-algebra": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "المتجهات والمصفوفات والأنظمة (Vectors, Matrices & Systems): ضرب نقطي وحذف غاوس ومحددات",
      titleEn:
        "Vectors, Matrices & Systems: Dot Product, Gaussian Elimination & Determinants",
      descriptionAr:
        "متجهات وهندسة وتركيب خطي، ضرب نقطي ومعيار وزاوية وتشابه جيب التمام، مصفوفات وعمليات ومنقولة ومصفوفات خاصة، ضرب مصفوفات تركيب تحويلات وعدم تبديل، أنظمة خطية Ax = b وحذف غاوس وتعويض خلفي وتصنيف حلول، معكوس وغاوس-جوردان وتحليل LU، ومحددات مساحة وحجم وتوسيع عوامل مرافقة وقاعدة كرامر وحدودها. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Vectors, geometry, and linear combinations; dot product, norm, angle, and cosine similarity; matrices, operations, transpose, and special matrices; matrix multiplication as transformation composition and non-commutativity; linear systems Ax = b, Gaussian elimination, back substitution, and solution classification; inverse, Gauss-Jordan, and LU factorization; and determinants as area and volume, cofactor expansion, and Cramer's rule with its limits. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: linearAlgebraUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الفضاءات والتحويلات (Spaces & Transformations): أساس ورتبة وإسقاط وQR",
      titleEn: "Spaces & Transformations: Basis, Rank, Projection & QR",
      descriptionAr:
        "فضاءات متجهية وجزئية واختبار إغلاق، استقلال خطي وامتداد وأساس وبعد وإحداثيات، رتبة وعدمية ونظرية رتبة وعدم وفضاءات أربعة أساسية وتعامدها، تحويلات خطية تدوير وانعكاس وقص وإسقاط ونواة وصورة، تغيير أساس ومصفوفة P وتشابه P⁻¹AP، تعامد وإسقاط على فضاء أعمدة ومعادلات طبيعية ومكمل عمودي، وغرام-شميدت وأساس متعامد معياري وتحليل QR وحل مستقر. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Vector spaces, subspaces, and closure tests; linear independence, span, basis, dimension, and coordinates; rank, nullity, rank-nullity theorem, four fundamental subspaces, and their orthogonality; linear transformations: rotation, reflection, shear, projection, kernel, and image; change of basis, matrix P, and similarity P⁻¹AP; orthogonality, column-space projection, normal equations, and orthogonal complement; and Gram-Schmidt, orthonormal bases, QR factorization, and stable solving. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: linearAlgebraUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الذاتي وSVD والتطبيقات والختامي (Eigen, SVD, Applications & Capstone): قطرنة وانحدار وتوصية",
      titleEn:
        "Eigen, SVD, Applications & Capstone: Diagonalization, Regression & Recommendation",
      descriptionAr:
        "قيم ومتجهات ذاتية وكثير خصائص وفضاءات ذاتية واستقرار، قطرنة وقوى مصفوفات وسلاسل ماركوف وحالة مستقرة ومصفوفات معيبة، متناظرة وتحليل طيفي وصيغ تربيعية وموجبية تعريف وتغاير، مربعات صغرى وانحدار خطي وبواقٍ وR² وتنظيم ريدج، تحليل قيم مفردة SVD وتقريب رتبة منخفضة ومكونات رئيسية PCA، تطبيقات رسوميات ثلاثية وشبكات عصبية وتمثيلات وبحث دلالي وشبكات، ومشروع ختامي محرك توصية وضغط صورة بروبرك 100 نقطة وشهادة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Eigenvalues, eigenvectors, characteristic polynomial, eigenspaces, and stability; diagonalization, matrix powers, Markov chains, steady state, and defective matrices; symmetric matrices, spectral decomposition, quadratic forms, positive definiteness, and covariance; least squares, linear regression, residuals, R², and ridge regularization; singular value decomposition SVD, low-rank approximation, and principal component analysis PCA; 3D graphics, neural network, embedding, semantic-search, and network applications; and a recommender and image-compression capstone with a 100-point rubric and certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: linearAlgebraUnit3Lessons.map((l) => l.slug),
    },
  ],
  "operating-systems": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "العمليات والجدولة (Processes & Scheduling): نواة وعتاد وعمليات وخيوط وجدولة ومزامنة",
      titleEn:
        "Processes & Scheduling: Kernel, Hardware, Processes, Threads, Scheduling & Synchronization",
      descriptionAr:
        "نموذج ذهني لنظام التشغيل والنواة ونداءات النظام ووضعا الامتياز، عتاد ومقاطعات وهرم ذاكرة وDMA ومؤقت، عمليات وPCB وحالات ومساحة عناوين وتبديل سياق، fork وexec وwait وتواصل بين عمليات وإشارات، خيوط ونماذج تزامن ومجمعات وقانون أمدال، جدولة معالج FCFS وSJF وRound Robin وMLFQ ومجاعة وانعكاس أولوية، ومزامنة وسباق بيانات وأقفال وسمافورات ومتغيرات شرط ومنتج-مستهلك، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "Operating system and kernel mental model, system calls, and privilege modes; hardware, interrupts, memory hierarchy, DMA, and timer; processes, PCB, states, address space, and context switching; fork, exec, wait, IPC, and signals; threads, concurrency models, pools, and Amdahl's law; CPU scheduling with FCFS, SJF, Round Robin, MLFQ, starvation, and priority inversion; and synchronization, data races, locks, semaphores, condition variables, and producer-consumer, with an interactive simulation in every lesson.",
      lessonSlugs: operatingSystemsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المزامنة والذاكرة والملفات (Synchronization, Memory & Files): جمود وترحيل وذاكرة افتراضية وتدوين وإدخال/إخراج",
      titleEn:
        "Synchronization, Memory & Files: Deadlock, Paging, Virtual Memory, Journaling & I/O",
      descriptionAr:
        "جمود وشروط كوفمان وترتيب أقفال ومصرفي وكشف واسترداد، إدارة ذاكرة وعناوين افتراضية وتفتت وتجزئة، ترحيل وجداول صفحات متعددة المستويات وTLB وأذونات وصفحات ضخمة، ذاكرة افتراضية وترحيل طلب واستبدال FIFO وLRU وOPT وClock واهتزاز ومجموعة عمل، أنظمة ملفات وعقد ودلائل وروابط وVFS وصلاحيات، تخصيص ومديات وتدوين واتساق وfsync، وإدخال/إخراج وأجهزة وبرامج تشغيل ونماذج حاجبة وغير حاجبة وغير متزامنة، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "Deadlock, Coffman conditions, lock ordering, banker's algorithm, detection, and recovery; memory management, virtual addresses, fragmentation, and segmentation; paging, multilevel page tables, TLB, permissions, and huge pages; virtual memory, demand paging, FIFO, LRU, OPT, and Clock replacement, thrashing, and working sets; filesystems, inodes, directories, links, VFS, and permissions; allocation, extents, journaling, consistency, and fsync; and I/O, devices, drivers, and blocking, non-blocking, and asynchronous models, with an interactive simulation in every lesson.",
      lessonSlugs: operatingSystemsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "أنظمة عملية وختامي (Systems in Practice & Capstone): تخزين وحماية وافتراضية وإقلاع وأداء وتصميم ومحاكي",
      titleEn:
        "Systems in Practice & Capstone: Storage, Protection, Virtualization, Boot, Performance, Design & Simulator",
      descriptionAr:
        "تخزين HDD وSSD وفلاش وTRIM وتضخيم كتابة وRAID ونسخ احتياطي، حماية وأمن نظام تشغيل وأقل امتياز وقدرات وASLR وصناديق رمل وتصليب، افتراضية وحاويات ومشرفات وصور بطبقات وحدود موارد، إقلاع UEFI ومحمل وinitramfs وsystemd وخدمات وتشخيص فشل، أداء ومراقبة وضبط بطريقة USE وأدوات top وvmstat وiostat وstrace وperf، تصميم نواة أحادية ومصغرة وهجينة وزمن حقيقي ودراسات حالة، ومشروع ختامي محاكي نظام تشغيل مصغر بجدولة وذاكرة وملفات وحماية وقياس وروبرك 100 نقطة وشهادة، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "HDD and SSD storage, flash, TRIM, write amplification, RAID, and backup; OS protection and security, least privilege, capabilities, ASLR, sandboxes, and hardening; virtualization, containers, hypervisors, layered images, and resource limits; UEFI boot, bootloader, initramfs, systemd, services, and failure diagnosis; performance, observability, and tuning with the USE method and top, vmstat, iostat, strace, and perf; monolithic, microkernel, and hybrid design, real-time systems, and case studies; and a capstone mini-OS simulator with scheduling, memory, files, protection, measurement, a 100-point rubric, and certificate, with an interactive simulation in every lesson.",
      lessonSlugs: operatingSystemsUnit3Lessons.map((l) => l.slug),
    },
  ],
  cryptography: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات (Foundations): أهداف وبايتات وكلاسيكيات وعشوائية وبصمات وHMAC",
      titleEn:
        "Foundations: Goals, Bytes, Classical Ciphers, Randomness, Hashes & HMAC",
      descriptionAr:
        "ما التشفير وأهدافه الأربعة وأول بصمة بأدوات Python وOpenSSL، بايتات وUTF-8 وHex وBase64 ليست تشفيرًا، شيفرات قيصر واستبدال وتحليل تكرار ومبدأ كيركهوف، عشوائية وإنتروبيا وsecrets ضد random، دوال بصمة SHA-256 وانهيار وتصادم وموت MD5، وHMAC بمفتاح مشترك ومقارنة ثابتة الزمن وإعادة تشغيل.",
      descriptionEn:
        "What cryptography is, its four goals, and a first hash with Python and OpenSSL; bytes, UTF-8, hex, and Base64 are not encryption; Caesar and substitution ciphers, frequency analysis, and Kerckhoffs's principle; randomness, entropy, and secrets versus random; SHA-256 hash functions, avalanche, collisions, and the death of MD5; and HMAC with a shared key, constant-time comparison, and replay.",
      lessonSlugs: cryptographyUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المتماثل وغير المتماثل (Symmetric & Asymmetric): AES وAEAD واشتقاق وRSA وX25519 وتوقيعات",
      titleEn:
        "Symmetric & Asymmetric: AES, AEAD, Key Derivation, RSA, X25519 & Signatures",
      descriptionAr:
        "تشفير متماثل AES وأوضاع ECB وCBC وCTR وIV فريد، تشفير موثّق AEAD بـAES-GCM وChaCha20-Poly1305 وAAD وانضباط Nonce، اشتقاق مفاتيح HKDF للأسرار القوية وPBKDF2 وArgon2 لكلمات المرور والملح، RSA وحشو OAEP وتشفير هجين، تبادل Diffie-Hellman وECDH وX25519 وسرية أمامية ومصادقة ضد الرجل في المنتصف، وتوقيعات Ed25519 وECDSA وعدم إنكار.",
      descriptionEn:
        "Symmetric AES with ECB, CBC, and CTR modes and unique IVs; AEAD authenticated encryption with AES-GCM and ChaCha20-Poly1305, AAD, and nonce discipline; HKDF derivation for strong secrets and PBKDF2/Argon2 with salt for passwords; RSA with OAEP padding and hybrid encryption; Diffie-Hellman, ECDH, and X25519 exchange with forward secrecy and man-in-the-middle authentication; and Ed25519 and ECDSA signatures with non-repudiation.",
      lessonSlugs: cryptographyUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التطبيق والإنتاج (Applied & Production): TLS وكلمات مرور وSignal وتخزين وكم وختامي",
      titleEn:
        "Applied & Production: TLS, Passwords, Signal, Storage, Quantum & Capstone",
      descriptionAr:
        "شهادات X.509 وسلاسل ثقة PKI ومصافحة TLS 1.3 وأخطاء تحقق قاتلة، تخزين كلمات مرور Argon2id ورموز JWT وجلسات Cookie محمية، تشفير طرف إلى طرف Signal وحزم مفاتيح مسبقة وسقاطة مزدوجة وأرقام أمان، تشفير تخزين ومغلف مفاتيح KMS وHSM وتدوير ونسخ احتياطي، هجمات قنوات جانبية وتوقيت وحشو وكم شور وغروفر وما بعد كم ML-KEM وML-DSA ورشاقة تشفير، ومشروع ختامي خزنة أسرار بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "X.509 certificates, PKI chains of trust, the TLS 1.3 handshake, and fatal verification mistakes; Argon2id password storage, JWT tokens, and protected cookie sessions; Signal end-to-end encryption with prekey bundles, the double ratchet, and safety numbers; storage encryption with KMS/HSM envelope keys, rotation, and backup; side-channel, timing, and padding attacks, Shor and Grover quantum threats, post-quantum ML-KEM and ML-DSA, and crypto agility; and a secrets-vault capstone with a 100-point rubric and certificate.",
      lessonSlugs: cryptographyUnit3Lessons.map((l) => l.slug),
    },
  ],
  mongodb: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس وCRUD (Foundations & CRUD): تثبيت وأول مستند وأنواع واستعلام وتحديث وحذف",
      titleEn:
        "Foundations & CRUD: Installation, First Document, Types, Querying, Update & Delete",
      descriptionAr:
        "من الصفر: NoSQL ومستند ومجموعة وتثبيت محلي أو حاوية أو Atlas وأول كتاب، أنواع BSON وObjectId وDecimal128، insertOne وinsertMany وfind بشرط، عوامل مقارنة ومنطق ومصفوفات ومضمّن و$elemMatch، إسقاط وترتيب وترقيم مؤشر، $set و$inc و$addToSet وupsert، وحذف آمن معاين وحذف ناعم وbulkWrite ومشروع CRUD متجر، ببوابة وحدة 60%.",
      descriptionEn:
        "From zero: NoSQL, document, and collection with local, container, or Atlas installation and a first book; BSON types, ObjectId, and Decimal128; insertOne, insertMany, and filtered find; comparison and logic operators, arrays, embedded fields, and $elemMatch; projection, sorting, and cursor pagination; $set, $inc, $addToSet, and upsert; and previewed safe delete, soft delete, bulkWrite, and a store CRUD project, with a 60% unit gate.",
      lessonSlugs: mongodbUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "النمذجة والأداء والتطبيق (Modeling, Performance & Application): تضمين وتحقق وفهارس وتجميع ومعاملات وسائقون",
      titleEn:
        "Modeling, Performance & Application: Embedding, Validation, Indexes, Aggregation, Transactions & Drivers",
      descriptionAr:
        "نمذجة من أسئلة التطبيق بين تضمين ومرجع ولقطة سعر وتكرار واعٍ، تحقق $jsonSchema وأنماط Bucket وComputed وSubset وPolymorphic، فهارس مركبة ESR وفريدة وجزئية ومتعددة مفاتيح وقراءة explain، تجميع $match و$group و$project ثم $lookup و$unwind و$facet و$bucket، ذرية مستند ومعاملات جلسات وإعادة محاولة، وسائقا Node وPython وتجميع اتصالات ومهلات وحقن NoSQL، ببوابة وحدة 60%.",
      descriptionEn:
        "Modeling from app questions between embedding and referencing with price snapshots and deliberate duplication; $jsonSchema validation and Bucket, Computed, Subset, and Polymorphic patterns; ESR compound, unique, partial, and multikey indexes with explain reading; $match, $group, and $project aggregation then $lookup, $unwind, $facet, and $bucket; document atomicity, session transactions, and retry; and Node and Python drivers with connection pooling, timeouts, and NoSQL injection defense, with a 60% unit gate.",
      lessonSlugs: mongodbUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج وNoSQL (Production & NoSQL): نسخ وتجزئة وأمن ونسخ احتياطي وAtlas وختامي",
      titleEn:
        "Production & NoSQL: Replication, Sharding, Security, Backup, Atlas & Capstone",
      descriptionAr:
        "مجموعات نسخ أساسي وثانوي وانتخاب وwriteConcern majority وreadPreference وتأخر نسخ، تجزئة mongos ومفتاح تجزئة ونقطة ساخنة واستعلام موجه ومنتشر، مصادقة SCRAM وأدوار RBAC أقل صلاحية وTLS وقائمة سماح وأسرار، mongodump واستعادة مجربة وPITR وRPO وRTO ومراقبة وبروفايلر، Atlas Search وبحث متجهي وتدفقات تغيير وresume token، مشهد NoSQL مفتاح-قيمة وعمود واسع ورسم بياني وCAP واختيار قاعدة وهجرة، ومشروع ختامي متجر إنتاجي بروبريك 100 وشهادة، ببوابة وحدة 60%.",
      descriptionEn:
        "Replica sets with primary, secondaries, elections, majority writeConcern, readPreference, and replication lag; sharding with mongos, shard keys, hot spots, and targeted versus scatter queries; SCRAM authentication, least-privilege RBAC, TLS, allowlists, and secrets; mongodump, tested restore, PITR, RPO, RTO, monitoring, and profiler; Atlas Search, vector search, change streams, and resume tokens; the NoSQL landscape of key-value, wide-column, and graph with CAP, database choice, and migration; and a production store capstone with a 100-point rubric and certificate, with a 60% unit gate.",
      lessonSlugs: mongodbUnit3Lessons.map((l) => l.slug),
    },
  ],
  "data-analysis": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والأدوات (Foundations & Tools): عقلية تحليل (Mindset) وجداول إلكترونية (Spreadsheets) وpandas وSQL وJupyter",
      titleEn:
        "Foundations & Tools: Analysis Mindset, Spreadsheets, pandas, SQL & Jupyter",
      descriptionAr:
        "عقلية تحليل البيانات ودورة العمل من سؤال العمل إلى القرار ومؤشرات KPI، أنواع البيانات ومصادرها وجودتها والبيانات المرتبة وحبة الجدول، جداول إلكترونية في Excel وGoogle Sheets بصيغ وجداول محورية، أساسيات Python وpandas وقراءة ملفات وفحصها، اختيار وتصفية وفرز وتجميع، SQL للتحليل بتجميع وCTE ودوال نافذة، ودفاتر Jupyter وسير عمل قابل لإعادة الإنتاج ببيئة وGit وتوثيق.",
      descriptionEn:
        "Data analysis mindset and workflow from business question to decision with KPIs; data types, sources, quality, tidy data, and table grain; Excel and Google Sheets spreadsheets with formulas and pivot tables; Python and pandas foundations, reading and inspecting files; selecting, filtering, sorting, and grouping; SQL for analysis with aggregation, CTEs, and window functions; and Jupyter notebooks with a reproducible workflow, environment, Git, and documentation.",
      lessonSlugs: dataAnalysisUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التنظيف والاستكشاف والإحصاء والتصور (Cleaning, EDA, Statistics & Visualization)",
      titleEn: "Cleaning, EDA, Statistics & Visualization",
      descriptionAr:
        "تنظيف قيم مفقودة وتكرار وشاذ بتوثيق، نصوص وتواريخ وفئات بتوحيد وتحويل أنواع، دمج جداول وإعادة تشكيل بمحاور وإذابة، تحليل استكشافي بتوزيعات ومقارنات وفرضيات، إحصاء وصفي بمركز وانتشار ومئويات، توزيعات وارتباط وسببية ومتغيرات مختلطة، وتصور بيانات باختيار رسم وmatplotlib وكشف رسوم مضللة.",
      descriptionEn:
        "Cleaning missing values, duplicates, and outliers with documentation; text, dates, and categories with standardisation and type conversion; merging tables and reshaping with pivots and melt; exploratory analysis with distributions, comparisons, and hypotheses; descriptive statistics with centre, spread, and percentiles; distributions, correlation, causation, and confounders; and data visualization with chart choice, matplotlib, and misleading-chart detection.",
      lessonSlugs: dataAnalysisUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "تحليل متقدم وقرار وختامي (Advanced Analysis, Decision & Capstone): شرائح وأفواج وقمع وزمن وتجارب وتنبؤ ولوحات وقصص",
      titleEn:
        "Advanced Analysis, Decision & Capstone: Segments, Cohorts, Funnels, Time, Experiments, Forecasting, Dashboards & Stories",
      descriptionAr:
        "تقسيم RFM وأفواج احتفاظ وقمع شراء وانحياز بقاء، سلاسل زمنية باتجاه وموسمية ومتوسط متحرك ونمو سنوي، اختبار A/B وتجارب بدلالة وفترة ثقة وقوة ومقاييس حراسة، مدخل انحدار وتنبؤ بتقييم اختبار وخط أساس وكشف تسرب بيانات، لوحات مؤشرات وتقارير وأتمتة بفحوص جودة وتنبيهات، سرد قصص بالبيانات وأخلاقيات وخصوصية، ومشروع ختامي تحليل مبيعات متجر كامل بروبرك 100 نقطة وبوابة 60% وشهادة.",
      descriptionEn:
        "RFM segmentation, retention cohorts, purchase funnels, and survivorship bias; time series with trend, seasonality, moving averages, and year-over-year growth; A/B testing and experiments with significance, confidence intervals, power, and guardrails; regression and forecasting intro with test evaluation, baselines, and leakage detection; KPI dashboards, reporting, and automation with quality checks and alerts; data storytelling, ethics, and privacy; and a complete store-sales capstone with a 100-point rubric, 60% gate, and certificate.",
      lessonSlugs: dataAnalysisUnit3Lessons.map((l) => l.slug),
    },
  ],
  "excel-data-analysis": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والصيغ والبحث (Foundations, Formulas & Lookup): واجهة ومراجع وحساب ومنطق ونص وتواريخ وXLOOKUP",
      titleEn:
        "Foundations, Formulas & Lookup: Interface, References, Arithmetic, Logic, Text, Dates & XLOOKUP",
      descriptionAr:
        "من الصفر: ما Excel واختيار الأداة بين المدفوع والمجاني بحدود صادقة، واجهة وخلايا وأنواع قيم، مراجع نسبية ومطلقة ومختلطة وتعبئة، صيغ حسابية وتجميعية SUMIFS وCOUNTIFS وهامش ونمو ومتوسط مرجح، منطق IF وIFS وAND/OR وIFERROR، دوال نص تنظيف ومفاتيح، تواريخ واستحقاقات وأيام عمل، وبحث XLOOKUP وINDEX/MATCH وVLOOKUP بمقارنة وتشخيص #N/A، ببوابة وحدة 60%.",
      descriptionEn:
        "From zero: what Excel is and honest paid-vs-free tool choice, interface, cells, and value types; relative, absolute, and mixed references with fill; arithmetic and SUMIFS/COUNTIFS aggregation, margin, growth, weighted average; IF/IFS/AND/OR/IFERROR logic; text cleaning and keys; dates, due dates, and working days; and XLOOKUP, INDEX/MATCH, VLOOKUP compared with #N/A diagnosis, with a 60% unit gate.",
      lessonSlugs: excelUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "جداول ومحاور ورسوم (Tables, Pivots & Charts): تنسيق وتحقق وفرز وPivotTables ومقطّعات",
      titleEn:
        "Tables, Pivots & Charts: Formatting, Validation, Sorting, PivotTables & Slicers",
      descriptionAr:
        "تنسيق شرطي بقواعد صيغية لصف كامل، تحقق بيانات بقوائم منسدلة وحماية صيغ بلا وهم أمان، جداول Excel بمراجع مهيكلة وصف إجمالي، فرز وفلترة وSUBTOTAL وكشف تكرار، PivotTables بتجميع تواريخ وحقول محسوبة وتحديث منضبط، PivotCharts ومقطّعات Slicers وخطوط زمنية مربوطة، ورسوم بيانية باختيار السؤال ومحاور صادقة من صفر، ببوابة وحدة 60%.",
      descriptionEn:
        "Conditional formatting with whole-row formula rules; data validation dropdowns and formula protection without security illusions; Excel Tables with structured references and total row; sorting, filtering, SUBTOTAL, and duplicate detection; PivotTables with date grouping, calculated fields, and disciplined refresh; linked PivotCharts, slicers, and timelines; and charts chosen by question with honest zero-based axes, with a 60% unit gate.",
      lessonSlugs: excelUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "Power Query والنموذج واللوحة والختامي (Power Query, Model, Dashboard & Capstone): تنظيف وعلاقات وDAX وأتمتة",
      titleEn:
        "Power Query, Model, Dashboard & Capstone: Cleaning, Relationships, DAX & Automation",
      descriptionAr:
        "Power Query استيراد CSV ومجلد وتنظيف بخطوات مسجلة تعاد بـ Refresh، إلحاق Append وضم Merge بأنواع ربط وكشف يتامى وتكرار مضاعف، Power Pivot ونمذجة وقائع وأبعاد وعلاقات واحد-لكثير، مدخل DAX بقياسات وسياق فلترة وCALCULATE وحصة وهامش مرجح، لوحات KPI تفاعلية بسرد قرار وتعريفات، أتمتة ماكرو وVBA بحدود أمن صادقة وبدائل Office Scripts، ومشروع ختامي لوحة أعمال من ملفات خام إلى توصية بسلّم 100 نقطة وبوابة 60% وشهادة.",
      descriptionEn:
        "Power Query CSV/folder import and recorded-step cleaning replayed by Refresh; append and merge joins with orphan and multiplication checks; Power Pivot fact/dimension relationship modelling; DAX intro with measures, filter context, CALCULATE, share, and weighted margin; interactive KPI dashboards with decision narrative and definitions; macro/VBA automation with honest security limits and Office Scripts alternatives; and a business-dashboard capstone from raw files to recommendation with a 100-point rubric, 60% gate, and certificate.",
      lessonSlugs: excelUnit3Lessons.map((l) => l.slug),
    },
  ],
  "data-visualization": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس وأول رسم (Foundations & First Chart): بيانات وأدوات وCSV وتنظيف وتشريح ولون وتقرير مصغر",
      titleEn:
        "Foundations & First Chart: Data, Tools, CSV, Cleaning, Anatomy, Color & Mini Report",
      descriptionAr:
        "ما البيانات والرسم البياني والسؤال أولًا، تثبيت Python وMatplotlib وPandas والتحقق بالإصدارات، أول أعمدة محفوظة PNG بعنوان ووحدة وقيم، أنواع بيانات وجدول منظم وقراءة CSV وفحص أنواع، تنظيف مفقود ومكرر وفئات وتجميع groupby، تشريح رسم واختيار نوع بعائلات الأسئلة الخمس، لون بمعنى وإمكانية وصول وعمى ألوان وتسمية مباشرة، ومشروع تقرير مصغر برسمي مقارنة واتجاه وخلاصة ومصدر وحدود.",
      descriptionEn:
        "What data and charts are with the question first; installing Python, Matplotlib, and Pandas with version checks; first PNG-saved bars with title, unit, and labels; data types, tidy data, CSV reading, and type inspection; cleaning missing, duplicates, and categories with groupby aggregation; chart anatomy and choosing by five question families; meaningful color, accessibility, color blindness, and direct labels; and a mini report project with comparison and trend charts, summary, source, and limitations.",
      lessonSlugs: dataVisualizationUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "أنواع الرسوم مرتبة (Chart Types in Order): أعمدة وخطوط ونقاط وتوزيع وحصص وخرائط وحرارة",
      titleEn:
        "Chart Types in Order: Bars, Lines, Scatter, Distribution, Shares, Maps & Heatmaps",
      descriptionAr:
        "أعمدة عمودية وأفقية ومجمعة ومكدسة و100% وقاعدة خط الصفر، خطوط سلاسل زمنية باتجاه وموسمية وفجوات NaN ومتوسط متحرك، نقاط مبعثرة وارتباط بيرسون وشاذات وارتباط لا سببية، توزيع بمدرج تكراري وصندوق ومتوسط ووسيط والتواء، جزء من كل بدائرة وحدودها وبدائل أعمدة ومكدس وخريطة شجرية، خرائط ملونة وتطبيع معدل لكل فرد وشريط ألوان، وخرائط حرارية ولوحات صغيرة بمقاييس موحدة وإعادة صنع رسم سيئ.",
      descriptionEn:
        "Vertical, horizontal, grouped, stacked, and 100% bars with the zero-baseline rule; time-series lines with trend, seasonality, NaN gaps, and moving averages; scatter plots with Pearson correlation, outliers, and correlation-not-causation; distribution with histograms, box plots, mean, median, and skew; part-to-whole pies, their limits, and bar/stacked/treemap alternatives; choropleth maps with per-person rate normalization and colorbars; and heatmaps, shared-scale small multiples, and remaking bad charts.",
      lessonSlugs: dataVisualizationUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "قصة ولوحات وأخلاقيات وختامي (Story, Dashboards, Ethics & Capstone): Plotly وStreamlit وروبرك 100",
      titleEn:
        "Story, Dashboards, Ethics & Capstone: Plotly, Streamlit & 100-Point Rubric",
      descriptionAr:
        "سرد قصة برسالة واحدة وعنوان نتيجة وإبراز وتنظيف بصري وبنية سياق وتوتر وقرار، رسوم تفاعلية Plotly بتلميح وتصفية وتكبير وحفظ HTML، لوحات Streamlit بمؤشرات KPI وفلاتر جانبية وتخطيط قراءة، تصميم وأداء وتخزين مؤقت وعربي RTL وإتاحة ونشر آمن بلا أسرار، أخلاقيات محور مقصوص وانتقاء فترة ومحور مزدوج وخصوصية وتجميع، سير عمل مهني قابل لإعادة إنتاج وقاموس بيانات وفحص جودة وكود مقابل BI ومعرض أعمال، ومشروع ختامي قصة بيانات ولوحة قرار بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Storytelling with one message, result titles, highlighting, decluttering, and context-tension-decision structure; interactive Plotly charts with hover, filtering, zoom, and HTML saving; Streamlit dashboards with KPIs, sidebar filters, and reading layout; design, performance, caching, Arabic RTL, accessibility, and safe publishing without secrets; ethics of truncated axes, cherry-picking, dual axes, privacy, and aggregation; reproducible professional workflow with data dictionary, quality checks, code vs BI, and portfolio; and a capstone data story and decision dashboard with a 100-point rubric and certificate.",
      lessonSlugs: dataVisualizationUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ai-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الوكلاء والبحث (Agents & Search): تعريف وPEAS وصياغة وBFS وDFS وUCS وA*",
      titleEn: "Agents & Search: Definition, PEAS, Formulation, BFS, DFS, UCS & A*",
      descriptionAr:
        "ما الذكاء الاصطناعي وتاريخه وأنواعه ضيق/عام من الصفر، وكلاء عقلانيون وبيئات وPEAS، صياغة مسائل بحث حالة/أفعال/هدف/تكلفة، بحث عرض أول وعمق أول ومتغيراته وتكلفة موحدة، وبحث جشع وA* على خرائط وشبكات بأمثلة Python قابلة تشغيل ومخرجات حرفية.",
      descriptionEn:
        "What AI is, its history and narrow/general types from zero; rational agents, environments and PEAS; search formulation with state, actions, goal and cost; breadth-first, depth-first and uniform-cost search; and greedy search and A* on maps and grids with runnable Python examples and literal outputs.",
      lessonSlugs: aiUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "هيورستك وخصومية ومنطق (Heuristics, Adversarial & Logic): قبول وتسلق وMinimax وألفا-بيتا وقضايا وأول",
      titleEn: "Heuristics, Adversarial & Logic: Admissibility, Hill Climbing, Minimax, Alpha-Beta, Propositional & First-Order",
      descriptionAr:
        "هيورستك مقبول ومتسق وموزون وثنائي الاتجاه، بحث محلي وتسلق تلال وتلدين محاكى، Minimax وألفا-بيتا ودوال تقييم وقطع، منطق قضايا وجداول صدق، استدلال وحلّ وسلاسل أمامية/خلفية، ومنطق أول بمكممات وتفسير.",
      descriptionEn:
        "Admissible, consistent, weighted and bidirectional heuristics; local search, hill climbing and simulated annealing; minimax, alpha-beta, evaluation functions and cutoffs; propositional logic and truth tables; inference, resolution and forward/backward chaining; and first-order logic with quantifiers and interpretation.",
      lessonSlugs: aiUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "معرفة وتخطيط وختامي (Knowledge, Planning & Capstone): توحيد وأنطولوجيات وخبراء وSTRIPS وSAT",
      titleEn: "Knowledge, Planning & Capstone: Unification, Ontologies, Expert Systems, STRIPS & SAT",
      descriptionAr:
        "قواعد معرفة وتوحيد واستدلال أول، شبكات دلالية وأنطولوجيات ووراثة، قواعد وأنظمة خبيرة وتفسير، تخطيط STRIPS وشروط مسبقة وآثار، استدلال آلي SAT وSMT، جسر من الذكاء الكلاسيكي إلى تعلم الآلة، ومشروع ختامي وكيل توصيل متكامل بسلّم تقييم 100 نقطة.",
      descriptionEn:
        "Knowledge bases, unification and first-order inference; semantic networks, ontologies and inheritance; rules, expert systems and explanation; STRIPS planning with preconditions and effects; SAT and SMT automated reasoning; the bridge from classical AI to machine learning; and an integrated delivery-agent capstone with a 100-point rubric.",
      lessonSlugs: aiUnit3Lessons.map((l) => l.slug),
    },
  ],
  "power-bi": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس وPower Query والنمذجة (Foundations, Power Query & Modeling): مكونات واتصال وتنظيف ونجمة بقبول حرفي",
      titleEn:
        "Foundations, Power Query & Modeling: Components, Connection, Cleaning & Star with Literal Acceptance",
      descriptionAr:
        "ما Power BI ومكوناته وتراخيص Windows وحساب العمل وبدائل Tableau وLooker Studio، تثبيت Desktop وأول بطاقة 300، اتصال مصادر Import وDirectQuery، Power Query تنظيفًا ودمجًا وإلحاقًا ومحورًا ومعاملات وطي استعلام، نمذجة نجمية حقائق وأبعاد وحبة، وبناء نموذج عملي بقائمة قبول 300 و210 و90 و190 و110. بوابة وحدة 60%.",
      descriptionEn:
        "What Power BI and its components are, Windows/work-account licensing, and Tableau/Looker Studio alternatives; Desktop installation and first 300 card; connecting sources with Import and DirectQuery; Power Query cleaning, merge, append, pivot, parameters, and query folding; star modeling with facts, dimensions, and grain; and a hands-on model build with acceptance list 300, 210, 90, 190, 110. 60% unit gate.",
      lessonSlugs: powerBiUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "العلاقات وDAX الأساسي (Relationships & Core DAX): سياقات وCALCULATE وذكاء وقت",
      titleEn:
        "Relationships & Core DAX: Contexts, CALCULATE & Time Intelligence",
      descriptionAr:
        "علاقات واحد-لكثير واتجاه فلترة وعضو فارغ، جدول تواريخ متصل مميز وتسلسلات وسنة مالية، أعمدة محسوبة مقابل مقاييس وهامش 36%، سياقا صف وفلترة وانتقال سياق، CALCULATE وحصة Sara ‏53.33%، دوال تجميع وعلاقات وعد مميز، وذكاء وقت YTD فبراير 230 ونمو سنوي 228.57%. بوابة وحدة 60%.",
      descriptionEn:
        "One-to-many relationships, cross-filter direction, and blank member; contiguous marked date table, hierarchies, and fiscal year; calculated columns versus measures and 36% margin; row/filter context and context transition; CALCULATE and Sara's 53.33% share; aggregation and relationship functions with distinct count; and time intelligence with February YTD 230 and YoY 228.57%. 60% unit gate.",
      lessonSlugs: powerBiUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "DAX متقدم وتصورات ولوحات (Advanced DAX, Visuals & Dashboards): ترتيب وتفاعل وKPI",
      titleEn:
        "Advanced DAX, Visuals & Dashboards: Ranking, Interaction & KPIs",
      descriptionAr:
        "متغيرات ومكرّرات متداخلة بحذر، ترتيب RANKX وأعلى عميلين 250 بتركيز 83.33%، تراكمي ومتوسط متحرك وشبه إضافي وWhat-if، اختيار تصورات بسؤال عمل، تنسيق وسمات وإمكانية وصول وعربي RTL، Drill-through وBookmarks وTooltips وSlicers متزامنة، ولوحة تنفيذية KPI بهدف وفرق وخطر. بوابة وحدة 60%.",
      descriptionEn:
        "Variables and carefully nested iterators; RANKX ranking and top-two customers 250 at 83.33% concentration; cumulative, moving average, semi-additive, and what-if; visual selection by business question; formatting, themes, accessibility, and Arabic RTL; drill-through, bookmarks, tooltips, and synced slicers; and an executive KPI dashboard with target, variance, and risk. 60% unit gate.",
      lessonSlugs: powerBiUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "الأمن والخدمة والأداء والختامي (Security, Service, Performance & Capstone): RLS ونشر وحوكمة ولوحة تنفيذية",
      titleEn:
        "Security, Service, Performance & Capstone: RLS, Publishing, Governance & Executive Dashboard",
      descriptionAr:
        "أمن صفوف ثابت شمال 210 وجنوب 90 وديناميكي بـUSERPRINCIPALNAME وجدول صلاحيات محكوم، خدمة نشر ومساحات Dev/Test/Prod وتطبيقات مستهلكين، تحديث مجدول وبوابة بيانات لمصادر داخلية، تحسين أداء نموذج VertiPaq وتقارير وDAX وحوكمة مالك وتصديق ومراجعة، ومشروع لوحة تنفيذية ختامي بسلّم 100 نقطة وعرض نتيجة وخطر وتوصية. بوابة وحدة 60%.",
      descriptionEn:
        "Static row-level security North 210 and South 90 and dynamic RLS with USERPRINCIPALNAME and a governed permissions table; service publishing with Dev/Test/Prod workspaces and consumer apps; scheduled refresh and data gateway for internal sources; VertiPaq model, report, and DAX performance optimization with owner/certification/review governance; and an executive dashboard capstone with 100-point rubric and result/risk/recommendation presentation. 60% unit gate.",
      lessonSlugs: powerBiUnit4Lessons.map((l) => l.slug),
    },
  ],
  tableau: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات وأول رسم (Foundations & First Chart): إصدارات واتصال وعلاقات ومستخلصات وأبعاد ورسوم وفلاتر",
      titleEn:
        "Foundations & First Chart: Editions, Connection, Relationships, Extracts, Dimensions, Charts & Filters",
      descriptionAr:
        "ما Tableau وإصداراته بصدق كلفة وخصوصية وأول رسم أعمدة، اتصال ملفات وقواعد وتنظيف Data Interpreter وPivot، علاقات وJoins وBlends وUnions بلا تضخيم، مستخلصات Hyper مقابل حي وتحديث، أبعاد ومقاييس ومنفصل ومتصل، رسوم أساسية واختيارها بسؤال عمل، وفلاتر وترتيب تنفيذها وسياق Top N وفرز وتجميع، ببوابة وحدة 60%.",
      descriptionEn:
        "What Tableau and its editions are with honest cost and privacy, first bar chart; connecting files and databases with Data Interpreter and pivot cleanup; relationships, joins, blends, and unions without inflation; Hyper extracts vs live and refresh; dimensions, measures, discrete and continuous; basic charts chosen by business question; and filters in execution order with Top N context, sorting, and grouping, with a 60% unit gate.",
      lessonSlugs: tableauUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الحسابات والتصور المتقدم (Calculations & Advanced Viz): منطق ونص وتاريخ وجدولي وLOD ومعاملات ومجموعات وخرائط",
      titleEn:
        "Calculations & Advanced Viz: Logic, String, Date, Table Calculations, LOD, Parameters, Sets & Maps",
      descriptionAr:
        "حقول محسوبة ومنطق IF وCASE وربح وهامش محمي، دوال نص وتاريخ وتجميع صفي مقابل تجميعي، حسابات جدولية تراكمية وترتيب ونسبة بعنوانة وتقسيم، تعبيرات LOD بـFIXED وINCLUDE وEXCLUDE وتفاعل فلاتر وسياق، معاملات ماذا لو وعتبات ديناميكية، مجموعات Top N وشرائح مركبة، وخرائط بمعدلات عادلة ورسوم حرارية ورصاصة وصندوق ومحور مزدوج بحذر، ببوابة وحدة 60%.",
      descriptionEn:
        "Calculated fields with IF and CASE logic and guarded profit/margin; string, date, and row-vs-aggregate functions; table calculations for running total, rank, and share with addressing and partitioning; LOD expressions with FIXED, INCLUDE, EXCLUDE and filter/context interaction; what-if parameters and dynamic thresholds; Top N sets and compound segments; and fair-rate maps with heatmap, bullet, box, and careful dual-axis charts, with a 60% unit gate.",
      lessonSlugs: tableauUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "لوحات ونشر وختامي (Dashboards, Publishing & Capstone): تصميم وتفاعل وقصص وصلاحيات وأداء ومقارنة Power BI",
      titleEn:
        "Dashboards, Publishing & Capstone: Design, Actions, Stories, Permissions, Performance & Power BI Comparison",
      descriptionAr:
        "تصميم لوحات مؤشرات بتسلسل بصري وحاويات وتخطيطات أجهزة، تفاعلات فلتر وتمييز وروابط ومعاملات ومجموعات بالنقر، قصص سردية بنقاط وتعليقات وعناوين نتائج، نشر Public وCloud وServer بصلاحيات وأمن صفوف واشتراكات وتنبيهات، تحسين أداء بقياس مسجل، مقارنة Power BI وTableau واختيار أداة بمعايير موزونة وتجربة إثبات وبدائل مجانية، ومشروع ختامي لوحة تفاعلية كاملة بسلم تقييم 100 نقطة ومعرض أعمال وشهادة، ببوابة وحدة 60%.",
      descriptionEn:
        "Dashboard design with visual hierarchy, containers, and device layouts; filter, highlight, URL, parameter, and set click actions; narrative stories with points, annotations, and result titles; Public, Cloud, and Server publishing with permissions, row security, subscriptions, and alerts; measured performance optimization; Power BI vs Tableau comparison and weighted tool choice with proof trial and free alternatives; and a complete interactive dashboard capstone with a 100-point rubric, portfolio, and certificate, with a 60% unit gate.",
      lessonSlugs: tableauUnit3Lessons.map((l) => l.slug),
    },
  ],
  "machine-learning": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والتعلم الموجه (Foundations & Supervised): صياغة وتسرب وتحقق وانحدار وتصنيف وأشجار",
      titleEn:
        "Foundations & Supervised: Framing, Leakage, Validation, Regression, Classification & Trees",
      descriptionAr:
        "ما تعلم الآلة وأنواعه ودورة عمله وصياغة مشكلة وخط أساس، بيانات وميزات وهدف وتسرب ولحظة تنبؤ، تقسيم طبقي وزمني ومجموعات وتحقق متقاطع، انحدار خطي بمعاملات وبواقٍ وMAE وRMSE وR²، انحدار لوجستي باحتمالات وأرجحية وعتبة تكلفة ومعايرة، أشجار قرار وغابات عشوائية وأهمية تبديل، وkNN وSVM ونايف بايز بفلسفات ومقارنات عادلة.",
      descriptionEn:
        "What machine learning is, its types and workflow, problem framing and baselines; data, features, target, leakage, and prediction time; stratified, temporal, and group splits with cross-validation; linear regression with coefficients, residuals, MAE, RMSE, and R²; logistic regression with probabilities, odds, cost thresholds, and calibration; decision trees, random forests, and permutation importance; and kNN, SVM, and Naive Bayes philosophies compared fairly.",
      lessonSlugs: mlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التقييم وغير الموجه (Evaluation & Unsupervised): هندسة ميزات ومقاييس وتنظيم وضبط وتجميع وPCA وتعزيز",
      titleEn:
        "Evaluation & Unsupervised: Feature Engineering, Metrics, Regularization, Tuning, Clustering, PCA & Boosting",
      descriptionAr:
        "هندسة ميزات وترميز One-Hot وهدف وقياس داخل ColumnTransformer آمن، مصفوفة ارتباك ودقة إيجابية واستدعاء وF1 ومنحنى ROC وPR، فرط تخصيص وتحيز وتباين ومنحنيات تعلم وتنظيم Ridge وLasso، ضبط معاملات فائقة شبكي وعشوائي وتحقق متداخل، تجميع K-Means وDBSCAN وشرائح عملاء، خفض أبعاد PCA وتباين مفسر، وتعزيز متدرج وXGBoost وLightGBM بإيقاف مبكر.",
      descriptionEn:
        "Feature engineering, one-hot and target encoding, and scaling inside a safe ColumnTransformer; confusion matrix, precision, recall, F1, ROC and PR curves; overfitting, bias-variance, learning curves, Ridge and Lasso regularization; grid and random hyperparameter search with nested CV; K-Means and DBSCAN customer segmentation; PCA dimensionality reduction and explained variance; and gradient boosting with XGBoost and LightGBM and early stopping.",
      lessonSlugs: mlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): عدم توازن وسلاسل وتوصية ونصوص وعدالة ونشر ومراقبة",
      titleEn:
        "Production & Capstone: Imbalance, Time Series, Recommendation, Text, Fairness, Deployment & Monitoring",
      descriptionAr:
        "بيانات غير متوازنة بأوزان فئات وSMOTE داخل طيّات وعتبات تكلفة وPrecision@k، سلاسل زمنية باتجاه وموسمية وميزات تأخير وتقييم متدحرج أصل، أنظمة توصية تعاونية ومحتوى وعوامل كامنة وبداية باردة، تصنيف نصوص TF-IDF عربي وإنجليزي ونايف بايز ولوجستي، تفسير وعدالة ووكلاء محمية وخصوصية وبطاقة نموذج، نشر دفعات وخدمة ومراقبة انحراف PSI وإعادة تدريب بطل/متحدٍّ، ومشروع ختامي نظام كامل بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Imbalanced data with class weights, in-fold SMOTE, cost thresholds, and Precision@k; time series with trend, seasonality, lag features, and rolling-origin evaluation; collaborative and content recommender systems, latent factors, and cold start; Arabic/English TF-IDF text classification with Naive Bayes and logistic; interpretability, fairness, protected proxies, privacy, and model cards; batch and service deployment, PSI drift monitoring, champion/challenger retraining; and a complete-system capstone with a 100-point rubric and certificate.",
      lessonSlugs: mlUnit3Lessons.map((l) => l.slug),
    },
  ],
  "deep-learning": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والتدريب (Foundations & Training): تمثيلات وموترات وخسائر وانتشار ومحسّنات وتنظيم",
      titleEn:
        "Foundations & Training: Representations, Tensors, Losses, Backprop, Optimizers & Regularization",
      descriptionAr:
        "نموذج ذهني للتعلم العميق وتمثيلات متعلمة، موترات PyTorch وأشكال وبث وتفاضل تلقائي، عصبونات وMLP ودوال تنشيط، دوال خسارة تصنيف وانحدار واختلال فئات، انحدار تدرجي وانتشار عكسي وتلاشي تدرجات، محسّنات SGD وAdamW وجداول معدل تعلم، تنظيم وفرط ملاءمة وتسريب بيانات، وحلقة تدريب كاملة Dataset وDataLoader وتقييم ونقاط حفظ وقابلية إعادة إنتاج، بمحاكاة تفاعلية لكل درس وبوابة اجتياز 60%.",
      descriptionEn:
        "Deep learning mental model and learned representations; PyTorch tensors, shapes, broadcasting, and autograd; neurons, MLP, and activations; classification, regression, and imbalance losses; gradient descent, backpropagation, and vanishing gradients; SGD and AdamW optimizers with learning-rate schedules; regularization, overfitting, and data leakage; and a complete training loop with Dataset, DataLoader, evaluation, checkpoints, and reproducibility—with an interactive simulation in every lesson and a 60% pass gate.",
      lessonSlugs: deepLearningUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المعماريات (Architectures): التفافية وتضمينات ومتكررة ومحولات ونماذج توليدية",
      titleEn:
        "Architectures: Convolutional, Embeddings, Recurrent, Transformers & Generative Models",
      descriptionAr:
        "شبكات التفافية وتجميع ومجال استقبال، معماريات ResNet ونقل تعلم رؤية، تضمينات وترميز فرعي وحشو وأقنعة، شبكات متكررة RNN وLSTM وGRU، انتباه ذاتي ومحولات وترميز موضع، تدريب مسبق BERT وGPT وضبط دقيق وLoRA، مرمزات تلقائية وVAE وفضاء كامن، ونماذج GAN وانتشار توليدية بتوجيه نصي ومسؤولية، بمحاكاة تفاعلية لكل درس وبوابة اجتياز 60%.",
      descriptionEn:
        "Convolutional networks, pooling, and receptive fields; ResNet architectures and vision transfer learning; embeddings, subword tokenization, padding, and masks; RNN, LSTM, and GRU recurrent networks; self-attention, transformers, and positional encoding; BERT and GPT pretraining, fine-tuning, and LoRA; autoencoders, VAE, and latent space; and GAN and diffusion generative models with text guidance and responsibility—with an interactive simulation in every lesson and a 60% pass gate.",
      lessonSlugs: deepLearningUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والمشروع الختامي (Production & Capstone): استقرار وضبط وGPU وضغط ونشر وعدالة",
      titleEn:
        "Production & Capstone: Stability, Tuning, GPU, Compression, Deployment & Fairness",
      descriptionAr:
        "استقرار تدريب عميق بتطبيع وتهيئة ووصلات متبقية، ضبط فرط معلمات وتتبع تجارب وإفراط ضبط تحقق، حوسبة GPU ودقة مختلطة وتراكم تدرج وتدريب موزع، ضغط نماذج بتكميم وتقطير وتقليم، نشر ONNX وخدمة API ومراقبة انحراف وتراجع، قابلية تفسير ومتانة وعدالة وخصوصية، منهجية مشروع من مشكلة وتحليل أخطاء، ومشروع ختامي خط كامل من بيانات إلى نشر مراقب بروبرك 100 نقطة وشهادة، بمحاكاة تفاعلية لكل درس وبوابة اجتياز 60%.",
      descriptionEn:
        "Deep training stability with normalization, initialization, and residual connections; hyperparameter tuning, experiment tracking, and validation over-tuning; GPU computing, mixed precision, gradient accumulation, and distributed training; model compression via quantization, distillation, and pruning; ONNX deployment, API serving, drift monitoring, and rollback; interpretability, robustness, fairness, and privacy; project methodology from problem to error analysis; and a capstone complete pipeline from data to monitored deployment with a 100-point rubric and certificate—with an interactive simulation in every lesson and a 60% pass gate.",
      lessonSlugs: deepLearningUnit3Lessons.map((l) => l.slug),
    },
  ],
  "generative-ai": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والمطالبات (Foundations & Prompting): نموذج ذهني ورموز ومحولات وتدريب وعينة ومخرجات منظمة",
      titleEn:
        "Foundations & Prompting: Mental Model, Tokens, Transformers, Training, Sampling & Structured Output",
      descriptionAr:
        "نموذج ذهني للتنبؤ بالرمز التالي والهلوسة وكلفة الخطأ، رموز ونافذة سياق وضريبة العربية الرمزية وميزانية سياق، محولات وتضمينات وانتباه ذاتي وقناع سببي ومخزن قيم، تدريب مسبق ومواءمة SFT وRLHF وDPO ونفاق ورفض مفرط، عينة وحرارة وTop-p وبذرة وحد مخرج، هندسة مطالبات مواصفة وأمثلة قليلة ومحددات وقياس، ومخرجات منظمة بمخطط JSON واستدعاء أدوات بتحقق وتفويض وموافقة أثر.",
      descriptionEn:
        "Mental model of next-token prediction, hallucination, and error cost; tokens, context window, Arabic token tax, and context budgets; transformers, embeddings, self-attention, causal mask, and KV cache; pretraining and alignment with SFT, RLHF, DPO, sycophancy, and over-refusal; sampling, temperature, top-p, seed, and output limits; specification prompt engineering, few-shot examples, delimiters, and measurement; and structured output with JSON Schema and tool calling with validation, authorization, and impact approval.",
      lessonSlugs: generativeAiUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "البناء بالاسترجاع والوكلاء (Building with RAG & Agents): واجهات وتضمينات وRAG ووكلاء وضبط دقيق",
      titleEn:
        "Building with RAG & Agents: APIs, Embeddings, RAG, Agents & Fine-Tuning",
      descriptionAr:
        "واجهات نماذج وبث متدفق ومفاتيح خادمية وحدود معدل وتراجع أسي وقاطع دائرة، تضمينات وبحث دلالي عربي وتشابه جيبي وفهرس وصلاحية، RAG بتقطيع واستناد واستشهاد ورفض غياب وتشخيص مرحلي، RAG متقدم هجين BM25 وإعادة ترتيب متقاطعة وصياغة سؤال، وكلاء وتخطيط وحدود خطوات وموافقة بشرية، وكلاء متعددون بمشرف وحالة منظمة ومراجع نقدي، وضبط دقيق وLoRA ببيانات نظيفة ومحتجَب مقفل وحذر تسرب.",
      descriptionEn:
        "Model APIs, streaming, server-side keys, rate limits, exponential backoff, and circuit breakers; embeddings, Arabic semantic search, cosine similarity, indexing, and permission; RAG with chunking, grounding, citations, absence refusal, and stage diagnosis; advanced hybrid BM25 RAG, cross-encoder reranking, and query rewriting; agents, planning, step limits, and human approval; multi-agent orchestration with structured state and a critic; and fine-tuning and LoRA with clean data, locked held-out sets, and leakage caution.",
      lessonSlugs: generativeAiUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والأمان والختامي (Production, Safety & Capstone): تقييم وحواجز ووسائط وكلفة ونشر وحوكمة",
      titleEn:
        "Production, Safety & Capstone: Evaluation, Guardrails, Multimodal, Cost, Deployment & Governance",
      descriptionAr:
        "تقييم مجموعة ذهبية فئات لهجة وخطر وحكم نموذجي معاير وبوابة إطلاق، أمان وحواجز طبقات وحقن مطالبات مباشر وغير مباشر وتسرب بيانات وأقل امتياز، وسائط متعددة انتشار ورؤية وكلام عربي وحقوق وجه وصوت وإفصاح، كلفة وزمن وتوجيه نماذج وتخزين مؤقت بحداثة وصلاحية وبوابة عدم تدهور، نشر ونماذج مفتوحة وتكميم وذاكرة خدمة وترخيص وكلفة كلية، ذكاء مسؤول وحوكمة وانحياز وعدالة لهجات وحقوق واعتراض، ومشروع ختامي منتج عربي إنتاجي بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Golden-set evaluation by dialect and risk category, calibrated LLM-as-judge, and release gates; layered safety guardrails, direct and indirect prompt injection, data leakage, and least privilege; multimodal diffusion, vision, Arabic speech, face and voice rights, and disclosure; cost, latency, model routing, freshness-and-permission caching, and no-degradation gates; deployment, open models, quantization, serving memory, licensing, and total cost; responsible AI governance, bias, dialect fairness, rights, and appeal; and a production Arabic capstone product with a 100-point rubric and certificate.",
      lessonSlugs: generativeAiUnit3Lessons.map((l) => l.slug),
    },
  ],
  "natural-language-processing": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "النص يصبح أرقامًا (Text Becomes Numbers): لغة وإعداد وتنظيف وتقطيع وعدّ ومتجهات",
      titleEn:
        "Text Becomes Numbers: Language, Setup, Cleaning, Tokenization, Counting & Vectors",
      descriptionAr:
        "من الصفر تمامًا وبكلمات بسيطة: ما اللغة وما النص ولماذا يرى الحاسوب رموزًا، إعداد Python والمحرر والطرفية والبيئة الافتراضية بلطف وأول ملف يعمل، أول معالجة نص بمتغيرات وأدوات نص وحلقات ودوال، تنظيف وتطبيع بهمزات وتشكيل وتطويل وترقيم بأنماط regex، تقطيع كلمات وجمل ولواصق عربية وأجزاء كلمات، عدّ تكرار وكلمات وقف ومفردات مرقمة، وحقيبة كلمات وتمثيل أحادي ومصفوفة نصوص وقصور ضياع الترتيب، بمحاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "From absolute zero in plain words: what language and text are and why computers see symbols, gentle Python, editor, terminal, and virtual environment setup with your first working file, first text processing with variables, string tools, loops, and functions, cleaning and normalization with hamza, diacritics, tatweel, and punctuation via regex patterns, tokenization of words, sentences, Arabic clitics, and subwords, frequency counting, stopwords, and numbered vocabulary, and bag of words, one-hot encoding, document matrix, and the order-loss limitation, with an interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: nlpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المعنى والنماذج (Meaning & Models): TF-IDF ونماذج لغة وتصنيف وتضمينات وانتباه ومحولات",
      titleEn:
        "Meaning & Models: TF-IDF, Language Models, Classification, Embeddings, Attention & Transformers",
      descriptionAr:
        "TF-IDF يبرز الكلمات المميزة وتشابه جيب التمام يبني بحثًا مرتبًا، أزواج كلمات ونماذج لغة إحصائية تتنبأ بالتالي باحتمال وحيرة، تصنيف نص موجّه ببيانات موسومة وتقسيم تدريب واختبار وبايز ساذج، تضمينات كلمات تجعل المعنى قربًا في فضاء وبحثًا دلاليًا بالمرادفات، شبكات عصبية وخلية وأوزان وتدريب وذاكرة متكررة تنسى البدايات، آلية انتباه باستعلام ومفتاح وقيمة وانتباه ذاتي متعدد الرؤوس، ومحولات مشفر BERT ومفكك GPT وتدريب مسبق وضبط دقيق، بمحاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "TF-IDF highlights distinctive words and cosine similarity builds ranked search; word pairs and statistical language models predict the next word with probability and perplexity; supervised text classification with labeled data, train/test splitting, and Naive Bayes; word embeddings make meaning closeness in space and semantic search by synonyms; neural networks, neurons, weights, training, and recurrent memory forgetting beginnings; the attention mechanism with query, key, value, and multi-head self-attention; and BERT encoder and GPT decoder transformers with pretraining and fine-tuning, with an interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: nlpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التطبيقات والتقييم والأخلاقيات (Applications, Evaluation & Ethics): نماذج جاهزة ومهام وقياس وإنتاج وختامي",
      titleEn:
        "Applications, Evaluation & Ethics: Ready Models, Tasks, Measurement, Production & Capstone",
      descriptionAr:
        "نماذج جاهزة وخط أنابيب Hugging Face واختيار ببطاقة وترخيص ودرجة ثقة، مهام مشاعر بنفي ومكثفات وكيانات مسماة ووسم نحوي بقواعد ونماذج، ترجمة سياقية وتلخيص استخراجي وتوليدي وإجابة أسئلة وبحث معزز بالتوليد RAG بإسناد، تقييم بمصفوفة ارتباك ودقة وضبط واستدعاء وF1 وخط أساس وتسرب، تحيز وفحص منفصل لكل لهجة وخصوصية وإخفاء هوية وسلامة وإشراف بشري، نظام إنتاج بخط معالجة وسجل وعتبة مراجعة وزمن وكلفة ومراقبة انحراف ونشر تدريجي وتراجع، ومشروع ختامي مساعد فرز رسائل دعم عربي وإنجليزي بروبرك 100 نقطة وشهادة، بمحاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Ready models and the Hugging Face pipeline, choosing by card, license, and confidence score; sentiment with negation and intensifiers, named entities, and part-of-speech tagging with rules and models; contextual translation, extractive and abstractive summarization, question answering, and retrieval-augmented generation (RAG) with citation; evaluation with confusion matrix, accuracy, precision, recall, F1, baselines, and leakage; bias with separate per-dialect auditing, privacy, anonymization, safety, and human oversight; a production system with pipeline, log, review threshold, latency, cost, drift monitoring, gradual deployment, and rollback; and a capstone Arabic and English support inbox triage assistant with a 100-point rubric and certificate, with an interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: nlpUnit3Lessons.map((l) => l.slug),
    },
  ],
  "computer-vision": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات الصورة والرؤية الكلاسيكية (Image Foundations & Classical Vision): بكسل وألوان وحواف ومعالم وكاميرا وبيانات",
      titleEn:
        "Image Foundations & Classical Vision: Pixels, Color, Edges, Features, Camera & Data",
      descriptionAr:
        "نموذج ذهني وخط معالجة ومهام رؤية، تمثيل صورة وفضاءات BGR وRGB وHSV وLAB، ترشيح والتفاف وحواف سوبل وكاني، عتبة أوتسو وتكيفية ومورفولوجيا وحدود، معالم ORB وSIFT ومطابقة RANSAC وهوموغرافي، هندسة كاميرا ومعايرة شطرنج وتشوه، وبيانات ووسم وتقسيم بلا تسرب ومقاييس IoU وF1.",
      descriptionEn:
        "Mental model, pipeline, and vision tasks; image representation and BGR/RGB/HSV/LAB spaces; filtering, convolution, Sobel and Canny edges; Otsu and adaptive thresholding, morphology and contours; ORB/SIFT features, RANSAC matching and homography; camera geometry, chessboard calibration and distortion; and data, labeling, leak-free splits, IoU and F1 metrics.",
      lessonSlugs: computerVisionUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التعلم العميق البصري (Deep Learning Vision): CNN ونقل تعلم وكشف وتقسيم ووضعية وفيديو",
      titleEn:
        "Deep Learning Vision: CNNs, Transfer Learning, Detection, Segmentation, Pose & Video",
      descriptionAr:
        "معمارية CNN والتفاف وتجميع وحقل استقبال، تدريب وزيادة بيانات ونقل تعلم وتشخيص منحنيات، معماريات ResNet وEfficientNet وViT، كشف YOLO وFaster R-CNN ومراسٍ وNMS وmAP، تقسيم U-Net وMask R-CNN وDice، نقاط وضعية وOCR عربي ببوابات ثقة، وفيديو وتتبع وتدفق بصري وميزانية زمن حقيقي.",
      descriptionEn:
        "CNN architecture, convolution, pooling, and receptive field; training, augmentation, transfer learning, and curve diagnosis; ResNet, EfficientNet, and ViT architectures; YOLO and Faster R-CNN detection with anchors, NMS, and mAP; U-Net and Mask R-CNN segmentation with Dice; pose keypoints and Arabic OCR with confidence gates; and video, tracking, optical flow, and real-time budgets.",
      lessonSlugs: computerVisionUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "متقدم وإنتاج وختامي (Advanced, Production & Capstone): عمق ونماذج أساسية ونشر ومراقبة وأخلاقيات",
      titleEn:
        "Advanced, Production & Capstone: Depth, Foundation Models, Deployment, Monitoring & Ethics",
      descriptionAr:
        "عمق ستيريو وسحابة نقاط وLiDAR وعمق أحادي، نماذج أساسية CLIP وSAM ورؤية-لغة صفر-لقطة، توليد انتشار وبيانات اصطناعية بقياس حقيقي، تحسين ونشر حافة ONNX وتكميم INT8، تشغيل ومراقبة انحراف وتعلم نشط وتراجع، أخلاقيات وتحيز شرائح ومتانة خصومة وخصوصية، ومشروع ختامي نظام بصري إنتاجي بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Stereo depth, point clouds, LiDAR, and monocular depth; CLIP, SAM, and vision-language foundation models zero-shot; diffusion generation and synthetic data measured on real tests; ONNX edge optimization and INT8 quantization; MLOps drift monitoring, active learning, and rollback; ethics, slice bias, adversarial robustness, and privacy; and a production vision capstone with a 100-point rubric and certificate.",
      lessonSlugs: computerVisionUnit3Lessons.map((l) => l.slug),
    },
  ],
  mlops: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس وأول نموذج مخدوم (Foundations & First Served Model): نموذج ونشر وأدوات وبيانات وتدريب وتتبع",
      titleEn:
        "Foundations & First Served Model: Model, Deployment, Tools, Data, Training & Tracking",
      descriptionAr:
        "ما النموذج والنشر وMLOps بلغة بسيطة من الصفر، أدوات Python وGit وDocker وبيئات معزولة مثبتة، أول نموذج انحدار لوجستي مخدوم بـFastAPI، عقود بيانات وتحقق وتسرب وانحراف تدريب وخدمة، إصدار بيانات DVC وبصمات ومخزن ميزات وصحة لحظة الزمن، خطوط تدريب قابلة للإعادة ببذرة وتقسيم طبقي وأنبوب معالجة، وتتبع تجارب MLflow بمقارنة أدلة لا ذاكرة.",
      descriptionEn:
        "What a model, deployment, and MLOps are in plain words from zero; Python, Git, and Docker tools with pinned isolated environments; a first logistic-regression model served with FastAPI; data contracts, validation, leakage, and training-serving skew; DVC data versioning, hashes, feature stores, and point-in-time correctness; repeatable training pipelines with seeds, stratified splits, and preprocessing pipelines; and MLflow experiment tracking comparing by evidence, not memory.",
      lessonSlugs: mlopsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "السجل والخدمة والنشر الآمن (Registry, Serving & Safe Deployment): ترقية وحاويات وتوسع وCI/CD/CT وكناري",
      titleEn:
        "Registry, Serving & Safe Deployment: Promotion, Containers, Scaling, CI/CD/CT & Canary",
      descriptionAr:
        "سجل نماذج بإصدارات ثابتة وألقاب مرشح وإنتاج وترقية محكومة وعودة مجربة، تغليف حاويات Docker بصورة مثبتة بلا أسرار، أنماط خدمة فورية ودفعية ومتدفقة بزمن مئويات وبدائل احتياطية، توسع Kubernetes بنسخ وفحوص جاهزية وتوسع تلقائي محدود، CI/CD/CT ببوابات جودة وهامش تفوق، اختبار بيانات وسلوك ثبات واتجاه وشرائح وعدالة، ونشر ظل وكناري واختبار أ/ب بأثر عمل.",
      descriptionEn:
        "A model registry with immutable versions, candidate and production aliases, governed promotion, and tested rollback; Docker container packaging with pinned images and no secrets; online, batch, and streaming serving patterns with percentile latency and fallbacks; Kubernetes scaling with replicas, readiness probes, and bounded autoscaling; CI/CD/CT with quality gates and superiority margins; data, invariance, directional, slice, and fairness testing; and shadow, canary, and A/B deployment measuring business impact.",
      lessonSlugs: mlopsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "المراقبة والحوكمة والإنتاج (Monitoring, Governance & Production): انحراف وأمن وعدالة وموثوقية وختامي",
      titleEn:
        "Monitoring, Governance & Production: Drift, Security, Fairness, Reliability & Capstone",
      descriptionAr:
        "مراقبة طبقات خدمة وبيانات ونموذج وعمل بسجلات تنبؤ آمنة وتسميات متأخرة وتنبيهات قابلة للتصرف، انحراف بيانات ومفهوم وحلقات تغذية راجعة، إعادة تدريب بمحفزات ونوافذ ومقارنة بطل بهامش وجدولة مقفلة، أمن مدخلات عدائية وتسميم واستخراج وخصوصية وسلسلة إمداد، حوكمة وبطاقات نماذج وعدالة بشرائح وطعن بشري، تكلفة وSLO وميزانية أخطاء ودليل حوادث ومراجعة بلا لوم، ومشروع ختامي نظام إنتاجي كامل بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Service, data, model, and business layer monitoring with safe prediction logs, delayed labels, and actionable alerts; data and concept drift and feedback loops; retraining with triggers, windows, margin-based champion comparison, and locked scheduling; adversarial input, poisoning, extraction, privacy, and supply-chain security; governance, model cards, slice fairness, and human appeal; cost, SLOs, error budgets, incident runbooks, and blameless reviews; and a complete production-system capstone with a 100-point rubric and certificate.",
      lessonSlugs: mlopsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "cloud-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والنماذج (Foundations & Models): خصائص وخدمات ومناطق وحوسبة وتخزين وشبكات",
      titleEn:
        "Foundations & Models: Characteristics, Services, Regions, Compute, Storage & Networking",
      descriptionAr:
        "ما الحوسبة السحابية وخصائص NIST الخمس ومرونة وCapEx وOpEx، نماذج خدمة IaaS وPaaS وSaaS وFaaS ومسؤولياتها وارتباط مزود، نماذج نشر عام وخاص وهجين ومتعدد ومناطق ومناطق توفر وحافة وسيادة بيانات، محاكاة افتراضية وآلات وحاويات ووظائف وضبط حجم وصور، تخزين كائنات وكتل وملفات ومتانة وطبقات ودورة حياة وحماية، وشبكات VPC وعناوين CIDR وشبكات عامة وخاصة ومجموعات أمان وبوابات وموازنات وDNS.",
      descriptionEn:
        "What cloud computing is, the five NIST characteristics, elasticity, CapEx and OpEx; IaaS, PaaS, SaaS, and FaaS service models with responsibilities and vendor lock-in; public, private, hybrid, and multi-cloud deployment with regions, availability zones, edge, and data residency; virtualization, VMs, containers, functions, right-sizing, and images; object, block, and file storage with durability, tiers, lifecycle, and protection; and VPC networking with CIDR addressing, public/private subnets, security groups, gateways, load balancers, and DNS.",
      lessonSlugs: cloudUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "البناء والتشغيل (Building & Operating): هوية وقواعد وتوسع وأحداث وDevOps ومراقبة",
      titleEn:
        "Building & Operating: Identity, Databases, Scaling, Events, DevOps & Observability",
      descriptionAr:
        "هوية IAM ومستخدمون ومجموعات وأدوار وسياسات أقل امتياز وMFA وSSO وحسابات منفصلة، قواعد مدارة علائقية ووثائقية ومفتاح-قيمة وذاكرة مؤقتة وإبطال واتصالات، توسع عمودي وأفقي وتلقائي وعديم حالة وأهداف SLO وميزانية خطأ واختبار حمل، بلا خادم وأحداث وقوائم وDLQ وعدم تكرار وبوابات API، DevOps وCI/CD وبنية ككود وبيئات وكاناري، ومراقبة سجلات ومقاييس وتتبع وتنبيهات واستجابة حوادث ومراجعة بلا لوم.",
      descriptionEn:
        "IAM identity with users, groups, roles, least-privilege policies, MFA, SSO, and separate accounts; managed relational, document, and key-value databases with cache, invalidation, and connections; vertical, horizontal, and auto scaling with statelessness, SLOs, error budgets, and load testing; serverless events, queues, DLQ, idempotency, and API gateways; DevOps, CI/CD, infrastructure as code, environments, and canary; and observability with logs, metrics, traces, alerts, incident response, and blameless review.",
      lessonSlugs: cloudUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الأمن والكلفة والختامي (Security, Cost & Capstone): مسؤولية مشتركة وFinOps وتعافٍ ومعمارية ومختبر ومشروع",
      titleEn:
        "Security, Cost & Capstone: Shared Responsibility, FinOps, Recovery, Architecture, Lab & Project",
      descriptionAr:
        "أمن سحابة ومسؤولية مشتركة وتشفير KMS وأسرار وفحص وضعية ونسخ ضد فدية، إدارة كلفة وتسعير عند طلب وحجز وSpot وميزانيات ووسوم وFinOps وكلفة وحدة، نسخ وتعافٍ RTO وRPO واستراتيجيات و3-2-1 وهجرة 6R وقطع وتراجع، معمارية جيدة ست ركائز ومقابلات مزودين وقرارات ADR، مختبر عملي آمن بميزانية وفحوص قبول وحذف كامل، ومشروع ختامي معمارية متجر إنتاجية بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Cloud security and shared responsibility with KMS encryption, secrets, posture scanning, and anti-ransomware backups; cost management and pricing across on-demand, commitments, and Spot with budgets, tags, FinOps, and unit cost; backup and disaster recovery with RTO/RPO, strategies, 3-2-1, 6R migration, cutover, and rollback; well-architected six pillars, provider counterparts, and ADR decisions; a safe hands-on lab with budget, acceptance checks, and full cleanup; and a capstone production store architecture with a 100-point rubric and certificate.",
      lessonSlugs: cloudUnit3Lessons.map((l) => l.slug),
    },
  ],
  aws: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والهوية والحوسبة: نموذج سحابة وحساب وIAM وEC2 وتوسع (Foundations, Identity & Compute)",
      titleEn:
        "Foundations, Identity & Compute: Cloud Model, Account, IAM, EC2 & Scaling",
      descriptionAr:
        "نموذج حوسبة سحابية ومسؤولية مشتركة وبنية عالمية بمناطق ومناطق توافر وحواف، حساب ومنظمات ووحدات تنظيم وسياسات SCP وحواجز فوترة، هوية IAM بمستخدمين ومجموعات وأدوار وسياسات أقل صلاحية ومتقدمة باتحاد OIDC وحدود صلاحيات وتدقيق، حوسبة EC2 بأنواع وصور AMI وبيانات مستخدم وSSM، وموازنة حمل ALB وNLB وفحوص صحة ومجموعات توسع تلقائي عبر منطقتي توافر.",
      descriptionEn:
        "Cloud model, shared responsibility, and global infrastructure with Regions, AZs, and Edge Locations; account, Organizations, OUs, SCPs, and billing guardrails; IAM users, groups, roles, and least-privilege policies plus advanced OIDC federation, permissions boundaries, and audit; EC2 instance types, AMIs, user data, and SSM; and ALB/NLB load balancing, health checks, and Auto Scaling Groups across two AZs.",
      lessonSlugs: awsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التخزين والشبكات والبيانات: S3 وEBS وVPC وCloudFront وقواعد علائقية (Storage, Networking & Data)",
      titleEn:
        "Storage, Networking & Data: S3, EBS, VPC, CloudFront & Relational Databases",
      descriptionAr:
        "تخزين كائنات S3 بفئات وإصدارات وسياسات وروابط موقعة ودورة حياة، أقراص EBS ولقطات وملفات EFS ونسخ 3-2-1، شبكة VPC بعناوين وشبكات عامة وخاصة وتوجيه وNAT وطبقات أمن واتصال متقدم بنقاط نهاية وبوابة عبور وVPN وDirect Connect، DNS وتوزيع محتوى Route 53 وCloudFront وشهادات ACM وحماية WAF، وقواعد RDS وAurora بتوافر متعدد ونسخ قراءة واسترداد نقطة زمنية وذاكرة ElastiCache.",
      descriptionEn:
        "S3 object storage with classes, versioning, policies, presigned URLs, and lifecycle; EBS volumes/snapshots, EFS files, and 3-2-1 backup; VPC addressing, public/private subnets, routing, NAT, security tiers, and advanced connectivity with endpoints, Transit Gateway, VPN, and Direct Connect; Route 53 DNS, CloudFront delivery, ACM certificates, and WAF; and RDS/Aurora with Multi-AZ, read replicas, point-in-time recovery, and ElastiCache.",
      lessonSlugs: awsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "تطبيقات حديثة: DynamoDB وبلا خوادم ورسائل وحاويات وبنية ككود ونشر (Modern Applications)",
      titleEn:
        "Modern Applications: DynamoDB, Serverless, Messaging, Containers, IaC & Deployment",
      descriptionAr:
        "قاعدة NoSQL بـDynamoDB بمفاتيح تقسيم وفرز وتصميم أنماط وصول وفهارس GSI وتيارات وTTL، بلا خوادم Lambda وبوابة API بمصادقة وحدود وبداية باردة، رسائل وأحداث SQS وSNS وEventBridge وStep Functions بفك اقتران وطوابير ميتة وملحمة، حاويات ECS وEKS وFargate وسجل ECR بفحص ثغرات، بنية ككود CloudFormation وCDK وSSM بمجموعات تغيير وانحراف، وتكامل ونشر مستمران بكناري وأزرق/أخضر وتراجع تلقائي وأعلام ميزات واتحاد OIDC.",
      descriptionEn:
        "DynamoDB NoSQL with partition/sort keys, access-pattern design, GSIs, streams, and TTL; serverless Lambda and API Gateway with auth, limits, and cold starts; SQS/SNS/EventBridge/Step Functions messaging with decoupling, dead-letter queues, and sagas; ECS/EKS/Fargate containers and ECR scanning; infrastructure as code with CloudFormation/CDK/SSM, change sets, and drift; and CI/CD with canary, blue/green, automatic rollback, feature flags, and OIDC federation.",
      lessonSlugs: awsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "الأمن والعمليات والختامي: KMS ومراقبة وموثوقية وكلفة ومعمارية جيدة ومشروع إنتاجي (Security, Operations & Capstone)",
      titleEn:
        "Security, Operations & Capstone: KMS, Observability, Reliability, Cost, Well-Architected & Production Project",
      descriptionAr:
        "خدمات أمن بتشفير KMS مغلف وأسرار مدورة وWAF وShield وكشف GuardDuty ومركز Security Hub، مراقبة CloudWatch وتدقيق CloudTrail وتتبع X-Ray وامتثال Config وأهداف SLO، موثوقية ونسخ معزول واسترداد كوارث بأهداف RTO وRPO واستراتيجيات وتمارين فشل، تسعير وتحسين كلفة بخطط ادخار وSpot وخامل ووسوم واقتصاديات وحدة، إطار معمارية جيدة بركائز ست ومراجعة مخاطر، ومشروع ختامي تطبيق ويب إنتاجي بروبريك 100 نقطة وتمرين فشل واسترداد وعرض حي.",
      descriptionEn:
        "Security services with KMS envelope encryption, rotating secrets, WAF/Shield, GuardDuty detection, and Security Hub; CloudWatch observability, CloudTrail audit, X-Ray tracing, Config compliance, and SLOs; reliability, isolated backup, and disaster recovery with RTO/RPO strategies and failure drills; pricing and cost optimization with Savings Plans, Spot, idle removal, tags, and unit economics; the Well-Architected Framework across six pillars with risk review; and a production web-app capstone with a 100-point rubric, failure/recovery drill, and live demo.",
      lessonSlugs: awsUnit4Lessons.map((l) => l.slug),
    },
  ],
  azure: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والهوية والحوكمة والحوسبة: نموذج سحابة واشتراكات وEntra ID وPolicy وآلات وتوسع (Foundations, Identity, Governance & Compute)",
      titleEn:
        "Foundations, Identity, Governance & Compute: Cloud Model, Subscriptions, Entra ID, Policy, VMs & Scaling",
      descriptionAr:
        "نموذج حوسبة سحابية ومسؤولية مشتركة وبنية عالمية بمناطق ومناطق توافر وأزواج مناطق، مستأجر واشتراكات ومجموعات إدارة وموارد وARM ووسوم وأقفال، هوية Entra ID وRBAC بأقل صلاحية وهويات مُدارة ووصول مشروط وPIM، حوكمة Azure Policy وامتثال وميزانيات كلفة ومستشار، آلات افتراضية ومجموعات مقياس وتوسع تلقائي وباستيون، وموازنة حمل طبقة رابعة وسابعة وبوابة تطبيقات وFront Door وفحوص صحة وWAF.",
      descriptionEn:
        "Cloud model, shared responsibility, and global infrastructure with Regions, Availability Zones, and Region Pairs; tenant, subscriptions, management groups, resource groups, ARM, tags, and locks; Entra ID, least-privilege RBAC, managed identities, Conditional Access, and PIM; Azure Policy governance, compliance, cost budgets, and Advisor; virtual machines, scale sets, autoscale, and Bastion; and layer-4 and layer-7 load balancing, Application Gateway, Front Door, health probes, and WAF.",
      lessonSlugs: azureUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التخزين والشبكات والبيانات: Blob ونسخ احتياطي وVNet واتصال خاص وDNS وقواعد بيانات (Storage, Networking & Data)",
      titleEn:
        "Storage, Networking & Data: Blob, Backup, VNet, Private Connectivity, DNS & Databases",
      descriptionAr:
        "حسابات تخزين وBlob وFiles بفئات وصول وتكرار وSAS ودورة حياة وإصدارات، أقراص مُدارة ولقطات ونسخ احتياطي وخزائن استرداد وRTO وRPO وحماية فدية، شبكات افتراضية وشبكات فرعية وNSG وتناظر ومحور ومتحدثين، اتصال هجين VPN وExpressRoute ونقاط نهاية خاصة وجدار ناري وباستيون، DNS عام وخاص وFront Door وCDN وشهادات TLS، وقواعد Azure SQL وCosmos DB وذاكرة Redis بهوية مُدارة وشبكة خاصة.",
      descriptionEn:
        "Storage accounts, Blob and Files with access tiers, redundancy, SAS, lifecycle, and versioning; managed disks, snapshots, backup, recovery vaults, RTO and RPO, and ransomware protection; virtual networks, subnets, NSGs, peering, and hub-and-spoke; hybrid VPN and ExpressRoute, private endpoints, firewall, and Bastion; public and private DNS, Front Door, CDN, and TLS certificates; and Azure SQL, Cosmos DB, and Redis with managed identity and private networking.",
      lessonSlugs: azureUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "تطبيقات حديثة: App Service وبلا خوادم ورسائل وحاويات وبنية ككود ونشر (Modern Applications)",
      titleEn:
        "Modern Applications: App Service, Serverless, Messaging, Containers, IaC & Deployment",
      descriptionAr:
        "خدمة تطبيقات بخطط وفتحات نشر وتوسع وStatic Web Apps بمعاينة طلبات سحب، دوال Azure وLogic Apps وEvent Grid ودوال دائمة وعدم تكرار، رسائل Service Bus بقوائم وموضوعات وجلسات وطابور ميت وتدفق Event Hubs وملحمة وصندوق صادر، حاويات ACR وAKS وContainer Apps بتوسع KEDA وأمن صور، بنية ككود Bicep وTerraform وWhat-If وحالة بعيدة وانحراف، وتكامل ونشر مستمران بـOIDC وكناري وأزرق أخضر وأعلام ميزات وسلسلة إمداد موقعة.",
      descriptionEn:
        "App Service plans, deployment slots, scaling, and Static Web Apps with pull-request previews; Azure Functions, Logic Apps, Event Grid, Durable Functions, and idempotency; Service Bus queues, topics, sessions, and dead letter, Event Hubs streaming, saga, and outbox; ACR, AKS, and Container Apps with KEDA scaling and image security; infrastructure as code with Bicep, Terraform, What-If, remote state, and drift; and CI/CD with OIDC, canary, blue-green, feature flags, and signed supply chain.",
      lessonSlugs: azureUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "الأمن والعمليات والختامي: Key Vault ومراقبة وموثوقية وكلفة ومعمارية جيدة ومشروع إنتاجي (Security, Operations & Capstone)",
      titleEn:
        "Security, Operations & Capstone: Key Vault, Observability, Reliability, Cost, Well-Architected & Production Project",
      descriptionAr:
        "خزنة مفاتيح بأسرار وشهادات وتدوير وتشفير CMK وDefender for Cloud وSentinel بكشف واستجابة وبلاي بوك، مراقبة Monitor وLog Analytics بـKQL وApplication Insights وتنبيهات وSLO وميزانية خطأ، موثوقية SLA مركب ومناطق توافر واسترداد كوارث بRTO وRPO وتمارين فشل ونسخ معزول، تسعير وحجوزات وSpot وحق حجم وFinOps واقتصاديات وحدة، إطار معمارية جيدة واعتماد سحابة ومنطقة هبوط ومراجعة مخاطر، ومشروع ختامي تطبيق ويب إنتاجي بروبرك 100 نقطة وتمرين فشل وعرض حي.",
      descriptionEn:
        "Key Vault secrets, certificates, rotation, and CMK encryption, Defender for Cloud, and Sentinel detection, response, and playbooks; Monitor, Log Analytics with KQL, Application Insights, alerts, SLOs, and error budgets; composite SLA reliability, Availability Zones, disaster recovery with RTO and RPO, failure drills, and isolated backup; pricing, reservations, Spot, right-sizing, FinOps, and unit economics; Well-Architected and Cloud Adoption Frameworks, landing zones, and risk review; and a production web-app capstone with a 100-point rubric, failure drill, and live demo.",
      lessonSlugs: azureUnit4Lessons.map((l) => l.slug),
    },
  ],
  docker: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "من الصفر إلى أول خدمات (From Zero to First Services): تطبيق وخادم وحاوية وتثبيت ومنافذ وصور وتشخيص",
      titleEn:
        "From Zero to First Services: App, Server, Container, Install, Ports, Images & Troubleshooting",
      descriptionAr:
        "ما التطبيق والخادم والعميل والحاوية والصورة بلغة بسيطة ومشكلة يعمل على جهازي، تثبيت Docker والتحقق من العميل والمحرك، أول حاوية وNginx ومنفذ منشور، دورة حياة وسجلات ودخول ورموز خروج، صور ووسوم وطبقات وبصمات، خدمات PostgreSQL وRedis بمتغيرات بيئة وأسرار وربط محلي، وتشخيص منهجي وتنظيف آمن ومشروع ثلاث خدمات.",
      descriptionEn:
        "What application, server, client, container, and image mean in plain words and the works-on-my-machine problem; installing Docker and verifying client/engine; first container, Nginx, and published ports; lifecycle, logs, exec, and exit codes; images, tags, layers, and digests; PostgreSQL/Redis services with environment variables, secrets, and local binding; systematic troubleshooting, safe cleanup, and a three-service project.",
      lessonSlugs: dockerUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "ابنِ وشغّل مكدسك (Build & Run Your Stack): Dockerfile وذاكرة وحجوم وشبكات وCompose صحي",
      titleEn:
        "Build & Run Your Stack: Dockerfile, Cache, Volumes, Networks & Healthy Compose",
      descriptionAr:
        "أول Dockerfile لبناء تطبيقك، تعليمات RUN وENV وARG وEXPOSE وENTRYPOINT وترتيب ذاكرة بناء و.dockerignore، بناء متعدد المراحل صغير غير جذري، حجوم مسماة وربط مجلدات ونسخ احتياطي مجرب، شبكات أسماء DNS وفخ localhost ونشر منافذ أدنى، وCompose بمكدس تطبيق وقاعدة وذاكرة بفحص صحة وتجاوز تطوير.",
      descriptionEn:
        "First Dockerfile building your app; RUN, ENV, ARG, EXPOSE, ENTRYPOINT instructions, build-cache ordering, and .dockerignore; small non-root multi-stage builds; named volumes, bind mounts, and tested backup; name-DNS networks, localhost trap, and minimal port publishing; and Compose app/database/cache stack with healthchecks and dev override.",
      lessonSlugs: dockerUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "إنتاج آمن منشور (Secure Published Production): مستودع وأمن وموارد وCI وتشخيص وتنسيق وختامي",
      titleEn:
        "Secure Published Production: Registry, Security, Resources, CI, Debugging, Orchestration & Capstone",
      descriptionAr:
        "مستودع صور وإصدارات دلالية وخصوصية وتراجع، أمن أقل امتياز وقدرات مسقطة وفحص ثغرات وتحديث أساس، صحة وحدود موارد وسجلات مدوّرة وإيقاف رشيق، Buildx متعدد معماريات وذاكرة بعيدة وCI منضبط، تشخيص إنتاج برموز خروج وأحداث وشبكة وذاكرة، قرار Compose أم Kubernetes وقائمة إطلاق، ومشروع ختامي متجر كامل بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Image registry, semantic versions, privacy, and rollback; least-privilege security, dropped capabilities, vulnerability scanning, and base updates; health, resource limits, rotated logs, and graceful shutdown; multi-architecture Buildx, remote cache, and disciplined CI; production debugging by exit codes, events, network, and memory; Compose-versus-Kubernetes decision and launch checklist; and a complete store capstone with 100-point rubric and certificate.",
      lessonSlugs: dockerUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ci-cd": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات التكامل المستمر (CI Foundations): نموذج ذهني وجذع وخط ككود واختبار وآثار وبوابات جودة",
      titleEn:
        "CI Foundations: Mental Model, Trunk, Pipeline as Code, Testing, Artifacts & Quality Gates",
      descriptionAr:
        "نموذج CI/CD الذهني ومقاييس DORA وأثر واحد مرقّى، تطوير على الجذع وفروع قصيرة وأعلام ميزات وطابور دمج، خط أنابيب ككود بـGitHub Actions حدث ووظائف وخطوات وسياقات آمنة، بناء حتمي وهرم اختبار وتقسيم ومتذبذب، آثار وذاكرة مؤقتة بمفتاح قفل وتبعيات محدثة صغيرًا، وبوابات جودة أسلوب وأنواع وSAST وSCA وأسرار وتغطية واعية.",
      descriptionEn:
        "The CI/CD mental model, DORA metrics, and one promoted artifact; trunk-based development, short branches, feature flags, and merge queues; pipeline as code with GitHub Actions events, jobs, steps, and safe contexts; deterministic builds, test pyramid, sharding, and flaky tests; artifacts, lockfile-keyed cache, and small dependency updates; and quality gates with lint, types, SAST, SCA, secrets, and conscious coverage.",
      lessonSlugs: cicdUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التسليم والنشر (Delivery & Deployment): إصدارات وحاويات وبيئات وهوية واستراتيجيات وترحيلات وGitOps",
      titleEn:
        "Delivery & Deployment: Releases, Containers, Environments, Identity, Strategies, Migrations & GitOps",
      descriptionAr:
        "إصدارات دلالية والتزامات اتفاقية وسجل تغييرات وسلسلة هوية، صور حاويات متعددة المراحل ووسم ومسح وسجل، بيئات محمية وأسرار نطاق ضيق وهوية OIDC قصيرة العمر وأقل امتياز، استراتيجيات نشر متدحرج وأزرق-أخضر وكناري وظل وتوافق نسختين، ترحيلات قاعدة بيانات توسعة-انكماش بلا توقف ونسخ مجرّب، وGitOps حالة مرغوبة في Git وتسوية مستمرة وانحراف وتراجع بالتزام.",
      descriptionEn:
        "Semantic versioning, conventional commits, changelog, and identity chain; multi-stage container images, tagging, scanning, and registry; protected environments, narrow-scope secrets, short-lived OIDC identity, and least privilege; rolling, blue-green, canary, and shadow strategies with two-version compatibility; zero-downtime expand-contract database migrations with tested backup; and GitOps desired state in Git with continuous reconciliation, drift, and commit rollback.",
      lessonSlugs: cicdUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "إنتاج وأمان وختامي (Production, Security & Capstone): مراقبة وسلسلة إمداد ومستودع أحادي ومشغّلات وتشخيص",
      titleEn:
        "Production, Security & Capstone: Observability, Supply Chain, Monorepo, Runners & Diagnosis",
      descriptionAr:
        "مراقبة نشر وفحوص حيوية وجاهزية ودخان ومقاييس موسومة بإصدار وتراجع آلي وتنبيهات قابلة تنفيذ، أمن سلسلة إمداد تثبيت ببصمة وSBOM وتوقيع ومصدر بناء وSLSA وتحقق رافض، مستودع أحادي كشف متأثر ومصفوفات وسير عمل قابل لإعادة استخدام، مشغّلات ذاتية مؤقتة معزولة وتوسع وأمان شوكات، تشخيص خط وتصنيف فشل ومسار حرج وDORA ربعية، ومشروع ختامي خط إنتاج كامل بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Deployment observability with liveness, readiness, smoke, version-tagged metrics, automatic rollback, and actionable alerts; supply-chain security with digest pinning, SBOM, signing, provenance, SLSA, and rejecting verification; monorepo affected detection, matrices, and reusable workflows; ephemeral isolated self-hosted runners, scaling, and fork security; pipeline diagnosis with failure classification, critical path, and quarterly DORA; and a complete production-pipeline capstone with a 100-point rubric and certificate.",
      lessonSlugs: cicdUnit3Lessons.map((l) => l.slug),
    },
  ],
  kubernetes: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس من الصفر (Foundations from Zero): حاويات وعنقود محلي ومعمارية وأول Pod ونشر وخدمات",
      titleEn:
        "Foundations from Zero: Containers, Local Cluster, Architecture, First Pod, Deployments & Services",
      descriptionAr:
        "حاوية وصورة وسجل ومنسّق بلغة بسيطة وحكم متى لا تحتاج Kubernetes، تثبيت عنقود kind محلي وkubectl وسياقات، معمارية مستوى تحكم وعقد عاملة وحلقة مصالحة، أول Pod بملف YAML سطرًا سطرًا ومخرجات حرفية، مساحات أسماء ووسوم ومحددات، نشر بثلاث نسخ وإصلاح ذاتي وتحديث تدريجي وتراجع، وخدمات بعنوان ثابت واكتشاف أسماء DNS ونقاط نهاية. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Container, image, registry, and orchestrator in plain language with judgment on when Kubernetes is not needed; local kind cluster, kubectl, and contexts; control-plane and worker-node architecture with the reconciliation loop; first Pod with line-by-line YAML and literal outputs; namespaces, labels, and selectors; three-replica deployment with self-healing, rolling updates, and rollback; and stable-address services with DNS discovery and endpoints. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: kubernetesUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الإعداد والتخزين والتسليم (Config, Storage & Delivery): أسرار وفحوص وبوابة ومهام وHelm وتشخيص",
      titleEn:
        "Config, Storage & Delivery: Secrets, Probes, Gateway, Jobs, Helm & Troubleshooting",
      descriptionAr:
        "إعدادات ConfigMap وأسرار Secret بلا كشف في Git وحقن متغيرات وملفات، فحوص جاهزية وحياة وطلبات وحدود موارد وOOMKilled، تخزين دائم PV وPVC وفئات وقاعدة StatefulSet بهوية ثابتة، بوابة Ingress بنطاقات ومسارات وTLS، مهام Job وCronJob ووكلاء DaemonSet، حزم Helm بقيم وإصدارات ومعاينة وتراجع، ومنهج استكشاف أخطاء مرتب بحالات Pending وImagePullBackOff وCrashLoopBackOff. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "ConfigMap configuration and Secret values without Git exposure, injected as variables and files; readiness and liveness probes with resource requests, limits, and OOMKilled; persistent PV/PVC storage with classes and an identity-stable database StatefulSet; Ingress gateway with hosts, paths, and TLS; Job, CronJob, and DaemonSet workloads; Helm charts with values, releases, preview, and rollback; and ordered troubleshooting for Pending, ImagePullBackOff, and CrashLoopBackOff. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: kubernetesUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): مراقبة وأمن وتوسع ونسخ وGitOps وجاهزية ومتجر كامل",
      titleEn:
        "Production & Capstone: Observability, Security, Scaling, Backup, GitOps, Readiness & Complete Store",
      descriptionAr:
        "مراقبة بمقاييس وسجلات وتتبع وتنبيهات أعراض زائر وSLO، أمن بصلاحيات RBAC أقل امتياز وجدران شبكة ونسخ مقيدة وصور مفحوصة، توسع أفقي HPA وجدولة انتشار ضد التجمع، ترقيات ونسخ ثلاثي الطبقات واستعادة مجربة بأهداف RTO وRPO، تسليم CI/CD وGitOps ببوابات ورصد انحراف، جاهزية إنتاج بقرار مُدار وتكلفة وقائمة تحقق، ومشروع ختامي منصة متجر كاملة بروبرك 100 نقطة وشهادة. محاكاة تفاعلية لكل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Observability with metrics, logs, traces, visitor-symptom alerts, and SLOs; security with least-privilege RBAC, network walls, restricted copies, and scanned images; horizontal HPA autoscaling and anti-affinity spread scheduling; upgrades, three-layer backup, and drilled restore with RTO/RPO objectives; CI/CD and GitOps delivery with gates and drift detection; production readiness with managed-cluster decision, cost, and checklist; and a complete store-platform capstone with a 100-point rubric and certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: kubernetesUnit3Lessons.map((l) => l.slug),
    },
  ],
  terraform: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات وHCL: عقلية تصريحية ومتغيرات وتعبيرات ورسم اعتماديات (Foundations & HCL)",
      titleEn:
        "Foundations & HCL: Declarative Mindset, Variables, Expressions & Dependency Graph",
      descriptionAr:
        "بنية تحتية ككود وعقلية تصريحية وانحراف وتقارب، تثبيت وأول مورد آمن وملف قفل، كتل HCL ووسائط وبيانات وصفية، متغيرات بأنواع وتحقق وحساسية ومخرجات ومحليات وأسبقية قيم، تعبيرات ودوال ومراجع وتعبيرات for ونجمة، وموارد ورسم اعتماديات وترتيب وتوازٍ واستبدال متسلسل.",
      descriptionEn:
        "Infrastructure as Code, declarative mindset, drift, and convergence; setup, first safe resource, and lock file; HCL blocks, arguments, and meta-arguments; typed validated sensitive variables, outputs, locals, and value precedence; expressions, functions, references, for expressions, and splat; and resources, dependency graph, order, parallelism, and cascading replacement.",
      lessonSlugs: terraformUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الحالة والوحدات: تكرار وخلفيات بعيدة ومزودات وإعادة هيكلة (State & Modules)",
      titleEn:
        "State & Modules: Repetition, Remote Backends, Providers & Refactoring",
      descriptionAr:
        "تكرار count وfor_each وكتل dynamic ونقل عناوين moved، حالة بعمق ومقارنة ثلاثية وجراحة آمنة واستيراد، خلفيات بعيدة مقفلة مشفرة وإقلاع وفصل بيئات وحسابات، وحدات بعقود وتركيب بلا تجريد زائد، مصادر بيانات ومزودات متعددة المناطق وافتراض أدوار، وإعادة هيكلة ودورة حياة وفحوص check بخطة صفرية.",
      descriptionEn:
        "Count, for_each, dynamic blocks, and moved addresses; state in depth, three-way comparison, safe surgery, and import; locked encrypted remote backends, bootstrap, and separate environments and accounts; modules with contracts and composition without over-abstraction; data sources, multi-region providers, and assume role; and refactoring, lifecycle, and check blocks with zero-plan methodology.",
      lessonSlugs: terraformUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي: اختبار وأمن وCI/CD ومعمارية وعمليات ومنصة كاملة (Production & Capstone)",
      titleEn:
        "Production & Capstone: Testing, Security, CI/CD, Architecture, Operations & Full Platform",
      descriptionAr:
        "اختبارات محاكاة وفحص أمني وسياسات بوابات قبل سحابة، هوية OIDC مؤقتة وأقل امتياز وأسرار بلا مفاتيح دائمة، خط CI/CD بخطة منشورة وترقية بيئات وكشف انحراف مجدول، معمارية حالات مقسمة ونصف قطر انفجار وكلفة ووسوم، عمليات وتشخيص تطبيق فاشل وترقية آمنة ودفاتر تشغيل، ومشروع ختامي منصة إنتاج كاملة بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Mock tests, security scanning, and policy gates before cloud; temporary OIDC identity, least privilege, and secrets with no permanent keys; CI/CD pipeline with published plans, environment promotion, and scheduled drift detection; partitioned-state architecture, blast radius, cost, and tagging; operations, failed-apply troubleshooting, safe upgrades, and runbooks; and a complete production-platform capstone with a 100-point rubric and certificate.",
      lessonSlugs: terraformUnit3Lessons.map((l) => l.slug),
    },
  ],
  observability: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والإشارات (Foundations & Signals): ملاحظة ومقاييس وسجلات وتتبع وOpenTelemetry وخط قياس",
      titleEn:
        "Foundations & Signals: Observability, Metrics, Logs, Traces, OpenTelemetry & Pipeline",
      descriptionAr:
        "ملاحظة مقابل مراقبة وإشارات ذهبية وRED وUSE من الصفر، مقاييس بأنواع ووسوم وعددية، سجلات منظمة وربط وخصوصية، تتبع موزع وامتدادات وسياق وشلال، OpenTelemetry بAPI وSDK ومجمّع وOTLP، قياس داخل الكود بأمثلة رابطة وأمتعة، ومعمارية خط قياس بضغط راجع وسقوط مدروس ومراقبة مراقب. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "Observability versus monitoring with golden signals, RED, and USE from zero; metric types, labels, and cardinality; structured correlated private logging; distributed tracing with spans, context, and waterfalls; OpenTelemetry API, SDK, Collector, and OTLP; in-code instrumentation with exemplars and baggage; and telemetry pipeline architecture with backpressure, deliberate dropping, and meta-monitoring. Interactive simulation in the first lesson and a 60% unit gate.",
      lessonSlugs: observabilityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الأدوات والتنبيه والسجلات (Tools, Alerting & Logs): Prometheus وPromQL وGrafana وAlertmanager وELK وLoki",
      titleEn:
        "Tools, Alerting & Logs: Prometheus, PromQL, Grafana, Alertmanager, ELK & Loki",
      descriptionAr:
        "Prometheus بسحب ومصدّرات واكتشاف خدمات وTSDB، PromQL محددات ومعدلات وتجميع ونسب أخطاء، PromQL متقدم بمدرّجات وp95 وقواعد تسجيل وتنبيه ومقارنات، Grafana بلوحات أسئلة ومتغيرات وعلامات نشر وتوفير ككود، Alertmanager بتوجيه وتجميع وتثبيط وكتم وتنبيهات أعراض، ELK وOpenSearch بفهرسة وتجزئات وILM، وLoki وLogQL بوسوم وتيارات ومقارنة نماذج سجلات. بوابة وحدة 60%.",
      descriptionEn:
        "Prometheus pulling, exporters, service discovery, and TSDB; PromQL selectors, rates, aggregation, and error ratios; advanced PromQL with histograms, p95, recording/alerting rules, and comparisons; Grafana question dashboards, variables, deploy annotations, and provisioning as code; Alertmanager routing, grouping, inhibition, silences, and symptom alerting; ELK/OpenSearch indexing, shards, and ILM; and Loki LogQL labels, streams, and log-model comparison. A 60% unit gate.",
      lessonSlugs: observabilityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): تتبع وSLO وكلفة وKubernetes وحوادث ومنظومة كاملة",
      titleEn:
        "Production & Capstone: Tracing, SLO, Cost, Kubernetes, Incidents & Complete System",
      descriptionAr:
        "Jaeger وTempo وTraceQL وتبعيات ومقاييس امتدادات، SLI وSLO وميزانية خطأ واحتراق متعدد النوافذ وسياسة إطلاق، كلفة واحتفاظ وعينات رأس وذيل وخفض تجميع وضبط عددية، ملاحظة Kubernetes بطبقات عقد وحاويات وكائنات ومستوى تحكم وeBPF، استكشاف أعطال بالبيانات بمنهج عرض ونطاق وفرضية وتخفيف وتحقق، تشغيل منظومة وأمن وخصوصية وفحص اصطناعي وبروفايلينغ، ومشروع ختامي منظومة ملاحظة كاملة بحادث محاكى وسلّم 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "Jaeger, Tempo, TraceQL, dependencies, and span metrics; SLI, SLO, error budget, multi-window burn, and release policy; cost, retention, head/tail sampling, downsampling, and cardinality control; Kubernetes observability across node, container, object, and control-plane layers plus eBPF; data-driven troubleshooting by symptom, scope, hypothesis, mitigation, and verification; platform operations, security, privacy, synthetic checks, and profiling; and a complete observability-system capstone with simulated incident, 100-point rubric, and certificate. A 60% unit gate.",
      lessonSlugs: observabilityUnit3Lessons.map((l) => l.slug),
    },
  ],
  ansible: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات: IaC وYAML والمخزون وplaybooks ووحدات وتشغيل آمن (Foundations)",
      titleEn:
        "Foundations: IaC, YAML, Inventory, Playbooks, Modules & Safe Runs",
      descriptionAr:
        "لماذا البنية التحتية ككود والانحراف وعدم التكرار المؤذي، تثبيت وأول ping بلا وكيل، YAML وansible.cfg، مخزون مضيفين ومجموعات وأنماط استهداف، أوامر فورية ووحدات command وshell وsetup، playbooks وbecome بأقل صلاحية، وحدات أساسية للملفات والحزم والخدمات والمستخدمين وسطور الإعداد، وتشغيل آمن بفحص وفرق ووسوم وتحديد. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "Why Infrastructure as Code, drift, and idempotency; install and first agentless ping; YAML and ansible.cfg; host and group inventory with targeting patterns; ad-hoc commands and command, shell, and setup modules; playbooks and least-privilege become; core modules for files, packages, services, users, and config lines; and safe runs with check, diff, tags, and limit. Interactive simulation in the first lesson and a 60% unit gate.",
      lessonSlugs: ansibleUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المتغيرات والأدوار: حقائق وحلقات وقوالب ومعالجات وGalaxy (Variables & Roles)",
      titleEn:
        "Variables & Roles: Facts, Loops, Templates, Handlers & Galaxy",
      descriptionAr:
        "متغيرات وgroup_vars وhost_vars وregister وأسبقية، حقائق وشروط when وdefault آمن، حلقات وكتل وrescue وalways وfailed_when، قوالب Jinja2 ومرشحات وتحقق قبل الاعتماد، معالجات وإشعار إعادة تشغيل وflush_handlers، أدوار بافتراضيات قابلة للتجاوز، ومجموعات Galaxy بمتطلبات مثبتة الإصدار ومراجعة سلسلة إمداد. محاكاة تفاعلية وبوابة وحدة 60%.",
      descriptionEn:
        "Variables, group_vars, host_vars, register, and precedence; facts, when conditions, and safe default; loops, blocks, rescue, always, and failed_when; Jinja2 templates, filters, and pre-apply validation; handlers, restart notification, and flush_handlers; roles with overridable defaults; and Galaxy collections with pinned requirements and supply-chain review. Interactive simulation and a 60% unit gate.",
      lessonSlugs: ansibleUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي: Vault وAWX واختبار ونشر متدحرج ومنصة كاملة (Production & Capstone)",
      titleEn:
        "Production & Capstone: Vault, AWX, Testing, Rolling Deployment & Full Platform",
      descriptionAr:
        "أسرار Vault بتشفير قيم وno_log وخزنة لكل بيئة وتدوير، مخزون ديناميكي سحابي بمجموعات من الوسوم ومرشحات آمنة، مدخل AWX بقوالب مهام وبيانات اعتماد مشفرة وRBAC واستبيانات، اختبار ansible-lint وMolecule مع idempotence، أنابيب CI ونشر متدحرج بـserial وفحص صحة وأداء forks وpipelining، استكشاف أعطال منهجي وتحصين مفاتيح وأقل صلاحية، ومشروع ختامي منصة إدارة خوادم ويب كاملة بروبرك 100 نقطة وشهادة. محاكاة تفاعلية وبوابة وحدة 60%.",
      descriptionEn:
        "Vault secrets with value encryption, no_log, per-environment vaults, and rotation; dynamic cloud inventory with tag-built groups and safe filters; an AWX introduction with job templates, encrypted credentials, RBAC, and surveys; ansible-lint and Molecule testing with idempotence; CI pipelines, rolling deployment with serial and health checks, and forks and pipelining performance; methodical troubleshooting and key and least-privilege hardening; and a complete web server management platform capstone with a 100-point rubric and certificate. Interactive simulation and a 60% unit gate.",
      lessonSlugs: ansibleUnit3Lessons.map((l) => l.slug),
    },
  ],
  agile: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أسس المنتج والفريق (Product and Team Foundations): عقلية ورؤية واكتشاف وقصص وقائمة وأدوار",
      titleEn:
        "Product and Team Foundations: Mindset, Vision, Discovery, Stories, Backlog, and Roles",
      descriptionAr:
        "عقلية Agile وقيم البيان واختيار نهج بحسب عدم اليقين، رؤية منتج ونتائج وخارطة الآن/التالي/لاحقًا، اكتشاف مستخدم ومقابلات سلوكية وشجرة فرص وتجارب، قصص مستخدم ومعايير قبول وتعريف إنجاز، قائمة منتج وتنقيح وأولويات بكلفة تأخير وديون، وأدوار مالك منتج وScrum Master ومطورين وأمان نفسي واتفاقيات عمل.",
      descriptionEn:
        "Agile mindset, Manifesto values, and approach choice by uncertainty; product vision, outcomes, and Now/Next/Later roadmap; user discovery, behavioral interviews, opportunity trees, and experiments; user stories, acceptance criteria, and Definition of Done; product backlog, refinement, and prioritization with cost of delay and debt; and Product Owner, Scrum Master, Developers, psychological safety, and working agreements.",
      lessonSlugs: agileUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "Scrum وKanban والتسليم (Scrum, Kanban, and Delivery): سبرنت وتخطيط ويومي ومراجعة وتدفق وXP",
      titleEn:
        "Scrum, Kanban, and Delivery: Sprint, Planning, Daily, Review, Flow, and XP",
      descriptionAr:
        "إطار Scrum التجريبي وهدف منتج وسبرنت وزيادة، تخطيط بسعة وتنبؤ احتمالي وهامش أمان، اجتماع يومي وعوائق ولوحة حقيقية، مراجعة مع أصحاب مصلحة وريتروسبكتيف بتجربة تحسين، Kanban بسياسات صريحة وحدود WIP ومقاييس تدفق وقانون ليتل، وممارسات XP من TDD وتكامل مستمر وإعادة هيكلة وملكية جماعية.",
      descriptionEn:
        "Empirical Scrum framework with Product Goal, Sprint, and Increment; planning with capacity, probabilistic forecasting, and slack; Daily Scrum, impediments, and a truthful board; Review with stakeholders and Retrospective improvement experiments; Kanban with explicit policies, WIP limits, flow metrics, and Little's Law; and XP practices from TDD and continuous integration to refactoring and collective ownership.",
      lessonSlugs: agileUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التخطيط والمخاطر والمقاييس (Planning, Risk, and Metrics): تقدير وإصدار وRAID وأصحاب مصلحة وDORA وجودة",
      titleEn:
        "Planning, Risk, and Metrics: Estimation, Release, RAID, Stakeholders, DORA, and Quality",
      descriptionAr:
        "تقدير نسبي ونقاط قصة وبوكر تخطيط وعد عناصر، تخطيط إصدار ومحاكاة مونت كارلو وعلم ميزة وإطلاق تدريجي، مخاطر وافتراضات وقضايا واعتماديات بسجل RAID، أصحاب مصلحة وتواصل وحقوق قرار وحوكمة صادقة، مقاييس DORA وتدفق ونتائج وصحة بلا تشويه، وجودة وأمن وامتثال مبكر بمتطلبات غير وظيفية ونمذجة تهديد وأدلة مستمرة.",
      descriptionEn:
        "Relative estimation, story points, planning poker, and item counting; release planning, Monte Carlo simulation, feature flags, and progressive delivery; risks, assumptions, issues, and dependencies in a RAID log; stakeholders, communication, decision rights, and honest governance; DORA, flow, outcome, and health metrics without distortion; and early quality, security, and compliance with non-functional requirements, threat modeling, and continuous evidence.",
      lessonSlugs: agileUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "القيادة والتوسع والختامي (Leadership, Scale, and Capstone): أدوات وتوسيع وهجين وقيادة ومحفظة ومشروع كامل",
      titleEn:
        "Leadership, Scale, and Capstone: Tools, Scaling, Hybrid, Leadership, Portfolio, and Full Project",
      descriptionAr:
        "أدوات Jira وGitHub Projects وTrello وAzure Boards بسير عمل نظيف وأتمتة مفيدة، توسيع Agile بLeSS وSAFe وNexus وفرق منصة، إدارة تقليدية وهجينة بميثاق وWBS ومسار حرج وقيمة مكتسبة وعقود، قيادة خادمة وخلاف صحي وتفاوض مقايضات وتغيير، محفظة مشاريع وعمل عن بعد غير متزامن وذكاء اصطناعي مسؤول، ومشروع ختامي محاكاة كاملة بأربعة سبرنتات وإطلاق تدريجي وروبرك 100 نقطة.",
      descriptionEn:
        "Jira, GitHub Projects, Trello, and Azure Boards with clean workflows and useful automation; scaling Agile with LeSS, SAFe, Nexus, and platform teams; traditional and hybrid management with charter, WBS, critical path, earned value, and contracts; servant leadership, healthy conflict, trade-off negotiation, and change; project portfolio, asynchronous remote work, and responsible AI; and a full capstone simulation across four Sprints with progressive launch and a 100-point rubric.",
      lessonSlugs: agileUnit4Lessons.map((l) => l.slug),
    },
  ],
  "software-testing": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات وأول اختبارات (Foundations & First Tests): خطأ واختبار ودورة حياة وأدوات وحالة وخطة ومستويات وأنواع",
      titleEn:
        "Foundations & First Tests: Bug, Test, Lifecycle, Tools, Test Case, Plan, Levels & Types",
      descriptionAr:
        "ما الخطأ البرمجي والاختبار بلغة بسيطة من الصفر، دورة حياة تطوير واختبار واختبار مبكر وقابلية اختبار، أدوات مختبر وإعداد بيئة آمنة وأول اختبار pytest، أول حالة اختبار إيجابية وسلبية بأحكام ودليل، خطة واستراتيجية ومخاطر وتتبع ومعايير إطلاق، مستويات وحدة وتكامل ونظام وقبول وهرم اختبار، وأنواع وظيفية وغير وظيفية ودخان وتراجع واستكشافي على متجر سند الجاري. بوابة وحدة 60%.",
      descriptionEn:
        "What a bug and a test are in plain language from zero; development and test lifecycles, shift-left, and testability; tester tools, safe environment setup, and a first pytest test; first positive and negative test cases with verdicts and evidence; plan, strategy, risk, traceability, and release criteria; unit, integration, system, and acceptance levels with the test pyramid; and functional and non-functional types with smoke, regression, and exploratory on the running Sanad Store. 60% unit gate.",
      lessonSlugs: softwareTestingUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التصميم والأتمتة (Design & Automation): تكافؤ وحدود ووحدة وتكامل وAPI وواجهة وتوافق وبوابات CI",
      titleEn:
        "Design & Automation: Equivalence, Boundaries, Unit, Integration, API, UI, Compatibility & CI Gates",
      descriptionAr:
        "تصميم حالات بتقسيم تكافؤ وقيم حدية وجدول قرار وانتقال حالة وأزواج، اختبار وحدة بـpytest وترتيب وفعل وتأكيد وتجهيزات ومعاملات وبدائل وتغطية صادقة، تكامل وعقود وتشخيص متقلب، واجهات API بـPostman ورموز حالة ومخطط ومصادقة وتفويض وIDOR، واجهة E2E بـPlaywright ومحددات دلالية وانتظار تلقائي ونموذج كائن صفحة وتتبع، توافق جوال ومتصفحات واستجابة RTL، وبيانات وبيئات وبوابات CI وتوازٍ آمن. بوابة وحدة 60%.",
      descriptionEn:
        "Test design with equivalence partitioning, boundary values, decision tables, state transitions, and pairwise; pytest unit testing with arrange-act-assert, fixtures, parametrize, doubles, and honest coverage; integration, contracts, and flaky diagnosis; API testing with Postman, status codes, schema, authentication, authorization, and IDOR; Playwright UI end-to-end with semantic locators, auto-wait, page object model, and traces; mobile and browser compatibility with RTL responsiveness; and test data, environments, CI gates, and safe parallelism. 60% unit gate.",
      lessonSlugs: softwareTestingUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التخصصات والتقارير والختامي (Specialties, Reporting & Capstone): أداء وأمان وإتاحة وقبول وعيوب ومقاييس وتدقيق",
      titleEn:
        "Specialties, Reporting & Capstone: Performance, Security, Accessibility, Acceptance, Defects, Metrics & Audit",
      descriptionAr:
        "أداء وحمل بـk6 ونسب مئوية وSLO وعنق زجاجة بتصريح آمن، أمان OWASP مصرح وZAP ومنطق صلاحيات يدوي وبلاغ مسؤول، إتاحة WCAG ولوحة مفاتيح وقارئ شاشة وaxe وتباين، استكشاف بميثاق وقابلية استخدام وقبول مستخدم BDD واعتماد موثق، تقارير عيوب ودورة حياة وخطورة وأولوية وفرز وإعادة اختبار، مقاييس جودة وتقرير ملخص وقرار إطلاق ومهنة ومعرض أعمال، ومشروع ختامي تدقيق جودة وإطلاق كامل بروبرك 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "k6 performance and load with percentiles, SLO, and bottleneck diagnosis under safe authorization; authorized OWASP security with ZAP, manual permission logic, and responsible reporting; WCAG accessibility with keyboard, screen reader, axe, and contrast; charter exploratory, usability, and BDD user acceptance with documented sign-off; defect reporting and lifecycle with severity, priority, triage, and retest; QA metrics, summary report, release decision, career, and portfolio; and a complete quality and release audit capstone with a 100-point rubric and certificate. 60% unit gate.",
      lessonSlugs: softwareTestingUnit3Lessons.map((l) => l.slug),
    },
  ],
  "test-automation": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والوحدة والمكون والتكامل (Foundations, Unit, Component & Integration): هرم وVitest وحدود وبدائل وتغطية وطفرات",
      titleEn:
        "Foundations, Unit, Component & Integration: Pyramid, Vitest, Boundaries, Doubles, Coverage & Mutation",
      descriptionAr:
        "لماذا نؤتمت وهرم اختبار واستراتيجية عائد لمتجر سند، وحدة Vitest بترتيب وفعل وتحقق ومطابِقات دقيقة، تصميم حالات بحدود وفئات تكافؤ وجداول مُعامَلة وخصائص fast-check وتقليص، بدائل وجواسيس ووقت وهمي وحقن اعتماد، مكونات Testing Library بسلوك مستخدم واستعلامات ميسّرة، تكامل API وقاعدة حاوية معزولة بترحيلات وبذرة وتراجع، وتغطية فروع وطفرات Stryker وبوابات جودة عاقلة. بوابة وحدة 60%.",
      descriptionEn:
        "Why automate, the test pyramid, and return strategy for the Sanad store; Vitest unit tests with arrange-act-assert and precise matchers; case design with boundaries, equivalence classes, parameterized tables, fast-check properties, and shrinking; doubles, spies, fake timers, and dependency injection; Testing Library components by user behavior with accessible queries; API and container-isolated database integration with migrations, seed, and rollback; and branch coverage, Stryker mutation, and sane quality gates. 60% unit gate.",
      lessonSlugs: testAutomationUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "نهاية-لنهاية وواجهات وبصري (End-to-End, API & Visual): Playwright وعقود ومحاكاة شبكة وaxe ومتصفحات وجوال",
      titleEn:
        "End-to-End, API & Visual: Playwright, Contracts, Network Mocking, axe, Browsers & Mobile",
      descriptionAr:
        "Playwright بمتصفح حقيقي ومحددات دور وانتظار تلقائي وتتبّع فشل، أفعال نماذج وحاورات ورفع وتنزيل وتبويبات، تجهيزات وكائنات صفحات وحالة مصادقة محفوظة وعزل عوامل، اختبار API بعقود ومخططات Zod ومصادقة وتفويض، محاكاة شبكة باعتراض مسارات وHAR وحالات فشل وفراغ، انحدار بصري بلقطات مستقرة وفحص axe وقارئ شاشة بشري، ومتصفحات ثلاثة وجوال محاكاة وأذونات وموقع مصنع. بوابة وحدة 60%.",
      descriptionEn:
        "Playwright in a real browser with role locators, auto-wait, and failure traces; form, dialog, upload, download, and tab actions; fixtures, page objects, saved auth state, and worker isolation; API testing with contracts, Zod schemas, authentication, and authorization; network mocking with route interception, HAR, and failure and empty states; visual regression with stable snapshots, axe checking, and human screen-reader testing; and three browsers, mobile emulation, permissions, and fabricated geolocation. 60% unit gate.",
      lessonSlugs: testAutomationUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): بيانات وتقلّب وCI وتقارير وأداء وأمن وBDD ومجموعة إنتاجية",
      titleEn:
        "Production & Capstone: Data, Flakiness, CI, Reporting, Performance, Security, BDD & Production Suite",
      descriptionAr:
        "بيانات مصنوعة بمصانع وFaker ببذرة وبذرة أساسية وعزل متوازٍ وتنظيف وخصوصية، تشخيص تقلّب بأسباب وعزل مؤقت بمالك وانتهاء وإعادة مبلغة، توازٍ وتجزئة وGitHub Actions بتخزين وآثار فشل وحماية فرع، تقارير HTML وJUnit وAllure وخطوات مسماة ومقاييس مجموعة، حمل k6 متدرج بعتبات p95 وخطأ وفحص OWASP ZAP مصرح كتابيًا، BDD بمواصفات حية واستراتيجية مخاطر ومقاييس متوازنة ومهنة جودة، ومشروع ختامي مجموعة أتمتة إنتاجية بروبرك 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "Fabricated data with factories, seeded Faker, baseline seed, parallel isolation, cleanup, and privacy; flakiness diagnosis by cause with owner-and-expiry quarantine and reported retries; parallelism, sharding, and GitHub Actions with caching, failure artifacts, and branch protection; HTML, JUnit, and Allure reporting with named steps and suite metrics; ramped k6 load with p95 and error thresholds and written-authorized OWASP ZAP scanning; BDD living specifications, risk strategy, balanced metrics, and a quality career; and a production test-automation suite capstone with a 100-point rubric and certificate. 60% unit gate.",
      lessonSlugs: testAutomationUnit3Lessons.map((l) => l.slug),
    },
  ],
  "android-kotlin": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس وCompose (Foundations & Compose): نموذج ذهني وKotlin ودورة حياة وحالة وتخطيط وقوائم وتنقل وعروض تقليدية",
      titleEn:
        "Foundations & Compose: Mental Model, Kotlin, Lifecycle, State, Layout, Lists, Navigation & Legacy Views",
      descriptionAr:
        "نموذج ذهني لمنصة أندرويد وأول تطبيق في Android Studio وGradle وSDK، Kotlin آمن من null وأصناف بيانات ومختومة ومجموعات، دورة حياة نشاط ونوايا ومانيفست وحفظ حالة، حالة Compose وإعادة تركيب ورفع حالة وتدفق أحادي، تخطيط قيود ومعدلات وMaterial 3 وسمات ليلية وديناميكية، قوائم كسولة بمفاتيح ونماذج متحقق وحالات فارغة وتحميل وخطأ، تنقل آمن النوع وشريط سفلي وروابط عميقة موثقة، وعروض XML وشظايا وتشغيل بيني ComposeView وAndroidView ومشروع وحدة ملف شخصي بقائمة تحقق تدوير وليلي وخط وRTL وفارغ.",
      descriptionEn:
        "Android platform mental model, first app in Android Studio, Gradle and SDK levels; null-safe Kotlin, data and sealed classes, and collections; activity lifecycle, intents, manifest, and state saving; Compose state, recomposition, state hoisting, and unidirectional flow; constraint layout, modifiers, Material 3, dark and dynamic themes; lazy lists with keys, validated forms, and empty/loading/error states; type-safe navigation, bottom bar, and verified deep links; and XML Views, Fragments, ComposeView/AndroidView interop, and a profile unit project with a rotation, dark, font, RTL, and empty checklist.",
      lessonSlugs: androidKotlinUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المعمارية والبيانات (Architecture & Data): MVVM وكوروتينات وشبكات وRoom ودون اتصال وحقن واختبارات",
      titleEn:
        "Architecture & Data: MVVM, Coroutines, Networking, Room, Offline-First, Injection & Testing",
      descriptionAr:
        "معمارية طبقات وMVVM بحالة شاشة واحدة StateFlow وأحداث وآثار مرة واحدة وSavedStateHandle، كوروتينات ومرسلات وتزامن مهيكل وإلغاء تعاوني وFlow وبحث flatMapLatest، شبكات Retrofit وOkHttp باعتراضات ومهلات وتصنيف أخطاء وإعادة محاولة آمنة وDTO، قاعدة Room بكيانات وDAO تدفق حي ومعاملات وترحيل مختبر، DataStore وملفات بطبقات خصوصية ومشاركة FileProvider، مستودع دون اتصال أولًا وطابور صادر وعلامات قبر ومزامنة WorkManager فريدة وسياسات تعارض، حقن Hilt بنطاقات عمر وتقسيم وحدات Gradle، واختبارات هرمية وحدوية وواجهة Compose ولقطات ومجهزة ومشروع وحدة دروس دون اتصال أولًا.",
      descriptionEn:
        "Layered architecture and MVVM with one StateFlow screen state, events, one-time effects, and SavedStateHandle; coroutines, dispatchers, structured concurrency, cooperative cancellation, Flow, and flatMapLatest search; Retrofit/OkHttp networking with interceptors, timeouts, error classification, safe retries, and DTOs; Room database with entities, live-flow DAOs, transactions, and tested migrations; DataStore and files in privacy layers with FileProvider sharing; offline-first repository, outbox, tombstones, unique WorkManager sync, and conflict policies; Hilt injection with lifetime scopes and Gradle modularization; and pyramid unit, Compose UI, screenshot, and instrumented testing with an offline-first lessons unit project.",
      lessonSlugs: androidKotlinUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): أذونات وإشعارات وعتاد وأمن وأداء وإتاحة ونشر Play",
      titleEn:
        "Production & Capstone: Permissions, Notifications, Hardware, Security, Performance, Accessibility & Play Release",
      descriptionAr:
        "أذونات وقت تشغيل بأقل وصول ومنتقيات نظام ورفض دائم ببدائل محترمة وخصوصية، إشعارات بقنوات وأهمية وFCM وخدمات خلفية وأمامية وقيود بطارية وخمول، كاميرا CameraX بمعاينة وتحليل ضغط خلفي ووسائط Media3 وجلسة وسائط وموقع مدمج وحساسات بطاقة مدروسة، أمن Keystore وتخزين مشفر وHTTPS وتثبيت شهادة ومكونات ضيقة وR8 وPlay Integrity ونموذج تهديد، أداء بدء وإطارات وذاكرة وملفات أساس وMacrobenchmark وحجم حزمة، إتاحة دلالات TalkBack وخط كبير وتباين وتدويل RTL وتخطيط متكيف فئات حجم وقابل طي، نشر Google Play بتوقيع وAAB ونكهات وCI/CD ومسارات ونشر تدريجي ومراقبة أعطال، ومشروع ختامي تطبيق إنتاجي بروبرك 100 نقطة ودفاع قرارات وشهادة.",
      descriptionEn:
        "Runtime permissions with least access, system pickers, permanent-denial fallbacks, and privacy; notifications with channels and importance, FCM, background and foreground services, and battery/Doze limits; CameraX camera with preview and backpressure analysis, Media3 media and media session, fused location and sensors with considered energy; Keystore security, encrypted storage, HTTPS, certificate pinning, narrow components, R8, Play Integrity, and threat modeling; startup, frame, memory, and package performance with Baseline Profiles and Macrobenchmark; TalkBack semantics accessibility, large font, contrast, RTL i18n, and window-size-class adaptive layout for foldables; Google Play release with signing, AAB, flavors, CI/CD, tracks, gradual rollout, and crash monitoring; and a production capstone app with a 100-point rubric, decision defense, and certificate.",
      lessonSlugs: androidKotlinUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ios-swift": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات Swift وSwiftUI (Swift & SwiftUI Foundations): أول تطبيق ولغة وعروض وحالة وقوائم وتنقل",
      titleEn:
        "Swift & SwiftUI Foundations: First App, Language, Views, State, Lists & Navigation",
      descriptionAr:
        "أول تطبيق Xcode بمحاكي ومعاينة ومشهد وعرض، متغيرات Swift وأنواعها واختياري وفك تغليف آمن، مجموعات وتحكم تدفق وswitch شامل، دوال وإغلاقات وخط معالجة مجموعات، بنى وأصناف وتعدادات وبروتوكولات ونمذجة مجال، عروض SwiftUI وتخطيط اقتراح واختيار ومعدِّلات مرتبة، حالة وربط ونموذج قابل للمراقبة ومصدر حقيقة واحد، وقوائم بهوية ثابتة وتنقل قيمي ونماذج تحقق وأوراق وتنبيهات ومشروع وحدة مهام.",
      descriptionEn:
        "First Xcode app with Simulator, Preview, scene, and view; Swift variables, types, optionals, and safe unwrapping; collections, control flow, and exhaustive switch; functions, closures, and collection pipelines; structs, classes, enums, protocols, and domain modeling; SwiftUI views, propose-choose-place layout, and ordered modifiers; state, binding, observable models, and single source of truth; and lists with stable identity, value navigation, validated forms, sheets, alerts, and a task unit project.",
      lessonSlugs: iosUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "البيانات والمعمارية والمنصة (Data, Architecture & Platform): MVVM وتزامن وشبكات وحفظ ووسائط وخرائط وإتاحة واختبارات",
      titleEn:
        "Data, Architecture & Platform: MVVM, Concurrency, Networking, Persistence, Media, Maps, Accessibility & Testing",
      descriptionAr:
        "معمارية MVVM وخدمات بروتوكولات وحقن اعتماديات وحالة شاشة تعدادية، تزامن async/await ومهام وإلغاء و@MainActor وممثلون وSendable، شبكات URLSession وCodable وفحص حالة وأخطاء مصنفة، حفظ SwiftData واستعلام وعلاقات وترحيل وإعدادات وKeychain وملفات، وسائط PhotosPicker وصور بعيدة وكاميرا سياقية ومشاركة نظام، خرائط وموقع بأقل وصول وإشعارات محلية ودفع، إتاحة VoiceOver وخط ديناميكي وكتالوجات نصوص وجمع عربي وRTL، واختبارات وحدة وواجهة وبدائل وهرم اختبار.",
      descriptionEn:
        "MVVM architecture, protocol services, dependency injection, and enum screen state; async/await concurrency, tasks, cancellation, @MainActor, actors, and Sendable; URLSession networking, Codable, status checking, and classified errors; SwiftData persistence, query, relationships, migration, settings, Keychain, and files; PhotosPicker media, remote images, contextual camera, and system sharing; maps, least-access location, and local and push notifications; VoiceOver accessibility, Dynamic Type, string catalogs, Arabic plurals, and RTL; and unit and UI tests, doubles, and the test pyramid.",
      lessonSlugs: iosUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والإصدار والختامي (Production, Release & Capstone): حركة وحياة وأمن وأداء وحزم وتكامل ومتجر",
      titleEn:
        "Production, Release & Capstone: Animation, Lifecycle, Security, Performance, Packages, CI/CD & Store",
      descriptionAr:
        "حركة وإيماءات وانتقالات وهوية متطابقة وتقليل حركة وزر مكافئ، دورة حياة مشاهد وحفظ خلفية وودجت جدول زمني ونوايا تطبيق وروابط عميقة آمنة، أمن نقل ATS وأسرار Keychain وتسجيل Apple وبصمة محلية وخصوصية وبيان وتصريح مطابق، أداء Instruments وقياس قبل وبعد وهوية قائمة وصور ودورات احتفاظ، حزم SPM مقيدة وقفل اعتماديات ووحدات بلا دورات وتقييم مكتبات، تكامل مستمر وتوقيع وTestFlight وترقيم متزايد ووسم مصدر، نشر App Store وصفحة صادقة ومراجعة وإطلاق تدريجي ومراقبة، ومشروع ختامي إنتاجي بروبرك 100 نقطة وحزمة أدلة وشهادة.",
      descriptionEn:
        "Animation, gestures, transitions, matched geometry, Reduce Motion, and equivalent buttons; scene lifecycle, background saving, timeline widgets, app intents, and safe deep links; ATS transport security, Keychain secrets, Sign in with Apple, local biometrics, privacy manifest, and matching declaration; Instruments performance, before-and-after measurement, list identity, images, and retain cycles; constrained SPM packages, dependency lock, cycle-free modules, and library evaluation; CI/CD, signing, TestFlight, increasing numbering, and source tags; App Store publishing, honest page, review, phased release, and monitoring; and a production capstone with a 100-point rubric, evidence bundle, and certificate.",
      lessonSlugs: iosUnit3Lessons.map((l) => l.slug),
    },
  ],
  compilers: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الواجهة الأمامية (Front End): خط أنابيب ومعجمي وقواعد وتحليل ودلالات وأنواع",
      titleEn:
        "Front End: Pipeline, Lexer, Grammars, Parsing, Semantics & Types",
      descriptionAr:
        "نموذج ذهني لخط أنابيب المترجم ومراحله وأخطائه، تحليل معجمي بأتمتة منتهية وأطول تطابق، قواعد حرة السياق وغموض وأسبقية وترابطية، انحدار تكراري وتحليل برات بقوى ربط، تحليل LL وLR بجداول FIRST وFOLLOW وصراعات ومولدات، تحليل دلالي بجداول رموز ونطاقات وربط أسماء وتظليل، وأنظمة أنواع وفحص واستنتاج بتوحيد وفرعية وتباين وعامة، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "Compiler pipeline mental model, stages, and errors; lexical analysis with finite automata and maximal munch; context-free grammars, ambiguity, precedence, and associativity; recursive descent and Pratt parsing with binding powers; LL and LR analysis with FIRST and FOLLOW tables, conflicts, and generators; semantic analysis with symbol tables, scopes, name resolution, and shadowing; and type systems, checking, inference by unification, subtyping, variance, and generics, with an interactive simulation in every lesson.",
      lessonSlugs: compilersUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الوسط والخلفية (Middle & Back End): تمثيل وسيط وتحسينات واختيار تعليمات وسجلات",
      titleEn:
        "Middle & Back End: IR, Optimizations, Instruction Selection & Registers",
      descriptionAr:
        "تمثيل وسيط بتعليمات ثلاثية وكتل أساسية ورسم تدفق وصيغة SSA ودوال فاي، بيئة تشغيل وإطارات مكدس واتفاقيات نداء وهروب وإغلاقات، تحليل تدفق بيانات بتعريفات واصلة وحياة متغيرات ونقطة ثابتة، تحسينات محلية بطي ثوابت وحذف ميت وتعبير مشترك، تحسين حلقات بنقل ثابت وفك واستقراء وتضمين وتوجيه متجهي، اختيار تعليمات بتغطية أنماط وجدولة تخفي زمن ذاكرة، وتوزيع سجلات بتلوين رسم تداخل وتسريب ودمج نسخ، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "Intermediate representation with three-address code, basic blocks, control-flow graphs, SSA form, and phi functions; runtime, stack frames, calling conventions, escape, and closures; dataflow analysis with reaching definitions, liveness, and fixed points; local optimizations with constant folding, dead-code and common-subexpression elimination; loop optimizations with invariant hoisting, unrolling, induction, inlining, and vectorization; instruction selection by pattern covering and scheduling hiding memory latency; and register allocation by interference graph coloring, spilling, and coalescing, with an interactive simulation in every lesson.",
      lessonSlugs: compilersUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "بيئة إنتاج وختامي (Production Runtime & Capstone): ربط وJIT وقمامة وتشخيصات ومترجم كامل",
      titleEn:
        "Production Runtime & Capstone: Linking, JIT, Garbage Collection, Diagnostics & a Complete Compiler",
      descriptionAr:
        "ربط وتحميل بملفات كائنات ELF ورموز وإعادة توطين وABI وربط ساكن وديناميكي وكسول، آلات افتراضية وشيفرة بايت وتدرج JIT وافتراضات تأملية وحراس وإزالة تحسين، جمع قمامة بوسم وكنس وأجيال وعدّ مراجع وحواجز كتابة، تشخيصات أربع طبقات وخوادم لغة LSP وتحليل تزايدي، لغات مجال ومحوّلات وخرائط مصدر وماكرو صحي، صحّة واختبار اختلافي وفازينغ وسلوك غير معرف وإنتاج LLVM، ومشروع ختامي مترجم لغة مصغرة كامل بروبرك 100 نقطة وشهادة، بمحاكاة تفاعلية لكل درس.",
      descriptionEn:
        "Linking and loading with ELF object files, symbols, relocation, ABI, and static, dynamic, and lazy linking; virtual machines, bytecode, JIT tiering, speculative assumptions, guards, and deoptimization; garbage collection with mark-sweep, generations, reference counting, and write barriers; four-layer diagnostics, LSP language servers, and incremental analysis; DSLs, transpilers, source maps, and hygienic macros; correctness, differential testing, fuzzing, undefined behavior, and production LLVM; and a complete mini-language compiler capstone with a 100-point rubric and certificate, with an interactive simulation in every lesson.",
      lessonSlugs: compilersUnit3Lessons.map((l) => l.slug),
    },
  ],
  "software-engineering": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأسس والمتطلبات: هندسة ودورة حياة ونماذج ومتطلبات وقصص ومواصفة (Foundations & Requirements)",
      titleEn:
        "Foundations & Requirements: Engineering, Life Cycle, Models, Requirements, Stories & Specification",
      descriptionAr:
        "ما هندسة البرمجيات وأزمة البرمجيات وخصائص الجودة وأدوار الفريق، دورة حياة تطوير البرمجيات وبوابات مراحل وتحقق ومصادقة، نماذج عمليات شلال وV وحلزوني ورشيق واختيار نموذج وهجين، هندسة متطلبات وظيفية وغير وظيفية واستنباط أصحاب مصلحة وأولويات MoSCoW، قصص مستخدم INVEST ومعايير قبول Given-When-Then وقائمة منتج، ومواصفة SRS وحالات استخدام ومصفوفة تتبع وتحقق وإدارة تغيير.",
      descriptionEn:
        "What software engineering, the software crisis, quality attributes, and team roles are; the software development life cycle with phase gates, verification, and validation; process models waterfall, V-model, spiral, and agile with model choice and hybrids; requirements engineering, functional and non-functional, with stakeholder elicitation and MoSCoW priorities; INVEST user stories, Given-When-Then acceptance criteria, and product backlog; and SRS specification, use cases, traceability matrix, validation, and change management.",
      lessonSlugs: softwareEngineeringUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التصميم والبناء: SOLID وUML ومعمارية وشيفرة نظيفة وتعاون واختبار (Design & Construction)",
      titleEn:
        "Design & Construction: SOLID, UML, Architecture, Clean Code, Collaboration & Testing",
      descriptionAr:
        "مبادئ تصميم تماسك واقتران وفصل اهتمامات وSOLID وروائح تصميم، نمذجة UML حالات استخدام وأصناف وتسلسل وحالات ونماذج نصية حية، أساسيات معمارية أنماط ومونوليث معياري وخدمات مصغرة وحدثي وسجلات قرار ADR، شيفرة نظيفة تسمية ودوال صغيرة وروائح وإعادة هيكلة ودين تقني، تحكم إصدارات وتعاون فروع قصيرة وطلبات دمج ومراجعة شيفرة وتعارضات، واختبار برمجيات مستويات وهرم اختبارات وتقسيم تكافؤ وقيم حدية وتغطية.",
      descriptionEn:
        "Design principles of cohesion, coupling, separation of concerns, SOLID, and design smells; UML modeling of use cases, classes, sequence, and states with living textual models; architecture essentials, styles, modular monolith, microservices, event-driven, and ADR decision records; clean code naming, small functions, smells, refactoring, and technical debt; version control and collaboration with short branches, pull requests, code review, and conflicts; and software testing levels, test pyramid, equivalence partitioning, boundary values, and coverage.",
      lessonSlugs: softwareEngineeringUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الجودة والتسليم والتطور: مقاييس وتقدير وAgile وCI/CD وصيانة وختامي (Quality, Delivery & Evolution)",
      titleEn:
        "Quality, Delivery & Evolution: Metrics, Estimation, Agile, CI/CD, Maintenance & Capstone",
      descriptionAr:
        "جودة برمجيات ISO 25010 ومقاييس عيوب وهروب وتحليل ساكن وبوابات جودة ولوحة قرارات، تقدير مخروط عدم يقين ونقاط قصة وسرعة وPERT وتخطيط وسجل مخاطر، Agile وScrum وKanban وحدود WIP وتدفق وقانون ليتل، تكامل ونشر مستمران خط أنابيب وكناري وتراجع وDevOps وموثوقية SLI/SLO وميزانية خطأ، صيانة بأنواعها وقوانين Lehman وأنظمة قديمة وخنق تدريجي وتوثيق حي وتقاعد آمن، ومشروع ختامي منتج كامل بسلّم التقييم 100 نقطة وخارطة تعمق مهنية وشهادة.",
      descriptionEn:
        "Software quality ISO 25010, defect and escape metrics, static analysis, quality gates, and decision dashboards; estimation cone of uncertainty, story points, velocity, PERT, planning, and risk register; Agile, Scrum, Kanban, WIP limits, flow, and Little's Law; continuous integration and delivery pipeline, canary, rollback, DevOps, and SLI/SLO reliability with error budget; maintenance types, Lehman's laws, legacy systems, gradual strangling, living documentation, and safe retirement; and a complete-product capstone with a 100-point rubric, career deepening roadmap, and certificate.",
      lessonSlugs: softwareEngineeringUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ui-ux-design": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "البحث والأساسيات (Research & Foundations): UI وUX وبحث وشخصيات ومشكلة ومعمارية وتدفقات وإطارات",
      titleEn:
        "Research & Foundations: UI/UX, Research, Personas, Problem, Architecture, Flows & Wireframes",
      descriptionAr:
        "فرق واجهة وتجربة مستخدم وتفكير تصميمي وقابلية استخدام ومقاييس SUS، بحث مستخدم مقابلات واستبيانات وتحليلات بلا انحياز، شخصيات وخرائط تعاطف ورحلة بنقاط ألم، تعريف مشكلة ووظائف مطلوبة JTBD وعرض قيمة وخط أساس، معمارية معلومات وتنقل وبحث وفرز بطاقات واختبار شجرة، تدفقات مستخدم ومهام وحالات حافة وخمس حالات شاشة، وإطارات سلكية منخفضة ومتوسطة الدقة بتعليقات سلوك.",
      descriptionEn:
        "UI vs UX, design thinking, usability, and SUS metrics; user research via interviews, surveys, and analytics without bias; personas, empathy and journey maps with pain points; problem definition, Jobs To Be Done, value proposition, and baseline; information architecture, navigation, search, card sorting, and tree testing; user/task flows, edge cases, and five screen states; and low/mid-fidelity wireframes with behavior annotations.",
      lessonSlugs: uiUxUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التصميم البصري والتفاعلي (Visual & Interaction Design): تسلسل وطباعة وألوان وشبكات وأنظمة وتفاعل ونمذجة ووصول",
      titleEn:
        "Visual & Interaction Design: Hierarchy, Typography, Color, Grids, Systems, Interaction, Prototyping & Access",
      descriptionAr:
        "تسلسل بصري ومبادئ غشتالت ومساحة بيضاء ومحاذاة، طباعة عربية بمقياس وارتفاع سطر وألوان أدوار دلالية وتباين WCAG ووضع داكن، شبكات أعمدة ونظام مسافات ونقاط تحول محتوى وتجاوب وخصائص منطقية لاتجاهين، أنظمة تصميم ورموز ومكونات Figma بمتغيرات وحالات وتخطيط تلقائي وتوثيق وحوكمة، تفاعل بدوال وتغذية وتفاعلات دقيقة وحركة ووقاية وتراجع، نمذجة تفاعلية بتراكبات ومتغيرات وشروط واختبار مبكر، وإمكانية وصول WCAG POUR ولوحة مفاتيح وقارئ شاشة وتصميم شامل.",
      descriptionEn:
        "Visual hierarchy, Gestalt principles, white space, and alignment; Arabic typography with scale and line height, semantic role colors, WCAG contrast, and dark mode; column grids, spacing systems, content breakpoints, responsiveness, and logical properties for both directions; design systems, tokens, and Figma components with variants, states, Auto Layout, documentation, and governance; interaction with signifiers, feedback, microinteractions, motion, prevention, and undo; interactive prototyping with overlays, variables, conditions, and early testing; and WCAG POUR accessibility, keyboard, screen readers, and inclusive design.",
      lessonSlugs: uiUxUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الاختبار والتسليم والختامي (Testing, Delivery & Capstone): قابلية وإرشادي ومقاييس ومنصات وتسليم ومعرض",
      titleEn:
        "Testing, Delivery & Capstone: Usability, Heuristics, Metrics, Platforms, Handoff & Portfolio",
      descriptionAr:
        "اختبار قابلية استخدام بمهام سيناريو وتفكير بصوت عالٍ ومقاييس نجاح وزمن وأخطاء وشدة وإصلاح وإعادة، تقييم إرشادي بمبادئ نيلسن العشرة ونقد تصميم بناء، مقاييس HEART وقمع وأفواج واختبار A/B أخلاقي ورفض غرور وأنماط خادعة، منصات هاتف وويب وإبهام وMaterial وHIG وروابط وعودة، تسليم تصميم وتعاون مطورين ورموز ومراجعة بناء وتوثيق قرارات، معرض أعمال ودراسة حالة ومسار مهني ومقابلات، ومشروع ختامي إعادة تصميم منتج كامل من بحث إلى اختبار وتسليم بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Usability testing with scenario tasks, think-aloud, success/time/error metrics, severity, fix, and retest; heuristic evaluation with Nielsen's ten principles and constructive design critique; HEART metrics, funnels, cohorts, ethical A/B testing, and rejecting vanity and dark patterns; mobile/web platforms, thumb zone, Material and HIG, links and back behavior; design handoff, developer collaboration, tokens, design QA, and decision documentation; portfolio, case study, career path, and interviews; and a capstone full product redesign from research to testing and handoff with a 100-point rubric and certificate.",
      lessonSlugs: uiUxUnit3Lessons.map((l) => l.slug),
    },
  ],
  "assembly-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الآلة والبيانات (Machine & Data): تنفيذ وتمثيل وسجلات وتعليمات وعنونة",
      titleEn:
        "Machine & Data: Execution, Representation, Registers, Instructions & Addressing",
      descriptionAr:
        "دورة جلب وفك وتنفيذ وأول دالة، تمثيل بيانات ومتمم ثنائي، سجلات x86-64 ومقارنة ARM64، تعليمات وأعلام، وذاكرة وأنماط عنونة وRIP-relative. محاكاة تنفيذ تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "Fetch-decode-execute and first function; data representation and two's complement; x86-64 registers with ARM64 comparison; instructions and flags; memory addressing and RIP-relative. Interactive execution simulation in lesson one and a 60% unit gate.",
      lessonSlugs: assemblyUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التحكم والدوال (Control & Functions): قفز وحلقات ومكدس واتفاقية وإطارات وبنى",
      titleEn:
        "Control & Functions: Jumps, Loops, Stack, Convention, Frames & Structs",
      descriptionAr:
        "مقارنة وقفز موقع وغير موقع، حلقات ومصفوفات وقراءة -O2، مكدس ومنطقة حمراء، نداءات واتفاقية System V ومحاذاة، إطارات ومحليات، ونصوص وبنى وحشو. بوابة وحدة 60%.",
      descriptionEn:
        "Signed vs unsigned comparison and jumps; loops and arrays reading -O2; stack and red zone; calls, System V convention and alignment; frames and locals; strings, structs and padding. 60% unit gate.",
      lessonSlugs: assemblyUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "النظام والممارسة (System & Practice): نداءات وأدوات وC وأمان وأداء وختامي",
      titleEn:
        "System & Practice: Syscalls, Tools, C, Security, Performance & Capstone",
      descriptionAr:
        "نداءات نظام بلا مكتبة، أدوات وقراءة ELF، ربط C وقراءة مترجم، تصحيح وأمان دفاعي، SIMD وقياس، ومشروع مكتبة وCLI بسلم 100 نقطة. بوابة وحدة 60% وشهادة.",
      descriptionEn:
        "No-libc syscalls; tools and ELF reading; C interop and compiler reading; debugging and defensive security; SIMD and measurement; library and CLI capstone with 100-point rubric. 60% unit gate and certificate.",
      lessonSlugs: assemblyUnit3Lessons.map((l) => l.slug),
    },
  ],
  "computer-architecture": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "البيانات والدوائر (Data & Circuits): بتات وأعداد وبوابات وجامعات وسجلات وساعة",
      titleEn:
        "Data & Circuits: Bits, Numbers, Gates, Adders, Registers & Clock",
      descriptionAr:
        "ما معمارية الحاسوب وأدواتها وأول نجاح، بتات وبايتات وأنظمة أعداد، متمم ثنائي وتجاوز، فاصلة عائمة IEEE 754، منطق بولياني وبوابات وجداول حقيقة، دوائر توافقية وجامعات وALU بمشروع وحدة، ودوائر تتابعية وسجلات وساعة وآلات حالة بعدّاد وسجل إزاحة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "What computer architecture is, its tools, and a first success; bits, bytes, and number systems; two's complement and overflow; IEEE 754 floating point; Boolean logic, gates, and truth tables; combinational circuits, adders, and ALU with a unit project; and sequential circuits, registers, clock, and state machines with a counter and shift register. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: archUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المعالج والأداء (Processor & Performance): فون نيومان وISA وتجميع وخط أنابيب ومقاطعات",
      titleEn:
        "Processor & Performance: Von Neumann, ISA, Assembly, Pipelining & Interrupts",
      descriptionAr:
        "برنامج مخزن ودورة جلب وفك وتنفيذ، ISA وسجلات وأنماط عنونة وترميز تعليمات، لغة تجميع RISC-V عملية بحلقات ودوال ومكدس، مسار بيانات ووحدة تحكم وإشارات، خط أنابيب ومخاطر بيانات وتحكم وتنبؤ تفرع، معادلة أداء CPI وقانون أمدال وقياس عادل، ومقاطعات وإدخال/إخراج وDMA بمشروع وحدة محاكاة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Stored program and fetch-decode-execute cycle; ISA, registers, addressing modes, and instruction encoding; hands-on RISC-V assembly with loops, functions, and stack; datapath, control unit, and signals; pipelining, data and control hazards, and branch prediction; CPI performance equation, Amdahl's law, and fair measurement; and interrupts, I/O, and DMA with a simulation unit project. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: archUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الذاكرة والحديث والختامي (Memory, Modern & Capstone): مخبئية وافتراضية وأنوية ومسرّعات وأمن وحاسوب مصغر",
      titleEn:
        "Memory, Modern & Capstone: Cache, Virtual Memory, Cores, Accelerators, Security & Mini Computer",
      descriptionAr:
        "هرمية ذاكرة ومحلية زمنية ومكانية، تنظيم مخبئية بتخطيط وترابط وسياسات استبدال وكتابة وAMAT، ذاكرة افتراضية وجداول صفحات وTLB وخطأ صفحة، تعدد أنوية وتوازٍ واتساق مخبئيات ومشاركة كاذبة، وحدات رسوم وSIMD ومسرّعات ذكاء اصطناعي، طاقة وحرارة وECC وقنوات جانبية وتنفيذ تخميني، ومشروع ختامي تصميم حاسوب مصغر كامل بروبرك 100 نقطة وشهادة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Memory hierarchy with temporal and spatial locality; cache organization with mapping, associativity, replacement and write policies, and AMAT; virtual memory, page tables, TLB, and page faults; multicore, parallelism, cache coherence, and false sharing; GPUs, SIMD, and AI accelerators; power, heat, ECC, side channels, and speculative execution; and a complete miniature-computer design capstone with a 100-point rubric and certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: archUnit3Lessons.map((l) => l.slug),
    },
  ],
  logic: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "منطق القضايا (Propositional Logic): روابط وجداول حقيقة واستلزام ودي مورغان وSAT",
      titleEn:
        "Propositional Logic: Connectives, Truth Tables, Implication, De Morgan & SAT",
      descriptionAr:
        "ما المنطق الرياضي وأدواته وأول نجاح بفاحص جدول حقيقة، قضايا وروابط وترجمة وأسبقية، جداول حقيقة وتحصيل وتناقض وعارضة ولزوم، استلزام وتكافؤ وعكس نقيض وضروري وكافٍ وصدق فارغ، قوانين تكافؤ ودي مورغان وتبسيط شروط، وصيغ طبيعية DNF وCNF وقابلية إرضاء SAT بمشروع وحدة فاحص مصغر. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "What mathematical logic is, its tools, and a first truth-table-checker success; propositions, connectives, translation, and precedence; truth tables, tautology, contradiction, contingency, and entailment; implication, equivalence, contrapositive, necessary and sufficient, and vacuous truth; equivalence laws, De Morgan, and condition simplification; and DNF and CNF normal forms with SAT satisfiability in a miniature-checker unit project. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: logicUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المحمولات والبراهين (Predicates & Proofs): مكممات وحجج وطرق برهان واستقراء واستنتاج طبيعي",
      titleEn:
        "Predicates & Proofs: Quantifiers, Arguments, Proof Methods, Induction & Natural Deduction",
      descriptionAr:
        "محمولات ومكممات ومجالات وترجمة مقيدة، نفي مكممات وتداخل وترتيب واعتماد شاهد وحدود رياضية، حجج وقواعد استدلال ومغالطات شكلية، طرق برهان مباشر وعكس نقيض وتناقض وحالات، استقراء ضعيف وقوي وبنيوي وثوابت حلقات، واستنتاج طبيعي وبرهان صوري وسلامة واكتمال بمشروع وحدة مدقق براهين مصغر. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Predicates, quantifiers, domains, and restricted translation; quantifier negation, nesting, order, witness dependence, and mathematical limits; arguments, inference rules, and formal fallacies; direct, contrapositive, contradiction, and case proof methods; weak, strong, and structural induction with loop invariants; and natural deduction, formal proof, soundness, and completeness with a miniature proof-checker unit project. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: logicUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "المنطق المتقدم والختامي (Advanced Logic & Capstone): دوائر ونماذج وحسم وزمني وتحقق ومواصفة وبرهان",
      titleEn:
        "Advanced Logic & Capstone: Circuits, Models, Decidability, Temporal, Verification, Specification & Proof",
      descriptionAr:
        "جبر بولياني وخرائط كارنو وبوابات شاملة ودوائر توافقية، منطق أولي وحدود ودوال ونماذج ودلالة ونماذج مضادة، قابلية حسم ومشكلة توقف وقطرنة وعدم اكتمال غودل، منطق شرطي وزمني وضرورة وإمكان وأمان وحيوية وفحص نموذج، منطق في برمجة بشروط قبلية وبعدية وثوابت وأنواع واختبار خصائص وتحقق رسمي، ومشروع ختامي مواصفة وبرهان أمان وفاحص منطقي بروبرك 100 نقطة وشهادة. محاكاة تفاعلية في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Boolean algebra, Karnaugh maps, universal gates, and combinational circuits; first-order logic with terms, functions, models, semantics, and countermodels; decidability, the halting problem, diagonalization, and Gödel incompleteness; modal and temporal logic with necessity, possibility, safety, liveness, and model checking; logic in programming with preconditions, postconditions, invariants, types, property testing, and formal verification; and a specification, safety-proof, and logic-checker capstone with a 100-point rubric and certificate. Interactive simulation in every lesson and a 60% unit gate.",
      lessonSlugs: logicUnit3Lessons.map((l) => l.slug),
    },
  ],
  "probability-statistics": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والوصف (Foundations & Descriptive): فضاء عينة وعدّ وبايز وجداول ومركز وانتشار",
      titleEn:
        "Foundations & Descriptive: Sample Space, Counting, Bayes, Tables, Center & Spread",
      descriptionAr:
        "تجربة عشوائية وفضاء عينة وحدث واحتمال كلاسيكي وتجريبي، عدّ وتباديل وتوافيق، قواعد جمع وضرب ومكمل وشرطي، استقلال وبايز وأشجار ومعدل أساسي، وصف بيانات بجداول ورسوم، مقاييس مركز وانتشار ودرجات معيارية وشواذ، ومشروع وحدة تقرير بيانات موثق.",
      descriptionEn:
        "Random experiments, sample spaces, events, classical and empirical probability; counting, permutations, and combinations; addition, multiplication, complement, and conditional rules; independence, Bayes, trees, and base rates; describing data with tables and charts; center, spread, z-scores, and outliers; and a documented data-report unit project.",
      lessonSlugs: probabilityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التوزيعات والمحاكاة (Distributions & Simulation): متغيرات وتوقع وطبيعي وعينات ومونت كارلو",
      titleEn:
        "Distributions & Simulation: Variables, Expectation, Normal, Sampling & Monte Carlo",
      descriptionAr:
        "متغيرات عشوائية منفصلة ومتصلة وقيمة متوقعة، تباين وذو حدين، بواسون وهندسية، منتظمة وأسية بلا ذاكرة، طبيعي ودرجات معيارية، توزيعات عينات وحد مركزي وخطأ معياري، ومشروع محاكاة مونت كارلو ببذرة ومقارنة نظرية.",
      descriptionEn:
        "Discrete and continuous random variables and expected value; variance and binomial; Poisson and geometric; uniform and memoryless exponential; normal and z-scores; sampling distributions, central limit, and standard error; and a Monte Carlo simulation project with seed and theory comparison.",
      lessonSlugs: probabilityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الاستدلال والختامي (Inference & Capstone): فترات ثقة وفرضيات وانحدار ودراسة كاملة",
      titleEn:
        "Inference & Capstone: Confidence Intervals, Hypotheses, Regression & Complete Study",
      descriptionAr:
        "تقدير وفترات ثقة لمتوسطات ونسب، اختبار فرضيات وقيم p وأخطاء وقوة، اختبارات t ومربع كاي وتحليل تباين، ارتباط وانحدار خطي ومتعدد واختيار نموذج وتحقق، ومشروع ختامي دراسة إحصائية كاملة بسؤال وتصميم وتحليل وحدود وتوصية بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Estimation and confidence intervals for means and proportions; hypothesis testing, p-values, errors, and power; t-tests, chi-square, and ANOVA; correlation and linear and multiple regression with model choice and validation; and a complete statistical study capstone with question, design, analysis, limits, and recommendation, 100-point rubric and certificate.",
      lessonSlugs: probabilityUnit3Lessons.map((l) => l.slug),
    },
  ],
  calculus: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "النهايات والمشتقات (Limits & Derivatives): دوال واتصال وقواعد وسلسلة وتحسين",
      titleEn:
        "Limits & Derivatives: Functions, Continuity, Rules, Chain & Optimization",
      descriptionAr:
        "دوال ومعدلات تغير وقواطع ومماسات، نهايات حدسًا وحسابًا وجانبية ولانهائية، اتصال وقيمة وسيطة، تعريف مشتقة وتقريب خطي، قواعد قوة وضرب وقسمة وسلسلة ومثلثات وأسية ولوغاريتمية، تطبيقات رتابة وتقعر وتحسين، ومشروع وحدة تحسين موثق.",
      descriptionEn:
        "Functions, rates of change, secants, and tangents; limits by intuition and computation, one-sided and infinite; continuity and intermediate value; derivative definition and linear approximation; power, product, quotient, chain, trig, exp, and log rules; monotonicity, concavity, and optimization applications; and a documented optimization unit project.",
      lessonSlugs: calculusUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التكاملات والمعادلات (Integrals & Equations): ريمان وأساسية وتطبيقات ونمو",
      titleEn:
        "Integrals & Equations: Riemann, Fundamental Theorem, Applications & Growth",
      descriptionAr:
        "مشتقات عكسية وتكاملات غير محددة، مجاميع ريمان وتكامل محدد ومساحة موقعة، نظرية أساسية وتراكم، تعويض وتجزئة، مساحة بين منحنيات وحجم دوران ومتوسط قيمة، تكاملات معتلة ولوبيتال، معادلات تفاضلية ونمو أسي ولوجستي، ومشروع وحدة نموذج نمو.",
      descriptionEn:
        "Antiderivatives and indefinite integrals; Riemann sums, definite integral, and signed area; fundamental theorem and accumulation; substitution and parts; area between curves, volume of revolution, and average value; improper integrals and L'Hôpital; differential equations and exponential and logistic growth; and a growth-model unit project.",
      lessonSlugs: calculusUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "المتسلسلات ومتعدد المتغيرات والختامي (Series, Multivariable & Capstone): تايلور وتدرج ونموذج كامل",
      titleEn:
        "Series, Multivariable & Capstone: Taylor, Gradient & Complete Model",
      descriptionAr:
        "متتاليات ومتسلسلات وتقارب واختبارات، تايلور وماكلورين وتقريب وخطأ، مشتقات جزئية وتدرج ونزول تدرجي، تكاملات مزدوجة وتحسين مقيد لاغرانج، تطبيقات تعلم آلة وفيزياء وحركة، ومشروع ختامي نموذج رياضي كامل بافتراضات وحل وتحقق وحساسية بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Sequences, series, convergence, and tests; Taylor and Maclaurin approximation and error; partial derivatives, gradient, and gradient descent; double integrals and Lagrange constrained optimization; machine learning, physics, and motion applications; and a complete mathematical model capstone with assumptions, solution, validation, and sensitivity, 100-point rubric and certificate.",
      lessonSlugs: calculusUnit3Lessons.map((l) => l.slug),
    },
  ],
  "data-science": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس من الصفر (Foundations From Zero): أدوات وPython وpandas وتنظيف وتجميع وإحصاء وتصور",
      titleEn:
        "Foundations From Zero: Tools, Python, pandas, Cleaning, Aggregation, Statistics & Visualisation",
      descriptionAr:
        "أدوات Python وجداول وأول نجاح، أساس Python للبيانات، جداول وCSV وDataFrame، تنظيف مفقود ومكرر وأنواع وشواذ، تجميع وربط وSQL، إحصاء وصفي وتوزيعات، وتصور بيانات برسوم صادقة.",
      descriptionEn:
        "Python and spreadsheet tools with a first success, Python essentials for data, tables, CSV and DataFrame, cleaning missing, duplicates, types and outliers, groupby, merge and SQL, descriptive statistics and distributions, and honest data visualisation.",
      lessonSlugs: dataScienceUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "إحصاء ونمذجة (Statistics & Modelling): احتمالات واستدلال وانحدار وتصنيف وأشجار وتجميع",
      titleEn:
        "Statistics & Modelling: Probability, Inference, Regression, Classification, Trees & Clustering",
      descriptionAr:
        "احتمالات وعينات وتحيز، استدلال وفترات ثقة وقيمة p وحجم أثر، ارتباط وانحدار خطي ومتعدد وتقييم وتسرب، تصنيف لوجستي ومصفوفة ارتباك، أشجار وغابات، وتجميع K-Means وتقليل أبعاد PCA.",
      descriptionEn:
        "Probability, sampling and bias; inference with confidence intervals, p-values and effect size; correlation, linear and multiple regression with evaluation and leakage; logistic classification and confusion matrices; trees and forests; and K-Means clustering with PCA.",
      lessonSlugs: dataScienceUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "احتراف وختامي (Professional & Capstone): خصائص وضبط وسلاسل ونصوص وتجارب ونشر ومحفظة",
      titleEn:
        "Professional & Capstone: Features, Tuning, Time Series, Text, Experiments, Deployment & Portfolio",
      descriptionAr:
        "هندسة خصائص وخطوط معالجة وتحقق متقاطع، ضبط نماذج وتنظيم وفرط تخصيص، سلاسل زمنية وتنبؤ، تصنيف نصوص عربية TF-IDF، تجارب A/B سببية، نشر ومراقبة انحراف وأخلاقيات، ومشروع محفظة ختامي بسلم 100 نقطة وشهادة.",
      descriptionEn:
        "Feature engineering, pipelines and cross-validation; model tuning, regularisation and overfitting; time-series forecasting; Arabic TF-IDF text classification; causal A/B testing; deployment, drift monitoring and ethics; and a portfolio capstone with a 100-point rubric and certificate.",
      lessonSlugs: dataScienceUnit3Lessons.map((l) => l.slug),
    },
  ],
  "business-intelligence": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس من الصفر (Foundations From Zero): لوحة أولى ومؤشرات ومصادر ونمذجة وتنظيف وDAX وتصميم",
      titleEn:
        "Foundations From Zero: First Dashboard, KPIs, Sources, Modelling, Cleaning, DAX & Design",
      descriptionAr:
        "جدول بيانات وأداة لوحات وأول لوحة مبيعات، أسئلة أعمال ومؤشرات KPI وتعريفات مقاييس، مصادر CSV وSQL وواجهات، نمذجة نجمية حقائق وأبعاد وحبيبية، تنظيف Power Query وETL، حسابات DAX وسياق تصفية، وتصميم لوحات وتجربة بصرية.",
      descriptionEn:
        "Spreadsheet, dashboard tool and first sales dashboard; business questions, KPIs and metric definitions; CSV, SQL and API sources; star-schema facts, dimensions and grain; Power Query and ETL cleaning; DAX measures and filter context; and dashboard design with visual UX.",
      lessonSlugs: businessIntelligenceUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "تحليلات وحوكمة (Analytics & Governance): SQL ومستودع وجودة وأمن وأداء وقمع وهامش",
      titleEn:
        "Analytics & Governance: SQL, Warehouse, Quality, Security, Performance, Funnel & Margin",
      descriptionAr:
        "SQL تحليلي CTE ونوافذ وتسوية، مستودع وطبقات ميدالية وتحميل تزايدي، جودة ونسب وتوثيق، أمن صفوف وحوكمة، أداء وتجميعات وتحديث تزايدي، تحليلات قمع وأفواج واحتفاظ، ومالية وعمليات هامش ومخزون وسلسلة إمداد.",
      descriptionEn:
        "Analytical SQL with CTEs, windows and reconciliation; warehouse medallion layers and incremental loading; quality, lineage and documentation; row-level security and governance; performance, aggregations and incremental refresh; funnel, cohort and retention analytics; and finance and operations margin, inventory and supply chain.",
      lessonSlugs: businessIntelligenceUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "قرار وختامي (Decision & Capstone): تنبؤ وتنبيهات وخدمة ذاتية وقصة وأدوات ولوحة معتمدة",
      titleEn:
        "Decision & Capstone: Forecast, Alerts, Self-Service, Storytelling, Tools & Certified Dashboard",
      descriptionAr:
        "تنبؤ وسيناريوهات ماذا لو وحساسية، تنبيهات وتقارير مجدولة واعتماد، خدمة ذاتية وطبقة دلالية ومقاييس موحدة، قصة بيانات وعرض تنفيذي، مقارنة Power BI وTableau وLooker وهجرة، حوكمة وكلفة وتبني وقيمة، ومشروع لوحة تنفيذية معتمدة بسلم 100 نقطة وشهادة.",
      descriptionEn:
        "Forecasting, what-if scenarios and sensitivity; alerts, scheduled reports and certification; self-service semantic layer with unified metrics; data storytelling and executive presentation; Power BI, Tableau and Looker comparison and migration; governance, cost, adoption and value; and a certified executive-dashboard capstone with a 100-point rubric and certificate.",
      lessonSlugs: businessIntelligenceUnit3Lessons.map((l) => l.slug),
    },
  ],
  "data-engineering": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والاستقبال (Foundations & Ingestion): أول خط وصيغ وSQL وETL وAPI وCDC ونمذجة نجمي",
      titleEn:
        "Foundations & Ingestion: First Pipeline, Formats, SQL, ETL, APIs, CDC & Star Modeling",
      descriptionAr:
        "دور مهندس البيانات وأول خط DuckDB آمن الإعادة، صيغ CSV وJSON وParquet وAvro ومخططات، SQL تحويلات CTE ونوافذ وإزالة تكرار ودمج، ETL بـPython بمعالجة أخطاء وسجلات وأسرار بيئة، استقبال API وملفات ومنطقة هبوط وترقيم صفحات، قواعد بيانات وCDC وعلامات مائية ونوافذ أمان، ونمذجة مستودع نجمي بحبيبية ومفاتيح بديلة وSCD. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "The data engineer role and a first idempotent DuckDB pipeline; CSV, JSON, Parquet, Avro formats and schemas; SQL transforms with CTEs, windows, deduplication, and merge; Python ETL with error handling, logging, and environment secrets; API and file ingestion with landing zone and pagination; databases, CDC, watermarks, and safety windows; and star-schema warehouse modeling with grain, surrogate keys, and SCD. Interactive simulation in the first lesson and a 60% unit gate.",
      lessonSlugs: dataEngineeringUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التحويل والحجم (Transformation & Scale): dbt وSpark وKafka وتدفق وبحيرة وجودة وAirflow",
      titleEn:
        "Transformation & Scale: dbt, Spark, Kafka, Streaming, Lakehouse, Quality & Airflow",
      descriptionAr:
        "ELT وdbt نماذج مختبرة وسلالة وتزايدي، Spark دفعي وتقسيم وخلط وانحراف، Kafka موضوعات وأقسام وإزاحات وتسليم مرة على الأقل، معالجة تدفق بنوافذ زمن حدث وعلامات ومتأخر، بحيرة Delta وIceberg بمعاملات وسفر زمني وضغط، جودة وعقود وحجر وحداثة، وتنسيق Airflow DAG وتاريخ منطقي وملء خلفي. بوابة وحدة 60%.",
      descriptionEn:
        "ELT and dbt tested models, lineage, and incremental loads; batch Spark with partitioning, shuffle, and skew; Kafka topics, partitions, offsets, and at-least-once delivery; stream processing with event-time windows, watermarks, and late data; Delta and Iceberg lakehouse with transactions, time travel, and compaction; quality, contracts, quarantine, and freshness; and Airflow DAG orchestration with logical dates and backfill. A 60% unit gate.",
      lessonSlugs: dataEngineeringUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج والختامي (Production & Capstone): اختبار ومراقبة وأمن وأداء وسحابة وتصميم ومنصة",
      titleEn:
        "Production & Capstone: Testing, Observability, Security, Performance, Cloud, Design & Platform",
      descriptionAr:
        "اختبار خطوط ونشر مستمر وبيئات وظل، مراقبة وسلالة OpenLineage وSLA وانحراف، أمن وخصوصية وحوكمة وإخفاء وحق حذف، أداء وكلفة بتقسيم وتقليم ومسح محسوب، منصات بيانات سحابية مُدارة، تصميم معمارية بمتطلبات ومقايضات وADR، ومشروع ختامي منصة بيانات متجر كاملة بروبرك 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "Pipeline testing, CI/CD, environments, and shadow runs; observability, OpenLineage lineage, SLAs, and drift; security, privacy, governance, masking, and deletion rights; performance and cost via partitioning, pruning, and measured scanning; managed cloud data platforms; architecture design with requirements, trade-offs, and ADRs; and a complete store data platform capstone with a 100-point rubric and certificate. A 60% unit gate.",
      lessonSlugs: dataEngineeringUnit3Lessons.map((l) => l.slug),
    },
  ],
  "google-cloud": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات (Foundations): مشروع وميزانية وIAM وحوسبة وتخزين وشبكة وقواعد وCloud Run",
      titleEn:
        "Foundations: Project, Budget, IAM, Compute, Storage, Network, Databases & Cloud Run",
      descriptionAr:
        "أول مشروع وميزانية تنبيه قبل مورد مدفوع وgcloud وCloud Shell، تسلسل هرمي وIAM وحسابات خدمة بأقل امتياز، Compute Engine بمناطق ووسوم جدار وحذف واعٍ بالكلفة، Cloud Storage دلاء وطبقات ودورة حياة وروابط موقعة، VPC وفرعيات وجدار وNAT ووصول خاص، قواعد Cloud SQL وFirestore وBigtable بوصول خاص ونسخ مجربة، ونشر Cloud Run بمراجعات وحركة تدريجية وتراجع. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "First project with a budget alert before paid resources, gcloud, and Cloud Shell; hierarchy, IAM, and least-privilege service accounts; Compute Engine with zones, firewall tags, and cost-aware deletion; Cloud Storage buckets, classes, lifecycle, and signed URLs; VPC, subnets, firewall, NAT, and private access; Cloud SQL, Firestore, and Bigtable databases with private access and tested backups; and Cloud Run deployment with revisions, gradual traffic, and rollback. Interactive simulation in the first lesson and a 60% unit gate.",
      lessonSlugs: googleCloudUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "خدمات المنصة (Platform Services): GKE ودوال وPub/Sub وBigQuery وخطوط وحافة وTerraform",
      titleEn:
        "Platform Services: GKE, Functions, Pub/Sub, BigQuery, Pipelines, Edge & Terraform",
      descriptionAr:
        "GKE Autopilot ونشر وخدمة وفحوص وتوسع، دوال أحداث آمنة إعادة بمشغلات، Pub/Sub موضوعات واشتراكات وإقرار ورسائل ميتة، BigQuery مقسم مجمع وتجربة جافة وكلفة مسح، Dataflow وBeam وDataproc وComposer خطوط مدارة، حافة موازنة وCDN وDNS وشهادات وArmor، وبنية Terraform ككود بحالة بعيدة وخطة مراجعة وانحراف. بوابة وحدة 60%.",
      descriptionEn:
        "GKE Autopilot with deployments, services, probes, and scaling; idempotent event functions with triggers; Pub/Sub topics, subscriptions, acknowledgement, and dead letters; partitioned and clustered BigQuery with dry runs and scan cost; Dataflow, Beam, Dataproc, and Composer managed pipelines; load-balancing, CDN, DNS, certificates, and Armor edge; and Terraform infrastructure as code with remote state, reviewed plans, and drift. A 60% unit gate.",
      lessonSlugs: googleCloudUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والختامي (Operations & Capstone): مراقبة وأمن ونشر وموثوقية وكلفة وتصميم ومنصة",
      titleEn:
        "Operations & Capstone: Observability, Security, Delivery, Reliability, Cost, Design & Platform",
      descriptionAr:
        "مراقبة سجلات ومقاييس وتتبع وتنبيهات وSLO وميزانية خطأ، أمن KMS وSecret Manager وسياسات منظمة وVPC-SC وتدقيق، نشر Cloud Build وArtifact Registry ببوابات وتراجع، موثوقية واسترداد RTO وRPO ونسخ مجربة وتجربة سقوط، كلفة FinOps بوسوم وخمول وحقوق حجم والتزامات، تصميم معمارية وترحيل مرحلي وADR، ومشروع ختامي منصة متجر سحابية كاملة بروبرك 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "Observability with logs, metrics, tracing, alerts, SLOs, and error budgets; KMS and Secret Manager security with organization policies, VPC-SC, and audit; Cloud Build and Artifact Registry delivery with gates and rollback; reliability and RTO/RPO recovery with tested backups and failure drills; FinOps cost with labels, idle, rightsizing, and commitments; architecture design with phased migration and ADRs; and a complete cloud store platform capstone with a 100-point rubric and certificate. A 60% unit gate.",
      lessonSlugs: googleCloudUnit3Lessons.map((l) => l.slug),
    },
  ],
  "site-reliability-engineering": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات الموثوقية والأهداف (Reliability Foundations & SLOs): Toil وتوافر وميزانية خطأ ومراقبة وملاحظة وتنبيه",
      titleEn:
        "Reliability Foundations & SLOs: Toil, Availability, Error Budget, Monitoring, Observability & Alerting",
      descriptionAr:
        "موثوقية من منظور مستخدم وعمل يدوي متكرر، رياضيات توافر ومئويات، SLI/SLO/SLA وميزانية خطأ وسياستها، إشارات ذهبية وRED/USE بـPrometheus، مقاييس وسجلات وتتبعات OpenTelemetry، تنبيه معدل احتراق ومناوبة وكتيبات، ولوحات ومشروع SLO متجر كامل.",
      descriptionEn:
        "User-perspective reliability and toil, availability and percentile math, SLI/SLO/SLA and error-budget policy, golden signals and RED/USE with Prometheus, OpenTelemetry metrics/logs/traces, burn-rate alerting, on-call and runbooks, dashboards and a complete store SLO project.",
      lessonSlugs: sreUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "تشغيل إنتاج وحوادث (Production Operations & Incidents): إدارة واستكشاف ومراجعة وسعة وأداء وأنماط وإطلاق",
      titleEn:
        "Production Operations & Incidents: Management, Troubleshooting, Review, Capacity, Performance, Patterns & Release",
      descriptionAr:
        "إدارة حوادث خطورة وأدوار وقائد، منهجية استكشاف فرضيات وتخفيف، مراجعة بلا لوم وإجراءات بمالك، تخطيط سعة واختبار حمل، عنق زجاجة وكاش وطوابير وفشل متسلسل، مهلات وإعادة وقاطع دائرة وضغط عكسي، وإطلاق Canary وأعلام ميزات ورجوع آمن.",
      descriptionEn:
        "Incident severity, roles, and commander; hypothesis troubleshooting and mitigation; blameless review with owned actions; capacity planning and load testing; bottlenecks, cache, queues, cascading failure; timeouts, retries, circuit breaker, backpressure; canary release, feature flags, safe rollback.",
      lessonSlugs: sreUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "مرونة وتوسع وختامي (Resilience, Scale & Capstone): أتمتة وفوضى واستعادة وأمن وكلفة وتنظيم وجاهزية",
      titleEn:
        "Resilience, Scale & Capstone: Automation, Chaos, Recovery, Security, Cost, Organization & Readiness",
      descriptionAr:
        "أتمتة وبنية ككود وإزالة Toil بحدود، هندسة فوضى وأيام محاكاة آمنة، استعادة كوارث RTO/RPO متعددة مناطق، أمن أقل امتياز وأسرار وتدقيق، كلفة موثوقية FinOps ومقايضات، تنظيم SRE ومراجعة جاهزية PRR، ومشروع ختامي جاهزية إنتاج موسم ذروة بمحاكاة حادثة وروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Automation, infrastructure as code, bounded toil elimination; safe chaos engineering and game days; multi-region disaster recovery RTO/RPO; least-privilege, secrets, and audit security; reliability-cost FinOps trade-offs; SRE organization and production readiness review; and a peak-season production-readiness capstone with incident simulation, 100-point rubric, and certificate.",
      lessonSlugs: sreUnit3Lessons.map((l) => l.slug),
    },
  ],
  "object-oriented-programming": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات كائنية (OOP Foundations): كائنات وخصائص ومنشئات وتغليف وتجريد ووراثة وتعدد أشكال",
      titleEn:
        "OOP Foundations: Objects, Attributes, Constructors, Encapsulation, Abstraction, Inheritance & Polymorphism",
      descriptionAr:
        "كائنات وفئات ونسخ من الصفر بـPython، خصائص وتوابع وself وحالة، منشئات __init__ وثوابت كائن، تغليف وproperty واتفاق خصوصية، تجريد وواجهات ABC وProtocol، وراثة وsuper وتجاوز، وتعدد أشكال وكتابة بطة على نظام مكتبة.",
      descriptionEn:
        "Objects, classes, and instances from zero in Python; attributes, methods, self, and state; __init__ constructors and invariants; encapsulation, property, and privacy conventions; abstraction with ABC and Protocol interfaces; inheritance, super, and overriding; polymorphism and duck typing on a library system.",
      lessonSlugs: oopUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "تصميم متقدم (Advanced Design): تركيب وSOLID وقيم مجمدة وتوابع خاصة واستثناءات وأنواع عامة",
      titleEn:
        "Advanced Design: Composition, SOLID, Frozen Values, Dunder Methods, Exceptions & Generics",
      descriptionAr:
        "تركيب فوق وراثة وتفويض وحقن اعتماديات، مسؤولية واحدة ومفتوح للإضافة، ليسكوف وفصل واجهات وعكس اعتماد، فئات بيانات وكائنات قيمة مجمدة، تمثيل ومساواة وتجزئة وحاويات، استثناءات مجال ومديرو سياق وانتقالات حالة، وأنواع عامة Generics وبروتوكولات.",
      descriptionEn:
        "Composition over inheritance, delegation, and dependency injection; single responsibility and open/closed; Liskov, interface segregation, and dependency inversion; dataclasses and frozen value objects; repr, equality, hashing, and containers; domain exceptions, context managers, and state transitions; generics and protocols.",
      lessonSlugs: oopUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "أنماط ونمذجة وختامي (Patterns, Modeling & Capstone): تصميم ومجال واختبار وإعادة هيكلة ومكتبة",
      titleEn:
        "Patterns, Modeling & Capstone: Design Patterns, Domain, Testing, Refactoring & Library",
      descriptionAr:
        "أنماط إنشائية مصنع وبنّاء، هيكلية محول ومزخرف وواجهة، سلوكية استراتيجية ومراقب وحالة، نمذجة مجال كيانات ومجمعات ومستودعات، اختبار وهميات ومحاكاة وعقود، إعادة هيكلة كود قديم وأنماط مضادة، ومشروع ختامي نظام مكتبة إعارة وحجز وغرامات بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Creational factory and builder patterns; structural adapter, decorator, and facade; behavioral strategy, observer, and state; domain modeling with entities, aggregates, and repositories; testing with fakes, mocks, and contracts; legacy refactoring and anti-patterns; and a library lending, reservation, and fines capstone with 100-point rubric and certificate.",
      lessonSlugs: oopUnit3Lessons.map((l) => l.slug),
    },
  ],
  "design-patterns": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والإنشاء (Foundations & Creational): اقتران وSOLID ومفرد ومصانع وباني ونموذج أولي",
      titleEn:
        "Foundations & Creational: Coupling, SOLID, Singleton, Factories, Builder & Prototype",
      descriptionAr:
        "اقتران وتماسك وتركيب مقابل وراثة ومبادئ SOLID الخمسة، ثم أنماط إنشاء: مفرد ببديل حقن، مصنع بسجل أنواع، مصنع مجرد بعائلات متناسقة، باني بخطوات متسلسلة وتحقق، ونموذج أولي بنسخ سطحي وعميق وسجل نماذج. بوابة وحدة 60%.",
      descriptionEn:
        "Coupling, cohesion, composition over inheritance, and the five SOLID principles, then creational patterns: Singleton with injection alternative, Factory with type registry, Abstract Factory with consistent families, Builder with chained steps and validation, and Prototype with shallow/deep copy and a registry. 60% unit gate.",
      lessonSlugs: patternsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "البنية (Structural): محوّل وجسر ومركّب ومزخرف وواجهة مبسطة ووزن خفيف ووكيل",
      titleEn:
        "Structural: Adapter, Bridge, Composite, Decorator, Facade, Flyweight & Proxy",
      descriptionAr:
        "أنماط بنية تركّب كائنات بمرونة: محوّل يترجم واجهات، جسر يفصل بُعدين، مركّب يوحد مفردًا ومجموعة، مزخرف يكدس سلوكًا، واجهة مبسطة تخفي نظامًا فرعيًا، وزن خفيف يشارك حالة، ووكيل يتحكم في وصول. بوابة وحدة 60%.",
      descriptionEn:
        "Structural patterns composing objects flexibly: Adapter translating interfaces, Bridge separating two dimensions, Composite unifying single and group, Decorator stacking behavior, Facade hiding a subsystem, Flyweight sharing state, and Proxy controlling access. 60% unit gate.",
      lessonSlugs: patternsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "السلوك والختامي (Behavioral & Capstone): استراتيجية ومراقب وحالة وأمر ومشروع دفع",
      titleEn:
        "Behavioral & Capstone: Strategy, Observer, State, Command & Checkout Project",
      descriptionAr:
        "أنماط سلوك تنظم تواصل كائنات وتغيرها: استراتيجية وقالب ومراقب ووسيط وحالة وأمر وتذكار ومكرر وسلسلة مسؤولية وزائر ومفسر، ومشروع ختامي نظام دفع يجمع ستة أنماط بروبرك 100 نقطة. بوابة وحدة 60% وشهادة.",
      descriptionEn:
        "Behavioral patterns organizing object communication and change: Strategy, Template Method, Observer, Mediator, State, Command, Memento, Iterator, Chain of Responsibility, Visitor, and Interpreter, plus a checkout capstone combining six patterns with a 100-point rubric. 60% unit gate and certificate.",
      lessonSlugs: patternsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "software-architecture": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والبنية الداخلية (Foundations & Internal Structure): سمات ومقايضات وطبقات ووحدات وسياقات",
      titleEn:
        "Foundations & Internal Structure: Attributes, Trade-offs, Layers, Modules & Contexts",
      descriptionAr:
        "سمات جودة مرقمة وسيناريوهات ومتطلبات معمارية مهمة وقيود ومقايضات مرجحة وقانون كونواي، ثم بنية داخلية: طبقية وأحادي معياري وسداسية ونظيفة وMVC وعميل وخادم وDDD بسياقات محددة وتجميعات. بوابة وحدة 60%.",
      descriptionEn:
        "Numbered quality attributes and scenarios, architecturally significant requirements, constraints, weighted trade-offs, and Conway's law, then internal structure: layered, modular monolith, hexagonal and clean, MVC and client-server, and DDD bounded contexts and aggregates. 60% unit gate.",
      lessonSlugs: swArchUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الأنظمة الموزعة (Distributed Systems): خدمات وأحداث ورسائل وAPI وبيانات وتوسع",
      titleEn:
        "Distributed Systems: Services, Events, Messaging, APIs, Data & Scaling",
      descriptionAr:
        "خدمات مصغرة بحدود قدرة عمل واتساق لاحق وعدم تكرار، معمارية أحداث ورسائل وطوابير ونشر واشتراك، تصميم API بعقود قابلة تطور، معمارية بيانات وCQRS ومصدر أحداث، تخزين مؤقت بمئويات زمن، وتوسع وموازنة حمل بلا حالة. بوابة وحدة 60%.",
      descriptionEn:
        "Microservices with business-capability boundaries, eventual consistency, and idempotency; event architecture, messaging, queues, and pub/sub; API design with evolvable contracts; data architecture with CQRS and event sourcing; caching with latency percentiles; and stateless scalability and load balancing. 60% unit gate.",
      lessonSlugs: swArchUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والتطور والختامي (Operations, Evolution & Capstone): موثوقية وأمن ومراقبة ونشر وتوثيق",
      titleEn:
        "Operations, Evolution & Capstone: Reliability, Security, Observability, Deployment & Documentation",
      descriptionAr:
        "موثوقية بمهلات وإعادة وقاطع دائرة وتدهور رشيق، أمن بحدود ثقة وأقل امتياز ودفاع بطبقات، مراقبة بسجلات وقياسات وتتبع، نشر وسحابة وCI/CD وإطلاق تدريجي، وثائق ADR وC4 ومراجعة سيناريوهات وخنق تدريجي، ومشروع ختامي منصة تجارة موثقة القرارات بروبرك 100 نقطة. بوابة وحدة 60% وشهادة.",
      descriptionEn:
        "Reliability with timeouts, retries, circuit breakers, and graceful degradation; security with trust boundaries, least privilege, and defense in depth; observability with logs, metrics, and traces; deployment, cloud, CI/CD, and gradual release; ADR and C4 documentation, scenario review, and gradual strangling; plus a decision-documented commerce platform capstone with a 100-point rubric. 60% unit gate and certificate.",
      lessonSlugs: swArchUnit3Lessons.map((l) => l.slug),
    },
  ],
  "system-design": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والتوسع (Foundations & Scaling): نظام ومتطلبات وتقدير وطلب وقواعد وذاكرة وطوابير",
      titleEn:
        "Foundations & Scaling: Systems, Requirements, Estimation, Requests, Databases, Cache & Queues",
      descriptionAr:
        "ما النظام والمقايضات من متجر صغير، متطلبات وظيفية وغير وظيفية وتقدير طلبات وذروة وتخزين وتوافر، رحلة طلب عبر DNS وHTTP وواجهات API بلا حالة، توسع عمودي وأفقي وموازنة حمل وفحص صحة ونقاط فشل وحيدة، قواعد SQL وNoSQL ومعاملات وفهارس واختيار تخزين، تخزين مؤقت وCDN ومدة صلاحية وإبطال ونسبة إصابة، وطوابير رسائل ومعالجة غير متزامنة وإعادة محاولة وخطاب موتى وثبات عند التكرار.",
      descriptionEn:
        "What a system is and trade-offs from a small shop; functional and non-functional requirements with request, peak, storage, and availability estimation; the request journey through DNS, HTTP, and stateless APIs; vertical and horizontal scaling, load balancing, health checks, and single points of failure; SQL and NoSQL databases, transactions, indexes, and storage choice; caching, CDN, TTL, invalidation, and hit ratio; and message queues, asynchronous processing, retries, dead letters, and idempotency.",
      lessonSlugs: systemDesignUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "قلب الأنظمة الموزعة (Distributed Core): تكرار واتساق وتجزئة وخدمات وبحث ووسائط وموثوقية",
      titleEn:
        "Distributed Core: Replication, Consistency, Sharding, Services, Search, Media & Reliability",
      descriptionAr:
        "تكرار قائد وتابعين واتساق قوي ونهائي وتأخر نسخ ونظرية CAP ونصاب، تجزئة ومفتاح تجزئة ونقاط ساخنة وتجزئة متسقة وعقد افتراضية، تحديد معدل بدلو رموز وإعادة محاولة بعشوائية وقاطع دائرة ومفاتيح ثبات، متراص وخدمات مصغرة وبوابة API واكتشاف خدمات ومتراص موزع، بحث بفهرس معكوس وترتيب وخلاصات هجينة وخطوط بيانات، تخزين كائنات ورفع مباشر بروابط موقعة ومعالجة وسائط وبث متكيف، وموثوقية وتكرار وتجاوز فشل ومراقبة بسجلات ومقاييس وتتبع وSLO وميزانية خطأ.",
      descriptionEn:
        "Leader-follower replication, strong and eventual consistency, replica lag, CAP theorem, and quorums; sharding, shard keys, hot spots, consistent hashing, and virtual nodes; token-bucket rate limiting, jittered retries, circuit breakers, and idempotency keys; monolith, microservices, API gateway, service discovery, and the distributed monolith; inverted-index search, ranking, hybrid feeds, and data pipelines; object storage, direct signed upload, media processing, and adaptive streaming; and reliability, redundancy, failover, observability with logs, metrics, and tracing, SLOs, and error budgets.",
      lessonSlugs: systemDesignUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "تصميم أنظمة كاملة والختامي (Complete System Design & Capstone): روابط ومحادثة وخلاصة ومتجر وفيديو ومنصة تعليم",
      titleEn:
        "Complete System Design & Capstone: Links, Chat, Feed, Store, Video & Learning Platform",
      descriptionAr:
        "منهجية تصميم كاملة على مختصر روابط بتقدير ومفاتيح أساس 62 وتوجيه 301 و302، محادثة فورية باتصال دائم وترتيب متسلسل وتسليم موثوق وحضور، خلاصة اجتماعية هجينة وعلاقات متابعة وترتيب صلة ودفاع سبام، متجر ودفع بحجز مخزون ذري وبوابة دفع ومفتاح ثبات وسجل قيود، بث فيديو ومشاركة ملفات برفع مجزأ ومعالجة متوازية وقطع متكيفة وصلاحيات، أمن طبقات وتكلفة لكل ألف مستخدم ومقايضات مبررة ومنهجية مقابلة، ومشروع ختامي تصميم منصة تعليم عربية كاملة بملف تصميم ورسم معمارية وسلّم تقييم 100 نقطة ودفاع وشهادة.",
      descriptionEn:
        "Complete design method on a URL shortener with estimation, base-62 keys, and 301/302 redirects; instant chat with persistent connections, sequence ordering, reliable delivery, and presence; hybrid social feed with follow graph, relevance ranking, and spam defense; e-commerce and payments with atomic stock reservation, payment gateway, idempotency keys, and ledger; video streaming and file sharing with chunked upload, parallel processing, adaptive chunks, and permissions; layered security, cost per thousand users, justified trade-offs, and interview method; and a capstone designing a complete Arabic learning platform with design document, architecture diagram, 100-point rubric, defense, and certificate.",
      lessonSlugs: systemDesignUnit3Lessons.map((l) => l.slug),
    },
  ],
  dart: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات (Foundations): لماذا Dart ومتغيرات وأمان null وتحكم ودوال ومجموعات",
      titleEn:
        "Foundations: Why Dart, Variables, Null Safety, Control Flow, Functions & Collections",
      descriptionAr:
        "لماذا Dart ومتى وعلاقتها بـFlutter وإعداد DartPad وSDK وأول برنامج، متغيرات وأنواع واستنتاج وfinal وconst، أمان من null بعمق late وrequired و! و?. و??، تحكم وحلقات وتعبير switch، دوال وإغلاقات ومعاملات مسماة واختيارية، مجموعات list وset وmap وانتشار وcollection-if/for، وعمليات وظيفية map وwhere وfold وsort. محاكاة تفاعلية في الدرس الأول وبوابة وحدة 60%.",
      descriptionEn:
        "Why Dart, when to use it, its Flutter relationship, DartPad/SDK setup and a first program; variables, types, inference, final and const; deep null safety with late, required, !, ?. and ??; control flow, loops and switch expressions; functions, closures and named/optional parameters; list/set/map collections with spread and collection-if/for; and functional map/where/fold/sort operations. First-lesson interactive simulation and a 60% unit gate.",
      lessonSlugs: dartUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الكائنية وDart الحديثة (OOP & Modern Dart): classes ووراثة وmixins وpatterns وgenerics وasync",
      titleEn:
        "OOP & Modern Dart: Classes, Inheritance, Mixins, Patterns, Generics & Async",
      descriptionAr:
        "classes وconstructors بأنواعها وfactory وconst وخصوصية، وراثة وabstract وinterfaces وتعدد أشكال، mixins وextensions، enums محسّنة وrecords وpatterns وتفكيك، generics وحدودها، معالجة أخطاء try وon وrethrow واستثناءات مخصصة، وasync وfutures وawait وFuture.wait ومهلات. بوابة وحدة 60%.",
      descriptionEn:
        "Classes and every constructor kind including factory and const, plus privacy; inheritance, abstract classes, interfaces and polymorphism; mixins and extensions; enhanced enums, records, patterns and destructuring; generics and bounds; error handling with try/on/rethrow and custom exceptions; and async, futures, await, Future.wait and timeouts. 60% unit gate.",
      lessonSlugs: dartUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "الإنتاج وجسر Flutter (Production & Flutter Bridge): streams وJSON وحزم واختبار ومشروع ختامي",
      titleEn:
        "Production & Flutter Bridge: Streams, JSON, Packages, Testing & Capstone",
      descriptionAr:
        "streams وStreamController وإلغاء اشتراك وبث متعدد، ملفات وJSON ونماذج fromJson وtoJson آمنة الأنواع، حزم pub وpubspec وإصدارات دلالية وhttp، اختبار package:test ومجموعات وتجهيز، محلل ومنسق وتوثيق dart doc، جسر صريح إلى Flutter يفرّق اللغة عن الإطار وwidgets وStatefulWidget، ومشروع ختامي وحدة تحكم مدير مهام بحفظ JSON واختبارات وسلّم تقييم 100 نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "Streams, StreamController, subscription cancellation and broadcast; files, JSON and type-safe fromJson/toJson models; pub packages, pubspec, semantic versioning and http; package:test testing with groups and setup; analyzer, formatter and dart doc; an explicit Flutter bridge separating language from framework with widgets and StatefulWidget; and a console task-manager capstone with JSON persistence, tests, a 100-point rubric and a certificate. 60% unit gate.",
      lessonSlugs: dartUnit3Lessons.map((l) => l.slug),
    },
  ],
  "web-performance": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والقياس (Foundations & Measurement): كلفة بطء ومسار حرج وCore Web Vitals وقياس ميداني ومخبري وأدوات",
      titleEn:
        "Foundations & Measurement: Cost of Slowness, Critical Path, Core Web Vitals, Field and Lab Measurement, and Tools",
      descriptionAr:
        "لماذا أداء الويب وكلفته على العمل والمستخدم بلا أرقام مخترعة، خط أنابيب عرض ومسار حرج من HTML إلى بكسلات، مقاييس LCP وINP وCLS بحدود p75 وتفكيك مراحلها، قياس ميداني ومخبري ونسب مئوية وCrUX وweb-vitals، Lighthouse بفرص وتشخيصات بلا عبادة درجة، لوحة Performance في DevTools ومهام طويلة، وWebPageTest وقراءة شلال وسلاسل اكتشاف وزيارة متكررة. بوابة وحدة 60%.",
      descriptionEn:
        "Why web performance and its business and user cost without invented numbers; rendering pipeline and critical path from HTML to pixels; LCP, INP, and CLS metrics with p75 thresholds and phase decomposition; field versus lab measurement with percentiles, CrUX, and web-vitals; Lighthouse opportunities and diagnostics without score worship; DevTools Performance panel and long tasks; and WebPageTest waterfall reading, discovery chains, and repeat view. 60% unit gate.",
      lessonSlugs: webPerformanceUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "تحسين الواجهة (Frontend Optimization): حزمة وتقسيم وكسل وهز وصور وخطوط ومهام وعمال وكاش",
      titleEn:
        "Frontend Optimization: Bundle, Splitting, Laziness, Shaking, Images, Fonts, Tasks, Workers, and Cache",
      descriptionAr:
        "تحليل حزمة وتقسيم كود حسب مسار ومكون ثقيل، تحميل كسول لأسفل الشاشة وهز شجرة كود ميت، صور حديثة AVIF وWebP متجاوبة بـsrcset وsizes واتجاه فني، خطوط ويب بأوزان قليلة وتلميحات preload وpreconnect بلا إسراف، مهام JavaScript طويلة وخيط رئيسي وتقسيم وتسليم، عمال ويب لنقل حساب ثقيل خارج خيط رئيسي، وتخزين HTTP بترويسات وبصمات أسماء واستراتيجية أصول ومستندات وAPI. بوابة وحدة 60%.",
      descriptionEn:
        "Bundle analysis and code splitting by route and heavy component; lazy loading below the fold and tree shaking dead code; modern AVIF/WebP responsive images with srcset, sizes, and art direction; web fonts with few weights and preload/preconnect hints without waste; long JavaScript tasks, main thread, splitting, and yielding; web workers moving heavy computation off the main thread; and HTTP caching with headers, filename fingerprints, and asset/document/API strategy. 60% unit gate.",
      lessonSlugs: webPerformanceUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التوصيل والخادم والإنتاج والختامي (Delivery, Backend, Production & Capstone): CDN وضغط وAPI وحمل ومراقبة وميزانية وتدقيق",
      titleEn:
        "Delivery, Backend, Production & Capstone: CDN, Compression, API, Load, Monitoring, Budget, and Audit",
      descriptionAr:
        "شبكات توصيل محتوى وحافة وعمال خدمة باستراتيجيات كاش وتحديث آمن، ضغط Brotli وgzip وبروتوكولات HTTP/2 وHTTP/3، أداء API وقاعدة بيانات من N+1 وفهارس وتجميع اتصالات وحمولة، اختبار حمل k6 بمستخدمين افتراضيين وعتبات وقراءة نسب مئوية بتصريح وأمان، مراقبة مستخدم حقيقي RUM وبروفايل إنتاجي وتنبيه تراجع، ميزانيات أداء وبوابات CI تمنع تراجعًا قبل نشر، ومشروع ختامي تدقيق أداء موقع حقيقي البنية بسلّم تقييم مئة نقطة وشهادة. بوابة وحدة 60%.",
      descriptionEn:
        "CDN edge and service workers with cache strategies and safe updating; Brotli/gzip compression and HTTP/2 and HTTP/3 protocols; API and database performance from N+1, indexes, connection pooling, and payload; k6 load testing with virtual users, thresholds, and percentile reading under authorization and safety; real-user monitoring, production profiling, and regression alerting; performance budgets and CI gates preventing regression before release; and a capstone audit of a real-structured site with a 100-point rubric and certificate. 60% unit gate.",
      lessonSlugs: webPerformanceUnit3Lessons.map((l) => l.slug),
    },
  ],
};

export function getCourseLessonsSummary(
  courseSlug: string,
): CourseLessonSummary[] {
  if (courseSlug === "html") {
    return htmlLessons.map((lesson) => ({
      slug: lesson.slug,
      titleAr: lesson.title.ar,
      titleEn: lesson.title.en,
      duration: lesson.duration,
      quiz: lesson.quiz ?? [],
    }));
  }

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return [];

  return course.lessons.map((lesson) => ({
    slug: lesson.slug,
    titleAr: lesson.titleAr,
    titleEn: lesson.titleEn,
    duration: lesson.duration,
    quiz: lesson.quiz,
  }));
}

export function getCourseModules(courseSlug: string): CourseModule[] {
  const predefined = MODULES_BY_COURSE[courseSlug];
  if (predefined) return predefined;

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return [];

  return [
    {
      id: "module-1",
      order: 1,
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      descriptionAr: course.descriptionAr,
      descriptionEn: course.descriptionEn,
      lessonSlugs: course.lessons.map((lesson) => lesson.slug),
    },
  ];
}

export function getModuleForLesson(
  courseSlug: string,
  lessonSlug: string,
): {
  module: CourseModule;
  moduleIndex: number;
  lessonOrderInModule: number;
} | null {
  const modules = getCourseModules(courseSlug);
  for (let i = 0; i < modules.length; i += 1) {
    const mod = modules[i];
    const idx = mod.lessonSlugs.indexOf(lessonSlug);
    if (idx !== -1) {
      return { module: mod, moduleIndex: i, lessonOrderInModule: idx + 1 };
    }
  }
  return null;
}

/**
 * Picks quiz questions in round-robin order across a set of lessons
 * so every lesson in the module is fairly represented in the exam.
 */
function sampleRoundRobin(
  lessons: CourseLessonSummary[],
  maxQuestions: number,
): LessonQuizQuestion[] {
  const selected: LessonQuizQuestion[] = [];
  const maxDepth = Math.max(0, ...lessons.map((l) => l.quiz.length));

  for (
    let depth = 0;
    depth < maxDepth && selected.length < maxQuestions;
    depth += 1
  ) {
    for (const lesson of lessons) {
      const q = lesson.quiz[depth];
      if (q) {
        selected.push(q);
        if (selected.length >= maxQuestions) break;
      }
    }
  }

  return selected;
}

export function buildModuleExamQuestions(
  courseSlug: string,
  moduleId: string,
  maxQuestions = 12,
): LessonQuizQuestion[] {
  const modules = getCourseModules(courseSlug);
  const mod = modules.find((item) => item.id === moduleId);
  if (!mod) return [];

  const allLessons = getCourseLessonsSummary(courseSlug);
  const bySlug = new Map(allLessons.map((lesson) => [lesson.slug, lesson]));
  const moduleLessons = mod.lessonSlugs
    .map((slug) => bySlug.get(slug))
    .filter((lesson): lesson is CourseLessonSummary => Boolean(lesson));

  return sampleRoundRobin(moduleLessons, maxQuestions);
}

export function buildFinalExamQuestions(
  courseSlug: string,
  maxQuestions = 20,
): LessonQuizQuestion[] {
  const modules = getCourseModules(courseSlug);
  const allLessons = getCourseLessonsSummary(courseSlug);
  const bySlug = new Map(allLessons.map((lesson) => [lesson.slug, lesson]));

  const perModuleTarget = Math.max(
    1,
    Math.ceil(maxQuestions / Math.max(1, modules.length)),
  );
  const pool: LessonQuizQuestion[] = [];

  for (const mod of modules) {
    const modLessons = mod.lessonSlugs
      .map((slug) => bySlug.get(slug))
      .filter((lesson): lesson is CourseLessonSummary => Boolean(lesson));
    pool.push(...sampleRoundRobin(modLessons, perModuleTarget));
  }

  return pool.slice(0, maxQuestions);
}

export function getCourseMeta(courseSlug: string): {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
} | null {
  if (courseSlug === "html") {
    return {
      slug: "html",
      code: "HTML",
      titleAr: "تعلم HTML",
      titleEn: "Learn HTML",
    };
  }

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return null;

  return {
    slug: course.slug,
    code: course.code,
    titleAr: course.titleAr,
    titleEn: course.titleEn,
  };
}
