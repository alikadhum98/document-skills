const { title, h1, h2, body, li, makeDoc, save } = require("./en_docx");
const OUT = process.argv[2] || "comments_en.docx";

const c = [
  title("Comments of the National Center for Climate Change on the Report (Iraq's Article 6 Arrangements)"),

  h1("1. Introduction"),
  body("The National Center for Climate Change at the Ministry of Environment welcomes the report (Iraq's Article 6 Arrangements), prepared by the EU Facility Supporting Policy Dialogue and Technical Assistance in Iraq, implemented by DAI Global, under task A2.2.9 on carbon market readiness, and first presented on 13 October 2026. The Center appreciates its accurate diagnosis of Iraq's transition from building institutions to operating them together, and its practical recommendations, which in substance converge with the Center's own work."),
  body("The comments are presented in three parts: general comments on the basis for the allocation of roles in the report, then a comment on each of the eleven recommendations with proposed wording, then editorial comments. The Center hopes they will be reflected in the second presentation of the report."),

  h1("2. General Comments"),
  h2("Allocation of roles in official government documents"),
  body("The first recommendation of the report calls for a government decision regulating Article 6 governance, that is, one that identifies the entity that authorizes, the entity that accounts, holds the registry and reports, and how these entities coordinate with one another. It suggests that this decision avoid assigning functions to specific Iraqi institutions before their legal mandates are formally confirmed. The Center considers that most of these mandates are already established in government documents that Iraq has submitted to the secretariat of the United Nations Framework Convention on Climate Change (UNFCCC) or that were prepared for the Ministry of Environment. Building on them is safer than leaving functions without an assigned entity, because in practice such a vacuum is filled by entities that have not been mandated to do so. The most important of these documents are:"),
  li("The Nationally Determined Contribution NDC 3.0, submitted in November 2025: its carbon markets section states that the Ministry of Environment is the Designated National Authority for Article 6.4 and the national focal point for the Convention mechanism, and that it coordinates with other government bodies within a whole-of-government coordination platform. It provides for clear rules on approving activities, authorizing mitigation outcomes and applying corresponding adjustments, and for directing part of Article 6 proceeds to adaptation and community development funds."),
  li("The first Biennial Transparency Report (BTR), submitted in 2025: it states that the Ministry is the national focal point for climate change and greenhouse gas reporting, and that its Climate Change Directorate coordinates the preparation of the national inventory, the preparation of the NDC and the submission of reports to the Convention. It also states that the annual emissions balance related to the application of corresponding adjustments will be included in a subsequent report on the basis of annual reporting under Article 6.2."),
  li("The study on Article 6 institutional arrangements in Iraq, issued in July 2025 under the CiACA program: it recommends a carbon market executive authority within the Climate Change Directorate, to which an Article 6.2 office and the Article 6.4 national authority report, and states that the Ministry approves, through this authority, all mitigation outcomes eligible for authorization. It describes the General Company for Carbon Economics (GCCE) as a technical and commercial facilitator that does not function as a regulatory authority."),
  body("Accordingly, the Center proposes that the report rely explicitly on these documents, building on the mandates already established and limiting the governance decision to what they have not settled."),

  h2("Link between the functions and the Article 6 participation requirements"),
  body("The decisions of the Conference of the Parties serving as the meeting of the Parties to the Paris Agreement (CMA) reinforce this direction, as they link the Article 6 participation requirements directly to the NDC, the national inventory and reporting, which are functions of the Center. These include:"),
  li("Guidance on Article 6.2: paragraph 4 of the annex to decision 2/CMA.3 requires a participating Party to have arrangements in place for authorizing the use of internationally transferred mitigation outcomes (ITMOs) and for tracking them, to have submitted its most recent national inventory report, and for its participation to contribute to the implementation of its NDC."),
  li("Application of corresponding adjustments: paragraph 8 of the same annex provides that corresponding adjustments are applied to anthropogenic emissions by sources and removals by sinks in the sectors and gases covered by the NDC, to arrive at the emissions balance referred to in paragraph 77(d)(ii) of the annex to decision 18/CMA.1. Corresponding adjustments are thus applied to the figures of the national inventory, and their balance is reported in the transparency report."),
  li("Registry: paragraph 29 of the same annex provides that the national registry records authorization, first transfer, transfer, acquisition, use towards the NDC and voluntary cancellation, entries that cannot be separated from NDC accounting."),
  li("The Article 6.4 mechanism: paragraph 26 of the annex to decision 3/CMA.3 requires the host Party to designate a national authority for the mechanism and communicate it to the secretariat, and to communicate to the Supervisory Body the types of activities it would consider approving and how they would contribute to the achievement of its NDC. Paragraph 28 requires its participation to contribute to the implementation of the NDC on an ongoing basis."),
  body("This means that separating authorization, tracking and corresponding adjustments from the entity that prepares the inventory, the NDC and the transparency reports opens the door to a gap between what is authorized and transferred and what is accounted for and reported, which is precisely the gap these decisions were designed to close."),

  h2("International practice in the allocation of roles"),
  body("In international practice, the guidance for host countries on navigating carbon markets, issued in 2025 by the World Bank and its partners, including the Article 6 Implementation Partnership (A6IP), the Global Green Growth Institute (GGGI), the UNFCCC and the United Nations Development Programme (UNDP), devotes its question 7.1 to institutional arrangements. It presents the model of Ghana, which clearly separates strategic oversight, policy implementation and technical administration: the Ministry of Environment is the authorizing entity, and the Carbon Market Office handles operations and the registry. The guidance counts governance frameworks that prevent conflicts of interest among the conditions the private sector requires in order to trust the market."),
  body("Although this guidance leaves the host country free to choose its arrangements, separating regulation from operation and assigning accounting to the entity that prepares the inventory are the practice that strengthens the confidence of buyers and international partners in Iraqi mitigation outcomes."),

  h2("Chronology of the GCCE texts"),
  body("In contrast to these documents, the amended founding statement of GCCE was published in the Iraqi Official Gazette, issue 4854, on 29 December 2025, followed by its internal regulation No. 1 of 2026 in issue 4860 on 23 February 2026. Both texts were issued after the CiACA study and after NDC 3.0, and neither took account of them in three respects:"),
  li("Separation of regulator and operator: the two texts grant GCCE the power to license verification, oversight and audit bodies and to issue standards of practice, and provide that no entity may be accredited without its approval, alongside its implementation of revenue-generating projects and the development, issuance and marketing of carbon certificates. This contradicts the CiACA study's description of GCCE as a facilitator rather than a regulatory authority, and combines in a single entity the setting of rules and acting under them."),
  li("Letter of no objection pathway: articles 9 and 12 of the internal regulation assign the recommendation to grant letters of no objection for projects to the GCCE projects department, then its director general and board of directors, before submission to the Minister for endorsement, with no role in this process for the National Center for Climate Change, which prepares the national inventory and the NDC and is responsible for reporting."),
  li("NDC targets: the two texts refer to Iraq's commitment to reduce emissions by 15% under the NDC, which was the target of the first NDC. NDC 3.0, by contrast, sets an unconditional reduction of 5% and a conditional reduction of 17% by 2035, totalling 22% of emissions under the business-as-usual scenario."),
  body("The Center therefore proposes that the report add a recommendation to amend the two texts so as to align them with the governance decision proposed in the first recommendation and with NDC 3.0."),

  h2("Correction of the institutional description of the Center"),
  body("The Center also requests the correction of the paragraph in section 4 of the report under the heading on the climate change center at the Ministry of Environment, and the deletion of what it says about the reasons for not raising the administrative level, so that it reads: (The competent body was the Climate Change Directorate at the Ministry of Environment, which then became the National Center for Climate Change, linked to the Office of the Minister.)"),
  body("The report also mentions, citing the CiACA study, an Article 6 office performing the functions of the Designated National Authority. In fact these functions were carried out by the Mitigation Section of the Climate Change Directorate at the time, which has continued to hold the Article 6 file and the national greenhouse gas inventory, alongside the Center's preparation of the NDC and the transparency reports. The Center proposes that it be referred to as the National Center for Climate Change where the report speaks of the present, and as the Climate Change Directorate where it speaks of the period before the transition."),

  h1("3. Comments on the Recommendations"),
  h2("Recommendation 1: Government decision on Article 6 governance"),
  body("The Center supports the recommendation and proposes that the governance decision build on the mandates established in the documents cited in the general comments rather than defer them, and that it explicitly specify the following:"),
  li("Authorizing entity: the Ministry of Environment as the Designated National Authority, on the basis of NDC 3.0."),
  li("Article 6 technical secretariat: the National Center for Climate Change, responsible for accounting, applying corresponding adjustments, managing the national registry, reporting and the national inventory."),
  li("Role of GCCE: technical and commercial facilitation, as described in the CiACA study."),
  body("Proposed wording: (The governance decision should build on the mandates confirmed in the official documents submitted to the UNFCCC, designating the Ministry of Environment as the authorizing entity in its capacity as Designated National Authority, assigning to the National Center for Climate Change the functions of accounting, corresponding adjustments, the registry, reporting and the inventory, and limiting the role of GCCE to technical and commercial facilitation.)"),

  h2("Recommendation 2: Legal and regulatory package for the carbon market"),
  body("The Center supports the recommendation and its approach of selecting the appropriate instrument for each matter, and proposes that two matters be added to the legal review:"),
  li("Separation of regulatory and operational functions: transferring the licensing and accreditation of verification bodies and the issuance of standards to a regulatory entity that carries out no commercial activity in the market, and amending the founding statement and internal regulation of GCCE to align them accordingly."),
  li("Share of proceeds for adaptation: incorporating the NDC 3.0 commitment to direct part of Article 6 proceeds to adaptation and community development, and taking into account the share of proceeds established under the Article 6.4 mechanism, which under paragraphs 66 and 67 of the annex to decision 3/CMA.3 is 5% of emission reduction units (A6.4ERs) at issuance, transferred to the Adaptation Fund, so that its effect must be factored into the financial viability of projects."),

  h2("Recommendation 3: Operational manual with formal adoption"),
  body("The Center supports the recommendation and proposes that the manual build on the 2025 institutional arrangements guidance rather than start from scratch, which is consistent with the statement in NDC 3.0 that Iraq has begun preparing an Article 6 operational manual through the CiACA study. It also proposes that the manual establish the prior accounting opinion described under recommendation 4 as a mandatory step in every authorization pathway."),

  h2("Recommendation 4: Project eligibility and approval procedures"),
  body("The Center supports the recommendation and proposes the following approval sequence, as it safeguards the integrity of national accounting and prevents the sale of mitigation outcomes that Iraq needs to meet its contribution:"),
  li("Submission of the project idea note to the Article 6 technical secretariat."),
  li("Technical and economic assessment of the project, to which GCCE may contribute within its facilitating role."),
  li("A mandatory accounting opinion from the Center on the consistency of the activity with the national inventory and NDC 3.0, and on the effect of the transfer on meeting the unconditional and conditional targets."),
  li("Issuance of the letter of no objection by the Minister as representative of the Designated National Authority."),
  li("Authorization of the project, followed by authorization of the mitigation outcomes after their verification."),
  body("This sequence is consistent with the CiACA recommendation to analyze the effect of projects and ITMO transfers on NDC compliance before approval."),

  h2("Recommendation 5: Iraq's approach to authorization and corresponding adjustments"),
  body("The Center supports the six matters in the recommendation and proposes adding three elements:"),
  li("Prior impact assessment: every authorization of transfer should be preceded by an assessment of its effect on the NDC pathway compared with the business-as-usual scenario, so that mitigation outcomes Iraq will need later are not transferred."),
  li("Locus of accounting: the Center applies corresponding adjustments and prepares the annual emissions balance within the transparency report it prepares, as provided in the BTR."),
  li("Clear scope of authorization: each authorization should specify the NDC period and the target to which it relates, and the authorized use of the mitigation outcomes."),

  h2("Recommendation 6: Article 6 registry and ITMO tracking arrangements"),
  body("The Center supports the recommendation and proposes that the national registry and the records of corresponding adjustments be under the management and direction of the Center, with GCCE providing operational support for the platform, as recommended by the CiACA study under tracking and monitoring. It also proposes that the report provide for a single national registry linked to the international registry, to which any trading or issuance platform established by GCCE is connected and subject to its records, in order to avoid a multiplicity of platforms and the attendant risk of double counting."),

  h2("Recommendation 7: Integrating MRV with NDC accounting"),
  body("The Center supports the recommendation and its principle of building on what exists, and proposes that the report provide for three matters:"),
  li("A single national inventory: the Center prepares the national greenhouse gas inventory as the sole source of national accounting, according to a single methodology."),
  li("Role of GCCE in data: GCCE supplies the inventory with project data, which corresponds to its internal regulation, which defines its task in this area as assisting in the greenhouse gas inventory."),
  li("Data sharing agreement: a data sharing agreement is concluded between the Center and GCCE that separates market operations from compliance reporting, as recommended by the CiACA study."),

  h2("Recommendation 8: National arrangements for participation in Article 6.4"),
  body("The Center supports the recommendation and confirms that the Ministry of Environment is the Designated National Authority under NDC 3.0, and that the unit that carried its executive functions now operates within the Center. It proposes that the urgent steps begin with submitting the host Party participation requirements to the Supervisory Body and adopting transparent criteria for assessing and approving activities, as recommended by the CiACA study."),

  h2("Recommendation 9: Arrangements for non-market approaches under Article 6.8"),
  body("The Center supports the recommendation and proposes to take on national coordination of these approaches, giving priority to the areas identified in NDC 3.0, namely water resources management, agriculture and combating desertification."),

  h2("Recommendation 10: Clarifying the role of GCCE"),
  body("The Center supports the distinction the recommendation draws between government functions that require the exercise of public authority and the role of GCCE, and proposes that the report provide for the following:"),
  li("Functions outside the role of GCCE: international authorization, NDC accounting, the application of corresponding adjustments, the licensing and accreditation of verification bodies, and the issuance of binding standards."),
  li("Areas of GCCE contribution: market operations, project development and marketing, operational support for the platform, and supplying data to the inventory, within the role of technical and commercial facilitator defined by the CiACA study."),

  h2("Recommendation 11: Capacity building and implementation program"),
  body("The Center supports the recommendation and proposes that the program include three elements:"),
  li("Embedding capacity in permanent staff: technical support should be linked to transferring capacity to the permanent staff of institutions rather than to temporary project teams, because the end of the project at the end of 2026 will take the capacity with it unless it is institutional."),
  li("Strengthening the competent units: strengthening the administrative level and permanent staffing of the units that carry the Article 6, national inventory and reporting functions."),
  li("Training priorities: Article 6 accounting and corresponding adjustments, drafting and negotiating emission reduction purchase agreements (ERPAs), operating the national registry and the MRV system, preparing transparency reports, and negotiation skills within the UNFCCC."),

  h1("4. Editorial Comments"),
  li("The table of contents in both the Arabic and English versions shows a technical error instead of the page numbers of the abbreviations and the executive summary."),
  li("In the Arabic version, section 4.1, the paragraph on the provincial councils for environmental protection and improvement appears twice in two similar formulations."),
  li("It is proposed to standardize naming throughout the report, using the Climate Change Directorate for the period before the transition and the National Center for Climate Change for the period after it."),

  h1("5. Documents Relied Upon"),
  body("The links below lead to the official websites of the issuing bodies, to allow reference to the original text of each document."),
  li("Nationally Determined Contribution NDC 3.0, Republic of Iraq, submitted on 13 November 2025, UNFCCC NDC registry, https://unfccc.int/documents/497569"),
  li("First Biennial Transparency Report (BTR), Republic of Iraq, 2025, https://unfccc.int/sites/default/files/resource/Iraq%20BTR%20%209%20September%202025_Final%20English%20Designed.pdf"),
  li("Study on Article 6 Institutional Arrangements in Iraq, version 1.0, CiACA program, July 2025, https://unfccc.int/sites/default/files/resource/CiACA_Iraq_Article_6_Institutional_Setup_2025.pdf"),
  li("Decision 2/CMA.3 and its annex, and decision 3/CMA.3 and its annex, document FCCC/PA/CMA/2021/10/Add.1, https://unfccc.int/sites/default/files/resource/cma2021_10a01E.pdf"),
  li("Country Guidance for Navigating Carbon Markets, World Bank and partners, 2025, question 7.1, https://vcmintegrity.org/wp-content/uploads/2025/06/Country-Guidance-for-Navigating-Carbon-Markets.pdf"),
  li("Amended founding statement of GCCE, Iraqi Official Gazette, issue 4854 of 29 December 2025, https://moj.gov.iq/upload/pdf/620a8ca64c45ebce_4854_compressed.pdf"),
  li("Internal regulation of GCCE No. 1 of 2026, Iraqi Official Gazette, issue 4860 of 23 February 2026, https://moj.gov.iq/upload/pdf/9399a2cfbc503138_4860_compressed.pdf"),

  body("In conclusion, the Center stands ready to discuss these comments with the project team and to provide any documents required."),
];

save(makeDoc(c), OUT).then(() => console.log("saved " + OUT));
