export interface ChatResponse {
  keywords: string[]
  response: string
  category: string
}

export const CHAT_RESPONSES: ChatResponse[] = [
  // ============================================================
  // CATEGORY: cds (Customs Declaration Service)
  // ============================================================
  {
    keywords: ["what", "cds", "customs declaration service"],
    response:
      "CDS (Customs Declaration Service) is HMRC's platform for submitting customs declarations in the UK. It replaced the older CHIEF system and is now the sole method for import and export declarations. Techport automates your CDS submissions so you don't have to interact with the government gateway manually.",
    category: "cds",
  },
  {
    keywords: ["cds", "replace", "chief"],
    response:
      "CDS fully replaced CHIEF (Customs Handling of Import and Export Freight) as of March 2024. All import and export declarations must now go through CDS. If you were previously using CHIEF, Techport can help you transition seamlessly to CDS-formatted submissions.",
    category: "cds",
  },
  {
    keywords: ["cds", "submission", "how", "submit"],
    response:
      "Declarations are submitted to CDS via XML messages that conform to the WCO 3.0 Data Model. Techport handles this automatically — you upload your trade documents, we extract the data, map it to the correct XML schema, and submit directly to HMRC on your behalf.",
    category: "cds",
  },
  {
    keywords: ["cds", "xml", "schema", "format"],
    response:
      "CDS uses XML messages based on the WCO (World Customs Organization) Data Model version 3.0. The schema defines specific data elements like declaration type, goods items, parties, and valuation details. Techport generates fully compliant XML automatically from your trade documents.",
    category: "cds",
  },
  {
    keywords: ["wco", "data model", "world customs"],
    response:
      "The WCO Data Model 3.0 is the international standard that CDS is built upon. It standardises the data elements used in customs declarations worldwide. Techport maps your commercial data to the correct WCO data elements, ensuring compliance with both international standards and HMRC-specific requirements.",
    category: "cds",
  },
  {
    keywords: ["declaration", "type", "h1", "h2", "h3"],
    response:
      "CDS supports several declaration types. H1 is for goods entering free circulation, H2 for temporary storage declarations, H3 for temporary admission, H4 for inward processing, H5 for outward processing, H6 for warehousing, and H7 for low-value consignments. Techport automatically selects the correct type based on your goods and procedure.",
    category: "cds",
  },
  {
    keywords: ["h1", "declaration", "free circulation"],
    response:
      "An H1 declaration is used when importing goods into free circulation in the UK. This is the most common import declaration type, covering goods that will be released for sale or use within the UK market. Duties and VAT are calculated and payable at the point of declaration.",
    category: "cds",
  },
  {
    keywords: ["h2", "declaration", "temporary storage"],
    response:
      "An H2 declaration is used for temporary storage declarations. These apply when goods are held in an approved temporary storage facility before a full customs declaration is made. Goods can remain in temporary storage for up to 90 days.",
    category: "cds",
  },
  {
    keywords: ["h3", "declaration", "temporary admission"],
    response:
      "H3 declarations cover temporary admission, where goods are imported into the UK for a limited time without payment of duties. This is commonly used for exhibition goods, professional equipment, or samples that will be re-exported. Techport can manage the time limits and re-export requirements.",
    category: "cds",
  },
  {
    keywords: ["h4", "declaration", "inward processing"],
    response:
      "H4 declarations are for inward processing, where goods are imported duty-free for processing or manufacturing before being re-exported. You need an Inward Processing authorisation from HMRC. Techport tracks the processing timeline and ensures compliance with your IP authorisation conditions.",
    category: "cds",
  },
  {
    keywords: ["h5", "declaration", "outward processing"],
    response:
      "H5 declarations cover outward processing, where UK goods are temporarily exported for processing abroad and then re-imported with reduced duty liability. This procedure is commonly used for repair, assembly, or finishing operations. You need an Outward Processing authorisation from HMRC.",
    category: "cds",
  },
  {
    keywords: ["h6", "declaration", "warehousing"],
    response:
      "H6 declarations are used for goods entering a customs warehouse. Goods placed under warehousing can be stored without payment of customs duties or VAT until they are released for free circulation or re-exported. Techport manages the warehouse entry and supports onward declarations.",
    category: "cds",
  },
  {
    keywords: ["h7", "declaration", "low value", "simplified"],
    response:
      "H7 is a simplified declaration for low-value consignments not exceeding GBP 135. It has fewer data requirements than a full H1 declaration. This type is commonly used for e-commerce parcels and direct-to-consumer shipments entering the UK.",
    category: "cds",
  },
  {
    keywords: ["cds", "response", "codes", "notification"],
    response:
      "After submitting a declaration, CDS sends back response notifications. Key codes include DMSACC (accepted), DMSRCV (received), DMSREJ (rejected), DMSCTL (controlled/held), DMSTAX (tax calculated), and DMSROG (release of goods). Techport monitors these in real-time and alerts you to any issues.",
    category: "cds",
  },
  {
    keywords: ["dmsacc", "accepted", "declaration accepted"],
    response:
      "DMSACC is the CDS response code indicating your declaration has been accepted. Once you receive DMSACC, the declaration has been registered in CDS and is being processed. Techport will show this status automatically in your dashboard.",
    category: "cds",
  },
  {
    keywords: ["dmsrej", "rejected", "declaration rejected"],
    response:
      "DMSREJ means your declaration has been rejected by CDS. This typically happens due to data validation errors such as incorrect commodity codes, missing required fields, or invalid EORI numbers. Techport highlights the specific errors so you can correct and resubmit quickly.",
    category: "cds",
  },
  {
    keywords: ["dmsctl", "controlled", "held", "customs hold"],
    response:
      "DMSCTL indicates your declaration has been selected for a customs control or documentary check. This could be a routine check or a targeted inspection. You may need to provide additional documents. Techport will notify you immediately and guide you through the response process.",
    category: "cds",
  },
  {
    keywords: ["dmsrog", "release", "goods released"],
    response:
      "DMSROG is the release of goods notification, confirming that customs have cleared your consignment. Once you receive DMSROG, your goods can be collected from the port or warehouse. Techport flags this in your timeline so your logistics team can arrange collection promptly.",
    category: "cds",
  },
  {
    keywords: ["dmstax", "tax", "duty calculated"],
    response:
      "DMSTAX is the tax notification from CDS, showing the duties and VAT payable on your declaration. This includes customs duty, any anti-dumping or countervailing duties, and import VAT. Techport breaks down the tax calculation so you can verify the amounts before payment.",
    category: "cds",
  },
  {
    keywords: ["cds", "error", "handling", "validation"],
    response:
      "CDS performs extensive validation on submitted declarations. Common errors include invalid commodity codes (data element 6/14), incorrect procedure codes (1/10), missing document references (2/3), or EORI validation failures. Techport pre-validates your data before submission to minimise rejections.",
    category: "cds",
  },
  {
    keywords: ["cds", "amendment", "amend", "correction"],
    response:
      "You can amend an accepted CDS declaration within specific timeframes using a Type C amendment. Some fields can be amended pre-clearance while others require post-clearance amendment. Techport supports amendments directly from the platform — just edit the relevant fields and we'll submit the amendment to CDS.",
    category: "cds",
  },
  {
    keywords: ["cds", "cancellation", "cancel", "withdraw"],
    response:
      "A CDS declaration can be cancelled (invalidated) if goods have not yet been released. You need to submit an invalidation request through CDS. Techport allows you to request cancellations directly from your declaration dashboard, and we'll handle the XML submission to HMRC.",
    category: "cds",
  },
  {
    keywords: ["supplementary", "declaration", "ssd", "simplified"],
    response:
      "A supplementary declaration (SSD) must be submitted within 4 calendar days of an EIDR or simplified frontier declaration to provide the full data set. This is a legal requirement. Techport automatically generates and submits supplementary declarations from your initial entry data.",
    category: "cds",
  },
  {
    keywords: ["eidr", "entry", "declarant", "records"],
    response:
      "Entry in Declarant's Records (EIDR) allows authorised declarants to enter goods into a customs procedure by recording them in their own records, rather than making a frontier declaration. You need HMRC authorisation to use EIDR. Techport supports EIDR workflow and ensures timely supplementary declarations.",
    category: "cds",
  },
  {
    keywords: ["frontier", "declaration", "full", "standard"],
    response:
      "A full frontier declaration is the standard CDS submission made at the point of import or export. It contains the complete data set required by HMRC. This is the most common declaration method and doesn't require any special authorisations. Techport handles full frontier declarations for all shipment types.",
    category: "cds",
  },
  {
    keywords: ["pre-lodgement", "pre lodgement", "advance declaration"],
    response:
      "Pre-lodgement allows you to submit a declaration to CDS before the goods arrive at the UK border. This can speed up clearance significantly. Techport supports pre-lodgement workflows, allowing you to prepare and submit declarations as soon as shipping documents are available.",
    category: "cds",
  },
  {
    keywords: ["cds", "data element", "fields", "box"],
    response:
      "CDS uses numbered data elements (DEs) instead of the old CHIEF box numbers. For example, DE 1/1 is declaration type, DE 2/1 is simplified declaration procedure, DE 6/14 is commodity code, and DE 8/2 is customs value. Techport maps your document data to the correct DEs automatically.",
    category: "cds",
  },
  {
    keywords: ["cds", "dashboard", "government gateway"],
    response:
      "To interact with CDS directly, you need a Government Gateway account with the CDS subscription. However, Techport handles submissions on your behalf via API, so you don't need to log into the CDS dashboard unless you want to check something independently. We recommend keeping your Gateway credentials active as a backup.",
    category: "cds",
  },
  {
    keywords: ["cds", "badge", "customs broker", "agent"],
    response:
      "Customs brokers and agents use CDS badge identifiers to submit declarations on behalf of importers. If you're using Techport as a broker, you can configure your badge ID in the platform settings. Techport supports both direct trader and agent-submitted declarations.",
    category: "cds",
  },
  {
    keywords: ["cds", "guarantee", "deferment", "payment"],
    response:
      "CDS requires a customs guarantee or deferment account for duty payments. You can set up a Customs Comprehensive Guarantee (CCG) or use a Duty Deferment Account (DDA) with HMRC. Techport integrates with your deferment account details to ensure seamless payment processing.",
    category: "cds",
  },
  {
    keywords: ["deferment", "account", "dda", "duty payment"],
    response:
      "A Duty Deferment Account (DDA) lets you defer customs duty and import VAT payments rather than paying at the point of import. You need to apply to HMRC and provide a financial guarantee. Add your DDA number in Techport settings to have it automatically included in declarations.",
    category: "cds",
  },
  {
    keywords: ["cds", "availability", "downtime", "maintenance"],
    response:
      "CDS has scheduled maintenance windows, typically on weekends. During downtime, declarations cannot be submitted. Techport queues your submissions and automatically sends them when CDS comes back online, so you won't lose any work during maintenance periods.",
    category: "cds",
  },
  {
    keywords: ["cds", "inventory", "linked", "system"],
    response:
      "CDS works with inventory-linked systems at ports and airports. When your declaration is cleared (DMSROG), the port inventory system is updated to allow goods release. Techport ensures your declaration references match the inventory records, preventing mismatches that delay clearance.",
    category: "cds",
  },
  {
    keywords: ["cds", "ucr", "unique consignment reference"],
    response:
      "A Unique Consignment Reference (UCR) is a reference number linking your declaration to the physical consignment. It's required for inventory-linked declarations. Techport generates UCRs automatically or lets you input them manually if your logistics provider has already assigned one.",
    category: "cds",
  },
  {
    keywords: ["cds", "ducr", "mucr", "master"],
    response:
      "A DUCR (Declaration UCR) identifies a single declaration, while a MUCR (Master UCR) groups multiple DUCRs together for a consolidated shipment. Techport manages the DUCR/MUCR hierarchy for you, automatically associating declarations with the correct master reference when consolidating.",
    category: "cds",
  },
  {
    keywords: ["cds", "mrn", "movement reference number"],
    response:
      "The MRN (Movement Reference Number) is assigned by CDS when a declaration is accepted. It's your primary reference for tracking the declaration through customs. Techport displays the MRN on your declaration summary as soon as CDS assigns it.",
    category: "cds",
  },
  {
    keywords: ["cds", "bulk", "multiple", "batch"],
    response:
      "Techport supports bulk declaration submissions through CDS. You can upload multiple sets of documents and we'll generate and submit declarations in batch. This is particularly useful for freight forwarders handling high volumes of consignments daily.",
    category: "cds",
  },
  {
    keywords: ["cds", "export", "declaration", "ecs"],
    response:
      "Export declarations are also submitted through CDS using the Export Control System (ECS). A standard export declaration uses declaration type EX with the appropriate procedure code. Techport generates export declarations and monitors the departure confirmation messages from CDS.",
    category: "cds",
  },
  {
    keywords: ["cds", "transit", "ncts", "t1", "t2"],
    response:
      "Transit declarations (T1 for non-Union goods, T2 for Union goods) use the NCTS (New Computerised Transit System) rather than CDS. However, the goods often need a CDS import or export declaration at the start or end of transit. Techport can coordinate both NCTS and CDS submissions.",
    category: "cds",
  },
  {
    keywords: ["cds", "special", "procedure", "authorisation"],
    response:
      "Special procedures in CDS (inward processing, outward processing, temporary admission, end use, customs warehousing) require prior HMRC authorisation. Your authorisation reference must be declared in the relevant data elements. Techport validates that your authorisation details are correctly included.",
    category: "cds",
  },
  {
    keywords: ["cds", "additional", "information", "codes", "ai"],
    response:
      "CDS uses Additional Information (AI) codes to convey supplementary details about a declaration. For example, 00100 for simplified procedure authorisation, NIIMP for Northern Ireland imports, or GEN45 for excluded document types. Techport automatically adds the required AI codes based on your declaration specifics.",
    category: "cds",
  },
  {
    keywords: ["cds", "trader", "notification", "email"],
    response:
      "CDS sends notifications to traders via the Government Gateway inbox. Techport supplements this with real-time notifications via email, SMS, or webhook so you never miss a status change, query, or release notification on your declarations.",
    category: "cds",
  },
  {
    keywords: ["cds", "digital", "tariff", "lookup"],
    response:
      "CDS integrates with the UK Trade Tariff database for commodity code validation and duty calculation. Techport includes a built-in tariff lookup tool that checks your commodity codes against the current CDS-accepted codes before submission, preventing rejections due to expired or invalid codes.",
    category: "cds",
  },
  {
    keywords: ["cds", "customs", "value", "valuation"],
    response:
      "Customs valuation in CDS follows the WTO Valuation Agreement methods. The primary method is transaction value (Method 1). You must declare the value in data element 4/1-4/18. Techport extracts the invoice value from your commercial documents and applies the correct valuation adjustments.",
    category: "cds",
  },
  {
    keywords: ["cds", "exchange", "rate", "currency"],
    response:
      "CDS requires values to be declared in GBP or using HMRC's monthly exchange rates for foreign currencies. Techport automatically applies the correct HMRC exchange rate for the month of declaration, converting foreign currency invoices to GBP at the official rate.",
    category: "cds",
  },
  {
    keywords: ["cds", "route", "control", "selection"],
    response:
      "After acceptance, CDS routes declarations through control channels. Route 1 means documentary check required, Route 2 is a physical examination, Route 3 is cleared without checks, and Route 6 means a scanner check. Techport shows the route assignment so you can anticipate any delays.",
    category: "cds",
  },
  {
    keywords: ["cds", "query", "dmsdoc", "documentary check"],
    response:
      "If CDS selects your declaration for a documentary check, you'll receive a DMSDOC notification requesting specific documents. You typically have 10 working days to respond. Techport alerts you immediately and provides a simple upload interface to submit the requested documents directly.",
    category: "cds",
  },
  {
    keywords: ["cds", "insufficient", "funds", "payment failed"],
    response:
      "If your deferment account has insufficient funds, CDS will hold the declaration until payment is resolved. You may see a DMSQRY notification about the payment issue. Ensure your deferment account is adequately funded. Techport monitors your payment status and alerts you to funding shortfalls.",
    category: "cds",
  },
  {
    keywords: ["cds", "previous", "document", "reference"],
    response:
      "Previous document references in CDS (data element 2/1) link the current declaration to earlier procedures or documents, such as a warehouse entry, temporary storage declaration, or T1 transit. Techport maintains a chain of references across related declarations for traceability.",
    category: "cds",
  },
  {
    keywords: ["cds", "goods", "item", "line"],
    response:
      "Each CDS declaration can contain multiple goods items (up to 999 items per declaration). Each item has its own commodity code, value, procedure code, and document references. Techport splits your shipment into the correct goods items based on the commercial invoice line items.",
    category: "cds",
  },
  {
    keywords: ["cds", "pva", "postponed vat accounting"],
    response:
      "Postponed VAT Accounting (PVA) allows you to account for import VAT on your VAT return rather than paying it at the border. To use PVA in CDS, you declare Additional Procedure Code 1CPC in data element 1/11. Techport can apply PVA automatically if it's enabled in your account settings.",
    category: "cds",
  },
  {
    keywords: ["cds", "ni", "northern ireland", "protocol"],
    response:
      "Northern Ireland has specific CDS declaration requirements under the Windsor Framework. Goods entering NI from GB may need a declaration depending on whether they're 'not at risk' of entering the EU market. Techport supports NI-specific declaration types and the UK Internal Market Scheme (UKIMS).",
    category: "cds",
  },
  {
    keywords: ["cds", "ukims", "internal market scheme"],
    response:
      "The UK Internal Market Scheme (UKIMS) determines whether goods moving from GB to NI are 'not at risk' of entering the EU. UKIMS-authorised traders benefit from reduced or zero duties on NI movements. Techport handles UKIMS declarations and includes the necessary authorisation references.",
    category: "cds",
  },
  {
    keywords: ["cds", "customs", "clearance", "how long"],
    response:
      "CDS typically processes declarations within minutes for straightforward consignments on Route 3 (no checks). If selected for documentary or physical checks, clearance can take 1-5 working days. Techport aims to minimise clearance times by ensuring accurate data submission the first time.",
    category: "cds",
  },
  {
    keywords: ["cds", "header", "level", "item level"],
    response:
      "CDS declarations have header-level data (applying to the whole shipment) and item-level data (specific to each goods line). Header data includes parties, transport details, and general information. Item data includes commodity codes, values, and procedure codes. Techport correctly distributes data between header and item levels.",
    category: "cds",
  },
  {
    keywords: ["cds", "party", "consignor", "consignee", "declarant"],
    response:
      "CDS requires several party identifiers: the declarant (who makes the declaration), importer/exporter of record, consignor (sender), and consignee (receiver). Each party is identified by their EORI number. Techport extracts party details from your trade documents and maps them to the correct CDS data elements.",
    category: "cds",
  },
  {
    keywords: ["cds", "transport", "mode", "vessel", "flight"],
    response:
      "CDS requires transport details including the mode of transport (sea, air, road, rail), vessel or flight identifiers, and the transport document reference. Data elements 7/1 to 7/15 cover transport information. Techport captures these details from your bill of lading or air waybill.",
    category: "cds",
  },
  {
    keywords: ["cds", "location", "goods", "code"],
    response:
      "The goods location code in CDS (data element 5/23) identifies where goods will be examined or released. It's a combination of the type qualifier, identification type, and location identifier. Techport maintains an up-to-date database of valid goods location codes for all UK ports and airports.",
    category: "cds",
  },
  {
    keywords: ["cds", "country", "codes", "origin", "destination"],
    response:
      "CDS uses ISO 3166-1 alpha-2 country codes for countries of origin, dispatch, and destination. Country of origin affects duty rates and preference eligibility. Techport validates country codes and flags when preferences or restrictions apply to specific origin countries.",
    category: "cds",
  },
  {
    keywords: ["cds", "packaging", "marks", "number"],
    response:
      "CDS requires packaging details including the type of package (UN/ECE Recommendation 21 codes), the number of packages, and shipping marks. Data element 6/9-6/11 covers packaging. Techport extracts this information from packing lists and maps it to the correct package type codes.",
    category: "cds",
  },
  {
    keywords: ["cds", "gross mass", "net mass", "weight"],
    response:
      "Gross mass (data element 6/5) and net mass (data element 6/1) must be declared in CDS in kilograms. Gross mass includes packaging weight. Net mass may also be supplemented by supplementary units depending on the commodity code. Techport extracts weights from your documents and converts units if needed.",
    category: "cds",
  },
  {
    keywords: ["cds", "statistical", "value", "stat"],
    response:
      "The statistical value in CDS (data element 8/6) represents the value of goods at the UK frontier, typically the FOB value for exports and CIF value for imports. It's used for UK trade statistics. Techport calculates the statistical value based on the Incoterms and adjustments declared.",
    category: "cds",
  },
  {
    keywords: ["cds", "incoterms", "terms", "delivery"],
    response:
      "Incoterms must be declared in CDS data element 4/1. Common terms include EXW (Ex Works), FOB (Free On Board), CIF (Cost Insurance Freight), and DDP (Delivered Duty Paid). The Incoterm affects how the customs value and statistical value are calculated. Techport reads the Incoterm from your invoice.",
    category: "cds",
  },
  {
    keywords: ["cds", "seal", "number", "container"],
    response:
      "Container and seal numbers are declared in CDS data elements 7/10 and 7/18. If your goods are in containers, the container numbers must match those on the bill of lading. Techport extracts container and seal details from your shipping documents.",
    category: "cds",
  },
  {
    keywords: ["cds", "quota", "order number", "tariff quota"],
    response:
      "Tariff rate quotas in CDS are managed through quota order numbers in data element 8/1. When a quota is open, you can benefit from reduced duties. CDS checks quota availability in real-time. Techport identifies applicable quotas and includes the order number in your declaration.",
    category: "cds",
  },
  {
    keywords: ["cds", "preference", "trade agreement", "gsp"],
    response:
      "Trade preferences in CDS reduce or eliminate customs duties under free trade agreements or the GSP (Generalised Scheme of Preferences). You need a valid proof of origin and the correct preference code in data element 4/17. Techport identifies applicable preferences and prompts you for the required origin evidence.",
    category: "cds",
  },
  {
    keywords: ["cds", "anti-dumping", "countervailing", "additional duty"],
    response:
      "Anti-dumping and countervailing duties are additional charges applied to goods from specific countries to prevent unfair trade practices. These are declared alongside regular customs duty in CDS. Techport checks your commodity code and country of origin against the current UK anti-dumping measures register.",
    category: "cds",
  },
  {
    keywords: ["cds", "excise", "duty", "alcohol", "tobacco"],
    response:
      "Excise goods (alcohol, tobacco, hydrocarbon oils) have additional CDS requirements including excise product codes and duty calculations. These are declared in data element 2/3 with the appropriate excise document types. Techport handles excise declarations and calculates the excise duty based on current rates.",
    category: "cds",
  },
  {
    keywords: ["cds", "licence", "sanitary", "phytosanitary"],
    response:
      "Certain goods require import licences or sanitary/phytosanitary certificates that must be referenced in CDS data element 2/3. Products of animal origin need IPAFFS pre-notification, and plants need phytosanitary certificates. Techport alerts you when your commodity code triggers licence or certificate requirements.",
    category: "cds",
  },
  {
    keywords: ["cds", "c21", "arrived", "import"],
    response:
      "A C21 is a customs clearance request for goods already arrived at a UK port that haven't been declared. It's distinct from a standard import declaration. This is sometimes used for returned goods or goods imported under specific simplifications. Techport supports C21 submissions where applicable.",
    category: "cds",
  },
  {
    keywords: ["cds", "risk", "assessment", "targeting"],
    response:
      "CDS includes an automated risk engine that assesses declarations against various risk criteria to determine the control route. Factors include the commodity, country of origin, trader history, and random selection. Consistent accuracy in declarations through Techport helps build a positive trader profile.",
    category: "cds",
  },
  {
    keywords: ["cds", "post clearance", "amendment", "c285"],
    response:
      "Post-clearance amendments in CDS can be requested to correct errors found after goods have been released. For overpaid duties, you can submit a C285 claim for repayment. Techport supports post-clearance amendment requests and duty reclaim workflows directly from the platform.",
    category: "cds",
  },
  {
    keywords: ["cds", "c285", "repayment", "refund", "overpaid"],
    response:
      "A C285 claim through CDS allows you to reclaim overpaid customs duties or VAT. You have 3 years from the date of import to submit a claim. Techport can generate and submit C285 claims based on your declaration history, identifying potential overpayment scenarios automatically.",
    category: "cds",
  },
  {
    keywords: ["cds", "wadp", "write off", "discharge"],
    response:
      "Special procedure authorisations in CDS require periodic discharge or write-off to account for goods processed under the procedure. This includes inward processing bills of discharge. Techport tracks your special procedure entries and assists with timely discharge submissions.",
    category: "cds",
  },
  {
    keywords: ["cds", "fallback", "contingency", "offline"],
    response:
      "When CDS experiences outages, HMRC may activate fallback procedures allowing paper-based declarations at the frontier. Techport generates printable fallback declaration forms (C88 equivalents) that can be presented to Border Force during system outages.",
    category: "cds",
  },
  {
    keywords: ["cds", "import", "one stop shop", "ioss"],
    response:
      "The Import One Stop Shop (IOSS) scheme for VAT on low-value consignments can be referenced in CDS declarations. If you're registered for IOSS, your registration number should be declared in the relevant data element. Techport supports IOSS and ensures VAT is handled correctly for B2C shipments.",
    category: "cds",
  },
  {
    keywords: ["cds", "combined", "nomenclature", "taric"],
    response:
      "CDS uses the UK's own tariff nomenclature based on the Harmonised System, with 10-digit commodity codes. While the EU uses TARIC, the UK has its own additional codes. Techport's commodity code database is UK-specific and updated regularly to reflect any changes.",
    category: "cds",
  },
  {
    keywords: ["cds", "dual use", "strategic", "export control"],
    response:
      "Dual-use goods subject to export controls must reference the appropriate export licence in CDS declarations. The licence number is declared in data element 2/3 with document code C400 or similar. Techport flags dual-use commodity codes and prompts for the required export licence details.",
    category: "cds",
  },
  {
    keywords: ["cds", "aeo", "authorised economic operator"],
    response:
      "AEO (Authorised Economic Operator) status can benefit you in CDS through fewer customs controls and simplified procedures. AEO holders reference their authorisation in CDS data elements. Techport supports AEO-specific procedures and ensures your authorisation number is correctly declared.",
    category: "cds",
  },
  {
    keywords: ["cds", "community", "system", "transit"],
    response:
      "CDS handles the UK's customs procedures separately from the EU's transit systems. For goods transiting through the UK, NCTS is used alongside CDS. For goods arriving from the EU, a standard import declaration in CDS is now required post-Brexit. Techport manages both systems for seamless border processing.",
    category: "cds",
  },

  // ============================================================
  // CATEGORY: eori (EORI Numbers)
  // ============================================================
  {
    keywords: ["what", "eori", "number"],
    response:
      "An EORI (Economic Operators Registration and Identification) number is a unique identifier required by anyone importing or exporting goods to or from the UK. It's used on all customs declarations to identify the trader. UK EORI numbers start with 'GB' followed by 12 digits.",
    category: "eori",
  },
  {
    keywords: ["eori", "get", "apply", "register"],
    response:
      "You can apply for a UK EORI number through the HMRC online service on GOV.UK. VAT-registered businesses can typically get one automatically — it's usually your VAT number with 'GB' prefix and '000' suffix. Non-VAT registered businesses can apply online and usually receive it within 5 working days.",
    category: "eori",
  },
  {
    keywords: ["eori", "validation", "check", "verify"],
    response:
      "You can validate a UK EORI number using the HMRC EORI checker service online. Techport also validates EORI numbers in real-time before submitting declarations, so you'll be alerted if an EORI is invalid or unregistered before it causes a rejection.",
    category: "eori",
  },
  {
    keywords: ["gb", "eori", "format", "structure"],
    response:
      "A GB EORI number consists of the prefix 'GB' followed by 12 digits. For VAT-registered businesses, it's typically GB + your 9-digit VAT number + 000. For non-VAT registered businesses, HMRC assigns a unique 12-digit number. The format must be exact for CDS acceptance.",
    category: "eori",
  },
  {
    keywords: ["xi", "eori", "northern ireland"],
    response:
      "An XI EORI number (starting with 'XI') is needed for traders in Northern Ireland who move goods under the Windsor Framework. You can apply for an XI EORI in addition to your GB EORI. Techport uses the appropriate EORI prefix depending on whether the declaration relates to NI or GB trade.",
    category: "eori",
  },
  {
    keywords: ["eori", "needed", "when", "required"],
    response:
      "An EORI is required whenever you import or export goods, submit customs declarations, or act as a customs agent. You also need one for safety and security declarations. Without a valid EORI, your CDS declarations will be rejected. Every party on a declaration (declarant, importer, exporter) needs their own EORI.",
    category: "eori",
  },
  {
    keywords: ["eori", "vat", "number", "link"],
    response:
      "Your GB EORI is linked to your VAT registration. If you're VAT-registered, your EORI is typically your VAT number prefixed with 'GB' and suffixed with '000'. This link is important for Postponed VAT Accounting (PVA) and for your import VAT statements.",
    category: "eori",
  },
  {
    keywords: ["eori", "common", "issues", "problems"],
    response:
      "Common EORI issues include using the wrong prefix (GB vs XI), the number not being registered on the CDS system, mismatched company details between EORI and declaration, or using an EORI registered on CHIEF that hasn't been migrated to CDS. Techport's pre-submission validation catches these before they cause rejections.",
    category: "eori",
  },
  {
    keywords: ["eori", "expired", "inactive", "deregistered"],
    response:
      "EORI numbers can be deactivated if a business ceases trading or deregisters for VAT. If your EORI is inactive, CDS will reject your declarations. You'll need to contact HMRC to reactivate or apply for a new EORI. Techport validates EORI status before every submission.",
    category: "eori",
  },
  {
    keywords: ["eori", "multiple", "branches", "company"],
    response:
      "Each legal entity needs its own EORI number. If you have multiple subsidiaries, each one requires a separate EORI. However, branches of the same legal entity share a single EORI. Techport allows you to manage multiple EORI numbers under one account for group companies.",
    category: "eori",
  },
  {
    keywords: ["eori", "third party", "representative", "agent"],
    response:
      "Customs agents and representatives need their own EORI number to submit declarations on behalf of clients. The agent's EORI is declared as the declarant, while the client's EORI is the importer/exporter of record. Techport supports both direct and indirect representation models.",
    category: "eori",
  },
  {
    keywords: ["eori", "eu", "uk", "post brexit"],
    response:
      "Since Brexit, EU EORI numbers are no longer valid for UK customs declarations. You need a GB EORI for UK trade and an EU EORI for EU trade. If you trade in both, you'll need both. Techport uses only GB (or XI for NI) EORI numbers for UK declarations.",
    category: "eori",
  },
  {
    keywords: ["eori", "change", "update", "details"],
    response:
      "If your business details change (name, address, VAT number), you should update your EORI registration with HMRC. Changes can be made through your Government Gateway account. Make sure to update your details in Techport as well so declarations reflect the current registered information.",
    category: "eori",
  },
  {
    keywords: ["eori", "sole trader", "individual", "personal"],
    response:
      "Sole traders and individuals can obtain an EORI number by applying through the HMRC online service. You'll need your National Insurance number and UTR (Unique Taxpayer Reference). Even occasional personal imports exceeding the duty-free allowance technically require an EORI for formal declarations.",
    category: "eori",
  },
  {
    keywords: ["eori", "how long", "processing time"],
    response:
      "HMRC typically processes EORI applications within 5 working days, though it can be as quick as same-day for VAT-registered businesses. Non-VAT registered applicants may take slightly longer. You'll receive your EORI number by email once approved. We recommend applying well before you need to make your first declaration.",
    category: "eori",
  },
  {
    keywords: ["eori", "free", "cost", "charge"],
    response:
      "Applying for an EORI number is completely free. There's no charge from HMRC for issuing or maintaining your EORI. Be wary of third-party services that charge fees for EORI applications — you can do it yourself at no cost through GOV.UK.",
    category: "eori",
  },
  {
    keywords: ["eori", "cds", "subscribe", "enrolment"],
    response:
      "Having an EORI is necessary but not sufficient for CDS — you also need to subscribe to CDS through your Government Gateway account. This is a separate step from obtaining your EORI. Techport can guide you through the CDS subscription process if you haven't completed it yet.",
    category: "eori",
  },
  {
    keywords: ["eori", "declarant", "importer", "exporter"],
    response:
      "On a CDS declaration, the declarant's EORI goes in data element 3/17-3/18, the importer/buyer in 3/15-3/16, and the exporter/seller in 3/1-3/2. Each party must have a valid, active EORI. Techport maps your EORI numbers to the correct data elements based on your role.",
    category: "eori",
  },
  {
    keywords: ["eori", "non uk", "foreign", "overseas"],
    response:
      "Non-UK businesses that import into the UK need a GB EORI. They can apply using form C220 or use a UK-based customs agent. If you're an overseas seller shipping to UK customers, you or your representative will need a GB EORI for customs declarations.",
    category: "eori",
  },
  {
    keywords: ["eori", "lookup", "checker", "search"],
    response:
      "The HMRC EORI checker at trade.ec.europa.eu/access-to-markets can verify EU EORIs, and the UK EORI checker is available on GOV.UK. Techport has built-in EORI validation that checks against HMRC's database in real-time when you enter an EORI on the platform.",
    category: "eori",
  },
  {
    keywords: ["eori", "safety", "security", "ens"],
    response:
      "EORI numbers are also required for Safety and Security (Entry Summary) declarations. Even if goods are in transit through the UK, an EORI is needed for the ENS filing. This applies to carriers, freight forwarders, and the party lodging the safety and security declaration.",
    category: "eori",
  },
  {
    keywords: ["eori", "authorisation", "special procedure"],
    response:
      "Your EORI is the key identifier for any HMRC authorisations, such as simplified procedures, customs warehousing, or inward processing. Authorisations are linked to your EORI, so it's essential that the EORI on your declaration matches the one on your authorisation.",
    category: "eori",
  },
  {
    keywords: ["eori", "rejection", "invalid", "error"],
    response:
      "If your EORI causes a CDS rejection, common fixes include verifying the number is correctly formatted (GB + 12 digits), checking it's active on the HMRC system, ensuring it's subscribed to CDS, and confirming the registered details match. Techport's error messages will pinpoint the specific EORI issue.",
    category: "eori",
  },
  {
    keywords: ["eori", "company", "registration", "companies house"],
    response:
      "Your EORI application needs to match your Companies House registration details. HMRC cross-references the company name, registered address, and company number. Discrepancies between your Companies House records and EORI application can cause delays or rejections.",
    category: "eori",
  },

  // ============================================================
  // CATEGORY: cpc (Customs Procedure Codes)
  // ============================================================
  {
    keywords: ["what", "cpc", "procedure code", "customs procedure"],
    response:
      "A Customs Procedure Code (CPC) is a 7-digit code declared in CDS that tells HMRC what customs procedure you're requesting for your goods. It consists of a 4-digit procedure code (data element 1/10) and a 3-digit additional procedure code (data element 1/11). The procedure code defines the current and previous customs status.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "structure", "format", "digits"],
    response:
      "The CPC structure is two 2-digit codes combined: the first two digits indicate the requested procedure, the second two digits indicate the previous procedure. For example, 4000 means 'free circulation' (40) with 'no previous procedure' (00). Additional procedure codes provide further detail.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "40", "free circulation", "import"],
    response:
      "The 40-series procedure codes are for releasing goods into free circulation (standard import). CPC 4000 is the most common — goods imported for free circulation with no previous customs procedure. Duties and VAT are payable. Techport defaults to 4000 for standard imports unless another procedure applies.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4000", "standard import", "basic"],
    response:
      "CPC 4000 is the standard procedure code for importing goods into free circulation with no previous procedure. This is the most frequently used code for straightforward imports where goods will be sold or used in the UK. Full customs duty and import VAT apply.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4071", "warehouse", "free circulation"],
    response:
      "CPC 4071 is used when removing goods from a customs warehouse into free circulation. The '40' indicates free circulation and '71' indicates the previous procedure was warehousing. Duties become payable at the point of removal from the warehouse.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4051", "inward processing", "discharge"],
    response:
      "CPC 4051 releases goods into free circulation that were previously entered under inward processing (51). This is used when processed goods or by-products are not re-exported but instead retained in the UK market, with duties payable on the original imported materials.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "42", "vat", "exemption", "onward supply"],
    response:
      "The 42-series CPCs are used for goods imported VAT-free under onward supply relief. CPC 4200 applies when goods are imported into free circulation in the UK and immediately dispatched to another country under an onward supply arrangement. Import VAT is relieved, though customs duty still applies.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "10", "permanent export", "outright"],
    response:
      "The 10-series codes are for permanent exports. CPC 1000 is the standard permanent export where goods leave the UK definitively. This is the most common export procedure code. No previous procedure applies, and the goods are not expected to return.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "1000", "standard export"],
    response:
      "CPC 1000 is the standard procedure code for permanent exports from the UK. Goods are being shipped out of the country with no intention of re-import. This covers the majority of export declarations. Techport uses 1000 as the default for standard export shipments.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "1040", "re-export", "previously imported"],
    response:
      "CPC 1040 is used for re-exporting goods that were previously imported into free circulation. This could apply to goods being returned to the original supplier or re-sold internationally. The '10' indicates export and '40' indicates the previous procedure was free circulation.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "11", "inward processing", "export"],
    response:
      "The 11-series codes relate to inward processing on export. CPC 1100 covers goods being re-exported after inward processing, where raw materials were imported duty-free, processed in the UK, and the finished goods are now leaving. This completes the IP procedure.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "51", "inward processing", "import"],
    response:
      "The 51-series CPCs are for goods entering inward processing. CPC 5100 brings goods into IP with no previous procedure. Duties are suspended while goods are processed in the UK. You need an IP authorisation from HMRC, and there are time limits for completing the processing and re-export.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "5100", "inward processing", "entry"],
    response:
      "CPC 5100 is used to enter goods under inward processing for the first time. Customs duties are suspended on the imported materials while they're processed in the UK. Finished products must be re-exported or placed under another customs procedure. An HMRC IP authorisation is required.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "53", "temporary admission"],
    response:
      "The 53-series CPCs cover temporary admission, where goods are imported temporarily with total or partial relief from duties. CPC 5300 is for temporary admission with no previous procedure. Goods must be re-exported within the authorised period, typically 24 months.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "5300", "temporary admission", "import"],
    response:
      "CPC 5300 enters goods under temporary admission with total or partial duty relief. This is commonly used for exhibition goods, professional equipment, samples, or goods for testing. The goods must remain identifiable and be re-exported within the authorised time limit.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "61", "re-import", "outward processing"],
    response:
      "The 61-series CPCs cover re-importation after outward processing. CPC 6110 is used when goods return to the UK after being processed abroad, with duty calculated only on the added value from processing. You need an Outward Processing authorisation from HMRC.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "6110", "outward processing", "return"],
    response:
      "CPC 6110 is used for re-importing goods that were sent abroad for outward processing. Duty is only payable on the processing cost and any materials added abroad, not on the full value of the returned goods. This provides significant duty savings for repair or enhancement work done overseas.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "71", "warehouse", "customs warehousing"],
    response:
      "The 71-series CPCs are for customs warehousing. CPC 7100 places goods into a customs warehouse with no previous procedure. While in the warehouse, goods are under duty suspension — duties are not payable until the goods are removed into free circulation or re-exported.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "7100", "warehouse", "entry"],
    response:
      "CPC 7100 enters goods into a customs warehouse directly from import. Duties and VAT are suspended while goods remain in the warehouse. This is useful for goods awaiting onward sale or where the final destination hasn't been determined. A customs warehousing authorisation is required.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "7110", "warehouse", "re-export"],
    response:
      "CPC 7110 is used when goods are entered into a customs warehouse from outward processing or after being processed under another special procedure. This allows you to store processed goods duty-free until they're ready for final disposition.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "additional", "procedure code", "1/11"],
    response:
      "Additional procedure codes (APCs) in data element 1/11 provide extra detail about the transaction. Common APCs include 000 (no additional procedure), C07 (IP by prior export equivalence), F15 (returned goods relief), and 1CG/1CD/1CPC for postponed VAT accounting. Techport selects the appropriate APC automatically.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "000", "additional", "none"],
    response:
      "Additional procedure code 000 means 'no additional procedure applies'. This is used when the 4-digit main procedure code is sufficient and no special relief, exemption, or additional qualification is needed. It's the most commonly used additional procedure code.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "f15", "returned goods", "relief"],
    response:
      "Additional procedure code F15 is for Returned Goods Relief (RGR), which allows goods originally exported from the UK to be re-imported duty-free within 3 years. The goods must be in the same condition as when exported. You need evidence of the original export, such as the export declaration MRN.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "c07", "equivalence", "prior export"],
    response:
      "Additional procedure code C07 relates to inward processing by prior export equivalence. This allows UK goods equivalent to imported materials to be exported before the import takes place. It's a complex but useful procedure for manufacturers who need to fulfil urgent orders.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "end use", "44", "authorisation"],
    response:
      "End use procedure (previously known as favourable tariff treatment) allows goods to be imported at a reduced or zero duty rate when used for a specific purpose. It uses the 44-series procedure codes and requires an end use authorisation from HMRC. Techport tracks end use obligations and deadlines.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4400", "end use", "relief"],
    response:
      "CPC 4400 brings goods into free circulation under end use provisions. The goods attract a reduced or nil duty rate because they'll be used for a specified purpose (e.g., certain aircraft parts, ship supplies). You must have an HMRC end use authorisation and fulfil the end use conditions.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "wrong", "error", "incorrect procedure"],
    response:
      "Using the wrong CPC can result in incorrect duty calculations, compliance issues, or declaration rejection. If you've submitted a declaration with an incorrect CPC, you can request an amendment through CDS. Techport's validation logic checks that your CPC is appropriate for the goods and scenario described.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "list", "all", "available", "codes"],
    response:
      "The full list of valid CDS procedure codes is published in the UK Trade Tariff on GOV.UK under Volume 3, Part 2. It covers hundreds of combinations. Techport maintains an up-to-date database and recommends the appropriate CPC based on your goods description, origin, and intended use.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "simplification", "cfsp", "simplified"],
    response:
      "Simplified procedures like CFSP (Customs Freight Simplified Procedures) use specific additional procedure codes. For example, APC 1CS indicates a simplified frontier declaration. You need HMRC authorisation to use simplified procedures. Techport supports both full and simplified declaration workflows.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "military", "nato", "forces"],
    response:
      "Goods imported for military or NATO forces use specific CPCs with defence-related additional procedure codes, such as A01-A04. These provide duty and VAT relief for visiting forces. Techport can accommodate military logistics declarations with the appropriate procedure codes.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "diplomatic", "embassy", "relief"],
    response:
      "Diplomatic goods and goods for embassy use can claim duty and VAT relief using specific additional procedure codes under the Diplomatic Privileges Act. These include codes in the D-series (e.g., D01, D02). A Form C426 certificate may be required alongside the declaration.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "samples", "no commercial value"],
    response:
      "Goods imported as samples of no commercial value can use additional procedure code C34 or C35 for duty relief. The goods must genuinely be samples, not for resale. They should be marked or rendered unsuitable for sale where possible. Techport flags when sample relief might apply.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "personal", "effects", "household"],
    response:
      "Personal effects and household goods can be imported duty-free using specific additional procedure codes (e.g., C04 for transfer of residence). You must be transferring your normal residence to the UK and have owned the goods for at least 6 months. A Transfer of Residence (ToR) relief application is required.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "free zone", "freeport"],
    response:
      "UK Freeports have specific customs procedure codes for goods entering and leaving the freeport zone. Goods in a freeport customs site can benefit from duty suspension similar to a customs warehouse. Techport supports freeport-specific declaration requirements and procedure codes.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "destruction", "abandoned", "goods"],
    response:
      "Goods can be destroyed or abandoned to the Crown under customs supervision using specific procedure codes. CPC 9300 covers destruction under customs control. This may be appropriate for damaged or non-compliant goods. Duties are generally not payable on destroyed goods.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "onward supply", "vat relief"],
    response:
      "Onward Supply Relief (OSR) uses CPC 42-series codes to import goods into the UK VAT-free when they'll be immediately dispatched to customers in another country. You need to be VAT-registered and meet specific conditions. Techport validates onward supply eligibility and applies the correct procedure code.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "low value", "consignment relief"],
    response:
      "Low Value Consignment Relief was abolished for imports from outside the UK. However, H7 simplified declarations for goods under GBP 135 have their own procedure code requirements. Techport selects the appropriate declaration type and procedure based on the consignment value.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "quota", "suspension", "autonomus"],
    response:
      "Autonomous tariff suspensions and quotas have specific additional procedure codes that must be used alongside the correct quota order number. These provide reduced duties on specific goods where UK supply is insufficient. Techport identifies applicable suspensions based on commodity codes.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "2100", "free zone", "warehouse"],
    response:
      "CPC 2100 is used for goods entering a free zone from outside the UK. Free zones provide duty suspension and simplified customs procedures. Not all UK locations have free zone status. Techport checks whether your goods location qualifies for free zone procedure codes.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "3151", "re-export", "processing"],
    response:
      "CPC 3151 covers the re-export of goods that were under inward processing. The '31' indicates re-export and '51' indicates the previous IP procedure. This completes the inward processing obligation and discharges the duty suspension. Techport tracks IP entries and ensures timely re-export declarations.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "preference", "code", "duty reduction"],
    response:
      "Preference procedure codes (like 140, 240) indicate that preferential duty rates apply under a trade agreement. These are used alongside a preference code in data element 4/17 and require valid proof of origin documentation. Techport identifies preference eligibility automatically from country of origin data.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "transhipment", "through", "movement"],
    response:
      "Transhipment goods passing through the UK without entering free circulation use transit procedure codes (T1/T2) via NCTS rather than standard CDS procedure codes. If goods are briefly handled at a UK port before continuing their journey, the correct transit documentation is essential.",
    category: "cpc",
  },

  // ============================================================
  // CATEGORY: documents (Trade Documents)
  // ============================================================
  {
    keywords: ["commercial", "invoice", "trade document"],
    response:
      "A commercial invoice is the primary document for customs declarations. It must show the seller, buyer, goods description, quantity, unit price, total value, currency, Incoterms, and country of origin. Techport extracts all these fields automatically when you upload your invoice.",
    category: "documents",
  },
  {
    keywords: ["packing list", "package", "details"],
    response:
      "A packing list details the physical packaging of goods — number of packages, type (cartons, pallets, drums), dimensions, gross and net weights, and shipping marks. It complements the commercial invoice. Upload your packing list to Techport and we'll extract the packaging details for your declaration.",
    category: "documents",
  },
  {
    keywords: ["bill of lading", "bol", "bl", "shipping"],
    response:
      "A bill of lading (B/L) is a document issued by a shipping carrier confirming receipt of goods for sea transport. It serves as a receipt, contract of carriage, and document of title. Techport extracts the vessel name, voyage number, port of loading/discharge, and container details from your B/L.",
    category: "documents",
  },
  {
    keywords: ["air waybill", "awb", "air", "cargo"],
    response:
      "An air waybill (AWB) is the equivalent of a bill of lading for air cargo. It's issued by the airline or freight forwarder and contains flight details, routing, and goods information. Techport reads the AWB number, origin/destination airports, and weight data for your declaration.",
    category: "documents",
  },
  {
    keywords: ["eur1", "eur.1", "movement certificate", "preference"],
    response:
      "An EUR.1 movement certificate is a proof of origin document used to claim preferential duty rates under certain trade agreements. It must be stamped by the exporting country's customs authority. Upload your EUR.1 to Techport and we'll include the preference claim in your CDS declaration.",
    category: "documents",
  },
  {
    keywords: ["certificate of origin", "origin", "coo"],
    response:
      "A Certificate of Origin (CoO) certifies the country where goods were manufactured or substantially transformed. It may be issued by the exporter's chamber of commerce. While different from a preferential origin document like EUR.1, it can be required for trade statistics or specific import regulations.",
    category: "documents",
  },
  {
    keywords: ["cmr", "road", "consignment note", "haulage"],
    response:
      "A CMR (Convention relative au contrat de transport international de Marchandises par Route) is the consignment note for international road haulage. It shows the sender, carrier, and consignee details, along with goods description and pickup/delivery points. Techport extracts transport data from CMR documents.",
    category: "documents",
  },
  {
    keywords: ["upload", "document", "how", "attach"],
    response:
      "To upload documents in Techport, go to your declaration and click 'Upload Documents'. You can drag and drop or browse for files. We accept PDF, JPEG, PNG, and common document formats. Our AI extracts the relevant data automatically, which you can review before submission.",
    category: "documents",
  },
  {
    keywords: ["extract", "data", "ocr", "ai", "read"],
    response:
      "Techport uses AI-powered document extraction to read your trade documents. We extract key fields like invoice values, quantities, commodity descriptions, party details, and transport information. The extracted data is pre-filled into your declaration form for review. You can edit any field before submitting.",
    category: "documents",
  },
  {
    keywords: ["document", "code", "cds", "reference"],
    response:
      "CDS requires document codes in data element 2/3 to identify the type of supporting document. For example, N935 is a commercial invoice, N714 is a packing list, N703 is a bill of lading, and C400 is an export licence. Techport automatically assigns the correct document codes based on what you upload.",
    category: "documents",
  },
  {
    keywords: ["n935", "invoice", "document code"],
    response:
      "Document code N935 is used in CDS data element 2/3 to declare a commercial invoice as a supporting document. The invoice reference number should match what's on your actual invoice. Techport populates N935 automatically when you upload a commercial invoice.",
    category: "documents",
  },
  {
    keywords: ["n714", "packing", "document code"],
    response:
      "Document code N714 declares a packing list as a supporting document in CDS. It's normally required alongside the commercial invoice for multi-package shipments. Techport adds N714 to your declaration when a packing list is uploaded.",
    category: "documents",
  },
  {
    keywords: ["n703", "bill of lading", "transport document code"],
    response:
      "Document code N703 references a house bill of lading in CDS. For a master bill of lading, use N704. For an air waybill, use N741. Techport identifies the correct transport document code from the document you upload and applies it to data element 2/3.",
    category: "documents",
  },
  {
    keywords: ["proforma", "invoice", "pro forma"],
    response:
      "A proforma invoice can be used when a commercial invoice isn't yet available, but HMRC generally requires a final commercial invoice for customs valuation. If you upload a proforma, Techport will flag that a commercial invoice will be needed for the full declaration. Proforma values may be used for advance declarations.",
    category: "documents",
  },
  {
    keywords: ["health", "certificate", "sanitary", "phyto"],
    response:
      "Health certificates and phytosanitary certificates are required for food, plants, and products of animal origin. These must be obtained before import and referenced in CDS with the appropriate document code (e.g., N853 for Common Health Entry Document). Techport flags when your commodity requires health documentation.",
    category: "documents",
  },
  {
    keywords: ["conformity", "certificate", "ce", "ukca", "mark"],
    response:
      "Certificates of conformity (CE/UKCA marking) may be required for certain product categories like electronics, toys, or machinery. While not always referenced directly on the customs declaration, they may be requested during customs controls. Keep conformity certificates available in your Techport document library.",
    category: "documents",
  },
  {
    keywords: ["dangerous", "goods", "dg", "msds", "sds"],
    response:
      "Dangerous goods require a Material Safety Data Sheet (MSDS/SDS) and may need specific UN classifications on the declaration. CDS requires the UN Dangerous Goods code and proper shipping name in the goods description. Techport flags dangerous goods classifications when detected in your documents.",
    category: "documents",
  },
  {
    keywords: ["import", "licence", "permit", "restriction"],
    response:
      "Some goods require import licences, such as textiles, firearms, or certain agricultural products. The licence must be obtained before importation and referenced in CDS data element 2/3 with the appropriate document code. Techport checks your commodity code against HMRC's licence requirements database.",
    category: "documents",
  },
  {
    keywords: ["export", "licence", "strategic", "control"],
    response:
      "Export licences are required for controlled goods including military items, dual-use technology, and certain chemicals. The licence details are declared in CDS using document codes C400-series. Techport alerts you when your goods may be subject to export control and require a licence.",
    category: "documents",
  },
  {
    keywords: ["insurance", "certificate", "cif", "document"],
    response:
      "An insurance certificate may be needed to support the declared customs value, particularly for CIF (Cost, Insurance, Freight) shipments. The insurance amount can affect the customs value calculation. Upload insurance documents to Techport for accurate valuation adjustments.",
    category: "documents",
  },
  {
    keywords: ["freight", "invoice", "shipping cost", "transport"],
    response:
      "Freight invoices document the transport costs, which affect customs valuation. For imports, freight costs to the UK border must be included in the customs value. For exports, freight from the UK border is excluded. Techport uses freight invoices to calculate accurate customs values based on Incoterms.",
    category: "documents",
  },
  {
    keywords: ["delivery", "note", "proof", "pod"],
    response:
      "Delivery notes and proofs of delivery are useful supporting documents but aren't typically required on CDS declarations. However, they're valuable for audit trail purposes. Keep them in your Techport document library for compliance record-keeping.",
    category: "documents",
  },
  {
    keywords: ["purchase", "order", "po", "buying"],
    response:
      "Purchase orders can supplement your commercial invoice data but aren't declared directly in CDS. They're useful for verifying transaction values during customs audits. Techport can store purchase orders alongside your declarations for a complete trade documentation trail.",
    category: "documents",
  },
  {
    keywords: ["gsp", "form a", "preference", "developing"],
    response:
      "GSP Form A was the proof of origin for the Generalised Scheme of Preferences, providing duty reductions for developing countries. The UK's DCTS (Developing Countries Trading Scheme) replaced GSP. Current proof of origin can be a Statement on Origin or a REX-registered exporter's statement.",
    category: "documents",
  },
  {
    keywords: ["statement", "origin", "self certification"],
    response:
      "A Statement on Origin is a self-certification by the exporter declaring the origin of goods for preferential purposes. It's used under several UK trade agreements (e.g., UK-EU TCA). The statement must include specific wording and the exporter's reference number. Techport verifies the required fields are present.",
    category: "documents",
  },
  {
    keywords: ["atr", "a.tr", "turkey", "movement certificate"],
    response:
      "An A.TR movement certificate is used for goods in free circulation moving between the UK and Turkey under the customs union arrangement. It covers industrial goods and processed agricultural products. Upload your A.TR to Techport for inclusion in your preferential claim.",
    category: "documents",
  },
  {
    keywords: ["document", "retention", "keep", "how long"],
    response:
      "HMRC requires customs documentation to be retained for a minimum of 4 years from the end of the year in which the declaration was submitted. For special procedures, retention may be longer. Techport stores all your documents securely for up to 7 years, exceeding the minimum requirement.",
    category: "documents",
  },
  {
    keywords: ["document", "missing", "unavailable", "waiver"],
    response:
      "If a required document isn't available at the time of declaration, you may be able to use a simplified procedure or declare a status code indicating the document will follow. CDS allows certain document waivers with status codes like XX (document not required) or XW (waiver). Techport advises on applicable waivers.",
    category: "documents",
  },
  {
    keywords: ["document", "status", "codes", "ac", "ae", "af"],
    response:
      "CDS document status codes indicate the availability of supporting documents. AC means 'document attached for details to be checked', AE means 'document attached — exempt from validity check', AF means 'document attached — fraudulent'. Techport applies the correct status code for each document you upload.",
    category: "documents",
  },
  {
    keywords: ["warehouse", "receipt", "warrant", "deposit"],
    response:
      "A warehouse receipt or warrant confirms goods have been deposited in a customs warehouse. It's referenced in CDS when placing goods under or removing from warehousing. The warrant number links the physical goods to the customs entry. Techport tracks warehouse receipts across your inventory.",
    category: "documents",
  },
  {
    keywords: ["veterinary", "certificate", "vet", "animal"],
    response:
      "Veterinary certificates are required for products of animal origin (meat, dairy, fish) imported into the UK. Pre-notification through IPAFFS is mandatory, and the certificate must be issued by the competent authority of the exporting country. Techport flags POAO commodities that need veterinary documentation.",
    category: "documents",
  },
  {
    keywords: ["cites", "endangered", "species", "wildlife"],
    response:
      "CITES permits are required for importing or exporting endangered species and their derivatives. CDS document code C400 or E012 references the CITES permit. The permit must be obtained from APHA (Animal and Plant Health Agency) before shipment. Techport alerts you when your goods fall under CITES regulation.",
    category: "documents",
  },
  {
    keywords: ["catch", "certificate", "fish", "iuu"],
    response:
      "Catch certificates are required for importing fishery products to prove they were legally caught, as part of the UK's IUU (Illegal, Unreported, Unregulated) fishing prevention measures. The certificate must be validated by the flag state authority. Techport prompts for catch certificates when fish products are detected.",
    category: "documents",
  },
  {
    keywords: ["fumigation", "certificate", "treatment", "pest"],
    response:
      "Fumigation certificates prove that wooden packaging or certain goods have been treated against pests. ISPM 15 compliant wood packaging requires treatment marks. Fumigation certificates may be requested by Border Force during inspections. Keep them accessible in your Techport document library.",
    category: "documents",
  },
  {
    keywords: ["atex", "explosive", "atmosphere", "certificate"],
    response:
      "ATEX certificates are required for equipment intended for use in explosive atmospheres. While these relate more to product safety than customs, they may be requested during controls. Reference them in CDS if specifically required by the commodity regulation. Techport stores all compliance certificates alongside your declarations.",
    category: "documents",
  },
  {
    keywords: ["organic", "certificate", "coi", "inspection"],
    response:
      "Organic products imported into the UK need a Certificate of Inspection (COI) from an approved control body. This confirms the goods meet organic production standards. The COI must be validated through the UK's organic import system. Techport flags organic product commodity codes and prompts for the COI.",
    category: "documents",
  },
  {
    keywords: ["kimberley", "process", "diamonds", "conflict"],
    response:
      "The Kimberley Process certificate is required for importing rough diamonds. It certifies that diamonds are conflict-free. The certificate must accompany the shipment in a tamper-proof container. CDS requires the Kimberley Process certificate to be referenced in the declaration for rough diamond imports.",
    category: "documents",
  },
  {
    keywords: ["dual use", "end user", "statement", "certificate"],
    response:
      "An End-User Certificate (EUC) or End-User Statement (EUS) is often required for dual-use goods subject to export controls. It confirms the end use and end user of controlled items. This is separate from the export licence itself. Techport tracks dual-use requirements based on commodity classification.",
    category: "documents",
  },
  {
    keywords: ["binding", "tariff", "information", "bti"],
    response:
      "Binding Tariff Information (BTI) is a legally binding decision from HMRC on the correct commodity code for your goods. If you have a BTI, its reference should be declared in CDS data element 2/3. It's valid for 3 years and provides certainty on classification. Techport records BTI references for repeat shipments.",
    category: "documents",
  },
  {
    keywords: ["valuation", "ruling", "binding", "bvo"],
    response:
      "A Binding Valuation Opinion (BVO) from HMRC provides a legally binding ruling on how your goods should be valued for customs. If you have one, it should be referenced in your CDS declaration. BVOs are particularly useful for complex valuation scenarios like royalties or related-party transactions.",
    category: "documents",
  },
  {
    keywords: ["document", "format", "pdf", "accepted"],
    response:
      "Techport accepts documents in PDF, JPEG, PNG, TIFF, and common office formats (DOC, DOCX, XLS, XLSX). PDF is recommended for best extraction accuracy. File size limit is 25MB per document. For multi-page documents, a single PDF file works best for our AI extraction engine.",
    category: "documents",
  },
  {
    keywords: ["scan", "quality", "document", "unclear"],
    response:
      "For best data extraction results, ensure scanned documents are clear, high-resolution (300 DPI minimum), and not skewed or cropped. Poor quality scans may result in extraction errors. Techport will highlight any fields where extraction confidence is low so you can manually verify them.",
    category: "documents",
  },
  {
    keywords: ["letter", "credit", "lc", "documentary"],
    response:
      "Letters of credit are banking documents for trade finance and aren't directly required in CDS declarations. However, the L/C terms may affect your declared Incoterms and values. Techport can store L/C documents alongside your declaration file for a complete trade record.",
    category: "documents",
  },
  {
    keywords: ["tax", "invoice", "vat", "receipt"],
    response:
      "A VAT invoice from your supplier isn't typically required for the CDS declaration itself, but it may be needed for your VAT return when using Postponed VAT Accounting. Keep VAT invoices alongside your customs documentation. Techport's compliance records link declaration data to your VAT accounting needs.",
    category: "documents",
  },
  {
    keywords: ["arrival", "manifest", "cargo", "report"],
    response:
      "Arrival manifests are submitted by carriers to notify customs of incoming cargo. While traders don't usually submit these directly, the manifest data must match your declaration. Discrepancies between the manifest and your declaration can cause delays. Techport cross-references key manifest fields where available.",
    category: "documents",
  },

  // ============================================================
  // CATEGORY: compliance (HMRC Compliance)
  // ============================================================
  {
    keywords: ["hmrc", "compliance", "requirements", "rules"],
    response:
      "HMRC compliance for customs declarations involves accurate data submission, correct duty payment, proper record-keeping, and timely filing. Non-compliance can result in penalties, seizure of goods, or loss of authorisations. Techport's built-in compliance checks help ensure every declaration meets HMRC standards.",
    category: "compliance",
  },
  {
    keywords: ["15", "point", "check", "compliance check"],
    response:
      "Techport runs a comprehensive 15-point compliance check on every declaration before submission. This covers EORI validation, commodity code accuracy, procedure code eligibility, customs value verification, document completeness, party details, transport data, and more. Each check must pass before we submit to CDS.",
    category: "compliance",
  },
  {
    keywords: ["audit", "trail", "history", "log"],
    response:
      "Techport maintains a complete audit trail for every declaration. This includes who created it, when data was entered or changed, which documents were uploaded, submission timestamps, CDS responses, and amendment history. This audit trail satisfies HMRC's record-keeping requirements for customs compliance.",
    category: "compliance",
  },
  {
    keywords: ["retention", "7 year", "keep records", "storage"],
    response:
      "HMRC requires customs records to be retained for a minimum of 4 years, but best practice and some special procedure conditions require up to 6 years. Techport retains all declaration data and documents for 7 years, exceeding regulatory requirements and providing peace of mind for any retrospective audits.",
    category: "compliance",
  },
  {
    keywords: ["gdpr", "data protection", "privacy", "personal"],
    response:
      "Techport is fully GDPR compliant. We process personal data only as necessary for customs declarations and related services. Data is stored securely in UK-based data centres, access is strictly controlled, and you can request data deletion subject to regulatory retention requirements.",
    category: "compliance",
  },
  {
    keywords: ["data", "security", "encryption", "safe"],
    response:
      "Techport uses AES-256 encryption for data at rest and TLS 1.3 for data in transit. Our platform is hosted in SOC 2 compliant UK data centres. Access controls, multi-factor authentication, and role-based permissions ensure your sensitive trade data is protected at every level.",
    category: "compliance",
  },
  {
    keywords: ["penalty", "fine", "non compliance", "sanctions"],
    response:
      "HMRC can impose penalties for customs non-compliance, including incorrect declarations, late filing, and duty underpayment. Penalties can be up to 100% of the duty evaded for deliberate errors, or lower for careless mistakes. Techport's pre-submission checks significantly reduce the risk of penalty-attracting errors.",
    category: "compliance",
  },
  {
    keywords: ["customs", "audit", "hmrc visit", "inspection"],
    response:
      "HMRC can conduct customs audits to review your import and export activities. They'll examine declarations, supporting documents, accounting records, and business processes. Techport's comprehensive record-keeping and audit trail make it easy to provide HMRC with everything they need during an audit.",
    category: "compliance",
  },
  {
    keywords: ["post clearance", "audit", "review", "retrospective"],
    response:
      "Post-clearance audits can occur up to 3 years after importation (or longer in fraud cases). HMRC may review any aspect of your customs activity. Having organised, accurate records is essential. Techport's searchable archive lets you pull up any declaration and its supporting documents instantly.",
    category: "compliance",
  },
  {
    keywords: ["voluntary", "disclosure", "error", "self report"],
    response:
      "If you discover an error in a past declaration, HMRC encourages voluntary disclosure through their C2001 form. Early disclosure can reduce penalties. Techport can help you identify discrepancies and generate the supporting data needed for a voluntary disclosure to HMRC.",
    category: "compliance",
  },
  {
    keywords: ["classification", "binding", "accuracy", "commodity"],
    response:
      "Accurate commodity classification is a key compliance requirement. Misclassification can lead to incorrect duty payments and penalties. Techport uses AI-assisted classification suggestions and validates codes against the UK Trade Tariff. For complex goods, consider applying for a Binding Tariff Information ruling from HMRC.",
    category: "compliance",
  },
  {
    keywords: ["valuation", "compliance", "transfer pricing", "related party"],
    response:
      "Customs valuation compliance is critical, especially for related-party transactions where HMRC scrutinises whether the price is at arm's length. Transfer pricing adjustments may affect customs value. Techport flags related-party transactions and helps ensure your declared values meet WTO Valuation Agreement standards.",
    category: "compliance",
  },
  {
    keywords: ["origin", "compliance", "rules", "verification"],
    response:
      "Origin compliance means ensuring your goods genuinely qualify for the preferential origin you claim. Rules of origin vary by trade agreement and typically require sufficient working or processing. HMRC can verify origin claims retrospectively. Techport validates origin requirements against the applicable agreement rules.",
    category: "compliance",
  },
  {
    keywords: ["sanctions", "restricted", "parties", "screening"],
    response:
      "UK customs compliance includes screening against sanctions lists and restricted party databases. Trading with sanctioned entities is a criminal offence. Techport screens your trading partners against the OFSI (Office of Financial Sanctions Implementation) consolidated list and other relevant databases.",
    category: "compliance",
  },
  {
    keywords: ["aeo", "trusted", "trader", "compliance"],
    response:
      "AEO (Authorised Economic Operator) status demonstrates a high level of customs compliance. AEO holders benefit from fewer controls and simplified procedures. The application process assesses your customs compliance, financial solvency, record-keeping, and security standards. Techport's compliance features support AEO audit requirements.",
    category: "compliance",
  },
  {
    keywords: ["customs", "agent", "responsibility", "liability"],
    response:
      "Both direct and indirect customs representatives have compliance responsibilities. Under direct representation, the importer is primarily liable for the customs debt. Under indirect representation, the agent is jointly and severally liable. Techport clearly records the representation type on every declaration.",
    category: "compliance",
  },
  {
    keywords: ["duty", "underpayment", "debt", "recovery"],
    response:
      "If HMRC discovers a duty underpayment, they can recover the customs debt within 3 years of the original declaration (or longer for fraud). Interest may also apply. Techport's accurate duty calculations at the point of declaration help prevent underpayment issues from arising.",
    category: "compliance",
  },
  {
    keywords: ["duty", "overpayment", "reclaim", "repayment"],
    response:
      "If you've overpaid customs duties, you can claim a repayment within 3 years using a C285 form submitted through CDS. Common overpayment scenarios include incorrect classification, unclaimed preferences, or valuation errors. Techport can review your declaration history to identify potential repayment opportunities.",
    category: "compliance",
  },
  {
    keywords: ["iso", "27001", "certification", "standard"],
    response:
      "Techport's infrastructure follows ISO 27001 information security management principles. This international standard ensures systematic management of sensitive information including your customs data, trade documents, and business details. Security controls are regularly audited and updated.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "report", "dashboard", "metrics"],
    response:
      "Techport provides a compliance dashboard showing your declaration accuracy rate, rejection frequency, common error types, and audit readiness score. These metrics help you identify areas for improvement and demonstrate your compliance commitment during HMRC audits.",
    category: "compliance",
  },
  {
    keywords: ["border force", "seizure", "detention", "goods held"],
    response:
      "Border Force can seize or detain goods if declarations are inaccurate, goods are prohibited, or required licences are missing. Detention can result in storage charges and delays. Techport's pre-submission validation aims to prevent the common issues that lead to goods being detained.",
    category: "compliance",
  },
  {
    keywords: ["intrastat", "reporting", "threshold", "supplementary"],
    response:
      "Intrastat reporting applies to UK-Northern Ireland trade movements. If your arrivals exceed the threshold (currently GBP 500,000), you must submit monthly Intrastat supplementary declarations. Techport can generate Intrastat reports from your NI-related declaration data.",
    category: "compliance",
  },
  {
    keywords: ["customs", "debt", "guarantee", "security"],
    response:
      "A customs debt arises when goods are imported or an irregularity occurs. HMRC requires financial guarantees (comprehensive or individual) to secure the potential customs debt. Techport monitors your guarantee utilisation to prevent it from being exceeded, which would block further declarations.",
    category: "compliance",
  },
  {
    keywords: ["record keeping", "books", "accounts", "evidence"],
    response:
      "HMRC expects traders to maintain books and records supporting their customs declarations. This includes commercial documents, contracts, correspondence, and accounting entries. Techport centralises all these records digitally, making it easy to produce evidence during compliance checks.",
    category: "compliance",
  },
  {
    keywords: ["penalties", "civil", "criminal", "evasion"],
    response:
      "Customs penalties range from civil penalties (percentage of duty) for careless errors to criminal prosecution for deliberate fraud or evasion. HMRC uses a behaviour-based penalty regime: reasonable care = no penalty, careless = up to 30%, deliberate = up to 70%, deliberate and concealed = up to 100%.",
    category: "compliance",
  },
  {
    keywords: ["customs", "code", "practice", "ccp"],
    response:
      "HMRC publishes a Customs Code of Practice and various guidance notices that set out compliance expectations. Staying current with these publications is important. Techport's compliance engine is regularly updated to reflect the latest HMRC guidance, code changes, and regulatory updates.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "training", "staff", "education"],
    response:
      "Ensuring your team understands customs compliance is essential. Techport provides in-platform guidance and validation messages that educate users about requirements as they work. For formal training, we recommend HMRC's own online customs courses or recognised customs training providers.",
    category: "compliance",
  },
  {
    keywords: ["internal", "controls", "processes", "governance"],
    response:
      "Robust internal controls for customs compliance include clear procedures for classification, valuation, and origin determination, regular self-audits, and segregation of duties. Techport's role-based access and approval workflows support good customs governance within your organisation.",
    category: "compliance",
  },
  {
    keywords: ["customs", "dispute", "appeal", "tribunal"],
    response:
      "If you disagree with an HMRC customs decision, you can request a review and then appeal to the First-tier Tribunal (Tax Chamber). The review must be requested within 45 days of the decision. Techport's detailed audit trail provides the evidence base for any dispute or appeal.",
    category: "compliance",
  },
  {
    keywords: ["anti money laundering", "aml", "financial crime"],
    response:
      "Customs declarations can be linked to money laundering investigations, particularly around trade-based money laundering (TBML). Unusual valuation patterns, over/under-invoicing, and suspicious trade routes may trigger scrutiny. Techport's data validation helps ensure your declared values are consistent and defensible.",
    category: "compliance",
  },
  {
    keywords: ["ched", "common health", "entry document", "ipaffs"],
    response:
      "Common Health Entry Documents (CHEDs) are pre-notification documents submitted through IPAFFS for animal products (CHED-P), plants (CHED-PP), food/feed not of animal origin (CHED-D), and animal by-products (CHED-A). The CHED reference must be declared in CDS. Techport integrates with IPAFFS for seamless compliance.",
    category: "compliance",
  },
  {
    keywords: ["product", "safety", "recall", "alert"],
    response:
      "Imported goods must meet UK product safety standards. HMRC and Trading Standards can stop non-compliant goods at the border. Safety alerts from the Office for Product Safety and Standards (OPSS) may flag specific products. Techport monitors commodity-level risk indicators to help you stay informed.",
    category: "compliance",
  },

  // ============================================================
  // CATEGORY: btom (Border Target Operating Model)
  // ============================================================
  {
    keywords: ["what", "btom", "border target operating model"],
    response:
      "The Border Target Operating Model (BTOM) is the UK government's plan for how the border will operate post-Brexit. It sets out the requirements for importing goods into the UK across three phases, covering customs declarations, safety and security, and sanitary/phytosanitary controls. Techport is fully aligned with all BTOM phases.",
    category: "btom",
  },
  {
    keywords: ["btom", "phases", "timeline", "stages"],
    response:
      "BTOM was implemented in phases: Phase 1 (January 2024) introduced health certification for animal and plant products from the EU. Phase 2 (April 2024) brought documentary and physical checks at the border. Phase 3 (October 2024) introduced safety and security declarations for EU imports. Techport supported each phase from day one.",
    category: "btom",
  },
  {
    keywords: ["btom", "phase 1", "january 2024", "health"],
    response:
      "BTOM Phase 1, effective January 2024, required health certificates and phytosanitary certificates for medium and high-risk animal and plant products from the EU. This was the first time EU goods needed these documents for UK import since Brexit. Techport helps manage the document requirements for each risk category.",
    category: "btom",
  },
  {
    keywords: ["btom", "phase 2", "april 2024", "checks"],
    response:
      "BTOM Phase 2, effective April 2024, introduced documentary and physical checks on EU goods at UK Border Control Posts (BCPs). Medium-risk goods face identity and physical checks at prescribed frequencies. Techport ensures your declarations include the correct BCP routing and pre-notification references.",
    category: "btom",
  },
  {
    keywords: ["btom", "phase 3", "october 2024", "safety security"],
    response:
      "BTOM Phase 3, effective October 2024, introduced safety and security (S&S) declarations for EU imports. Previously, EU goods were exempt from Entry Summary Declarations. Now, S&S data must be provided for risk assessment before goods arrive. Techport handles S&S data as part of your import workflow.",
    category: "btom",
  },
  {
    keywords: ["btom", "eu", "imports", "requirements"],
    response:
      "Under BTOM, EU imports now face similar controls to rest-of-world imports, including customs declarations, safety and security data, and sanitary/phytosanitary checks. The full alignment of EU and non-EU import requirements simplifies processes in some ways. Techport applies the same streamlined workflow regardless of origin.",
    category: "btom",
  },
  {
    keywords: ["btom", "sps", "sanitary", "phytosanitary"],
    response:
      "BTOM's SPS (sanitary and phytosanitary) requirements mandate pre-notification through IPAFFS and presentation at Border Control Posts for relevant goods. Risk categories (high, medium, low) determine the level of checks. Techport identifies SPS-regulated goods from your commodity codes and guides you through the requirements.",
    category: "btom",
  },
  {
    keywords: ["btom", "risk", "category", "high medium low"],
    response:
      "Under BTOM, goods are categorised by risk level: high-risk goods (e.g., meat from non-approved establishments) face mandatory checks, medium-risk goods face periodic checks, and low-risk goods require minimal intervention. Techport classifies your goods according to BTOM risk categories and applies the appropriate controls.",
    category: "btom",
  },
  {
    keywords: ["btom", "bcp", "border control post"],
    response:
      "Border Control Posts (BCPs) are designated inspection points where SPS goods are checked under BTOM. Goods must be pre-notified and routed to the correct BCP. Techport includes BCP routing in your declaration and ensures IPAFFS pre-notification is completed before your goods arrive at the border.",
    category: "btom",
  },
  {
    keywords: ["btom", "trusted trader", "simplified", "trusted"],
    response:
      "BTOM includes provisions for trusted trader schemes that can simplify border processes. AEO holders and traders with good compliance records may benefit from reduced checks and streamlined procedures. Techport's compliance features help you maintain the high standards needed for trusted trader status.",
    category: "btom",
  },
  {
    keywords: ["btom", "common user charge", "cuc", "fee"],
    response:
      "The Common User Charge (CUC) is a fee introduced under BTOM to fund government inspections at BCPs. It applies to SPS-regulated goods entering through government-operated inspection facilities. The charge varies by commodity and check type. Techport includes CUC estimates in your cost calculations.",
    category: "btom",
  },
  {
    keywords: ["btom", "single trade window", "stw"],
    response:
      "The UK Single Trade Window is part of the BTOM vision, aiming to provide a single digital entry point for all border data requirements. When fully operational, it will reduce duplication across customs, SPS, and safety systems. Techport is designed to integrate with the Single Trade Window as it develops.",
    category: "btom",
  },
  {
    keywords: ["btom", "groupage", "consolidation", "mixed loads"],
    response:
      "BTOM has specific provisions for groupage (consolidated loads containing goods from multiple traders). SPS groupage consignments need careful pre-notification as each trader's goods may have different risk categories. Techport handles groupage declarations by managing individual consignment data within the consolidated shipment.",
    category: "btom",
  },
  {
    keywords: ["btom", "windsor", "framework", "ni"],
    response:
      "BTOM works alongside the Windsor Framework for Northern Ireland. NI benefits from unfettered access to the GB market, but GB to NI movements have specific requirements. The BTOM and Windsor Framework together determine what checks and declarations are needed. Techport manages both regimes.",
    category: "btom",
  },
  {
    keywords: ["btom", "impact", "business", "prepare"],
    response:
      "To prepare for BTOM requirements, businesses should ensure they have valid EORIs, understand their goods' risk categories, register for IPAFFS if trading SPS goods, and have processes for pre-notification and BCP routing. Techport provides a readiness assessment tool to identify any gaps in your BTOM preparedness.",
    category: "btom",
  },
  {
    keywords: ["btom", "pre notification", "ipaffs", "advance"],
    response:
      "BTOM requires pre-notification through IPAFFS for SPS-regulated goods before they arrive at the UK border. Pre-notifications must include the goods description, origin, destination BCP, and health certificate details. Techport can generate IPAFFS pre-notifications from your shipment data automatically.",
    category: "btom",
  },
  {
    keywords: ["btom", "perishable", "goods", "fresh"],
    response:
      "Perishable goods face specific BTOM challenges due to the time-sensitive nature of inspections. Delays at BCPs can affect product quality. Pre-notification, accurate documentation, and correct BCP routing are essential. Techport prioritises speed for perishable goods declarations to minimise border dwell time.",
    category: "btom",
  },
  {
    keywords: ["btom", "plant", "health", "forestry"],
    response:
      "Plant health requirements under BTOM cover fresh fruit, vegetables, cut flowers, seeds, and wood products. A phytosanitary certificate from the exporting country is required for regulated plant material. Techport flags plant health requirements based on commodity codes and assists with IPAFFS pre-notification.",
    category: "btom",
  },
  {
    keywords: ["btom", "organic", "import", "control"],
    response:
      "Organic products are subject to additional BTOM requirements beyond standard SPS checks. A Certificate of Inspection from an approved organic control body must accompany the goods. Techport identifies organic product requirements and ensures all necessary certificates are referenced in your declaration.",
    category: "btom",
  },
  {
    keywords: ["btom", "live animals", "welfare", "import"],
    response:
      "Live animal imports under BTOM require veterinary health certificates, pre-notification through IPAFFS, and presentation at an approved BCP with animal welfare facilities. Quarantine may also be required. Techport manages the complex documentation chain for live animal imports.",
    category: "btom",
  },
  {
    keywords: ["btom", "poao", "products animal origin"],
    response:
      "Products of Animal Origin (POAO) are a major focus of BTOM controls. These include meat, dairy, eggs, and honey. They need health certificates (EHC), IPAFFS pre-notification, and BCP checks. Risk-based frequency determines how often physical inspections occur. Techport handles the full POAO compliance workflow.",
    category: "btom",
  },
  {
    keywords: ["btom", "catch", "certificate", "fishery"],
    response:
      "Fish and fishery products under BTOM require catch certificates to prove legal harvesting, plus health certificates for SPS compliance. The catch certificate must be validated by the flag state and presented to UK authorities. Techport coordinates both the catch certificate and health certificate requirements.",
    category: "btom",
  },
  {
    keywords: ["btom", "transit", "goods", "through uk"],
    response:
      "Goods transiting through the UK are still subject to certain BTOM requirements, including safety and security declarations. SPS goods in transit may need additional documentation depending on the transit arrangement. Techport manages transit-specific requirements to ensure uninterrupted passage through UK territory.",
    category: "btom",
  },
  {
    keywords: ["btom", "technology", "digital", "modernisation"],
    response:
      "BTOM emphasises technology-driven border management, including risk-based targeting, data sharing between government systems, and digital pre-clearance. Techport aligns with this vision by providing digital-first declaration management that integrates with government systems for efficient border processing.",
    category: "btom",
  },
  {
    keywords: ["btom", "fees", "cost", "charges"],
    response:
      "BTOM introduces various charges for border services, including the Common User Charge for BCP inspections. These costs vary by commodity type and check frequency. While customs duties remain separate, the BTOM-related charges add to the cost of importing. Techport provides transparent cost breakdowns including BTOM fees.",
    category: "btom",
  },

  // ============================================================
  // CATEGORY: cbam (Carbon Border Adjustment Mechanism)
  // ============================================================
  {
    keywords: ["what", "cbam", "carbon border adjustment"],
    response:
      "The UK Carbon Border Adjustment Mechanism (CBAM) is a policy that applies a carbon price to certain imported goods to prevent carbon leakage — where production shifts to countries with weaker climate policies. The UK CBAM is planned to take effect from January 2027, with reporting obligations expected from 2025.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "uk", "scope", "products"],
    response:
      "The UK CBAM will initially cover imports of iron and steel, aluminium, cement, fertilisers, hydrogen, and electricity. These sectors were chosen because they are energy-intensive and most at risk of carbon leakage. Techport monitors your commodity codes against CBAM scope to flag affected imports.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "eu", "uk", "difference"],
    response:
      "The UK CBAM is separate from the EU CBAM but follows a similar principle. The EU CBAM started its transitional period in October 2023, while the UK's implementation timeline differs. If you trade with both the EU and UK, you may face two separate CBAM regimes. Techport tracks requirements for both.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "reporting", "obligation", "requirement"],
    response:
      "CBAM reporting will require importers to report the embedded carbon emissions in covered goods. You'll need data from your overseas suppliers about their production processes and emissions. Techport is building CBAM reporting tools to help you collect supplier data and generate compliant reports.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "carbon", "price", "cost"],
    response:
      "The UK CBAM charge will be based on the carbon content of imported goods and the difference between the UK carbon price and any carbon price already paid in the country of origin. This aims to level the playing field between UK producers (who pay UK ETS costs) and importers. Techport will calculate CBAM liability estimates.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "embedded", "emissions", "calculate"],
    response:
      "Embedded emissions are the greenhouse gas emissions produced during the manufacture of goods. Under CBAM, you'll need to determine the direct emissions from production and potentially indirect emissions from electricity used. Techport will provide calculation tools based on default values or actual supplier data.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "ets", "emissions trading", "carbon market"],
    response:
      "CBAM works alongside the UK Emissions Trading Scheme (UK ETS). Domestic producers pay for carbon through the UK ETS, so CBAM ensures importers face a comparable carbon cost. If your goods' country of origin has its own carbon pricing, that may be deducted from the CBAM charge.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "supplier", "data", "information"],
    response:
      "You'll need your overseas suppliers to provide emissions data for CBAM compliance. This includes production process information, specific energy consumption, and emissions factors. Start engaging with your suppliers early. Techport provides supplier questionnaire templates to help you collect the necessary data.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "declaration", "customs", "link"],
    response:
      "CBAM declarations will be linked to your customs declarations since they relate to the same imported goods. The commodity code on your CDS declaration determines whether CBAM applies. Techport will integrate CBAM reporting with your customs declaration workflow for a seamless process.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "penalty", "non compliance"],
    response:
      "Non-compliance with CBAM obligations is expected to carry financial penalties, similar to other customs and tax compliance regimes. The exact penalty framework for UK CBAM is being finalised. Early preparation and accurate reporting through Techport will help you avoid compliance issues.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "timeline", "when", "start"],
    response:
      "The UK government announced CBAM with a planned effective date of January 2027. A transitional reporting phase may begin earlier to allow businesses to prepare. Techport is developing CBAM features in advance so you'll be ready when reporting obligations begin.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "steel", "iron", "metal"],
    response:
      "Iron and steel products are in scope for UK CBAM. This covers a wide range of products from raw materials to semi-finished and finished steel products. If you import steel, you'll need to track the embedded carbon from the steelmaking process. Techport identifies steel imports from your commodity codes.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "aluminium", "import", "carbon"],
    response:
      "Aluminium is one of the most carbon-intensive materials and is covered by UK CBAM. The production process (smelting) is highly energy-intensive. You'll need to report on the specific emissions from your aluminium supplier's production. Techport flags aluminium imports for CBAM attention.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "cement", "construction", "materials"],
    response:
      "Cement is a key CBAM product due to the significant CO2 emissions from clinker production. If you import cement or cement-based products, CBAM reporting will apply. Techport monitors your declarations for cement-related commodity codes and prepares the CBAM data requirements.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "fertiliser", "nitrogen", "agricultural"],
    response:
      "Fertilisers, particularly nitrogen-based ones, are included in UK CBAM scope due to the energy-intensive Haber-Bosch process used in their production. Agricultural importers of fertilisers will need to report embedded emissions. Techport will assist with the reporting requirements for fertiliser imports.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "hydrogen", "energy", "green"],
    response:
      "Hydrogen is covered by UK CBAM, reflecting its growing importance as an energy carrier. The carbon intensity of hydrogen varies greatly depending on production method (grey, blue, or green hydrogen). Techport will help you track and report the specific emission profile of your hydrogen imports.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "default", "values", "emission factors"],
    response:
      "Where actual emissions data isn't available from suppliers, default emission values may be used for CBAM reporting. These defaults are typically based on average emission intensities for the producing country or worst-case scenarios. Using actual data will generally result in a lower CBAM charge.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "indirect", "emissions", "electricity"],
    response:
      "Indirect emissions from electricity consumption during production may be included in UK CBAM calculations, depending on the final rules. The electricity grid carbon intensity of the producing country affects this calculation. Techport will incorporate both direct and indirect emissions in CBAM calculations as required.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "prepare", "business", "ready"],
    response:
      "To prepare for CBAM, start by identifying which of your imports fall within scope, engage with suppliers about emissions data, review your supply chain's carbon intensity, and consider switching to lower-carbon suppliers where feasible. Techport's CBAM readiness assessment can help you prioritise these steps.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "verification", "audit", "checking"],
    response:
      "CBAM data may be subject to verification requirements to ensure accuracy. This could involve third-party auditing of emissions data or government checks on reported figures. Maintaining robust data collection processes through Techport will put you in a strong position for any verification exercises.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "exemption", "relief", "exception"],
    response:
      "Certain exemptions or reliefs from CBAM may apply, for example for goods from countries with equivalent carbon pricing or for small-volume imports. The exact exemption thresholds for UK CBAM are being finalised. Techport will automatically identify when exemptions apply to your imports.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "free", "allowance", "allocation"],
    response:
      "The UK CBAM may interact with free allowances under the UK ETS. As free allocations to domestic producers are phased out, the CBAM charge on imports would correspondingly increase. This transition is designed to be gradual. Techport monitors policy developments and updates calculations accordingly.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "country", "origin", "carbon price"],
    response:
      "The carbon price already paid in the country of origin may be deducted from the UK CBAM charge. If your supplier's country has an effective carbon pricing mechanism (e.g., an ETS or carbon tax), you may benefit from a reduced CBAM liability. Techport tracks international carbon pricing schemes for accurate calculations.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "scope", "expansion", "future"],
    response:
      "The UK CBAM scope may expand over time to cover additional sectors and products beyond the initial list. The government has indicated it will review the scope periodically. Techport monitors all commodity codes against current and proposed CBAM scope to give you advance notice of any expansion.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "consultation", "government", "policy"],
    response:
      "The UK government has conducted public consultations on CBAM design, including scope, methodology, and implementation timeline. The final policy reflects stakeholder input. Techport's team follows all CBAM policy developments to ensure our platform stays aligned with the latest requirements.",
    category: "cbam",
  },

  // ============================================================
  // CATEGORY: tariff (UK Global Tariff & Commodity Codes)
  // ============================================================
  {
    keywords: ["what", "commodity", "code", "tariff code"],
    response:
      "A commodity code (also called a tariff code or HS code) is a standardised numerical classification for goods in international trade. UK commodity codes are 10 digits long for imports and 8 digits for exports. They determine the duty rate, any restrictions, and statistical classification. Techport helps you find the correct code.",
    category: "tariff",
  },
  {
    keywords: ["uk", "global tariff", "ukgt", "what"],
    response:
      "The UK Global Tariff (UKGT) replaced the EU's Common External Tariff for the UK after Brexit. It sets out the standard duty rates for goods imported into the UK from countries without a preferential trade agreement. You can look up UKGT rates on the UK Trade Tariff website or through Techport's built-in tariff tool.",
    category: "tariff",
  },
  {
    keywords: ["harmonised", "system", "hs code", "international"],
    response:
      "The Harmonised System (HS) is the international framework for commodity classification, maintained by the World Customs Organization. The first 6 digits are internationally standardised. The UK adds further digits for national specificity (8 digits for exports, 10 for imports). Techport starts with the HS description and drills down to the UK-specific code.",
    category: "tariff",
  },
  {
    keywords: ["find", "commodity code", "classify", "look up"],
    response:
      "You can find your commodity code using the UK Trade Tariff tool on GOV.UK, or use Techport's built-in classifier. Start by describing your goods in plain language — our AI suggests likely codes based on the description, materials, function, and intended use. You can then verify against the tariff headings.",
    category: "tariff",
  },
  {
    keywords: ["duty", "rate", "percentage", "how much"],
    response:
      "Duty rates vary by commodity code and can range from 0% to over 20% for standard MFN (Most Favoured Nation) rates. Some goods attract specific duties (per kg, per litre) rather than ad valorem percentages. Techport calculates the exact duty based on your commodity code, value, and quantity.",
    category: "tariff",
  },
  {
    keywords: ["preference", "rate", "fta", "free trade agreement"],
    response:
      "Preferential duty rates are available under the UK's free trade agreements with countries like the EU, Japan, Australia, and many others. Preferential rates are often 0% or significantly reduced. To claim a preference, you need valid proof of origin. Techport identifies applicable preferences from the origin country.",
    category: "tariff",
  },
  {
    keywords: ["mfn", "most favoured nation", "standard rate"],
    response:
      "MFN (Most Favoured Nation) rates are the standard duty rates applied to goods from countries without a preferential trade agreement with the UK. These are the default UKGT rates. If you can claim a preference under an FTA or DCTS, the rate will be lower than MFN.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "suspension", "autonomous", "reduced"],
    response:
      "Autonomous tariff suspensions temporarily reduce or eliminate duties on specific goods where there's insufficient UK supply. These are listed in specific regulations and updated periodically. Techport checks your commodity codes against current suspensions so you don't miss available duty savings.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "quota", "trq", "limited"],
    response:
      "Tariff Rate Quotas (TRQs) allow a limited quantity of specific goods to be imported at a reduced duty rate. Once the quota is filled, the standard MFN rate applies. Quotas are managed on a first-come, first-served basis. Techport checks quota availability and includes the quota order number in your declaration.",
    category: "tariff",
  },
  {
    keywords: ["anti dumping", "duty", "additional", "measure"],
    response:
      "Anti-dumping duties are additional charges imposed on specific goods from specific countries to counter unfair pricing that undercuts UK producers. They are declared in addition to standard customs duty. Techport checks the anti-dumping duties register and alerts you when your goods are affected.",
    category: "tariff",
  },
  {
    keywords: ["countervailing", "duty", "subsidy", "cvd"],
    response:
      "Countervailing duties (CVDs) are imposed on goods that have been subsidised by the exporting country's government. Like anti-dumping duties, they protect UK producers from unfair competition. The UK Trade Remedies Authority (TRA) investigates and recommends CVDs. Techport includes CVDs in your duty calculations.",
    category: "tariff",
  },
  {
    keywords: ["safeguard", "duty", "tariff", "trade remedies"],
    response:
      "Safeguard duties temporarily increase tariffs on specific goods to protect UK industry from a surge in imports. They apply regardless of the exporting country. The UK Trade Remedies Authority manages safeguard investigations. Techport monitors safeguard measures and applies them to affected commodity codes.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "chapter", "section", "structure"],
    response:
      "The tariff is structured into 21 sections and 99 chapters. For example, Section I covers live animals and animal products (Chapters 1-5), Section XV covers base metals (Chapters 72-83), and Section XVI covers machinery (Chapters 84-85). Start with the relevant chapter to narrow down your commodity code.",
    category: "tariff",
  },
  {
    keywords: ["vat", "import", "rate", "standard"],
    response:
      "Import VAT is charged on most goods entering the UK at the standard rate of 20%, or 5% for reduced-rate goods, or 0% for zero-rated goods. The VAT is calculated on the customs value plus duty plus any additional charges. Techport calculates the import VAT and supports Postponed VAT Accounting.",
    category: "tariff",
  },
  {
    keywords: ["excise", "duty", "alcohol", "tobacco", "fuel"],
    response:
      "Excise duties apply to alcohol, tobacco products, and hydrocarbon oils (fuels) in addition to customs duty and import VAT. Excise rates vary by product type and strength (for alcohol) or quantity. Techport calculates excise duty for applicable goods based on the specific product classification.",
    category: "tariff",
  },
  {
    keywords: ["dcts", "developing countries", "trading scheme"],
    response:
      "The Developing Countries Trading Scheme (DCTS) is the UK's replacement for the EU's GSP. It offers duty-free or reduced-duty access for goods from eligible developing countries. There are three tiers: Comprehensive Preferences (least developed), Enhanced Preferences, and Standard Preferences. Techport identifies DCTS eligibility automatically.",
    category: "tariff",
  },
  {
    keywords: ["rules of origin", "origin", "criteria", "preferential"],
    response:
      "Rules of origin determine whether goods qualify for preferential duty rates under trade agreements. They typically require goods to be 'wholly obtained' in the partner country or 'sufficiently transformed' there. Each trade agreement has specific product rules. Techport evaluates origin criteria against the applicable agreement.",
    category: "tariff",
  },
  {
    keywords: ["cumulation", "origin", "bilateral", "diagonal"],
    response:
      "Cumulation allows materials from partner countries to be treated as originating when determining origin status. Bilateral cumulation is between two FTA partners, diagonal cumulation involves multiple countries. The UK-EU TCA allows bilateral cumulation. Techport factors in cumulation possibilities when assessing origin.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "relief", "exemption", "duty free"],
    response:
      "Various duty reliefs and exemptions exist beyond preferential rates. These include Returned Goods Relief, End Use Relief, Outward Processing Relief, and reliefs for personal effects, charitable goods, and scientific instruments. Techport identifies applicable reliefs based on your goods and circumstances.",
    category: "tariff",
  },
  {
    keywords: ["classification", "ruling", "help", "uncertain"],
    response:
      "If you're uncertain about the correct commodity code, you can apply to HMRC for a Binding Tariff Information (BTI) ruling, which gives you a legally binding classification valid for 3 years. Techport's AI classification tool provides strong initial suggestions, and we recommend BTI for complex or high-value goods.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "change", "update", "new codes"],
    response:
      "Commodity codes and duty rates are updated regularly — typically annually for HS changes and more frequently for UK-specific modifications. Techport's tariff database is updated continuously to reflect the latest codes and rates, so your declarations always use current valid classifications.",
    category: "tariff",
  },
  {
    keywords: ["supplementary", "unit", "quantity", "measurement"],
    response:
      "Some commodity codes require supplementary units in addition to weight. These might be the number of items, litres, square metres, pairs, etc. The required supplementary unit is determined by the commodity code. Techport identifies when supplementary units are needed and prompts you to provide the correct quantity.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "heading", "subheading", "4 digit", "6 digit"],
    response:
      "Tariff headings are 4-digit HS codes (e.g., 8471 for computers), subheadings are 6-digit (e.g., 847130 for laptops). The UK then adds further digits for national detail up to 10 digits for imports. Start broad with the heading and narrow down to the specific subheading that matches your goods.",
    category: "tariff",
  },
  {
    keywords: ["general", "rules", "interpretation", "gri"],
    response:
      "The General Rules for the Interpretation of the tariff (GRI 1-6) govern how goods are classified. GRI 1 says classification is determined by the terms of the headings. GRI 3 covers goods classifiable under multiple headings. Techport applies these rules systematically in its classification suggestions.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "note", "section", "chapter note"],
    response:
      "Section and chapter notes in the tariff define the scope of each section and chapter. They specify what's included or excluded, define terms, and set classification rules. These notes take priority in classification decisions. Techport's classification engine incorporates all relevant tariff notes.",
    category: "tariff",
  },
  {
    keywords: ["customs", "value", "how", "calculate"],
    response:
      "Customs value is primarily based on the transaction value (the price actually paid or payable for the goods). Adjustments may be needed for freight, insurance, royalties, commissions, or assists. If the transaction value can't be used, alternative WTO methods apply. Techport guides you through the valuation process.",
    category: "tariff",
  },
  {
    keywords: ["adjustments", "customs value", "additions", "deductions"],
    response:
      "Customs value adjustments include additions for freight to the UK border, insurance, buying commissions, royalties, and assists (materials or tooling provided to the manufacturer). Deductions include post-importation charges, inland freight, and installation costs. Techport calculates these adjustments from your document data.",
    category: "tariff",
  },
  {
    keywords: ["royalties", "licence fee", "customs value", "addition"],
    response:
      "Royalties and licence fees must be added to the customs value if they're a condition of sale and relate to the imported goods. This is a complex area that HMRC frequently audits. If your import price includes royalty arrangements, Techport helps you determine whether they affect customs valuation.",
    category: "tariff",
  },
  {
    keywords: ["assists", "tooling", "moulds", "customs value"],
    response:
      "Assists are items provided by the buyer to the manufacturer free of charge or at reduced cost, such as tooling, moulds, dies, components, or engineering work. Their value must be added to the customs value of the imported goods. Techport prompts you to declare assists when applicable.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "concession", "preference", "claiming"],
    response:
      "To claim a tariff concession or preference, you need the correct preference code in your CDS declaration and valid proof of origin documentation. Different trade agreements require different types of origin evidence. Techport validates your preference claim against the rules and prompts for the required documentation.",
    category: "tariff",
  },
  {
    keywords: ["uk eu", "tca", "trade cooperation", "agreement"],
    response:
      "The UK-EU Trade and Cooperation Agreement (TCA) provides for zero tariff, zero quota trade between the UK and EU for goods meeting the rules of origin. A Statement on Origin or importer's knowledge is needed to claim the preference. Techport automates TCA preference claims for qualifying EU-origin goods.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "classification", "food", "chapter 1-24"],
    response:
      "Food and agricultural products (Chapters 1-24) have complex classification rules, often depending on ingredients, processing level, and packaging. Composite food products may need to be classified by their principal ingredient. Techport's classifier handles food tariff codes with attention to these nuances.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "textile", "clothing", "chapter 50-63"],
    response:
      "Textiles and clothing (Chapters 50-63) are classified by material composition, construction method, and use. The fibre content affects the heading (e.g., cotton = Chapter 52, synthetic = Chapter 54-55). Clothing is classified by type of garment and material. Techport considers composition data for textile classification.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "machinery", "electronics", "chapter 84-85"],
    response:
      "Machinery and electronics (Chapters 84-85) are classified by function and application. Complex machines with multiple functions follow GRI 3 rules. Parts and accessories have their own rules depending on specificity. Techport's classifier handles multi-function equipment by applying the correct GRI principles.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "vehicle", "car", "chapter 87"],
    response:
      "Vehicles (Chapter 87) are classified by type (car, truck, trailer), engine type, and engine capacity. Electric vehicles have specific subheadings. Vehicle parts are classified separately unless they're clearly identifiable as parts of a specific vehicle type. Duty rates for vehicles can be significant.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "chemical", "pharmaceutical", "chapter 28-30"],
    response:
      "Chemicals and pharmaceuticals (Chapters 28-30) are classified by chemical composition and use. Many pharmaceutical products enjoy zero duty under international agreements (ITA and Pharma agreement). Techport identifies pharmaceutical-grade products and applies any applicable duty concessions.",
    category: "tariff",
  },
  {
    keywords: ["specific", "duty", "per kg", "weight based"],
    response:
      "Some goods attract specific duties calculated per unit of weight (e.g., per kg or per 100 kg), per volume (per litre), or per unit (each). These can be in addition to or instead of ad valorem (percentage) duties. Techport calculates specific duties based on the quantities from your documents.",
    category: "tariff",
  },
  {
    keywords: ["compound", "duty", "mixed", "combination"],
    response:
      "Compound duties combine ad valorem and specific elements, for example '8% + GBP 2.50 per kg'. Some also have minimum or maximum duty provisions. Techport handles compound duty calculations correctly, applying both elements and any min/max thresholds to your goods.",
    category: "tariff",
  },
  {
    keywords: ["meursing", "code", "processed agricultural", "sugar"],
    response:
      "The UK uses additional codes (similar to the EU's Meursing system) for certain processed agricultural products based on their milk fat, milk protein, starch, and sugar content. These additional codes affect the duty rate. Techport prompts for the product composition data needed to determine the correct additional code.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "trade", "remedies", "ttra", "investigation"],
    response:
      "The UK Trade Remedies Authority (TRA) investigates dumping, subsidies, and safeguard issues and recommends trade remedy measures. When measures are imposed, they affect duty rates for specific goods from specific countries. Techport monitors TRA decisions and applies any resulting duty changes to your declarations.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "wto", "bound rate", "ceiling"],
    response:
      "WTO bound rates represent the maximum tariff the UK can apply under WTO rules. The applied UKGT rate is often below the bound rate. This gives the UK flexibility to adjust rates within WTO constraints. Techport always uses the current applied rate, not the bound rate, for duty calculations.",
    category: "tariff",
  },

  // ============================================================
  // CATEGORY: platform (Techport Platform)
  // ============================================================
  {
    keywords: ["techport", "what", "platform", "about"],
    response:
      "Techport is a customs declaration automation platform that simplifies CDS submissions for HMRC. You upload your trade documents, our AI extracts the data, validates it against 15 compliance checks, and submits the declaration to CDS on your behalf. We handle imports, exports, and special procedures all in one place.",
    category: "platform",
  },
  {
    keywords: ["techport", "how", "works", "process"],
    response:
      "Using Techport is straightforward: upload your trade documents (invoice, packing list, transport docs), review the AI-extracted data, make any corrections, and click submit. Techport generates the CDS-compliant XML, submits it to HMRC, and tracks the response. You monitor everything from your dashboard.",
    category: "platform",
  },
  {
    keywords: ["pricing", "cost", "free", "declarations"],
    response:
      "Techport offers 10 free declarations to get you started, with no credit card required. After that, our pricing is based on declaration volume. We offer flexible plans for occasional shippers through to enterprise solutions for high-volume traders. Contact our sales team for a quote tailored to your needs.",
    category: "platform",
  },
  {
    keywords: ["free", "trial", "10", "declarations"],
    response:
      "Yes, you get 10 free declarations when you sign up for Techport. This lets you fully experience the platform with real submissions to CDS. There's no credit card required and no time limit on using your free declarations. It's the best way to see how Techport can streamline your customs process.",
    category: "platform",
  },
  {
    keywords: ["api", "access", "integration", "developer"],
    response:
      "Techport provides a RESTful API for integrating customs declarations into your existing systems. The API supports declaration creation, document upload, status tracking, and webhook notifications. API documentation and sandbox access are available from your account settings. Enterprise plans include dedicated API support.",
    category: "platform",
  },
  {
    keywords: ["tms", "integration", "transport management"],
    response:
      "Techport integrates with popular Transport Management Systems (TMS) to pull shipment data directly into your declarations. This eliminates double data entry and ensures consistency between your logistics and customs records. Contact us for details on supported TMS platforms and setup.",
    category: "platform",
  },
  {
    keywords: ["wms", "warehouse", "management", "integration"],
    response:
      "Techport can integrate with your Warehouse Management System (WMS) to automate declarations for goods entering or leaving customs warehouses. Stock movements trigger the appropriate CDS entries. This is particularly valuable for bonded warehouse operators handling high volumes.",
    category: "platform",
  },
  {
    keywords: ["erp", "sap", "oracle", "integration"],
    response:
      "Techport offers ERP integrations to connect your financial and procurement systems with customs declarations. We support popular platforms including SAP and Oracle through our API. This ensures your customs data feeds back into your accounting and inventory systems seamlessly.",
    category: "platform",
  },
  {
    keywords: ["support", "help", "contact", "assistance"],
    response:
      "Techport provides support through multiple channels: in-app chat (you're using it now!), email at support@techport.co.uk, and phone during UK business hours. Enterprise customers receive a dedicated account manager. Our support team includes qualified customs specialists who understand both the platform and UK customs regulations.",
    category: "platform",
  },
  {
    keywords: ["account", "setup", "registration", "sign up"],
    response:
      "Setting up your Techport account takes just a few minutes. You'll need your EORI number, company details, and a Government Gateway login for CDS connectivity. Once registered, you can start uploading documents and creating declarations immediately. The 10 free declarations activate as soon as you complete setup.",
    category: "platform",
  },
  {
    keywords: ["dashboard", "overview", "status", "tracking"],
    response:
      "Your Techport dashboard gives you a real-time overview of all your declarations: pending, submitted, accepted, held for control, and cleared. You can filter by date, status, or reference number. Each declaration has a detailed timeline showing every status change and CDS notification received.",
    category: "platform",
  },
  {
    keywords: ["user", "team", "roles", "permissions"],
    response:
      "Techport supports team accounts with role-based access control. You can set up administrators, declarants, viewers, and approvers. Approval workflows ensure declarations are reviewed before submission. This is ideal for compliance-conscious organisations that need segregation of duties.",
    category: "platform",
  },
  {
    keywords: ["notification", "alert", "email", "sms"],
    response:
      "Techport sends real-time notifications for key events: declaration accepted, rejected, held for control, goods released, and more. You can configure alerts via email, SMS, or webhook. Customise which events trigger notifications for each team member based on their role.",
    category: "platform",
  },
  {
    keywords: ["template", "saved", "repeat", "shipment"],
    response:
      "Techport lets you save declaration templates for repeat shipments. If you regularly import the same goods from the same supplier, a template pre-fills all the standard data. Just update the variable fields like date, quantity, and value for each new shipment. This dramatically speeds up declaration preparation.",
    category: "platform",
  },
  {
    keywords: ["bulk", "upload", "csv", "import data"],
    response:
      "Techport supports bulk data import via CSV file upload for high-volume operations. Prepare your shipment data in our CSV template, upload it, and we'll generate multiple declarations in one go. This is popular with freight forwarders and large importers processing dozens of declarations daily.",
    category: "platform",
  },
  {
    keywords: ["report", "analytics", "export", "download"],
    response:
      "Techport provides reporting and analytics features including duty spend analysis, declaration volumes, clearance times, and error rates. You can export reports in CSV or PDF format. Custom reports can be scheduled for automatic generation. Enterprise plans include advanced business intelligence dashboards.",
    category: "platform",
  },
  {
    keywords: ["mobile", "app", "phone", "tablet"],
    response:
      "Techport's web interface is fully responsive and works on mobile devices and tablets. While we don't have a dedicated mobile app yet, you can access your dashboard, review declarations, and receive notifications from any mobile browser. A native mobile app is on our product roadmap.",
    category: "platform",
  },
  {
    keywords: ["browser", "requirements", "system", "compatible"],
    response:
      "Techport works on all modern web browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest browser version for the best experience. No special software installation is required — everything runs in your browser. An internet connection is the only technical requirement.",
    category: "platform",
  },
  {
    keywords: ["data", "backup", "disaster recovery", "reliability"],
    response:
      "Techport maintains automated backups and disaster recovery procedures. Your data is replicated across multiple UK data centres for redundancy. Our platform has 99.9% uptime SLA for enterprise customers. In the unlikely event of an outage, your data remains safe and we'll resume processing when service is restored.",
    category: "platform",
  },
  {
    keywords: ["sandbox", "test", "practice", "demo"],
    response:
      "Techport provides a sandbox environment for testing integrations and training new users. The sandbox connects to CDS's development environment so you can practice without affecting real declarations. API customers can use the sandbox to test their integration before going live.",
    category: "platform",
  },
  {
    keywords: ["onboarding", "training", "learn", "guide"],
    response:
      "New Techport users get access to our onboarding guide, video tutorials, and knowledge base. Enterprise customers receive personalised onboarding sessions with our team. We also offer webinars on customs topics and platform features. The in-app AI assistant (that's me!) is always available to answer questions.",
    category: "platform",
  },
  {
    keywords: ["techport", "broker", "agent", "freight forwarder"],
    response:
      "Techport is ideal for customs brokers, agents, and freight forwarders. You can manage multiple client accounts, submit declarations under different EORI numbers, and maintain separate document libraries per client. Our agent-specific features include client onboarding tools and multi-client reporting.",
    category: "platform",
  },
  {
    keywords: ["techport", "importer", "direct", "trader"],
    response:
      "If you're a direct trader handling your own customs declarations, Techport makes the process simple. You don't need to be a customs expert — our AI extraction, validation, and pre-filled forms guide you through each declaration. The 10 free declarations are a risk-free way to see if self-declaration works for your business.",
    category: "platform",
  },
  {
    keywords: ["techport", "enterprise", "large", "volume"],
    response:
      "Techport's enterprise plan is designed for high-volume traders and large customs brokerages. Features include dedicated API access, custom integrations, SLA-backed support, advanced analytics, and flexible pricing based on volume. Contact our enterprise sales team for a tailored proposal.",
    category: "platform",
  },
  {
    keywords: ["webhook", "callback", "event", "automated"],
    response:
      "Techport supports webhooks for automated event notifications. Configure webhook endpoints to receive real-time updates when declarations change status, documents are processed, or errors occur. This enables you to build automated workflows in your own systems triggered by customs events.",
    category: "platform",
  },
  {
    keywords: ["techport", "security", "login", "mfa", "two factor"],
    response:
      "Techport uses multi-factor authentication (MFA) to secure your account. We support authenticator apps and SMS verification. All sessions are encrypted, and inactive sessions time out automatically. IP whitelisting is available for enterprise accounts that want to restrict access to specific networks.",
    category: "platform",
  },
  {
    keywords: ["techport", "uptime", "availability", "sla"],
    response:
      "Techport maintains high platform availability with a 99.9% uptime SLA for enterprise customers. Our status page provides real-time information about any service incidents. Planned maintenance is scheduled outside UK business hours and announced in advance to minimise disruption.",
    category: "platform",
  },
  {
    keywords: ["techport", "feature", "request", "feedback"],
    response:
      "We love hearing from our users. You can submit feature requests and feedback through the in-app feedback button or by emailing feedback@techport.co.uk. We regularly incorporate user feedback into our product roadmap. Popular requests are prioritised based on community votes.",
    category: "platform",
  },
  {
    keywords: ["techport", "language", "multilingual", "translation"],
    response:
      "Techport's interface is currently in English, which is the language of CDS declarations. However, our document extraction engine can read trade documents in multiple languages, including French, German, Spanish, Italian, Dutch, and Chinese. Extracted data is mapped to the English CDS fields automatically.",
    category: "platform",
  },
  {
    keywords: ["techport", "roadmap", "upcoming", "future"],
    response:
      "Techport's roadmap includes expanded NCTS transit support, enhanced CBAM reporting tools, a native mobile app, additional ERP integrations, and AI-powered classification improvements. We release updates regularly and announce new features through our newsletter and in-app notifications.",
    category: "platform",
  },
  {
    keywords: ["techport", "competitor", "compare", "alternative"],
    response:
      "Techport differentiates through AI-powered document extraction, our 15-point compliance engine, and a modern user experience designed for both customs experts and first-time declarants. Our pricing is transparent, starting with 10 free declarations. We focus on making customs declarations as automated and accurate as possible.",
    category: "platform",
  },
  {
    keywords: ["techport", "accuracy", "error rate", "quality"],
    response:
      "Techport's pre-submission validation catches over 95% of common declaration errors before they reach CDS. Our users see significantly lower rejection rates compared to manual declaration methods. The AI extraction engine achieves high accuracy on well-formatted documents, with confidence scoring for each extracted field.",
    category: "platform",
  },
  {
    keywords: ["techport", "speed", "fast", "quick"],
    response:
      "Techport dramatically reduces declaration preparation time. A typical import declaration that might take 30-45 minutes manually can be completed in under 10 minutes with Techport. Document extraction happens in seconds, and pre-submission validation runs instantly. Most declarations are submitted to CDS within minutes of document upload.",
    category: "platform",
  },
  {
    keywords: ["techport", "cancel", "subscription", "close account"],
    response:
      "You can cancel your Techport subscription at any time from your account settings. Your declaration data remains accessible for the regulatory retention period even after cancellation. If you're on a free plan, your account stays active indefinitely. Contact support if you need to fully delete your account.",
    category: "platform",
  },
  {
    keywords: ["techport", "invoice", "billing", "payment"],
    response:
      "Techport billing is handled through your account settings. We accept credit/debit cards and bank transfer for annual plans. Invoices are generated monthly or annually depending on your plan. You can download all invoices from your billing dashboard for your accounting records.",
    category: "platform",
  },
  {
    keywords: ["techport", "customs", "specialist", "expert"],
    response:
      "While Techport automates much of the customs process, complex scenarios may need expert input. Our platform provides contextual guidance, and our support team includes qualified customs specialists. For unusual goods, special procedures, or compliance questions, we're here to help you make the right decisions.",
    category: "platform",
  },
  {
    keywords: ["techport", "audit", "export", "records"],
    response:
      "Techport allows you to export your complete declaration and document history for audit purposes. Generate a full audit package including declarations, supporting documents, CDS responses, and change logs. This can be shared securely with HMRC auditors or your internal compliance team.",
    category: "platform",
  },
  {
    keywords: ["techport", "sso", "single sign on", "active directory"],
    response:
      "Enterprise customers can configure Single Sign-On (SSO) using SAML 2.0 or OpenID Connect. This integrates Techport with your organisation's identity provider (e.g., Azure AD, Okta). SSO simplifies user management and strengthens security by centralising authentication.",
    category: "platform",
  },
  {
    keywords: ["techport", "status", "page", "incident"],
    response:
      "Techport maintains a public status page at status.techport.co.uk showing real-time platform availability and any ongoing incidents. You can subscribe to status updates via email or RSS. In the event of a service issue, we post updates and estimated resolution times on the status page.",
    category: "platform",
  },
  {
    keywords: ["techport", "documentation", "api docs", "reference"],
    response:
      "Comprehensive API documentation is available at docs.techport.co.uk. It includes endpoint references, authentication guides, example requests, webhook specifications, and SDKs for popular programming languages. A Postman collection is available for easy API testing and exploration.",
    category: "platform",
  },
  {
    keywords: ["techport", "import", "export", "both"],
    response:
      "Techport handles both import and export declarations through CDS. The workflow is similar for both: upload your documents, review extracted data, validate, and submit. Export declarations have different data requirements, and Techport adjusts its forms and validation rules accordingly.",
    category: "platform",
  },
  {
    keywords: ["techport", "amendment", "edit", "change declaration"],
    response:
      "Need to amend a submitted declaration? In Techport, open the declaration, click 'Amend', and edit the relevant fields. We'll generate and submit the CDS amendment request automatically. You can amend before clearance (Type A) or request post-clearance amendments (Type C) depending on the field.",
    category: "platform",
  },
  {
    keywords: ["techport", "duplicate", "copy", "clone"],
    response:
      "Techport allows you to duplicate an existing declaration as the basis for a new one. This is faster than templates when you have a similar but not identical shipment. Just find the declaration, click 'Duplicate', adjust the variable fields, and submit the new declaration.",
    category: "platform",
  },
  {
    keywords: ["techport", "archive", "history", "past"],
    response:
      "All your past declarations are stored in Techport's archive with full search capability. Search by date range, reference number, commodity code, or supplier name. Even declarations from years ago are instantly accessible, which is invaluable during audits or when resolving queries.",
    category: "platform",
  },

  // ============================================================
  // CATEGORY: general (Greetings, Fallback, General Trade)
  // ============================================================
  {
    keywords: ["hello", "hi", "hey", "good morning"],
    response:
      "Hello! I'm your Techport customs assistant. I can help you with UK customs declarations, CDS submissions, commodity codes, trade documents, compliance questions, and anything related to importing or exporting goods through the UK. What can I help you with today?",
    category: "general",
  },
  {
    keywords: ["good afternoon", "good evening"],
    response:
      "Good day! I'm here to help with your customs declaration questions. Whether you need guidance on CDS, commodity codes, trade documents, or any aspect of UK customs, just ask away.",
    category: "general",
  },
  {
    keywords: ["thanks", "thank you", "cheers", "ta"],
    response:
      "You're welcome! If you have any more questions about customs declarations or the Techport platform, don't hesitate to ask. I'm here to help whenever you need assistance.",
    category: "general",
  },
  {
    keywords: ["bye", "goodbye", "see you", "done"],
    response:
      "Goodbye! If you need help with customs declarations in the future, I'll be right here. Have a great day, and good luck with your trade operations.",
    category: "general",
  },
  {
    keywords: ["help", "assist", "what can you do"],
    response:
      "I can help you with a wide range of customs topics including: CDS declaration procedures, EORI numbers, commodity code classification, customs procedure codes, trade document requirements, HMRC compliance, BTOM requirements, CBAM reporting, UK tariff rates, and using the Techport platform. What would you like to know about?",
    category: "general",
  },
  {
    keywords: ["who", "are you", "chatbot", "ai"],
    response:
      "I'm the Techport AI customs assistant. I'm designed to help you with questions about UK customs declarations, CDS procedures, trade compliance, and using the Techport platform. I can provide guidance on regulations, explain customs concepts, and help troubleshoot declaration issues.",
    category: "general",
  },
  {
    keywords: ["customs", "what", "overview", "introduction"],
    response:
      "UK customs is the system of duties, regulations, and procedures governing the import and export of goods. When goods cross the UK border, they must be declared to HMRC through the Customs Declaration Service (CDS). This involves classifying goods, calculating duties, and providing supporting documents. Techport automates this entire process.",
    category: "general",
  },
  {
    keywords: ["import", "how", "start", "begin", "first time"],
    response:
      "To import goods into the UK, you'll need: an EORI number, a CDS subscription, your trade documents (invoice, packing list, transport document), and the commodity code for your goods. Techport walks you through each step. Upload your documents and we'll handle the declaration. Your first 10 declarations are free.",
    category: "general",
  },
  {
    keywords: ["export", "how", "start", "begin", "first time"],
    response:
      "To export goods from the UK, you'll need: an EORI number, a CDS subscription, your commercial documents, and the export commodity code. Some goods may require export licences. Techport handles export declarations through CDS, from document upload to departure confirmation.",
    category: "general",
  },
  {
    keywords: ["brexit", "eu", "change", "impact"],
    response:
      "Since Brexit, trade between the UK and EU requires full customs declarations, just like trade with any other country. This means EORI numbers, CDS submissions, customs duties (where applicable), and regulatory checks. The UK-EU TCA provides for zero tariffs on qualifying goods, but origin rules must be met.",
    category: "general",
  },
  {
    keywords: ["duty", "tax", "how much", "pay"],
    response:
      "Import duties depend on the commodity code (which determines the duty rate), the customs value (what you paid for the goods plus adjustments), and the country of origin (which may allow preferential rates). Import VAT at 20% is also usually payable. Techport calculates all duties and taxes as part of the declaration process.",
    category: "general",
  },
  {
    keywords: ["incoterms", "what", "explain", "mean"],
    response:
      "Incoterms are international commercial terms that define the responsibilities of buyers and sellers in trade. Common ones include EXW (seller's premises), FOB (on board the ship), CIF (cost, insurance, freight to destination port), and DDP (delivered duty paid). The Incoterm affects who arranges transport and insurance, and how customs value is calculated.",
    category: "general",
  },
  {
    keywords: ["fob", "free on board", "incoterm"],
    response:
      "FOB (Free On Board) means the seller delivers the goods loaded onto the vessel at the named port of shipment. Risk transfers to the buyer once goods are on board. For UK customs valuation, FOB price plus freight and insurance to the UK border gives you the CIF value used for duty calculation.",
    category: "general",
  },
  {
    keywords: ["cif", "cost insurance freight", "incoterm"],
    response:
      "CIF (Cost, Insurance and Freight) means the seller pays for transport and insurance to the named destination port. This is convenient for customs valuation as the CIF value closely approximates the customs value at the UK border. Techport uses your Incoterm to adjust the customs value correctly.",
    category: "general",
  },
  {
    keywords: ["ddp", "delivered duty paid", "incoterm"],
    response:
      "DDP (Delivered Duty Paid) means the seller handles everything including transport, insurance, customs clearance, and duty payment. As the buyer, you receive the goods cleared for import. For customs valuation, deductions may be needed since DDP includes post-import costs that shouldn't be in the customs value.",
    category: "general",
  },
  {
    keywords: ["exw", "ex works", "incoterm"],
    response:
      "EXW (Ex Works) means the seller makes goods available at their premises. The buyer arranges and pays for everything: collection, transport, insurance, and customs. For customs valuation, you'll need to add freight and insurance costs to the EXW price to get the customs value at the UK border.",
    category: "general",
  },
  {
    keywords: ["freight", "forwarder", "logistics", "shipping"],
    response:
      "A freight forwarder arranges the transport of goods from seller to buyer, often handling customs clearance as well. If your freight forwarder handles customs, they'll submit CDS declarations on your behalf. Alternatively, with Techport you can manage declarations yourself and coordinate with your forwarder on transport only.",
    category: "general",
  },
  {
    keywords: ["customs", "broker", "agent", "need one"],
    response:
      "A customs broker or agent submits declarations on your behalf. You're not legally required to use one — you can submit declarations directly using Techport. However, for complex goods, special procedures, or if you lack customs knowledge, a broker can be valuable. Techport works for both direct traders and brokers.",
    category: "general",
  },
  {
    keywords: ["bonded", "warehouse", "storage", "duty free"],
    response:
      "A bonded (customs) warehouse is an approved facility where imported goods can be stored without paying customs duties or VAT. Duties are only payable when goods leave the warehouse for free circulation. This is useful for deferred duty payment, re-export, or holding stock for uncertain markets.",
    category: "general",
  },
  {
    keywords: ["free trade zone", "freeport", "special economic"],
    response:
      "UK Freeports are special economic zones with customs and tax incentives. Goods entering a freeport customs site benefit from duty suspension, simplified customs procedures, and other reliefs. Current UK freeports include East Midlands, Humber, Liverpool, Plymouth, Solent, Thames, and Teesside.",
    category: "general",
  },
  {
    keywords: ["container", "shipping", "fcl", "lcl"],
    response:
      "FCL (Full Container Load) means you've booked an entire container, while LCL (Less than Container Load) means your goods share a container with other shippers. For customs purposes, each importer in an LCL container needs their own declaration. Container numbers must be declared accurately in CDS.",
    category: "general",
  },
  {
    keywords: ["port", "airport", "uk", "entry"],
    response:
      "Major UK ports for imports include Felixstowe, Southampton, London Gateway, Tilbury, and Liverpool for sea freight, and Heathrow, Gatwick, East Midlands, and Stansted for air freight. Each port has its own goods location code used in CDS declarations. Techport includes all valid UK port and airport codes.",
    category: "general",
  },
  {
    keywords: ["clearance", "delay", "stuck", "held"],
    response:
      "Declaration delays can result from CDS validation errors, customs controls (documentary or physical checks), missing documents, EORI issues, or payment problems. Check your Techport dashboard for the specific status. If goods are held, respond promptly to any queries. Techport alerts you immediately to any issues requiring action.",
    category: "general",
  },
  {
    keywords: ["prohibited", "restricted", "banned", "goods"],
    response:
      "Some goods are prohibited (completely banned) or restricted (require licences) for UK import/export. Prohibited goods include certain weapons, drugs, and endangered species products. Restricted goods include firearms (with licence), certain chemicals, and controlled substances. Techport flags restricted commodity codes and advises on required licences.",
    category: "general",
  },
  {
    keywords: ["personal", "import", "gift", "allowance"],
    response:
      "Personal imports and gifts have duty-free allowances. Goods under GBP 135 ordered online have VAT collected at the point of sale. Gifts between private individuals worth GBP 39 or less are duty and VAT free. Travellers have allowances for alcohol, tobacco, and other goods. Formal declarations aren't usually needed for personal allowances.",
    category: "general",
  },
  {
    keywords: ["commercial", "sample", "not for sale", "demo"],
    response:
      "Commercial samples can be imported duty-free if they have no commercial value or are rendered unsaleable. Mark them clearly as samples. For higher-value samples, temporary admission may be appropriate if you plan to re-export them. Techport can advise on the best procedure code for sample imports.",
    category: "general",
  },
  {
    keywords: ["returned", "goods", "re-import", "repair"],
    response:
      "Goods originally exported from the UK and returned within 3 years can qualify for Returned Goods Relief (RGR), which eliminates customs duty on re-import. The goods must be in the same condition (repair is generally acceptable). You'll need evidence of the original export. Techport applies RGR using additional procedure code F15.",
    category: "general",
  },
  {
    keywords: ["warranty", "replacement", "defective", "return"],
    response:
      "Goods being returned under warranty or replaced due to defects have specific customs treatments. The returned goods may qualify for RGR, and replacement goods may be imported duty-free if they're of equivalent type and quality. Techport handles warranty replacement declarations with the appropriate relief codes.",
    category: "general",
  },
  {
    keywords: ["e-commerce", "online", "sales", "marketplace"],
    response:
      "E-commerce imports into the UK have specific rules. Goods under GBP 135 have import VAT collected by the online marketplace or seller at the point of sale. Above GBP 135, standard import procedures apply. Techport handles both low-value and standard-value e-commerce declarations.",
    category: "general",
  },
  {
    keywords: ["amazon", "ebay", "marketplace", "fba"],
    response:
      "If you sell through marketplaces like Amazon (FBA) or eBay, the marketplace may collect and remit VAT on goods under GBP 135. For stock shipments to UK fulfilment centres, standard import declarations are needed. Techport supports bulk declaration submission for marketplace sellers sending stock to UK warehouses.",
    category: "general",
  },
  {
    keywords: ["trade", "agreement", "countries", "list"],
    response:
      "The UK has free trade agreements with numerous countries including the EU, Japan, Australia, New Zealand, Canada, South Korea, Singapore, and more. These agreements provide reduced or zero duties for qualifying goods. Techport maintains a current list of FTAs and identifies applicable preferences for your imports.",
    category: "general",
  },
  {
    keywords: ["sanctions", "embargo", "restricted country"],
    response:
      "The UK maintains sanctions against several countries and entities, restricting or prohibiting trade. Current comprehensive sanctions apply to countries such as Russia, North Korea, Iran, and Syria (with variations in scope). Always verify your trade is compliant. Techport screens transactions against current UK sanctions lists.",
    category: "general",
  },
  {
    keywords: ["dual use", "export control", "military", "strategic"],
    response:
      "Dual-use goods (items with both civilian and military applications) are subject to export controls. The UK's Strategic Export Control Lists define controlled items. You need an export licence from the Export Control Joint Unit (ECJU) for controlled goods. Techport identifies dual-use commodity codes and alerts you to licensing requirements.",
    category: "general",
  },
  {
    keywords: ["sorry", "not understand", "confused", "unclear"],
    response:
      "No problem — customs can be complex! Could you rephrase your question or give me more context about what you're trying to do? I can help with CDS declarations, commodity codes, trade documents, duty calculations, compliance, and the Techport platform. Even a brief description of your situation helps me give better guidance.",
    category: "general",
  },
  {
    keywords: ["wrong", "incorrect", "mistake", "error"],
    response:
      "If you've spotted an error in a declaration, the next steps depend on its status. Pre-clearance errors can be amended through CDS. Post-clearance errors may need a formal amendment request or C285 repayment claim. Techport makes it easy to submit amendments — just edit the relevant fields and we'll handle the CDS submission.",
    category: "general",
  },
  {
    keywords: ["urgent", "fast", "rush", "asap"],
    response:
      "For urgent shipments, Techport processes declarations as quickly as possible. Ensure all documents are ready upfront for fastest turnaround. Pre-lodgement declarations (submitted before goods arrive) can speed up clearance. If goods are already at the border, contact your port agent in parallel while we prepare the declaration.",
    category: "general",
  },
  {
    keywords: ["cost", "savings", "reduce", "duty", "save money"],
    response:
      "There are several legitimate ways to reduce customs costs: claim preferential rates under trade agreements, use Returned Goods Relief for re-imports, consider customs warehousing for deferred duty, apply for tariff suspensions, and ensure accurate classification to avoid overpaying. Techport identifies duty-saving opportunities automatically.",
    category: "general",
  },
  {
    keywords: ["supply chain", "global", "trade", "logistics"],
    response:
      "Customs declarations are a critical part of the global supply chain. Delays at customs can disrupt production schedules and delivery timelines. Techport helps you manage the customs element of your supply chain efficiently — accurate declarations submitted promptly means smoother goods flow across the UK border.",
    category: "general",
  },
  {
    keywords: ["regulation", "law", "legislation", "act"],
    response:
      "UK customs is primarily governed by the Taxation (Cross-border Trade) Act 2018, the Customs (Import Duty) (EU Exit) Regulations, and various HMRC notices and guidance. The UK Trade Tariff on GOV.UK is the authoritative source for commodity codes and duty rates. Techport stays aligned with all current legislation.",
    category: "general",
  },
  {
    keywords: ["gov.uk", "hmrc", "website", "official"],
    response:
      "HMRC's customs information is available on GOV.UK. Key resources include the UK Trade Tariff, CDS guidance, customs procedure code lists, and the EORI checker. While Techport automates the declaration process, GOV.UK is the authoritative source for regulations and you can always cross-reference there.",
    category: "general",
  },
  {
    keywords: ["training", "course", "learn", "customs education"],
    response:
      "If you want to deepen your customs knowledge, HMRC offers free online customs awareness courses. Professional qualifications are available from the Institute of Export & International Trade and BIFA (British International Freight Association). Techport's platform also includes contextual help that educates as you use it.",
    category: "general",
  },
  {
    keywords: ["news", "update", "change", "latest"],
    response:
      "Stay up to date with customs changes through HMRC's email alerts, the UK Trade Tariff news page, and industry bodies like the Institute of Export. Techport also publishes regular updates on customs developments that affect our users. Changes to tariff rates, regulations, or CDS procedures are reflected in the platform automatically.",
    category: "general",
  },
  {
    keywords: ["not sure", "don't know", "uncertain", "which"],
    response:
      "That's completely fine — customs processes can be overwhelming at first. Tell me what you're trying to achieve (e.g., importing specific goods, understanding a duty charge, dealing with a held shipment) and I'll guide you step by step. No question is too basic.",
    category: "general",
  },
  {
    keywords: ["recommend", "suggest", "best practice", "advice"],
    response:
      "Some key best practices for UK customs: always verify your commodity codes, claim preferences when eligible, keep documents for 4+ years, use Postponed VAT Accounting to improve cash flow, validate EORIs before submission, and review declarations before submitting. Techport's compliance checks enforce many of these automatically.",
    category: "general",
  },
  {
    keywords: ["how long", "time", "processing", "waiting"],
    response:
      "Declaration processing times vary. CDS typically processes straightforward declarations within minutes. If selected for documentary checks, allow 1-3 working days. Physical examinations can take 3-5 working days. Techport shows real-time status updates so you always know where your declaration stands in the process.",
    category: "general",
  },
  {
    keywords: ["insurance", "cover", "liability", "risk"],
    response:
      "Cargo insurance protects your goods during transport and isn't a customs requirement per se, but it's strongly recommended for international trade. The insurance value may be included in customs value depending on your Incoterms. Customs bonds and guarantees are separate financial instruments required by HMRC for certain procedures.",
    category: "general",
  },
  {
    keywords: ["currency", "exchange", "rate", "conversion"],
    response:
      "CDS requires values in GBP. If your invoice is in a foreign currency, HMRC's official monthly exchange rate must be used for conversion. These rates are published by HMRC and differ from market rates. Techport automatically applies the correct HMRC rate for the month of your declaration.",
    category: "general",
  },
  {
    keywords: ["vat", "postponed", "pva", "cash flow"],
    response:
      "Postponed VAT Accounting (PVA) lets you account for import VAT on your VAT return instead of paying it at the border. This significantly improves cash flow. You need to be VAT-registered and use the correct additional procedure code (1CPC or similar) on your declaration. Techport can enable PVA by default for all your imports.",
    category: "general",
  },
  {
    keywords: ["c88", "sad", "single administrative document"],
    response:
      "The C88 (or Single Administrative Document/SAD) was the traditional paper customs declaration form. While CDS is now digital, the C88 format is still used as a reference layout and for fallback procedures during system outages. Techport can generate a C88 PDF from any declaration for your records.",
    category: "general",
  },
  {
    keywords: ["entry", "acceptance", "date", "when"],
    response:
      "The date of acceptance is when CDS formally accepts your declaration, shown by the DMSACC response. This date is important for determining the applicable duty rate, exchange rate, and any time-limited preferences or quotas. Techport records the exact acceptance timestamp for each declaration.",
    category: "general",
  },
  {
    keywords: ["direct", "indirect", "representation", "customs agent"],
    response:
      "Under direct representation, the customs agent acts in the name and on behalf of the trader — the trader is the debtor for customs duties. Under indirect representation, the agent acts in their own name but on behalf of the trader — both are jointly liable. The representation type must be declared in CDS.",
    category: "general",
  },
  {
    keywords: ["trade", "statistics", "data", "figures"],
    response:
      "UK trade statistics are compiled from customs declarations by HMRC. Your declarations contribute to national import/export figures. Accurate data — particularly commodity codes, values, and countries — helps produce reliable trade statistics. Techport ensures statistical accuracy through thorough validation of every declaration.",
    category: "general",
  },
  {
    keywords: ["climate", "sustainability", "environment", "green"],
    response:
      "Environmental considerations in trade are growing. Beyond CBAM (for carbon-intensive goods), the UK has regulations on waste shipments, ozone-depleting substances, F-gases, and persistent organic pollutants. Techport flags environmental regulations triggered by your commodity codes and helps ensure compliance.",
    category: "general",
  },
  {
    keywords: ["intellectual", "property", "counterfeit", "trademark"],
    response:
      "Intellectual property rights are enforced at the UK border. Border Force can detain goods suspected of infringing trademarks, copyrights, or patents. Rights holders can register their IP with customs for proactive enforcement. Importing counterfeit goods can result in seizure and penalties.",
    category: "general",
  },
  {
    keywords: ["origin", "made in", "manufactured", "country"],
    response:
      "Country of origin is where goods were 'wholly obtained' or last 'substantially transformed'. It's not necessarily where goods were shipped from (that's the country of dispatch). Correct origin is crucial because it affects duty rates, preference eligibility, and trade remedy measures. Techport validates origin data on every declaration.",
    category: "general",
  },
  {
    keywords: ["uk", "trade", "partner", "top"],
    response:
      "The UK's top trading partners include the EU (collectively), the US, China, and various Commonwealth nations. Trade agreements with these partners affect duty rates and procedures. Techport supports trade with all countries and applies the correct regulatory requirements based on the trading partner.",
    category: "general",
  },
  {
    keywords: ["what", "next", "after declaration", "cleared"],
    response:
      "After your declaration is cleared (DMSROG), you can collect your goods from the port or warehouse. Ensure you've paid or deferred all duties. Keep all declaration records for at least 4 years. If using PVA, include the import VAT on your next VAT return. Techport archives everything for you automatically.",
    category: "general",
  },
  {
    keywords: ["problem", "issue", "trouble", "not working"],
    response:
      "I'm sorry you're experiencing an issue. Could you describe the specific problem? If it's a declaration error, share the error message or code. If it's a platform issue, try refreshing your browser or clearing the cache. For persistent technical issues, contact our support team at support@techport.co.uk.",
    category: "general",
  },
  {
    keywords: ["quota", "allocation", "availability", "exhausted"],
    response:
      "Tariff quotas are allocated on a first-come, first-served basis. Once a quota is exhausted, the full MFN duty rate applies to subsequent imports. Check quota availability on the UK Trade Tariff website before declaring. Techport displays current quota status for applicable commodity codes to help you plan.",
    category: "general",
  },
  {
    keywords: ["reclaim", "drawback", "duty back", "refund"],
    response:
      "You can reclaim overpaid duties within 3 years using a C285 repayment claim through CDS. Duty drawback (refund of duty on goods re-exported) was largely replaced by inward processing. If you believe you've been overcharged, Techport can review your declarations and identify refund opportunities.",
    category: "general",
  },
  {
    keywords: ["weight", "gross", "net", "tare"],
    response:
      "Gross weight includes the goods and all packaging. Net weight is the weight of the goods alone, without packaging. Tare weight is the weight of empty packaging. CDS requires both gross mass (header level) and net mass (item level) in kilograms. Techport extracts weights from your packing list and converts units if needed.",
    category: "general",
  },
  {
    keywords: ["power of attorney", "poa", "authority", "represent"],
    response:
      "If you're using a customs agent, you may need to give them a Power of Attorney or written authority to make declarations on your behalf. The representation type (direct or indirect) must be specified. Techport supports both representation types and records the authority basis for compliance purposes.",
    category: "general",
  },
  {
    keywords: ["seaport", "airport", "inland", "clearance"],
    response:
      "Goods can be cleared at the port/airport of arrival or at an approved inland clearance depot. Inland clearance can be more convenient if you're located far from the coast. The goods travel under a transit or customs movement from the port to the inland facility. Techport supports both frontier and inland clearance locations.",
    category: "general",
  },
  {
    keywords: ["storage", "demurrage", "charge", "detention"],
    response:
      "Demurrage (port storage charges) and detention (container return charges) can escalate quickly if goods aren't cleared promptly. These costs aren't customs duties but are a real financial impact of slow clearance. Techport's fast declaration processing helps minimise your time at port and avoid unnecessary storage charges.",
    category: "general",
  },
  {
    keywords: ["letter", "transport", "multimodal", "combined"],
    response:
      "Multimodal transport involves goods moving by multiple transport modes (e.g., sea then road). Each leg may have different transport documents. A combined transport bill of lading covers the whole journey. CDS requires the transport mode at the border and the inland transport mode. Techport handles multi-modal transport details.",
    category: "general",
  },
  {
    keywords: ["pallets", "packaging", "material", "wood"],
    response:
      "Wooden packaging materials (pallets, crates, dunnage) used in international trade must comply with ISPM 15 — they should be heat-treated or fumigated and bear the IPPC mark. Non-compliant wood packaging can be refused entry at the UK border. This is separate from the customs declaration but important for smooth clearance.",
    category: "general",
  },
  {
    keywords: ["consolidation", "groupage", "shared", "part load"],
    response:
      "Consolidated or groupage shipments combine goods from multiple shippers in one container. Each importer needs their own customs declaration. The freight forwarder typically deconsolidates and provides individual house bills of lading. Techport handles individual declarations within a consolidated shipment, linking them via the MUCR.",
    category: "general",
  },
  {
    keywords: ["pre-shipment", "inspection", "psi", "quality"],
    response:
      "Pre-shipment inspections (PSI) are quality and quantity checks conducted in the exporting country before goods are shipped. Some countries require PSI for certain goods. The PSI certificate may need to be referenced on the customs declaration. Techport prompts for PSI certificates when applicable.",
    category: "general",
  },
  {
    keywords: ["pharmaceutical", "medicine", "drug", "mhra"],
    response:
      "Pharmaceuticals imported into the UK may need MHRA (Medicines and Healthcare products Regulatory Agency) authorisation. Customs declarations for medicines require specific documentation and may face enhanced border controls. Many pharmaceutical products enjoy zero duty under international trade agreements. Techport identifies pharmaceutical requirements from commodity codes.",
    category: "general",
  },
  {
    keywords: ["food", "import", "safety", "fsa"],
    response:
      "Food imports must comply with UK food safety regulations enforced by the Food Standards Agency (FSA). This includes pre-notification through IPAFFS, health certificates for products of animal origin, and compliance with UK food labelling and composition rules. Techport flags food safety requirements based on your commodity codes.",
    category: "general",
  },
  {
    keywords: ["textile", "garment", "clothing", "import"],
    response:
      "Textile and clothing imports can attract significant duties depending on the material and type. Accurate classification by fibre composition is essential. Some textiles from developing countries enjoy preferential access under DCTS. Techport's classifier considers material composition for precise textile commodity code assignment.",
    category: "general",
  },
  {
    keywords: ["electronics", "computer", "technology", "ita"],
    response:
      "Many electronic products enjoy zero or reduced duties under the WTO Information Technology Agreement (ITA). This covers computers, semiconductors, telecom equipment, and many other tech products. Techport identifies ITA-eligible goods and ensures the correct zero-duty rate is applied.",
    category: "general",
  },
  {
    keywords: ["vehicle", "car", "import", "registration"],
    response:
      "Importing vehicles into the UK involves customs duties (typically 6.5% for cars), import VAT, and subsequent DVLA registration and MOT requirements. The vehicle must meet UK type approval standards. Techport handles the customs declaration, but you'll need to deal with DVLA separately for registration.",
    category: "general",
  },
  {
    keywords: ["machinery", "equipment", "capital", "goods import"],
    response:
      "Importing machinery and capital equipment may qualify for duty relief if the equipment isn't available from UK or preferential-country manufacturers. End use provisions or outward processing relief may also apply if the equipment relates to UK manufacturing. Techport evaluates applicable reliefs for machinery imports.",
    category: "general",
  },
  {
    keywords: ["art", "antique", "cultural", "heritage"],
    response:
      "Original artworks and antiques over 100 years old can be imported at a reduced VAT rate of 5% (import VAT only). Customs duty on art is generally nil. Export of cultural objects may require an export licence from the Arts Council. Techport handles the specific customs requirements for art and antique trade.",
    category: "general",
  },
  {
    keywords: ["charity", "donation", "humanitarian", "relief goods"],
    response:
      "Goods imported for charitable purposes may qualify for duty and VAT relief under the Customs (Relief from a Liability to Import Duty and Miscellaneous Amendments) (EU Exit) Regulations. Eligible goods include disaster relief supplies, goods for disabled persons, and educational materials. Specific conditions apply. Techport can help identify applicable charity reliefs.",
    category: "general",
  },
  {
    keywords: ["military", "defence", "nato", "forces goods"],
    response:
      "Goods for visiting NATO forces or UK military use can benefit from duty and VAT relief using specific additional procedure codes. A Form 302 (NATO Movement Order) may be required. Techport supports military logistics declarations with the appropriate procedure codes and document references.",
    category: "general",
  },
  {
    keywords: ["waste", "scrap", "recycling", "shipment"],
    response:
      "International waste shipments are regulated under the Basel Convention and UK waste regulations. A waste shipment notification may be required before export or import. Certain waste materials (scrap metals, waste paper) are commonly traded and have specific commodity codes and regulatory requirements.",
    category: "general",
  },
  {
    keywords: ["chemical", "reach", "regulation", "substance"],
    response:
      "Chemicals imported into the UK must comply with UK REACH (Registration, Evaluation, Authorisation and Restriction of Chemicals). Importers may need to register substances with the HSE. CDS declarations for chemicals should reference any required licences or approvals. Techport flags REACH obligations based on commodity codes.",
    category: "general",
  },
  {
    keywords: ["quota", "first come", "how", "works"],
    response:
      "UK tariff quotas work on a first-come, first-served basis. CDS checks quota availability at the time of declaration acceptance. If the quota isn't exhausted, you get the preferential rate; if it is, the full MFN rate applies. You can track quota balances on the UK Trade Tariff site or through Techport's quota monitoring.",
    category: "general",
  },
  {
    keywords: ["roro", "roll on", "roll off", "ferry"],
    response:
      "Roll-on/roll-off (RoRo) freight via ferries and the Channel Tunnel has specific GVMS (Goods Vehicle Movement Service) requirements. Drivers need a Goods Movement Reference (GMR) linking their vehicle to the customs declarations. Techport can generate the required references for RoRo movements.",
    category: "general",
  },
  {
    keywords: ["gvms", "goods vehicle", "movement service", "gmr"],
    response:
      "GVMS (Goods Vehicle Movement Service) is used at RoRo ports and the Channel Tunnel. A GMR (Goods Movement Reference) links the vehicle to its customs declarations. The GMR must be presented to the ferry or tunnel operator. Techport generates GMRs and links them to your CDS declarations for seamless RoRo processing.",
    category: "general",
  },
  {
    keywords: ["parcel", "courier", "express", "dhl fedex ups"],
    response:
      "Express courier companies (DHL, FedEx, UPS, etc.) typically handle customs declarations for parcels they carry. However, for commercial shipments above GBP 135, you may want to manage declarations yourself for better control over commodity codes and duty rates. Techport supports declarations for courier-delivered goods.",
    category: "general",
  },
  {
    keywords: ["dangerous", "hazardous", "un number", "imdg"],
    response:
      "Dangerous goods must be properly classified (UN number, hazard class, packing group) and declared on the customs declaration. Transport of dangerous goods is also regulated by IMDG (sea), IATA DGR (air), and ADR (road). The goods description in CDS should include the UN number and proper shipping name.",
    category: "general",
  },
  {
    keywords: ["temporary", "import", "export", "ata carnet"],
    response:
      "An ATA Carnet is an international customs document for temporarily importing goods (e.g., for exhibitions, professional equipment, or commercial samples) without paying duties. It simplifies temporary admission by replacing national customs documents. Techport also supports standard CDS temporary admission declarations as an alternative.",
    category: "general",
  },
  {
    keywords: ["repair", "warranty", "return", "sending back"],
    response:
      "Goods sent abroad for repair can use outward processing relief (OPR) to reduce duty on re-import — you only pay duty on the repair cost, not the full value. Goods returned from repair under warranty may qualify for Returned Goods Relief if re-imported in the same state. Techport handles both OPR and RGR workflows.",
    category: "general",
  },
  {
    keywords: ["trade", "finance", "letter of credit", "payment"],
    response:
      "Trade finance instruments like letters of credit and documentary collections are banking matters separate from customs. However, they interact with customs through document requirements (commercial invoices, transport documents) and Incoterms. Techport doesn't handle trade finance directly but ensures your customs documents meet banking requirements.",
    category: "general",
  },
  {
    keywords: ["customs", "value", "related", "party", "connected"],
    response:
      "Transactions between related parties (e.g., group companies) face extra customs valuation scrutiny. HMRC wants to ensure the price isn't influenced by the relationship. You may need to demonstrate the price is at arm's length using one of the WTO test methods. Techport flags related-party transactions for enhanced valuation review.",
    category: "general",
  },
  {
    keywords: ["advance", "ruling", "classification", "valuation"],
    response:
      "Advance rulings from HMRC provide certainty on classification (BTI), valuation, or origin before you import. These are legally binding and valid for several years. They're especially valuable for high-value or complex goods. Techport recommends advance rulings when our AI identifies classification uncertainty.",
    category: "general",
  },
  {
    keywords: ["scottish", "welsh", "devolved", "region"],
    response:
      "Customs policy is reserved to the UK government and applies uniformly across England, Scotland, Wales, and Northern Ireland (with NI-specific provisions under the Windsor Framework). There are no separate customs regimes for devolved nations. Techport handles UK-wide customs requirements with NI-specific support where needed.",
    category: "general",
  },
  {
    keywords: ["crown", "dependencies", "jersey", "guernsey", "isle of man"],
    response:
      "The Crown Dependencies (Jersey, Guernsey, Isle of Man) are not part of the UK for customs purposes and have their own customs arrangements. Goods moving between the UK and Crown Dependencies may require customs declarations depending on the specific territory and goods. Techport can advise on Crown Dependency trade requirements.",
    category: "general",
  },
  {
    keywords: ["special", "territories", "gibraltar", "overseas"],
    response:
      "UK Overseas Territories (Gibraltar, Bermuda, Cayman Islands, etc.) are separate customs territories. Trade between the UK and these territories follows normal international customs procedures. Each territory has its own duty regime. Techport handles declarations for trade with UK Overseas Territories like any international destination.",
    category: "general",
  },
  {
    keywords: ["transition", "period", "adjustment", "post brexit"],
    response:
      "The transition period after Brexit ended on 31 December 2020. Full customs requirements now apply to UK-EU trade. Border controls were phased in through BTOM. If you're still adjusting to post-Brexit trade requirements, Techport's onboarding process covers everything you need to know to trade compliantly.",
    category: "general",
  },

  // ============================================================
  // ADDITIONAL CDS RESPONSES
  // ============================================================
  {
    keywords: ["cds", "tax", "point", "date", "liability"],
    response:
      "The tax point for customs purposes is the date of acceptance of the declaration (DMSACC). This date determines the applicable duty rate, exchange rate, and any preferences or quotas in force. Techport records the exact acceptance timestamp for every declaration.",
    category: "cds",
  },
  {
    keywords: ["cds", "trader", "reference", "own reference"],
    response:
      "You can assign your own trader reference to each CDS declaration for internal tracking purposes. This appears in data element 2/4 and helps you cross-reference declarations with your own systems. Techport can auto-generate trader references or accept your own numbering scheme.",
    category: "cds",
  },
  {
    keywords: ["cds", "customs", "office", "code", "supervising"],
    response:
      "CDS requires a supervising customs office code for special procedures like inward processing or warehousing. This code identifies the HMRC office that oversees your authorisation. Techport populates the supervising office code from your authorisation details.",
    category: "cds",
  },
  {
    keywords: ["cds", "arrival", "notification", "goods arrived"],
    response:
      "An arrival notification confirms that goods have physically arrived at the declared location. For inventory-linked ports, the arrival message is generated by the port system. Techport monitors arrival notifications and links them to your declaration for a complete timeline.",
    category: "cds",
  },
  {
    keywords: ["cds", "diversion", "redirect", "port change"],
    response:
      "If goods are diverted to a different port than originally declared, you may need to amend the declaration to update the goods location and transport details. Contact the port and update your CDS entry promptly. Techport supports declaration amendments for diversions.",
    category: "cds",
  },
  {
    keywords: ["cds", "consolidation", "master", "declaration"],
    response:
      "Consolidated shipments in CDS use a MUCR (Master UCR) to group individual declarations (DUCRs) under one reference. This helps manage multi-party containers where several importers share a single shipping container. Techport creates and manages the MUCR/DUCR hierarchy automatically.",
    category: "cds",
  },
  {
    keywords: ["cds", "representation", "type", "code"],
    response:
      "CDS data element 3/21 specifies the representation type: '2' for direct representation (agent acts in the trader's name) and '3' for indirect representation (agent acts in their own name). The choice affects liability. Techport sets the representation type based on your account configuration.",
    category: "cds",
  },
  {
    keywords: ["cds", "electronic", "licence", "spire"],
    response:
      "Electronic licences managed through SPIRE (the UK's export licensing system) can be referenced in CDS declarations. The licence is automatically decremented when the declaration is accepted. Techport supports electronic licence referencing and tracks usage against your licence quotas.",
    category: "cds",
  },
  {
    keywords: ["cds", "declaration", "unique", "lrn"],
    response:
      "The LRN (Local Reference Number) is a unique identifier assigned by the declarant to each declaration before submission. CDS uses the LRN to track the declaration until the MRN is assigned. Techport generates LRNs automatically and maps them to MRNs once CDS responds.",
    category: "cds",
  },
  {
    keywords: ["cds", "message", "type", "ie", "notification"],
    response:
      "CDS uses IE (Information Exchange) message types for communication. IE015 is the initial declaration, IE028 is MRN allocation, IE029 is release for transit, and IE045 is write-off. Techport translates these technical message types into clear status updates on your dashboard.",
    category: "cds",
  },
  {
    keywords: ["cds", "rejected", "fix", "resubmit"],
    response:
      "When a CDS declaration is rejected (DMSREJ), Techport shows the specific error codes and affected data elements. Fix the flagged issues in the platform, and resubmit. Common fixes include correcting commodity codes, updating EORI numbers, or adding missing document references. Resubmission creates a new declaration.",
    category: "cds",
  },
  {
    keywords: ["cds", "third country", "non eu", "rest of world"],
    response:
      "Third-country imports (from non-EU countries) have always required full CDS declarations. The process is the same regardless of origin: submit declaration, pay duties, await clearance. Duty rates depend on the commodity code and whether a trade agreement applies. Techport handles all origins equally.",
    category: "cds",
  },
  {
    keywords: ["cds", "simplified", "frontier", "declaration sfd"],
    response:
      "A Simplified Frontier Declaration (SFD) allows goods to be released at the border with minimal data, followed by a supplementary declaration within 4 days. You need HMRC authorisation for SFD. Techport supports both the initial simplified entry and the subsequent supplementary declaration.",
    category: "cds",
  },
  {
    keywords: ["cds", "additional", "fiscal", "references"],
    response:
      "CDS data element 3/40 captures additional fiscal references like VAT numbers for parties involved in the transaction. This is separate from the EORI and may be required for certain procedure codes, particularly those involving VAT exemption or onward supply.",
    category: "cds",
  },
  {
    keywords: ["cds", "nature", "transaction", "code"],
    response:
      "The nature of transaction code in CDS (data element 8/5) describes the commercial relationship behind the goods movement, such as purchase/sale, return, free supply, or processing. Common codes include 1 (outright purchase/sale) and 9 (other transactions). Techport selects this based on your document context.",
    category: "cds",
  },
  {
    keywords: ["cds", "deferred", "payment", "setup"],
    response:
      "To use deferred payment in CDS, you need a Duty Deferment Account (DDA) approved by HMRC and backed by a financial guarantee. Enter your DDA number in Techport's settings, and it will be automatically included in all your declarations. Payments are collected monthly by direct debit.",
    category: "cds",
  },
  {
    keywords: ["cds", "immediate", "payment", "cash"],
    response:
      "If you don't have a deferment account, duties must be paid immediately before goods are released. CDS accepts payment through various methods. Without deferment, clearance can be slower as payment must be confirmed. We strongly recommend setting up a DDA for regular importers.",
    category: "cds",
  },
  {
    keywords: ["cds", "binding", "tariff", "reference"],
    response:
      "If you hold a Binding Tariff Information (BTI) ruling, reference it in CDS data element 2/3 with document code C626. This ensures CDS uses your ruled commodity code and prevents inconsistency. Techport stores your BTI details and applies them to all relevant declarations.",
    category: "cds",
  },
  {
    keywords: ["cds", "duty", "calculation", "how"],
    response:
      "CDS calculates duties based on the commodity code (determines the rate), the customs value (amount subject to duty), and any applicable preferences or reliefs. The DMSTAX notification shows the breakdown. Techport provides a duty estimate before submission so you can verify the expected charges.",
    category: "cds",
  },
  {
    keywords: ["cds", "paper", "declaration", "manual"],
    response:
      "Paper declarations are only accepted during CDS system outages under fallback procedures. In normal operation, all declarations must be submitted electronically through CDS. Techport ensures you're always submitting electronically. Fallback paper forms (C88 format) are available as a contingency.",
    category: "cds",
  },
  {
    keywords: ["cds", "inventory", "allocation", "shed"],
    response:
      "Inventory allocation in CDS links your declaration to the specific goods held at a port or shed. The inventory system must confirm the goods match your declaration before release. Discrepancies between the manifest, inventory, and declaration can cause delays. Techport validates these references.",
    category: "cds",
  },

  // ============================================================
  // ADDITIONAL EORI RESPONSES
  // ============================================================
  {
    keywords: ["eori", "gb", "xi", "both", "need"],
    response:
      "You may need both a GB and XI EORI if you trade through both Great Britain and Northern Ireland. The GB EORI is for GB customs, and the XI EORI is for NI trade under the Windsor Framework. You can apply for an XI EORI through HMRC if you already have a GB EORI.",
    category: "eori",
  },
  {
    keywords: ["eori", "suspended", "blocked", "frozen"],
    response:
      "An EORI can be suspended if there are compliance concerns, unpaid debts, or the registered business ceases trading. A suspended EORI will cause CDS rejections. Contact HMRC immediately if you suspect your EORI is suspended. Techport's pre-submission check detects suspended EORIs before declaration attempt.",
    category: "eori",
  },
  {
    keywords: ["eori", "partnership", "llp", "business type"],
    response:
      "Partnerships and LLPs can obtain EORI numbers in the partnership name. The application process is similar to limited companies but uses the partnership's UTR (Unique Taxpayer Reference). Ensure the partnership details on the EORI match your business records exactly.",
    category: "eori",
  },
  {
    keywords: ["eori", "charity", "non profit", "organisation"],
    response:
      "Charities and non-profit organisations can obtain an EORI number if they import or export goods. The EORI is registered under the charity's legal entity. This is necessary even for duty-relieved imports. Apply through the standard HMRC process using your charity registration details.",
    category: "eori",
  },
  {
    keywords: ["eori", "government", "body", "public sector"],
    response:
      "Government bodies and public sector organisations that import goods need their own EORI number. This applies to local authorities, NHS trusts, universities, and other public bodies. The EORI is registered under the organisation's legal name with HMRC.",
    category: "eori",
  },
  {
    keywords: ["eori", "transfer", "change", "company name"],
    response:
      "If your company name changes but the legal entity remains the same, update your EORI details with HMRC rather than applying for a new number. For mergers or acquisitions creating a new legal entity, a new EORI application is needed. Techport supports EORI changes through account settings.",
    category: "eori",
  },
  {
    keywords: ["eori", "duplicate", "multiple", "same company"],
    response:
      "Each legal entity should have only one EORI number. Having duplicate EORIs can cause confusion and declaration errors. If you suspect you have duplicate registrations, contact HMRC to consolidate. Techport validates each EORI to ensure it's unique and correctly mapped to the right entity.",
    category: "eori",
  },
  {
    keywords: ["eori", "address", "registered", "mismatch"],
    response:
      "The address on your EORI must match your business registration. Mismatches between your EORI address and the address on declarations or supporting documents can trigger queries from HMRC. Keep your EORI registration updated when your business address changes.",
    category: "eori",
  },
  {
    keywords: ["eori", "gb", "12 digits", "nine"],
    response:
      "A GB EORI is exactly 14 characters: the letters 'GB' followed by 12 digits. For VAT-registered businesses, it's typically GB + 9-digit VAT number + 000. Don't confuse the 9-digit VAT number with the full EORI — always include the GB prefix and the 000 suffix.",
    category: "eori",
  },
  {
    keywords: ["eori", "fast track", "urgent", "expedite"],
    response:
      "HMRC doesn't offer a formal fast-track EORI service, but VAT-registered businesses often receive their EORI within hours of application. For urgent cases, you can contact the HMRC helpline to check on your application status. Plan ahead and apply for your EORI well before you need to make your first declaration.",
    category: "eori",
  },

  // ============================================================
  // ADDITIONAL CPC RESPONSES
  // ============================================================
  {
    keywords: ["cpc", "1007", "export", "processing"],
    response:
      "CPC 1007 is used for exporting goods that were previously under end use provisions. The '10' indicates permanent export and '07' references the prior end use procedure. This code ensures the end use obligation is properly discharged when goods leave the UK.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4053", "temporary", "free circulation"],
    response:
      "CPC 4053 releases goods into free circulation that were previously under temporary admission. Duties become payable at this point if relief is not maintained. This is used when temporarily admitted goods are being retained permanently in the UK rather than re-exported.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "2300", "freeport", "special"],
    response:
      "CPC 2300 is used for goods entering a freeport special customs site. Goods benefit from duty suspension within the freeport zone. When goods leave the freeport for UK free circulation, a further declaration with the appropriate 40-series CPC is needed.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4078", "free zone", "release"],
    response:
      "CPC 4078 releases goods into free circulation from a free zone. The '40' indicates free circulation and '78' indicates the previous free zone procedure. Duties become payable at the point of release. Techport handles free zone releases with the correct procedure chain.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "7153", "warehouse", "temporary"],
    response:
      "CPC 7153 moves goods into a customs warehouse from temporary admission. This allows goods that were temporarily admitted to be warehoused while a final disposition decision is made. The goods remain under customs control with duties suspended.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "1021", "export", "free zone"],
    response:
      "CPC 1021 covers the export of goods from a free zone to a destination outside the UK. The goods leave the free zone and the UK in a single movement. Techport handles combined free zone exit and export declarations.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "4044", "end use", "previous end use"],
    response:
      "CPC 4044 brings goods into free circulation under end use from a previous end use procedure. This is used for transfers between end use authorisation holders. Both parties' authorisation details must be declared. Techport validates both authorisation references.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "b02", "relief", "personal effects"],
    response:
      "Additional procedure code B02 provides relief from customs duty for personal effects imported by natural persons transferring their normal place of residence to the UK. A Transfer of Residence (ToR1) relief form must be approved by HMRC before import.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "c08", "relief", "educational"],
    response:
      "Additional procedure code C08 provides duty relief for educational, scientific, and cultural materials under the Florence Agreement and Nairobi Protocol. Qualifying goods include books, scientific instruments, and visual/auditory materials for educational use.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "c33", "relief", "scientific instruments"],
    response:
      "Additional procedure code C33 provides duty relief for scientific instruments and apparatus imported for non-commercial research or educational purposes. The instruments must be used at approved establishments, and equivalent instruments must not be manufactured in the UK.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "e01", "suspension", "civil aircraft"],
    response:
      "Additional procedure code E01 provides duty suspension for civil aircraft parts and components. Aviation is a significant beneficiary of tariff concessions. The goods must be for use in civil aviation, not military. Techport identifies aviation commodity codes eligible for this relief.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "1cg", "1cd", "pva", "additional"],
    response:
      "Additional procedure codes 1CG (general guarantee) and 1CD (individual guarantee) relate to Postponed VAT Accounting in CDS. Use 1CG when you have a comprehensive guarantee, or 1CD with an individual guarantee. Techport selects the correct PVA code based on your account setup.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "multiple", "additional", "codes"],
    response:
      "A CDS declaration can have multiple additional procedure codes at the goods item level if more than one qualification applies. For example, you might combine a PVA code (1CG) with a relief code (F15). Techport manages multiple APCs and validates they're compatible with each other and the main procedure.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "6121", "re-import", "repair"],
    response:
      "CPC 6121 is used for re-importing goods that were exported for repair under outward processing and returned to free zone or warehouse. The repair cost basis determines the duty liability on re-import, not the full goods value.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "declaration", "combination", "rules"],
    response:
      "Not all CPC combinations are valid in CDS. The first two digits must represent a legitimate requested procedure, and the second two must represent a valid previous procedure. Techport validates that your CPC combination is permitted by CDS rules before submission.",
    category: "cpc",
  },
  {
    keywords: ["cpc", "discharge", "obligation", "time limit"],
    response:
      "Special procedures like inward processing and temporary admission have time limits for discharge. You must complete the processing and re-export (or alternative disposition) within the authorised period. Techport tracks your open special procedure entries and sends reminders as deadlines approach.",
    category: "cpc",
  },

  // ============================================================
  // ADDITIONAL DOCUMENTS RESPONSES
  // ============================================================
  {
    keywords: ["document", "library", "storage", "organise"],
    response:
      "Techport's document library stores all your uploaded trade documents in one searchable location. Documents are automatically linked to their associated declarations. You can search by document type, date, supplier, or reference number. This makes retrieval for audits or queries quick and easy.",
    category: "documents",
  },
  {
    keywords: ["certificate", "conformity", "testing", "lab"],
    response:
      "Certificates from accredited testing laboratories confirm your goods meet specific standards. While not always required on the CDS declaration, they may be requested during border checks. Techport's document library can store these alongside your declarations for instant retrieval if needed.",
    category: "documents",
  },
  {
    keywords: ["customs", "power", "authority", "agent document"],
    response:
      "A customs power of authority (or letter of authority) authorises a customs agent to act on your behalf. It should specify whether representation is direct or indirect. Techport can generate a standard letter of authority template for you to sign and return to your agent.",
    category: "documents",
  },
  {
    keywords: ["contract", "purchase", "sale", "agreement"],
    response:
      "Sales contracts or purchase agreements support the declared transaction value for customs purposes. While not directly referenced in CDS, they may be requested during a customs audit to verify the price is genuine. Keep contracts accessible in your Techport document library.",
    category: "documents",
  },
  {
    keywords: ["timber", "flegt", "licence", "forestry"],
    response:
      "FLEGT (Forest Law Enforcement, Governance and Trade) licences are required for timber products from FLEGT partner countries. The licence confirms the timber was legally harvested. Reference the FLEGT licence in your CDS declaration using the appropriate document code. Techport flags timber commodity codes requiring FLEGT documentation.",
    category: "documents",
  },
  {
    keywords: ["drug", "precursor", "licence", "controlled substance"],
    response:
      "Importing drug precursors and controlled chemicals requires a Home Office licence. The licence must be obtained before import and referenced in your CDS declaration. Techport identifies precursor chemical commodity codes and alerts you to the licensing requirement.",
    category: "documents",
  },
  {
    keywords: ["radioactive", "nuclear", "licence", "import"],
    response:
      "Radioactive materials and nuclear substances require an import licence from the appropriate UK authority (ONR for nuclear, EA for radioactive sources). Transport regulations also apply. These specialised imports need the licence referenced in the CDS declaration alongside safety documentation.",
    category: "documents",
  },
  {
    keywords: ["ozone", "depleting", "ods", "regulation"],
    response:
      "Imports of ozone-depleting substances (ODS) are regulated under the Montreal Protocol. You need a licence from DEFRA for any controlled ODS. The licence and quota allocation must be referenced in your CDS declaration. Techport identifies ODS-related commodity codes automatically.",
    category: "documents",
  },
  {
    keywords: ["document", "batch", "upload", "multiple files"],
    response:
      "Techport supports batch document uploads. Drag and drop multiple files at once, and our AI will process each document, identify its type, and extract the relevant data. This speeds up the declaration preparation process significantly when you have several documents per shipment.",
    category: "documents",
  },
  {
    keywords: ["document", "version", "replace", "updated"],
    response:
      "If you need to replace an uploaded document with an updated version, Techport maintains version history. Upload the new document and mark it as a replacement. The previous version is retained in the audit trail but the declaration uses the latest version.",
    category: "documents",
  },
  {
    keywords: ["waybill", "consignment", "note", "transport"],
    response:
      "A waybill or consignment note is the transport contract document. For sea freight it's a bill of lading, for air it's an air waybill, for road it's a CMR, and for rail it's a CIM. Each has a specific CDS document code. Techport identifies the transport document type and assigns the correct code.",
    category: "documents",
  },
  {
    keywords: ["multimodal", "combined", "transport", "document"],
    response:
      "A multimodal or combined transport document covers goods moving by multiple transport modes under a single contract. It's referenced in CDS with document code N787. Techport extracts the relevant transport details from multimodal documents including the modes and interchange points.",
    category: "documents",
  },
  {
    keywords: ["charter", "party", "vessel", "ship hire"],
    response:
      "A charter party agreement is relevant for customs when it affects transport costs included in the customs value. While not directly declared in CDS, charter party costs may need to be considered in valuation calculations for CIF adjustments.",
    category: "documents",
  },
  {
    keywords: ["inspection", "certificate", "surveyor", "cargo"],
    response:
      "Cargo inspection certificates from independent surveyors verify the condition, quality, or quantity of goods. These are typically required by the buyer or letter of credit terms rather than customs. However, they can support customs valuations and are useful during dispute resolution.",
    category: "documents",
  },
  {
    keywords: ["weight", "note", "bridge", "weighbridge"],
    response:
      "Weighbridge or weight notes provide certified weights for shipments, particularly useful for bulk goods where duty is calculated per kilogram. These can support the gross and net mass figures on your CDS declaration. Upload weight notes to Techport for accurate mass data extraction.",
    category: "documents",
  },
  {
    keywords: ["tir", "carnet", "transit", "road transport"],
    response:
      "A TIR Carnet is an international transit document that facilitates road transport across borders without intermediate customs checks. Goods move under sealed containers with customs guarantee. The TIR Carnet reference should be declared in CDS when applicable.",
    category: "documents",
  },
  {
    keywords: ["ata", "carnet", "temporary", "passport goods"],
    response:
      "An ATA Carnet acts as a passport for goods, allowing temporary importation duty-free. It's widely used for exhibition goods, professional equipment, and commercial samples. The carnet is issued by your local chamber of commerce and must be presented at each border crossing.",
    category: "documents",
  },

  // ============================================================
  // ADDITIONAL COMPLIANCE RESPONSES
  // ============================================================
  {
    keywords: ["compliance", "programme", "framework", "establish"],
    response:
      "Establishing a customs compliance programme involves documenting your procedures for classification, valuation, origin determination, and record-keeping. Regular self-audits, staff training, and clear escalation paths are essential. Techport provides the data foundation for an effective compliance programme.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "risk", "assessment", "management"],
    response:
      "A customs risk assessment identifies areas where your business is most vulnerable to compliance failures. High-risk areas typically include commodity classification, customs valuation, origin claims, and licence requirements. Techport's analytics can highlight your specific risk areas based on declaration patterns.",
    category: "compliance",
  },
  {
    keywords: ["hmrc", "enquiry", "investigation", "letter"],
    response:
      "If HMRC sends an enquiry or investigation letter, respond within the timeframe given (usually 30 days). Gather all relevant declarations, documents, and correspondence. Techport's searchable archive lets you pull together a comprehensive response quickly. Consider seeking professional customs advice for formal investigations.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "officer", "designated", "responsible"],
    response:
      "Designating a customs compliance officer within your organisation ensures someone is accountable for regulatory adherence. This person should oversee classification decisions, monitor changes in customs law, and manage HMRC interactions. Techport provides the tools they need to maintain oversight.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "software", "automated", "checks"],
    response:
      "Automated compliance checking software like Techport significantly reduces human error in customs declarations. Our 15-point validation runs checks on every field before submission, catching issues that manual review might miss. Automation also provides consistency across all declarations.",
    category: "compliance",
  },
  {
    keywords: ["hmrc", "penalty", "behaviour", "reasonable care"],
    response:
      "HMRC assesses penalties based on taxpayer behaviour. If you took 'reasonable care' but made an error, no penalty applies. 'Careless' behaviour attracts penalties up to 30% of duty. 'Deliberate' errors face up to 70%, and 'deliberate and concealed' up to 100%. Using Techport demonstrates reasonable care through automated validation.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "soc2", "cloud", "hosting"],
    response:
      "Techport is hosted on SOC 2 Type II certified cloud infrastructure, ensuring your data is processed in an environment with verified security controls. SOC 2 compliance covers security, availability, processing integrity, confidentiality, and privacy. Annual audits verify ongoing compliance.",
    category: "compliance",
  },
  {
    keywords: ["data", "breach", "notification", "incident"],
    response:
      "In the event of a data breach, Techport has an incident response plan that includes immediate containment, investigation, notification of affected users within 72 hours (as required by GDPR), and remediation. We maintain cyber insurance and conduct regular penetration testing to minimise breach risk.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "classification", "review", "periodic"],
    response:
      "Periodic classification reviews ensure your commodity codes remain accurate as products evolve and tariff nomenclature changes. HMRC recommends reviewing classifications at least annually. Techport flags when commodity codes in your regular shipments have been updated or deprecated in the tariff.",
    category: "compliance",
  },
  {
    keywords: ["customs", "warehouse", "keeper", "compliance"],
    response:
      "Customs warehouse keepers have specific compliance obligations including stock management, discrepancy reporting, and regular inventory reconciliation. HMRC audits warehouse records. Techport's warehouse declaration features align with warehouse keeper compliance requirements and track stock movements.",
    category: "compliance",
  },
  {
    keywords: ["ip", "authorisation", "compliance", "processing"],
    response:
      "Inward Processing authorisation holders must comply with specific conditions: processing within authorised timeframes, accurate yield rates, proper discharge, and complete records. Non-compliance can lead to duty liability and authorisation revocation. Techport tracks IP obligations and supports timely discharge.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "vendor", "supplier", "management"],
    response:
      "Vendor compliance in customs involves ensuring your suppliers provide accurate commercial documents, correct origin declarations, and reliable goods descriptions. Errors from suppliers flow into your declarations. Techport helps identify recurring data quality issues from specific suppliers.",
    category: "compliance",
  },
  {
    keywords: ["hmrc", "notice", "guidance", "publication"],
    response:
      "HMRC publishes numbered notices providing detailed guidance on customs topics. Key notices include Notice 252 (valuation), Notice 828 (tariff classification), and Notice 760 (customs freight simplified procedures). Techport's compliance rules incorporate the requirements from all relevant HMRC notices.",
    category: "compliance",
  },
  {
    keywords: ["ctdl", "combined", "transit", "declaration"],
    response:
      "The Combined Transit and Declaration Landing is a process where transit and import declarations are handled in one workflow. Compliance requires accurate transit closure and timely import declaration. Techport manages the combined transit-to-import workflow to ensure both obligations are met.",
    category: "compliance",
  },
  {
    keywords: ["compliance", "cost", "non compliance", "impact"],
    response:
      "The cost of non-compliance extends beyond HMRC penalties. It includes goods detention charges, supply chain delays, reputational damage, loss of AEO status, and increased customs scrutiny. Investing in compliance through platforms like Techport is far more cost-effective than dealing with the consequences of errors.",
    category: "compliance",
  },

  // ============================================================
  // ADDITIONAL BTOM RESPONSES
  // ============================================================
  {
    keywords: ["btom", "ro ro", "roll on roll off", "ferry"],
    response:
      "BTOM affects RoRo (ferry) traffic through requirements for advance declarations and GVMS. Drivers must have a valid GMR before boarding. SPS goods on RoRo must be pre-notified through IPAFFS. Techport generates GMRs and coordinates with GVMS for seamless RoRo processing under BTOM.",
    category: "btom",
  },
  {
    keywords: ["btom", "postal", "parcels", "mail"],
    response:
      "BTOM impacts postal and parcel imports, with customs declarations required for parcels above the low-value threshold. Royal Mail and parcel carriers handle declarations for most items, but commercial imports via post may need separate customs handling. Techport supports declarations for commercial postal imports.",
    category: "btom",
  },
  {
    keywords: ["btom", "data", "sharing", "one border"],
    response:
      "A key BTOM principle is improved data sharing between government departments. Rather than traders submitting the same information to multiple agencies, BTOM envisions a single data submission serving customs, SPS, safety, and security needs. Techport's data model is designed to support this unified approach.",
    category: "btom",
  },
  {
    keywords: ["btom", "user", "pays", "model"],
    response:
      "BTOM operates on a 'user pays' model where traders fund the cost of government border services through charges like the Common User Charge. This replaces taxpayer funding of border inspections. The charges are intended to be proportionate to the service provided.",
    category: "btom",
  },
  {
    keywords: ["btom", "ecological", "certifications", "environment"],
    response:
      "BTOM's environmental controls cover imports that could harm UK ecology, including invasive species, contaminated soils, and non-compliant wood packaging. Phytosanitary checks aim to prevent pest and disease introduction. Techport identifies goods requiring ecological assessments under BTOM.",
    category: "btom",
  },
  {
    keywords: ["btom", "food", "safety", "hygiene"],
    response:
      "Under BTOM, food safety controls ensure imported food meets UK hygiene standards. This includes temperature checks for chilled/frozen goods, labelling verification, and contaminant testing. Pre-notification through IPAFFS is mandatory for food products from all origins.",
    category: "btom",
  },
  {
    keywords: ["btom", "documentary", "check", "frequency"],
    response:
      "Under BTOM, documentary checks are performed at varying frequencies based on the risk category of goods. High-risk goods face 100% documentary checks, medium-risk goods face variable frequencies (typically 1-30%), and low-risk goods face minimal documentary review.",
    category: "btom",
  },
  {
    keywords: ["btom", "physical", "check", "examination"],
    response:
      "Physical checks under BTOM involve inspection of the actual goods at a BCP. This may include visual inspection, sampling, laboratory testing, or identity verification. Physical check rates vary by risk category and commodity. Goods must be available at the BCP for examination.",
    category: "btom",
  },
  {
    keywords: ["btom", "identity", "check", "verification"],
    response:
      "Identity checks under BTOM verify that the physical goods match the accompanying documentation. This involves checking labels, markings, seals, and physical characteristics against the certificate and declaration. Identity check rates are set by commodity risk category.",
    category: "btom",
  },
  {
    keywords: ["btom", "reduced", "checks", "compliance history"],
    response:
      "Traders with a strong compliance history may benefit from reduced check rates under BTOM. Good performance, accurate declarations, and AEO status can lead to lower inspection frequencies. Techport's compliance record-keeping helps demonstrate your reliability to border authorities.",
    category: "btom",
  },
  {
    keywords: ["btom", "composite", "product", "mixed ingredient"],
    response:
      "Composite products containing both animal and plant-origin ingredients have specific BTOM requirements depending on their composition. The classification determines whether full SPS controls apply or if simplified arrangements are available. Techport assesses composite product requirements based on ingredient data.",
    category: "btom",
  },

  // ============================================================
  // ADDITIONAL CBAM RESPONSES
  // ============================================================
  {
    keywords: ["cbam", "glass", "ceramics", "scope expansion"],
    response:
      "While glass and ceramics are not in the initial UK CBAM scope, they may be considered in future scope expansions as energy-intensive products. The government has indicated it will review the scope periodically. Techport monitors all potential scope changes to give you advance notice.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "register", "authorised", "declarant"],
    response:
      "CBAM may require importers to register as authorised CBAM declarants. The registration process and requirements are being finalised by the UK government. Techport will guide you through the registration process once the requirements are confirmed and the system is operational.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "certificate", "purchase", "surrender"],
    response:
      "The UK CBAM mechanism may involve purchasing CBAM certificates equivalent to the embedded emissions in your imports. These certificates would be surrendered to meet your CBAM obligation. The pricing mechanism is expected to align with the UK carbon price. Techport will manage certificate tracking.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "small", "importer", "threshold"],
    response:
      "Small importers may benefit from simplified CBAM requirements or exemption thresholds. The UK government is considering de minimis thresholds to avoid placing disproportionate burdens on small businesses. Techport will apply any exemptions automatically based on your import volumes.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "supply chain", "carbon footprint", "track"],
    response:
      "CBAM encourages supply chain carbon transparency. Mapping your supply chain's carbon footprint benefits both CBAM compliance and broader ESG goals. Techport provides tools to collect and track supplier emissions data, building a carbon profile across your import portfolio.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "transitional", "reporting", "phase"],
    response:
      "The UK CBAM transitional phase is a reporting-only period before financial obligations take effect. During this phase, importers report embedded emissions without paying CBAM charges. This allows businesses and government to refine methodologies. Techport's reporting tools will be available for the transitional phase.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "methodology", "calculation", "standard"],
    response:
      "The CBAM calculation methodology will specify how to measure embedded emissions, which emission factors to use, and how to account for carbon prices paid abroad. Standard methodologies ensure consistency and comparability. Techport will implement the official UK methodology when published.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "product", "benchmark", "efficiency"],
    response:
      "Product benchmarks may be used in CBAM to set reference emission levels for each covered product. Importers whose suppliers perform better than the benchmark could face lower CBAM charges. Investing in efficient suppliers provides both environmental and financial benefits.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "free", "trade agreement", "interaction"],
    response:
      "CBAM interacts with free trade agreements in complex ways. The carbon adjustment is separate from tariff preferences — goods may enjoy zero duty under an FTA but still face CBAM charges based on their carbon content. Techport calculates both customs duties and CBAM obligations independently.",
    category: "cbam",
  },
  {
    keywords: ["cbam", "developing", "country", "impact"],
    response:
      "CBAM may disproportionately affect developing countries that lack carbon pricing and use carbon-intensive production methods. The UK government is considering how to mitigate impacts on least developed countries, potentially through exemptions or technical assistance. Techport will apply any developing country provisions.",
    category: "cbam",
  },

  // ============================================================
  // ADDITIONAL TARIFF RESPONSES
  // ============================================================
  {
    keywords: ["tariff", "zero", "duty", "nil rate"],
    response:
      "Many goods attract zero duty under the UKGT, particularly raw materials not produced in the UK, electronic components under the ITA, and pharmaceutical products. Always check the actual rate rather than assuming duty applies. Techport shows the applicable rate for every commodity code, including zero-rated items.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "seasonal", "duty", "variation"],
    response:
      "Some agricultural products have seasonal duty rates that vary throughout the year, with higher protection during UK growing seasons and lower rates off-season. For example, certain fruits and vegetables have different rates in summer vs winter. Techport applies the rate valid at the date of declaration acceptance.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "entry", "price", "system"],
    response:
      "The entry price system applies to certain fruit and vegetables where the duty varies based on the import price. If the import price is below the entry price, additional duties apply. This protects UK producers from low-priced imports. Techport calculates entry price duties when applicable.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "additional", "code", "national"],
    response:
      "UK national additional codes in the tariff provide further specificity beyond the 10-digit commodity code. They may indicate particular measures, preferences, or suspensions that apply. Techport identifies and applies relevant additional codes based on your goods and circumstances.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "measure", "type", "condition"],
    response:
      "Tariff measures are the conditions and rates that apply to each commodity code. These include MFN duty, preferential rates, quotas, anti-dumping duties, licences, and prohibitions. Each measure has conditions (like country of origin or documentation). Techport evaluates all applicable measures for your declaration.",
    category: "tariff",
  },
  {
    keywords: ["commodity", "code", "wrong", "misclassification"],
    response:
      "Misclassification is one of the most common customs errors. Using the wrong commodity code leads to incorrect duty calculation and potential compliance issues. If you discover a misclassification, amend the declaration promptly. For systematic errors, consider a voluntary disclosure to HMRC. Techport's AI reduces misclassification risk.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "eu", "uk", "difference", "divergence"],
    response:
      "Since Brexit, UK and EU tariffs have diverged. The UK Global Tariff has different rates, structures, and commodity code extensions from the EU's Combined Nomenclature. Goods classified under one system may have a different code or rate in the other. Techport uses only the UK tariff for UK declarations.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "ita", "information technology", "agreement"],
    response:
      "The WTO Information Technology Agreement (ITA) eliminates duties on a wide range of technology products including computers, semiconductors, telecom equipment, and scientific instruments. The UK participates in the ITA and ITA-II expansions. Techport identifies ITA-eligible products for zero-duty treatment.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "pharma", "agreement", "pharmaceutical zero"],
    response:
      "The WTO Pharmaceutical Agreement provides zero duty on a wide range of pharmaceutical products identified by INN (International Nonproprietary Name). Active ingredients and specified dosage forms qualify. Techport checks your pharmaceutical imports against the list of zero-rated products.",
    category: "tariff",
  },
  {
    keywords: ["commodity", "description", "goods", "plain language"],
    response:
      "The goods description in a CDS declaration should be specific enough to identify the goods and verify the commodity code. Generic descriptions like 'spare parts' or 'samples' are insufficient. Include the material, function, and specific type. Techport enhances descriptions extracted from your documents to meet CDS standards.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "reliefs", "list", "available"],
    response:
      "Key UK duty reliefs include: preferential rates (FTAs), DCTS (developing countries), Returned Goods Relief, End Use Relief, Outward Processing Relief, tariff suspensions, personal effects relief, and charity reliefs. Techport automatically identifies which reliefs your shipment may qualify for.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "retrospective", "check", "repayment"],
    response:
      "It's worth retrospectively checking past declarations for overpaid duties. Common opportunities include unclaimed preferences, incorrect classification, and missed reliefs. You have 3 years to claim a repayment. Techport can analyse your declaration history to identify potential duty savings.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "hs", "2022", "2027", "revision"],
    response:
      "The Harmonised System is revised every 5-6 years by the WCO. The current edition incorporates changes to keep pace with new products and technologies. When HS revisions occur, commodity codes may change. Techport updates its code database to reflect all HS revisions and UK-specific adaptations.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "simulation", "estimate", "duty calculator"],
    response:
      "Techport includes a duty calculator that estimates the total import charges before you commit to a shipment. Enter the commodity code, value, origin, and quantity, and we'll show the estimated customs duty, VAT, and any additional charges. This helps with budgeting and supplier negotiations.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "end use", "conditions", "supervision"],
    response:
      "End use tariff treatment provides reduced duty rates when goods are used for a specific purpose. Conditions include HMRC supervision, keeping the goods in end use for a prescribed period, and submitting a bill of discharge. Techport tracks end use conditions and deadlines.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "agricultural", "levy", "cap"],
    response:
      "Some agricultural products are subject to additional duties calculated based on sugar, flour, or milk content (agricultural components). These levies protect domestic agricultural production. The calculation depends on the product composition. Techport handles agricultural component duties for food imports.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "set", "mixed", "goods", "assortment"],
    response:
      "Sets or assortments of goods are classified according to GRI 3 rules. A set put up for retail sale is classified under the component that gives it its essential character. If no essential character can be determined, the heading with the highest duty rate applies. Techport evaluates sets using these principles.",
    category: "tariff",
  },
  {
    keywords: ["tariff", "parts", "accessories", "component"],
    response:
      "Parts and accessories have specific classification rules. Parts identifiable as being for a particular machine or vehicle are generally classified with that machine. General-purpose parts (bolts, bearings) are classified in their own headings. Techport applies the correct classification logic for parts and accessories.",
    category: "tariff",
  },

  // ============================================================
  // ADDITIONAL PLATFORM RESPONSES
  // ============================================================
  {
    keywords: ["techport", "multi", "client", "manage clients"],
    response:
      "Techport's multi-client management lets customs brokers and freight forwarders manage declarations for multiple clients from one account. Each client has a separate profile with their EORI, authorisations, and document library. Switch between clients seamlessly without logging in and out.",
    category: "platform",
  },
  {
    keywords: ["techport", "workflow", "approval", "review"],
    response:
      "Techport's approval workflow lets you require review before declarations are submitted to CDS. A preparer creates the declaration, and a reviewer checks and approves it. This two-person control supports compliance best practices and prevents accidental submissions of incomplete declarations.",
    category: "platform",
  },
  {
    keywords: ["techport", "email", "forwarding", "inbox"],
    response:
      "Techport provides a dedicated email forwarding address for each account. Forward trade documents to this address and they'll automatically appear in your document library, ready for declaration preparation. This streamlines the document collection process, especially when receiving documents from multiple parties.",
    category: "platform",
  },
  {
    keywords: ["techport", "commodity", "database", "search"],
    response:
      "Techport includes a comprehensive UK commodity code database with search functionality. Search by keyword, HS code, or product description. The database shows the duty rate, applicable measures, required documents, and any restrictions for each code. It's updated regularly to reflect tariff changes.",
    category: "platform",
  },
  {
    keywords: ["techport", "exchange", "rate", "auto"],
    response:
      "Techport automatically applies HMRC's monthly exchange rates when your invoice is in a foreign currency. You don't need to look up or manually enter exchange rates. We use the rate valid for the month of declaration, as required by CDS rules.",
    category: "platform",
  },
  {
    keywords: ["techport", "recurring", "shipment", "standing"],
    response:
      "For regular recurring shipments, Techport offers standing instruction profiles. Define the standard parameters once (supplier, commodity, route, procedure) and each new shipment only needs the variable data updated. This is ideal for scheduled raw material imports or regular stock replenishment.",
    category: "platform",
  },
  {
    keywords: ["techport", "partner", "programme", "reseller"],
    response:
      "Techport's partner programme is designed for customs consultancies, freight forwarders, and technology providers who want to offer automated declaration services to their clients. Partners get preferential pricing, co-marketing support, and dedicated technical assistance.",
    category: "platform",
  },
  {
    keywords: ["techport", "white label", "branding", "custom"],
    response:
      "Enterprise customers can request white-label branding for Techport, presenting the platform under their own brand to clients. Custom branding includes logos, colours, and domain configuration. Contact our enterprise team for details on white-label availability and pricing.",
    category: "platform",
  },
  {
    keywords: ["techport", "migration", "switch", "from other"],
    response:
      "Switching to Techport from another customs platform is straightforward. We can import your historical declaration data for reference and set up your account with all your EORI numbers, authorisations, and preferences. Our migration team helps ensure a smooth transition with zero downtime.",
    category: "platform",
  },
  {
    keywords: ["techport", "gdpr", "subject access", "data request"],
    response:
      "Under GDPR, you can request access to all personal data we hold about you, request corrections, or request deletion (subject to regulatory retention requirements). Submit data requests through your account settings or by contacting privacy@techport.co.uk. We respond within 30 days as required.",
    category: "platform",
  },
  {
    keywords: ["techport", "chat", "assistant", "ai help"],
    response:
      "You're already using Techport's AI chat assistant! I can answer customs questions, explain CDS requirements, help with commodity classification queries, and guide you through platform features. I'm available 24/7 and draw on comprehensive UK customs knowledge to assist you.",
    category: "platform",
  },
  {
    keywords: ["techport", "customer", "success", "manager"],
    response:
      "Enterprise Techport customers are assigned a dedicated Customer Success Manager who provides personalised onboarding, periodic business reviews, proactive customs updates, and a direct line for escalations. Your CSM ensures you get maximum value from the platform.",
    category: "platform",
  },
  {
    keywords: ["techport", "print", "declaration", "c88 pdf"],
    response:
      "Techport can generate a printable PDF of any declaration in C88/SAD format. This is useful for your records, sharing with logistics partners, or as a fallback document during CDS outages. Find the 'Download PDF' option on any declaration's detail page.",
    category: "platform",
  },
  {
    keywords: ["techport", "search", "find", "declaration lookup"],
    response:
      "Techport's global search lets you find any declaration by MRN, trader reference, supplier name, commodity code, or date range. Advanced filters let you narrow results by status, declaration type, or port. Finding any declaration in your history takes seconds, not hours.",
    category: "platform",
  },
  {
    keywords: ["techport", "duty", "report", "spend analysis"],
    response:
      "Techport's duty spend analysis report breaks down your customs duty payments by commodity, origin country, supplier, and time period. Identify your highest-duty categories, track spend trends, and discover potential savings from unclaimed preferences or alternative sourcing strategies.",
    category: "platform",
  },
  {
    keywords: ["techport", "auto", "fill", "smart"],
    response:
      "Techport's smart auto-fill uses your declaration history and document data to pre-populate fields. The more you use the platform, the smarter it gets at suggesting values for repeat shipments. This reduces manual data entry and speeds up declaration preparation significantly.",
    category: "platform",
  },
  {
    keywords: ["techport", "error", "message", "troubleshoot"],
    response:
      "If you encounter an error message in Techport, it includes a clear explanation and suggested fix. Common errors include invalid EORI, expired commodity codes, missing required fields, and document format issues. If an error persists, our support team can help troubleshoot via the in-app chat.",
    category: "platform",
  },
  {
    keywords: ["techport", "feedback", "review", "rating"],
    response:
      "We continuously improve Techport based on user feedback. You can rate your experience and leave suggestions through the feedback button in the platform. We review all feedback weekly and incorporate user insights into our development sprints. Your input directly shapes the product.",
    category: "platform",
  },
  {
    keywords: ["techport", "compliance", "score", "health"],
    response:
      "Techport calculates a compliance health score for your account based on declaration accuracy, rejection rates, amendment frequency, and documentation completeness. A high score indicates good customs compliance practices. Track your score over time and identify areas for improvement on the compliance dashboard.",
    category: "platform",
  },
  {
    keywords: ["techport", "import", "vat", "certificate", "c79"],
    response:
      "Techport tracks your import VAT obligations and helps reconcile them with your HMRC monthly import VAT certificate (C79) or PVA monthly statement. This is essential for reclaiming import VAT on your VAT return. Our reporting tools make VAT reconciliation straightforward.",
    category: "platform",
  },

  // ============================================================
  // ADDITIONAL GENERAL RESPONSES
  // ============================================================
  {
    keywords: ["what", "customs", "duty", "purpose"],
    response:
      "Customs duties serve multiple purposes: they generate government revenue, protect domestic industries from foreign competition, and can be used as tools in trade policy. The rates are set based on the commodity classification and trade agreements in place. Techport ensures you pay the correct amount — no more, no less.",
    category: "general",
  },
  {
    keywords: ["wto", "world trade", "organisation", "rules"],
    response:
      "The World Trade Organization (WTO) sets the global framework for trade rules, including customs procedures, tariff negotiations, and dispute resolution. The UK is a WTO member and its customs regime must comply with WTO obligations, including the Trade Facilitation Agreement.",
    category: "general",
  },
  {
    keywords: ["trade", "facilitation", "agreement", "tfa"],
    response:
      "The WTO Trade Facilitation Agreement (TFA) aims to expedite customs procedures globally. It covers transparency, advance rulings, risk management, and authorised operators. The UK implements TFA provisions through CDS, AEO programmes, and risk-based targeting. Techport aligns with TFA principles of speed and efficiency.",
    category: "general",
  },
  {
    keywords: ["customs", "union", "turkey", "andorra"],
    response:
      "The UK has a customs arrangement with Turkey covering industrial goods. An A.TR movement certificate is used for goods in free circulation. Andorra and San Marino have separate arrangements. These relationships affect duty rates and documentation requirements. Techport applies the correct regime based on origin.",
    category: "general",
  },
  {
    keywords: ["uk", "japan", "cepa", "trade agreement"],
    response:
      "The UK-Japan CEPA (Comprehensive Economic Partnership Agreement) provides preferential tariffs for goods traded between the UK and Japan. Rules of origin must be met, and a Statement on Origin from the exporter or importer knowledge can be used to claim the preference. Techport supports UK-Japan preference claims.",
    category: "general",
  },
  {
    keywords: ["uk", "australia", "fta", "trade agreement"],
    response:
      "The UK-Australia Free Trade Agreement provides duty-free access for most goods. Rules of origin requirements apply, and valid proof of origin is needed to claim preferential treatment. Techport identifies Australian-origin goods and applies the FTA preferential rates.",
    category: "general",
  },
  {
    keywords: ["uk", "new zealand", "fta", "trade agreement"],
    response:
      "The UK-New Zealand Free Trade Agreement eliminates tariffs on most goods traded between the two countries. Agricultural products may have transitional tariff rate quotas. Techport applies NZ FTA preferences when goods meet the origin criteria and proper documentation is provided.",
    category: "general",
  },
  {
    keywords: ["uk", "cptpp", "pacific", "partnership"],
    response:
      "The UK acceded to the CPTPP (Comprehensive and Progressive Agreement for Trans-Pacific Partnership), a major trade deal with 11 Pacific Rim countries. CPTPP provides preferential tariffs, cumulation of origin, and enhanced market access. Techport supports CPTPP preference claims and origin verification.",
    category: "general",
  },
  {
    keywords: ["free", "trade", "agreement", "how", "benefit"],
    response:
      "To benefit from a Free Trade Agreement, your goods must meet the rules of origin, you need valid proof of origin documentation, and the correct preference code must be on your CDS declaration. Not claiming applicable preferences is one of the most common ways traders overpay on duties. Techport identifies FTA opportunities automatically.",
    category: "general",
  },
  {
    keywords: ["origin", "self", "certification", "exporter"],
    response:
      "Self-certification of origin means the exporter (or sometimes the importer) makes a statement on origin without needing a stamp from customs or a chamber of commerce. This is used under modern FTAs like the UK-EU TCA. The statement must include specific prescribed text. Techport verifies statements of origin format.",
    category: "general",
  },
  {
    keywords: ["what", "importer", "record", "ior"],
    response:
      "The Importer of Record (IoR) is the entity legally responsible for the customs declaration and any duties owed. The IoR must have a valid EORI and be named on the CDS declaration. If you use a customs agent under direct representation, you remain the IoR. Under indirect representation, both you and the agent are liable.",
    category: "general",
  },
  {
    keywords: ["what", "exporter", "record", "eor"],
    response:
      "The Exporter of Record (EoR) is responsible for the export declaration and ensuring goods comply with export controls. The EoR must have a valid EORI. For strategic goods, the EoR is typically the entity that holds the export licence. Techport captures the EoR details from your trade documents.",
    category: "general",
  },
  {
    keywords: ["customs", "clearance", "agent", "cost"],
    response:
      "Customs agent fees typically range from GBP 25-150 per declaration for standard entries, with complex declarations costing more. With Techport, you can reduce or eliminate agent fees by handling declarations yourself. Our 10 free declarations let you compare the cost-effectiveness.",
    category: "general",
  },
  {
    keywords: ["import", "plan", "strategy", "optimise"],
    response:
      "An import optimisation strategy considers: sourcing from FTA countries to reduce duty, using customs warehousing for cash flow, claiming all applicable reliefs, accurate classification to avoid overpayment, and PVA for VAT efficiency. Techport's analytics and suggestions help you implement these strategies.",
    category: "general",
  },
  {
    keywords: ["export", "documentation", "checklist", "what need"],
    response:
      "An export documentation checklist typically includes: commercial invoice, packing list, transport document (B/L or AWB), export declaration, certificate of origin (if requested), export licence (if required), and any buyer-specific documents. Techport guides you through the required documents for each export declaration.",
    category: "general",
  },
  {
    keywords: ["import", "documentation", "checklist", "what need"],
    response:
      "An import documentation checklist typically includes: commercial invoice, packing list, transport document, EORI numbers, commodity codes, any required licences or certificates, proof of origin (for preferences), and insurance details (if CIF). Techport identifies the required documents based on your goods and procedure.",
    category: "general",
  },
  {
    keywords: ["customs", "terminology", "glossary", "terms"],
    response:
      "Key customs terms include: CDS (declaration system), EORI (trader ID), CPC (procedure code), MFN (standard duty rate), BL (bill of lading), PVA (postponed VAT), MRN (movement reference), BTI (binding tariff ruling), DDA (deferment account), and UCR (consignment reference). Ask me about any term you're unsure of!",
    category: "general",
  },
  {
    keywords: ["courier", "express", "clearance", "commercial"],
    response:
      "For commercial shipments via courier (DHL, FedEx, UPS), the courier may handle customs clearance as part of their service. However, they may charge brokerage fees and use generic commodity codes. For better control and accuracy, consider managing declarations through Techport, especially for regular high-value shipments.",
    category: "general",
  },
  {
    keywords: ["duty", "drawback", "refund", "re-export"],
    response:
      "Duty drawback allows you to reclaim duties paid on imported goods that are subsequently re-exported. In the UK, this has largely been replaced by inward processing, which provides upfront duty suspension. If you regularly import and re-export, consider applying for an IP authorisation. Techport supports both approaches.",
    category: "general",
  },
  {
    keywords: ["postponed", "vat", "statement", "monthly"],
    response:
      "If you use Postponed VAT Accounting, HMRC provides a monthly postponed import VAT statement. This shows the VAT amounts to include on your VAT return. Access it through your Government Gateway account. Techport's reporting also tracks your PVA amounts for easy reconciliation.",
    category: "general",
  },
  {
    keywords: ["vat", "return", "import", "box 1 box 4"],
    response:
      "Import VAT paid at the border goes in Box 1 (VAT due on sales) of your VAT return if using PVA. The same amount goes in Box 4 (VAT reclaimed on purchases) to offset it, resulting in a nil cash impact. For VAT paid directly, you reclaim it via your C79 certificate. Techport tracks these figures for you.",
    category: "general",
  },
  {
    keywords: ["customs", "value", "free", "goods", "no charge"],
    response:
      "Goods supplied free of charge still have a customs value. When there's no transaction value (because nothing was paid), alternative valuation methods apply. HMRC may use the value of identical or similar goods, computed value, or a fallback method. Techport guides you through alternative valuation for free-of-charge goods.",
    category: "general",
  },
  {
    keywords: ["buying", "commission", "customs", "value"],
    response:
      "Buying commissions (fees paid to your agent for sourcing goods) are excluded from the customs value, unlike selling commissions which are included. The distinction is important — a buying agent acts on behalf of the buyer, while a selling agent represents the seller. Keep documentation to support the commission type.",
    category: "general",
  },
  {
    keywords: ["transfer", "residence", "tor", "moving", "uk"],
    response:
      "If you're moving your permanent residence to the UK, you can import your personal belongings and household effects duty-free under Transfer of Residence (ToR) relief. Apply via form ToR1 to HMRC before import. Goods must have been owned and used for 6+ months. Techport supports ToR declarations.",
    category: "general",
  },
  {
    keywords: ["inheritance", "legacy", "deceased", "estate"],
    response:
      "Inherited goods can be imported duty-free under inheritance relief if you're the beneficiary of a deceased person's estate. The estate must have been located outside the UK. Apply to HMRC before import. Techport can assist with the declaration using the appropriate relief procedure codes.",
    category: "general",
  },
  {
    keywords: ["wedding", "gift", "trousseau", "marriage"],
    response:
      "Wedding gifts and trousseau (a bride's outfit and belongings) can be imported duty-free if sent by persons living outside the UK to someone establishing their home in the UK on marriage. Conditions include the items being for personal use. Apply to HMRC for relief before importing.",
    category: "general",
  },
  {
    keywords: ["supply", "ship", "stores", "provisions"],
    response:
      "Ships' stores and provisions (fuel, food, equipment for use on board) can be relieved from duty when supplied to qualifying vessels. The relief applies to vessels on international voyages. Specific procedure codes and documentation requirements apply. Techport handles ships' stores declarations.",
    category: "general",
  },
  {
    keywords: ["aircraft", "stores", "provisions", "aviation"],
    response:
      "Aircraft stores for international flights can benefit from duty relief similar to ships' stores. This covers fuel, catering, and onboard supplies for qualifying aircraft. The airline or ground handler typically manages these declarations. Techport supports aviation stores declarations.",
    category: "general",
  },
  {
    keywords: ["steel", "safeguard", "quota", "measure"],
    response:
      "UK steel safeguard measures apply tariff rate quotas to certain steel products. Within the quota, standard duty applies; above the quota, an additional 25% safeguard duty kicks in. These measures are reviewed periodically by the Trade Remedies Authority. Techport monitors steel safeguard quotas and calculates duties accordingly.",
    category: "general",
  },
  {
    keywords: ["uk", "trade", "information", "portal"],
    response:
      "The UK Trade Information Portal provides guidance on importing goods to the UK, including required documents, standards, and regulations by product type and origin. While Techport handles the declaration process, the portal is useful for initial research on what's needed for specific product categories.",
    category: "general",
  },
  {
    keywords: ["ipaffs", "import", "pre notification", "system"],
    response:
      "IPAFFS (Import of Products, Animals, Food and Feed System) is the UK's pre-notification system for SPS-controlled goods. You must submit a pre-notification through IPAFFS before your SPS goods arrive. The IPAFFS reference is then declared in CDS. Techport integrates with IPAFFS to streamline this process.",
    category: "general",
  },
  {
    keywords: ["ched", "p", "pp", "d", "a", "types"],
    response:
      "There are four CHED types: CHED-P (products of animal origin), CHED-PP (plants and plant products), CHED-D (food and feed not of animal origin), and CHED-A (live animals). Each relates to a different SPS control area. Techport identifies the correct CHED type based on your commodity code.",
    category: "general",
  },
  {
    keywords: ["trade", "remedies", "authority", "uk", "ttra"],
    response:
      "The UK Trade Remedies Authority (TRA) investigates unfair trade practices and recommends measures to protect UK industries. These include anti-dumping duties, countervailing duties, and safeguard measures. TRA decisions directly affect duty rates on affected imports. Techport applies all current trade remedy measures.",
    category: "general",
  },
  {
    keywords: ["classification", "decision", "tool", "ai"],
    response:
      "Techport's AI classification tool analyses your goods description, materials, function, and use to suggest the most likely commodity code. It considers GRI rules, section and chapter notes, and classification precedents. Always review AI suggestions against the tariff headings for complex or novel products.",
    category: "general",
  },
  {
    keywords: ["what", "ad valorem", "duty", "percentage"],
    response:
      "Ad valorem duties are calculated as a percentage of the customs value. For example, a 6.5% ad valorem duty on goods valued at GBP 10,000 means GBP 650 in customs duty. This is the most common duty type. Specific duties (per kg, per unit) and compound duties also exist.",
    category: "general",
  },
  {
    keywords: ["escalation", "contact", "complaint", "unresolved"],
    response:
      "If you have an unresolved issue with Techport, you can escalate through our support hierarchy: first-line chat/email support, then a senior customs specialist, and finally our Customer Success team. Enterprise customers can contact their dedicated account manager directly. We aim to resolve all issues within 24 hours.",
    category: "general",
  },
  {
    keywords: ["blockchain", "distributed", "ledger", "supply chain"],
    response:
      "Blockchain technology is being explored for supply chain traceability and customs verification. While not yet mainstream in UK customs, Techport is evaluating blockchain integration for origin verification and document authentication. Our architecture is designed to incorporate emerging technologies as they mature.",
    category: "general",
  },
  {
    keywords: ["perishable", "fast", "clearance", "priority"],
    response:
      "Perishable goods like fresh food, flowers, and pharmaceuticals need priority clearance to maintain quality. Ensure your declaration is pre-lodged before arrival, all SPS documents are ready, and your agent at the BCP is prepared. Techport prioritises perishable goods workflows for fastest possible clearance.",
    category: "general",
  },
  {
    keywords: ["value", "threshold", "de minimis", "low value"],
    response:
      "For imports valued under GBP 135, a simplified H7 declaration or point-of-sale VAT collection applies. Above GBP 135, standard import procedures and declarations are required. There is no de minimis duty exemption for commercial imports. Techport handles both low-value and standard-value declarations.",
    category: "general",
  },
  {
    keywords: ["gift", "import", "duty", "personal"],
    response:
      "Gifts sent between private individuals are duty and VAT free if the value is GBP 39 or less (GBP 630 for alcohol/tobacco/perfume within specific limits). Above these thresholds, standard duties and VAT apply. Commercial goods sent as 'gifts' don't qualify for this relief.",
    category: "general",
  },
  {
    keywords: ["suspension", "temporary", "tariff", "shortage"],
    response:
      "Temporary tariff suspensions reduce duties on goods where UK supply is insufficient. They're reviewed and renewed periodically. Current suspensions cover raw materials and components used in UK manufacturing. Techport checks your commodity codes against the current suspension list to ensure you benefit where applicable.",
    category: "general",
  },
  {
    keywords: ["simplification", "authorisation", "hmrc", "apply"],
    response:
      "HMRC offers various customs simplifications for authorised traders: simplified frontier declarations, EIDR, special procedure authorisations, and comprehensive guarantees. These reduce border formalities and improve efficiency. Techport supports all HMRC authorised simplifications and can guide you through the application process.",
    category: "general",
  },
  {
    keywords: ["trade", "statistics", "hmrc", "overseas"],
    response:
      "HMRC publishes UK overseas trade statistics compiled from customs declarations. Your declarations contribute to national trade data used for economic analysis and policy decisions. Accurate classification and valuation is important not just for duty calculation but also for the quality of UK trade statistics.",
    category: "general",
  },
  {
    keywords: ["movement", "reference", "number", "track"],
    response:
      "The MRN (Movement Reference Number) is your primary tracking number for a CDS declaration. It's assigned when CDS accepts your declaration (DMSACC). Use the MRN to track your declaration's progress, communicate with HMRC, and reference the entry with port and logistics providers. Techport displays the MRN prominently on your dashboard.",
    category: "general",
  },
  {
    keywords: ["entry", "summary", "declaration", "ens"],
    response:
      "An Entry Summary Declaration (ENS) provides safety and security data to UK customs before goods arrive. It's required under BTOM Phase 3 for all imports. The ENS is submitted by the carrier or their representative. Techport can coordinate ENS data with your customs declaration for complete border compliance.",
    category: "general",
  },
  {
    keywords: ["exit", "summary", "declaration", "exs"],
    response:
      "An Exit Summary Declaration (EXS) provides safety and security data for exports. It may be combined with the export declaration in CDS or submitted separately. The data includes consignor/consignee details, goods descriptions, and routing information. Techport includes EXS data in your export declaration submission.",
    category: "general",
  },
  {
    keywords: ["controlled", "drug", "precursor", "import"],
    response:
      "Controlled drugs and their precursors require Home Office licences for import. The licence must be obtained in advance and referenced on the CDS declaration. Border Force conducts checks on pharmaceutical shipments. Techport flags controlled substance commodity codes and advises on the licensing requirements.",
    category: "general",
  },
  {
    keywords: ["alcohol", "duty", "import", "spirits wine beer"],
    response:
      "Importing alcohol into the UK attracts customs duty, excise duty, and import VAT. Excise duty rates vary by product type and alcohol strength. Wine, spirits, beer, and cider all have different rate structures. Techport calculates all three charge types for alcohol imports based on product specifications.",
    category: "general",
  },
  {
    keywords: ["tobacco", "duty", "import", "cigarettes"],
    response:
      "Tobacco imports face customs duty, excise duty, and import VAT. Excise rates are among the highest of any product category. An excise movement guarantee may be required. Strict packaging and labelling rules also apply. Techport handles the complex duty calculations for tobacco imports.",
    category: "general",
  },
  {
    keywords: ["fuel", "hydrocarbon", "oil", "excise"],
    response:
      "Hydrocarbon oils (petrol, diesel, kerosene) imported into the UK are subject to customs duty, fuel duty (excise), and import VAT. Different rates apply based on the fuel type and intended use. Rebated (red) diesel has different treatment from road fuel. Techport calculates the applicable fuel duties.",
    category: "general",
  },
  {
    keywords: ["ivory", "ban", "cultural", "antique"],
    response:
      "The UK Ivory Act 2018 bans the commercial import and export of most ivory items. Very limited exemptions exist for pre-1918 items of outstanding artistic or cultural significance, and musical instruments made before 1975. Strict documentation and registration requirements apply for exempt items.",
    category: "general",
  },
  {
    keywords: ["weapon", "firearm", "import", "licence"],
    response:
      "Importing weapons and firearms requires Home Office approval and appropriate licences. This covers all firearms, ammunition, component parts, and certain types of knives. Strict conditions apply, and Border Force actively enforces import restrictions. Techport flags weapons-related commodity codes and advises on licensing.",
    category: "general",
  },
  {
    keywords: ["cosmetic", "toiletry", "import", "safety"],
    response:
      "Cosmetics imported into the UK must comply with the UK Cosmetics Regulation. A Responsible Person in the UK must be appointed, products must be notified to the OPSS, and safety assessments are required. While cosmetics don't need import licences, they must meet product safety standards.",
    category: "general",
  },
  {
    keywords: ["toy", "safety", "import", "standard"],
    response:
      "Toys imported into the UK must comply with the Toys (Safety) Regulations and bear appropriate UKCA or CE marking (during the transition period). Safety testing and documentation are required. While not referenced directly on the CDS declaration, Border Force can check compliance at import.",
    category: "general",
  },
  {
    keywords: ["medical", "device", "import", "mhra"],
    response:
      "Medical devices imported into the UK must be registered with the MHRA and meet UK medical device regulations. Different classes of device have different requirements. The UKCA mark will be required (with transitional recognition of CE marking). Techport identifies medical device commodity codes for your awareness.",
    category: "general",
  },
  {
    keywords: ["veterinary", "medicine", "import", "vmdr"],
    response:
      "Veterinary medicines require specific authorisation for UK import. The VMD (Veterinary Medicines Directorate) regulates their sale and supply. Special import certificates may be needed for products not authorised in the UK. Techport flags veterinary medicine commodity codes and associated regulatory requirements.",
    category: "general",
  },
  {
    keywords: ["plant", "variety", "rights", "seed", "import"],
    response:
      "Importing seeds and plant varieties may require compliance with plant variety rights, plant breeders' rights, and phytosanitary regulations. A plant passport or phytosanitary certificate is needed for regulated plant material. Techport identifies plant-related import requirements from commodity codes.",
    category: "general",
  },
  {
    keywords: ["customs", "value", "method", "1", "transaction"],
    response:
      "Method 1 (transaction value) is the primary customs valuation method. It uses the price actually paid or payable for the goods, adjusted for certain additions (freight, insurance, royalties) and deductions (post-import costs). If Method 1 can't be used, Methods 2-6 apply sequentially. Techport defaults to Method 1 and guides you through adjustments.",
    category: "general",
  },
  {
    keywords: ["carbon", "footprint", "trade", "environment"],
    response:
      "International trade has a significant carbon footprint from transportation and production. Beyond CBAM compliance, many businesses are voluntarily measuring and reducing their trade-related emissions. Techport's CBAM tools will help quantify the carbon content of your imports as part of broader sustainability efforts.",
    category: "general",
  },
  {
    keywords: ["digital", "product", "software", "download"],
    response:
      "Digital products downloaded electronically (software, music, e-books) are generally not subject to customs duty as they don't physically cross the border. However, physical media containing software (CDs, USB drives) is subject to normal customs treatment based on the carrier medium. VAT rules for digital services differ from goods.",
    category: "general",
  },
  {
    keywords: ["3d", "printing", "additive", "manufacturing"],
    response:
      "3D printing materials (filaments, powders, resins) imported into the UK are classified by their material composition rather than end use. The finished 3D-printed objects are classified by what they are, not how they were made. As manufacturing shifts to on-demand production, the customs landscape for materials evolves.",
    category: "general",
  },
  {
    keywords: ["re export", "goods", "not staying", "onward"],
    response:
      "If goods are imported into the UK but intended for re-export, several options exist: transit (goods don't enter free circulation), customs warehousing (duty suspension until disposition), or import and re-export (duties may be recoverable). Techport recommends the most cost-effective approach based on your scenario.",
    category: "general",
  },
  {
    keywords: ["batch", "lot", "number", "traceability"],
    response:
      "Batch and lot numbers support product traceability but aren't mandatory CDS fields. However, for food, pharmaceuticals, and other regulated goods, traceability data should be maintained. Techport's document library captures batch information from your commercial documents for audit purposes.",
    category: "general",
  },
  {
    keywords: ["testing", "approval", "type approval", "conformity"],
    response:
      "Some products require type approval before UK import, including vehicles, electrical equipment, and radio equipment. Type approval confirms the product meets UK safety and environmental standards. While not directly part of the customs declaration, non-compliant goods may be refused entry.",
    category: "general",
  },
  {
    keywords: ["labelling", "marking", "requirement", "product"],
    response:
      "UK product labelling requirements (UKCA marking, country of origin marking, ingredient lists, safety warnings) are enforced at the border and in the market. While customs declarations don't check labelling directly, goods failing labelling requirements can be detained during border inspections.",
    category: "general",
  },
]
