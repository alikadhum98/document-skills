const { title, body, makeDoc, save } = require("./en_docx");
const OUT = process.argv[2] || "speech6_en.docx";

const c = [
  title("Intervention by the National Center for Climate Change on a Tool for Tracking the NDC and Corresponding Adjustments"),

  body("Ladies and gentlemen, I should like to add to my earlier statement a practical answer to one question: who keeps Iraq's account with the United Nations once mitigation outcomes start to be transferred abroad?"),

  body("In 2026 the UNEP Copenhagen Climate Centre launched the NDC Tracking and Corresponding Adjustment Tool, known as NDC-CAT. It is an Excel-based tool, freely available and accompanied by a user guide. In six steps, it brings together three sets of data: the NDC target, emissions and removals from the national inventory, and the record of mitigation outcomes transferred abroad. It then calculates the corresponding adjustments and the emissions balance, tracks progress towards the NDC target, and helps to prepare the structured summary in Table 4 of the transparency report. Importantly, it keeps a clear distinction between the adjusted emissions balance and the inventory figures, which remain unchanged."),

  body("The tool was presented on 26 November 2026 at a workshop for the transparency networks of the Middle East and North Africa and of Anglophone Africa. The workshop page makes the point that reporting on Article 6 requires coordination between the bodies responsible for Article 6, for tracking the NDC, for the national inventory and for preparing the transparency report, and it invited the Article 6 and transparency report focal points to take part together."),

  body("The tool matters all the more because the international reporting system is itself not yet complete. The secretariat's annual report on Article 6.2 for 2026, document FCCC/PA/CMA/2026/INF.2, notes in paragraphs 24 and 25 that the agreed electronic format for reporting on transferred mitigation outcomes, the AEF, is still in draft form, and that the secretariat's consistency check tool has not yet been completed. Iraq should not wait for the international tools to be finished. It needs a national tool to keep its own account in order now."),

  body("The tool relies on three inputs: the national inventory figures, the NDC target, and the corresponding adjustment calculations reported in the transparency report. All three are prepared by the National Center for Climate Change. We therefore propose that the tool be operated by the Center, with the General Company for Carbon Economics supplying transfer data from the project registry. Iraq's account would then be held in one place, and the inventory figures and the registry figures would come together in a single table."),

  body("We would also ask the project to support training for the Center's team on this tool, as part of the capacity-building programme recommended in the study, with the training directed at permanent staff so that the capability stays within the institution once the project has ended. Thank you."),
];

save(makeDoc(c), OUT).then(() => console.log("saved " + OUT));
