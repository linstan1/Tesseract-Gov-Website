/**
 * SSR / SSG entry point.
 * Imports every route synchronously (no lazy) so renderToString resolves
 * the full tree without Suspense fallback. The client entry (index.tsx)
 * keeps lazy + Suspense for runtime code splitting.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter, Routes, Route } from 'react-router';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { HowToBuy } from './pages/HowToBuy';
import { Capabilities } from './pages/Capabilities';
import { UseCases } from './pages/UseCases';
import { Research } from './pages/Research';
import { Industries } from './pages/Industries';
import { IndustryPage } from './pages/industries/IndustryPage';
import { Partnerships } from './pages/Partnerships';
import { Compliance } from './pages/Compliance';
import { Accessibility } from './pages/Accessibility';
import { DataProtectionPolicy } from './pages/policies/DataProtectionPolicy';
import { InformationSecurityPolicy } from './pages/policies/InformationSecurityPolicy';
import { ModernSlaveryStatement } from './pages/policies/ModernSlaveryStatement';
import { CarbonReductionPlan } from './pages/policies/CarbonReductionPlan';
import { BusinessContinuityPlan } from './pages/policies/BusinessContinuityPlan';
import { EqualOpportunitiesPolicy } from './pages/policies/EqualOpportunitiesPolicy';
import { Feedback } from './pages/Feedback';
import { About } from './pages/About';
import { OpenSource } from './pages/research/OpenSource';
import { WelshGovernment } from './pages/research/WelshGovernment';
import { NationalDigitalTwin } from './pages/research/NationalDigitalTwin';
import { BridgeAI } from './pages/research/BridgeAI';
import { Kalgera } from './pages/research/Kalgera';
import { WastewaterDataQuality } from './pages/research/WastewaterDataQuality';
import { AerialPhotographyHeritage } from './pages/research/AerialPhotographyHeritage';
import { ZeroEmissionAviation } from './pages/research/ZeroEmissionAviation';
import { WrapFoodWaste } from './pages/research/WrapFoodWaste';
import { AesHeritage } from './pages/research/AesHeritage';
import { ConnectiveProductCyberIncidents } from './pages/research/ConnectiveProductCyberIncidents';
import { FairScientificData } from './pages/research/FairScientificData';
import { IesHqdmCrosswalk } from './pages/research/IesHqdmCrosswalk';
import { IndustrialOntologyCrosswalks } from './pages/research/IndustrialOntologyCrosswalks';
import { ParametricPayoutAssurance } from './pages/research/ParametricPayoutAssurance';
import { ConstructionStandardsCrosswalks } from './pages/research/ConstructionStandardsCrosswalks';
import { NeurosymbolicSpaceKg } from './pages/research/NeurosymbolicSpaceKg';
import { RailContractsCalendar } from './pages/research/RailContractsCalendar';
import { RailReuseFigures } from './pages/research/RailReuseFigures';
import { TrainFleetAge } from './pages/research/TrainFleetAge';
import { RailMaterialPilot } from './pages/research/RailMaterialPilot';
import { WasteReportingLoss } from './pages/research/WasteReportingLoss';
import { FinancialAnswerVerification } from './pages/research/FinancialAnswerVerification';
import { InvestmentFundOntology } from './pages/research/InvestmentFundOntology';
import { InsuranceRegisterOntology } from './pages/research/InsuranceRegisterOntology';
import { LearningStandardsOntology } from './pages/research/LearningStandardsOntology';
import { MediaAttentionOntology } from './pages/research/MediaAttentionOntology';
import { ScholarlyRecordOntology } from './pages/research/ScholarlyRecordOntology';
import { EnterpriseKnowledgeOntology } from './pages/research/EnterpriseKnowledgeOntology';
import { SpaceMetricsCrosswalk } from './pages/research/SpaceMetricsCrosswalk';
import { Ies4TurtleLanguageModel } from './pages/research/Ies4TurtleLanguageModel';
import { OntologyCorrectnessBench } from './pages/research/OntologyCorrectnessBench';
import { ShaclShapesNotVocabulary } from './pages/research/ShaclShapesNotVocabulary';
import { SemanticIntegrityDetectionDelta } from './pages/research/SemanticIntegrityDetectionDelta';
import { SymbolExistenceBox } from './pages/research/SymbolExistenceBox';
import { FoundryGradeMachineOntologies } from './pages/research/FoundryGradeMachineOntologies';
import { NeuroSymbolicVerificationDirection } from './pages/research/NeuroSymbolicVerificationDirection';
import { CertifiedDenotation } from './pages/research/CertifiedDenotation';
import { BioKgTriage } from './pages/research/BioKgTriage';
import { CopulaCoupledUncertainty } from './pages/research/CopulaCoupledUncertainty';
import { VerifiaBench } from './pages/research/VerifiaBench';
import { ProofCarryingGatekeeper } from './pages/research/ProofCarryingGatekeeper';
import { AssureHealth } from './pages/research/AssureHealth';
import { BiologyOntologyLanguageModel } from './pages/research/BiologyOntologyLanguageModel';
import { PyramidBridge } from './pages/research/PyramidBridge';
import { NatureSecurityRisk } from './pages/research/NatureSecurityRisk';
import { SkillsEnglandOccupationalMaps } from './pages/research/SkillsEnglandOccupationalMaps';
import { VictimWitnessEvaluation } from './pages/research/VictimWitnessEvaluation';
import { SmallAreaHealth } from './pages/research/SmallAreaHealth';
import { AlgorithmicTransparencyCorpus } from './pages/research/AlgorithmicTransparencyCorpus';
import { LocalLabourMarket } from './pages/research/LocalLabourMarket';
import { FcaWarningsObservatory } from './pages/research/FcaWarningsObservatory';
import { ConsultationCorpus } from './pages/research/ConsultationCorpus';
import { EvaluationAtlas } from './pages/research/EvaluationAtlas';
import { SkillsEnglandEscoCrosswalk } from './pages/research/SkillsEnglandEscoCrosswalk';
import { NatureGovernanceGraph } from './pages/research/NatureGovernanceGraph';
import { ModipPlasticsGraph } from './pages/research/ModipPlasticsGraph';
import { IxbrlDisclosureBenchmark } from './pages/research/IxbrlDisclosureBenchmark';
import { XbrlPdfHtmlAiBenchmark } from './pages/research/XbrlPdfHtmlAiBenchmark';
import { PropertyMarketIndicators } from './pages/research/PropertyMarketIndicators';
import { Glossary } from './pages/Glossary';
import { AIConsulting } from './pages/services/AIConsulting';
import { ResearchPolicy } from './pages/services/ResearchPolicy';
import { PublicEngagement } from './pages/services/PublicEngagement';
import { SurveyDesign } from './pages/services/SurveyDesign';
import { EducationUpskilling } from './pages/services/EducationUpskilling';
import { AIGovernance } from './pages/services/AIGovernance';
import { DigitalAnalytics } from './pages/services/DigitalAnalytics';
import { OntologyEngineering } from './pages/services/OntologyEngineering';
import { Ontology } from './pages/Ontology';
import { MuseumVisitsObservatory } from './pages/research/MuseumVisitsObservatory';
import { Insights } from './pages/Insights';
import { FineTuningLlmGovernmentDataStandard } from './pages/research/FineTuningLlmGovernmentDataStandard';
import { MachineValidatedOpenOntologies } from './pages/research/MachineValidatedOpenOntologies';
import { BankRegisterOntology } from './pages/research/BankRegisterOntology';
import { ChainControlOntology } from './pages/research/ChainControlOntology';
import { CertificationRegisterOntology } from './pages/research/CertificationRegisterOntology';
import { Iso42001AssuranceGap } from './pages/research/Iso42001AssuranceGap';
import { SociotechnicalMatrixEvidence } from './pages/research/SociotechnicalMatrixEvidence';
import { EuLawCitationGraph } from './pages/research/EuLawCitationGraph';
import { QuantumCollateralBenchmark } from './pages/research/QuantumCollateralBenchmark';
import { JsonLdEscapingConformance } from './pages/research/JsonLdEscapingConformance';
import { VerifyingExtractionPipelineRdf } from './pages/research/VerifyingExtractionPipelineRdf';
import { SecuritiesRegisterOntology } from './pages/research/SecuritiesRegisterOntology';
import { BiosurveillanceRegisterOntology } from './pages/research/BiosurveillanceRegisterOntology';
import { SurveillanceReportingIdentifiers } from './pages/research/SurveillanceReportingIdentifiers';
import { SpaceObjectRegisterOntology } from './pages/research/SpaceObjectRegisterOntology';
import { TradeRemedyOntology } from './pages/research/TradeRemedyOntology';
import { SpectralLibraryOntology } from './pages/research/SpectralLibraryOntology';
import { UkRegisterOntology } from './pages/research/UkRegisterOntology';
import { NordicHealthDataCatalogues } from './pages/research/NordicHealthDataCatalogues';
import { BiodiversityRegisterOntology } from './pages/research/BiodiversityRegisterOntology';
import { UkHealthDataLinkage } from './pages/research/UkHealthDataLinkage';
import { MedicinalProductRegisters } from './pages/research/MedicinalProductRegisters';
import { OpenDataCatalogAssurance } from './pages/research/OpenDataCatalogAssurance';
import { DkanPortalCensus } from './pages/research/DkanPortalCensus';
import { LandRegisterOntology } from './pages/research/LandRegisterOntology';
import { LandCarbonMeasurement } from './pages/research/LandCarbonMeasurement';
import { OneRecordKorea } from './pages/research/OneRecordKorea';
import { OneRecordTaiwan } from './pages/research/OneRecordTaiwan';
import { MachineryKorea } from './pages/research/MachineryKorea';
import { MachineryTaiwan } from './pages/research/MachineryTaiwan';
import { ItalyRegisterOntology } from './pages/research/ItalyRegisterOntology';
import { SemanticAssetRegister } from './pages/research/SemanticAssetRegister';
import { RegisterAssurance } from './pages/research/RegisterAssurance';
import { TardygradaInnovateUkAward } from './pages/news/TardygradaInnovateUkAward';

const SSRApp: React.FC = () => (
  <div className="flex flex-col min-h-screen">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-[100] focus:bg-gov-blue focus:text-white focus:px-4 focus:py-2">Skip to main content</a>
    <Navbar />
    <main id="main-content" className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/how-to-buy" element={<HowToBuy />} />
        <Route path="/capabilities" element={<Capabilities />} />
        <Route path="/use-cases" element={<UseCases />} />
        <Route path="/research" element={<Research />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/industries/government-public-services" element={<IndustryPage slug="government-public-services" />} />
        <Route path="/industries/financial-services-insurance" element={<IndustryPage slug="financial-services-insurance" />} />
        <Route path="/industries/defence-security-space" element={<IndustryPage slug="defence-security-space" />} />
        <Route path="/industries/industry-manufacturing-supply-chain" element={<IndustryPage slug="industry-manufacturing-supply-chain" />} />
        <Route path="/industries/health-life-sciences" element={<IndustryPage slug="health-life-sciences" />} />
        <Route path="/industries/energy-environment-climate" element={<IndustryPage slug="energy-environment-climate" />} />
        <Route path="/industries/education-skills" element={<IndustryPage slug="education-skills" />} />
        <Route path="/industries/rail" element={<IndustryPage slug="rail" />} />
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/compliance" element={<Compliance />} />
        <Route path="/accessibility" element={<Accessibility />} />
        <Route path="/policies/data-protection-policy" element={<DataProtectionPolicy />} />
        <Route path="/policies/information-security-policy" element={<InformationSecurityPolicy />} />
        <Route path="/policies/modern-slavery-statement" element={<ModernSlaveryStatement />} />
        <Route path="/policies/carbon-reduction-plan" element={<CarbonReductionPlan />} />
        <Route path="/policies/business-continuity-plan" element={<BusinessContinuityPlan />} />
        <Route path="/policies/equal-opportunities-policy" element={<EqualOpportunitiesPolicy />} />
        <Route path="/testimonials" element={<Feedback />} />
        <Route path="/about" element={<About />} />
        <Route path="/research/open-source" element={<OpenSource />} />
        <Route path="/research/welsh-government-land-valuation" element={<WelshGovernment />} />
        <Route path="/research/national-digital-twin-programme" element={<NationalDigitalTwin />} />
        <Route path="/research/bridgeai-creative-industries" element={<BridgeAI />} />
        <Route path="/research/kalgera-financial-vulnerability" element={<Kalgera />} />
        <Route path="/research/wastewater-effluent-data-quality" element={<WastewaterDataQuality />} />
        <Route path="/research/computation-ready-aerial-heritage" element={<AerialPhotographyHeritage />} />
        <Route path="/research/zero-emission-flight-ecosystem" element={<ZeroEmissionAviation />} />
        <Route path="/research/wrap-food-loss-waste-taxonomy" element={<WrapFoodWaste />} />
        <Route path="/research/agri-environment-heritage-value" element={<AesHeritage />} />
        <Route path="/research/connective-product-cyber-incidents" element={<ConnectiveProductCyberIncidents />} />
        <Route path="/research/fair-scientific-data" element={<FairScientificData />} />
        <Route path="/research/ies-hqdm-defence-interoperability" element={<IesHqdmCrosswalk />} />
        <Route path="/research/industrial-ontology-crosswalks" element={<IndustrialOntologyCrosswalks />} />
        <Route path="/research/parametric-payout-assurance" element={<ParametricPayoutAssurance />} />
        <Route path="/research/construction-standards-crosswalks" element={<ConstructionStandardsCrosswalks />} />
        <Route path="/research/neurosymbolic-space-kg" element={<NeurosymbolicSpaceKg />} />
        <Route path="/research/waste-reporting-loss" element={<WasteReportingLoss />} />
        <Route path="/research/rail-contracts-ending-2027-2031" element={<RailContractsCalendar />} />
        <Route path="/research/railway-reuse-figures" element={<RailReuseFigures />} />
        <Route path="/research/train-fleet-age-reuse" element={<TrainFleetAge />} />
        <Route path="/research/rail-material-pilot" element={<RailMaterialPilot />} />
        <Route path="/research/financial-answer-verification" element={<FinancialAnswerVerification />} />
        <Route path="/research/investment-fund-ontology" element={<InvestmentFundOntology />} />
        <Route path="/research/insurance-register-ontology" element={<InsuranceRegisterOntology />} />
        <Route path="/research/learning-standards-ontology" element={<LearningStandardsOntology />} />
        <Route path="/research/media-attention-ontology" element={<MediaAttentionOntology />} />
        <Route path="/research/scholarly-record-ontology" element={<ScholarlyRecordOntology />} />
        <Route path="/research/enterprise-knowledge-ontology" element={<EnterpriseKnowledgeOntology />} />
        <Route path="/research/space-metrics-crosswalk" element={<SpaceMetricsCrosswalk />} />
        <Route path="/research/ies4-turtle-language-model" element={<Ies4TurtleLanguageModel />} />
        <Route path="/research/ontology-correctness-benchmark" element={<OntologyCorrectnessBench />} />
        <Route path="/research/shacl-shapes-not-vocabulary" element={<ShaclShapesNotVocabulary />} />
        <Route path="/research/semantic-integrity-detection-delta" element={<SemanticIntegrityDetectionDelta />} />
        <Route path="/research/symbol-existence-box" element={<SymbolExistenceBox />} />
        <Route path="/research/foundry-grade-machine-ontologies" element={<FoundryGradeMachineOntologies />} />
        <Route path="/research/neuro-symbolic-verification-direction" element={<NeuroSymbolicVerificationDirection />} />
        <Route path="/research/certified-denotation" element={<CertifiedDenotation />} />
        <Route path="/research/ontology-grounded-biomedical-kg" element={<BioKgTriage />} />
        <Route path="/research/copula-coupled-uncertainty-certificates" element={<CopulaCoupledUncertainty />} />
        <Route path="/research/verifiable-scientific-llm-benchmark" element={<VerifiaBench />} />
        <Route path="/research/proof-carrying-action-gatekeeper" element={<ProofCarryingGatekeeper />} />
        <Route path="/research/health-ai-privacy-fairness-assurance" element={<AssureHealth />} />
        <Route path="/research/biology-ontology-language-model" element={<BiologyOntologyLanguageModel />} />
        <Route path="/research/pyramid-ies-hqdm-semantic-bridge" element={<PyramidBridge />} />
        <Route path="/research/nature-related-security-risk" element={<NatureSecurityRisk />} />
        <Route path="/research/skills-england-occupational-maps" element={<SkillsEnglandOccupationalMaps />} />
        <Route path="/research/victim-witness-evaluation" element={<VictimWitnessEvaluation />} />
        <Route path="/research/small-area-health-profile" element={<SmallAreaHealth />} />
        <Route path="/research/algorithmic-transparency-corpus" element={<AlgorithmicTransparencyCorpus />} />
        <Route path="/research/local-labour-market" element={<LocalLabourMarket />} />
        <Route path="/research/fca-warnings-observatory" element={<FcaWarningsObservatory />} />
        <Route path="/research/consultation-corpus" element={<ConsultationCorpus />} />
        <Route path="/research/evaluation-evidence-atlas" element={<EvaluationAtlas />} />
        <Route path="/research/skills-england-esco-crosswalk" element={<SkillsEnglandEscoCrosswalk />} />
        <Route path="/research/nature-governance-graph" element={<NatureGovernanceGraph />} />
        <Route path="/research/modip-plastics-knowledge-graph" element={<ModipPlasticsGraph />} />
        <Route path="/research/ixbrl-disclosure-benchmark" element={<IxbrlDisclosureBenchmark />} />
        <Route path="/research/xbrl-pdf-html-ai-benchmark" element={<XbrlPdfHtmlAiBenchmark />} />
        <Route path="/research/property-market-indicators" element={<PropertyMarketIndicators />} />
        <Route path="/glossary" element={<Glossary />} />
        <Route path="/services/ai-consulting" element={<AIConsulting />} />
        <Route path="/services/research-policy" element={<ResearchPolicy />} />
        <Route path="/services/public-engagement" element={<PublicEngagement />} />
        <Route path="/services/survey-design" element={<SurveyDesign />} />
        <Route path="/services/education-upskilling" element={<EducationUpskilling />} />
        <Route path="/services/ai-governance" element={<AIGovernance />} />
        <Route path="/services/digital-analytics" element={<DigitalAnalytics />} />
        <Route path="/services/ontology-engineering" element={<OntologyEngineering />} />
        <Route path="/ontology" element={<Ontology />} />
        <Route path="/research/museum-visits-observatory" element={<MuseumVisitsObservatory />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/research/fine-tuning-llm-government-data-standard" element={<FineTuningLlmGovernmentDataStandard />} />
        <Route path="/research/machine-validated-open-ontologies" element={<MachineValidatedOpenOntologies />} />
        <Route path="/research/bank-register-ontology" element={<BankRegisterOntology />} />
        <Route path="/research/chain-control-ontology" element={<ChainControlOntology />} />
        <Route path="/research/certification-register-ontology" element={<CertificationRegisterOntology />} />
        <Route path="/research/iso-42001-assurance-gap" element={<Iso42001AssuranceGap />} />
        <Route path="/research/sociotechnical-matrix-evidence" element={<SociotechnicalMatrixEvidence />} />
        <Route path="/research/eu-law-citation-graph" element={<EuLawCitationGraph />} />
        <Route path="/research/quantum-collateral-benchmark" element={<QuantumCollateralBenchmark />} />
        <Route path="/research/jsonld-escaping-conformance" element={<JsonLdEscapingConformance />} />
        <Route path="/research/verifying-extraction-pipeline-rdf" element={<VerifyingExtractionPipelineRdf />} />
        <Route path="/research/securities-register-ontology" element={<SecuritiesRegisterOntology />} />
        <Route path="/research/biosurveillance-register-ontology" element={<BiosurveillanceRegisterOntology />} />
        <Route path="/research/surveillance-reporting-identifiers" element={<SurveillanceReportingIdentifiers />} />
        <Route path="/research/space-object-register-ontology" element={<SpaceObjectRegisterOntology />} />
        <Route path="/research/trade-remedy-ontology" element={<TradeRemedyOntology />} />
        <Route path="/research/spectral-library-ontology" element={<SpectralLibraryOntology />} />
        <Route path="/research/uk-register-ontology" element={<UkRegisterOntology />} />
        <Route path="/research/nordic-health-data-catalogues" element={<NordicHealthDataCatalogues />} />
        <Route path="/research/biodiversity-register-ontology" element={<BiodiversityRegisterOntology />} />
        <Route path="/research/uk-health-data-linkage" element={<UkHealthDataLinkage />} />
        <Route path="/research/medicinal-product-registers" element={<MedicinalProductRegisters />} />
        <Route path="/research/open-data-catalog-assurance" element={<OpenDataCatalogAssurance />} />
        <Route path="/research/dkan-portal-census" element={<DkanPortalCensus />} />
        <Route path="/research/land-register-ontology" element={<LandRegisterOntology />} />
        <Route path="/research/land-carbon-measurement" element={<LandCarbonMeasurement />} />
        <Route path="/research/one-record-domain-axioms-korea" element={<OneRecordKorea />} />
        <Route path="/research/one-record-domain-axioms-taiwan" element={<OneRecordTaiwan />} />
        <Route path="/research/machinery-regulation-readiness-korea" element={<MachineryKorea />} />
        <Route path="/research/machinery-regulation-readiness-taiwan" element={<MachineryTaiwan />} />
        <Route path="/research/italy-register-ontology" element={<ItalyRegisterOntology />} />
        <Route path="/research/semantic-asset-register" element={<SemanticAssetRegister />} />
        <Route path="/research/register-assurance" element={<RegisterAssurance />} />
        <Route path="/news/tardygrada-innovate-uk-award" element={<TardygradaInnovateUkAward />} />
      </Routes>
    </main>
    <Footer />
  </div>
);

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <SSRApp />
    </StaticRouter>,
  );
}
