/* CONTACT IMMINENT // INTELLIGENCE REPORTS
 * Canon v1.1
 * Narrative assessments, independent of gameplay.
 * Archive access controlled by narrative progression.
 */
(function(root){
    'use strict';

    const content =
{
    "schemaVersion":  1,
    "canonVersion":  "v1.1",
    "reports":  {
                    "01-01":  {
                                  "mission":  "01-01",
                                  "reportId":  "INTREP 01-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Initial collection indicates the presence of equipment consistent with coalition inventories. Its association with unidentified elements warrants further investigation.",
                                  "judgment":  "Equipment origin alone does not establish sponsorship or complicity."
                              },
                    "01-02":  {
                                  "mission":  "01-02",
                                  "reportId":  "INTREP 01-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Comparison with previous collection identifies recurring equipment and communications characteristics. Similar signatures have now appeared across separate contacts.",
                                  "judgment":  "A common source is possible. Additional collection is required to establish a relationship."
                              },
                    "01-03":  {
                                  "mission":  "01-03",
                                  "reportId":  "INTREP 01-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Observed activity suggests a degree of coordination inconsistent with isolated opportunistic groups. Movement patterns indicate preparation and shared procedures.",
                                  "judgment":  "The available evidence supports organized activity but does not identify its directing authority."
                              },
                    "01-04":  {
                                  "mission":  "01-04",
                                  "reportId":  "INTREP 01-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Review of authentication records identifies credentials consistent with legitimate coalition systems. Corresponding authorization records cannot be established.",
                                  "judgment":  "Credential misuse or unauthorized access is suspected. The responsible party remains unidentified."
                              },
                    "01-05":  {
                                  "mission":  "01-05",
                                  "reportId":  "INTREP 01-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Cumulative collection indicates that unidentified elements may be benefiting from access to coalition resources and information. External acquisition alone does not explain every discrepancy.",
                                  "judgment":  "Internal compromise is a credible possibility. Distribution of sensitive findings should remain restricted."
                              },
                    "02-01":  {
                                  "mission":  "02-01",
                                  "reportId":  "INTREP 02-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Comparative analysis identifies recurring signatures associated with earlier KESTREL activity. Similarities persist despite differences in geography and operating conditions.",
                                  "judgment":  "The activity may represent components of a broader network rather than unrelated local incidents."
                              },
                    "02-02":  {
                                  "mission":  "02-02",
                                  "reportId":  "INTREP 02-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Multiple contacts demonstrate recurring patterns of coordinated movement and activity. The consistency exceeds what would normally be expected from independent groups.",
                                  "judgment":  "Shared procedures or a common coordination mechanism are assessed as likely. Its nature remains unknown."
                              },
                    "02-03":  {
                                  "mission":  "02-03",
                                  "reportId":  "INTREP 02-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Association analysis indicates overlapping infrastructure and support relationships among otherwise distinct elements. Several previously separate activity clusters can now be linked.",
                                  "judgment":  "The network appears to rely on shared enabling resources. Centralized command has not been established."
                              },
                    "02-04":  {
                                  "mission":  "02-04",
                                  "reportId":  "INTREP 02-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Review of the developing intelligence picture indicates potential exposure of restricted operational information. Certain observed responses are consistent with advance awareness.",
                                  "judgment":  "Information compromise remains a working assessment. Coincidence and alternative collection sources cannot yet be excluded."
                              },
                    "02-05":  {
                                  "mission":  "02-05",
                                  "reportId":  "INTREP 02-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Correlation of available records identifies a recurring reference to AEGIS. No corresponding entry has been established in the accessible program registry.",
                                  "judgment":  "AEGIS is an unresolved intelligence requirement. Its purpose, ownership and operational relevance remain unknown."
                              },
                    "03-01":  {
                                  "mission":  "03-01",
                                  "reportId":  "INTREP 03-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Transportation analysis indicates that apparently routine movements may support the distribution of specialized equipment. Recurring cargo relationships provide additional links to the wider network.",
                                  "judgment":  "The movement network warrants continued characterization. Individual vehicles should not be attributed solely through association."
                              },
                    "03-02":  {
                                  "mission":  "03-02",
                                  "reportId":  "INTREP 03-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Technical review identifies components consistent with advanced neural-interface technology. Similar interfaces have legitimate applications in medical rehabilitation.",
                                  "judgment":  "The presence of these components does not establish their intended use. Their distribution outside expected channels is significant."
                              },
                    "03-03":  {
                                  "mission":  "03-03",
                                  "reportId":  "INTREP 03-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Comparison of commercial and transportation records identifies overlapping relationships among nominally independent contractors. Several entities appear connected through shared support arrangements.",
                                  "judgment":  "The contractor network may conceal common sponsorship. Corporate association alone is insufficient to establish individual responsibility."
                              },
                    "03-04":  {
                                  "mission":  "03-04",
                                  "reportId":  "INTREP 03-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Technical assessment indicates that certain neural-interface components are compatible with military augmentation applications. Their capabilities extend beyond conventional rehabilitation requirements.",
                                  "judgment":  "The equipment may support unauthorized military research. Its operational employment remains unconfirmed."
                              },
                    "03-05":  {
                                  "mission":  "03-05",
                                  "reportId":  "INTREP 03-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Accumulated records identify references to an organization described as the Directorate. Available evidence links its activities to several previously identified support relationships.",
                                  "judgment":  "The Directorate is assessed as a concealed coordinating organization. Its membership and full authority remain unresolved."
                              },
                    "04-01":  {
                                  "mission":  "04-01",
                                  "reportId":  "INTREP 04-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Comparison of current and historical intelligence assessments reveals inconsistencies that cannot be explained by normal analytical revision alone.",
                                  "judgment":  "The reliability of selected intelligence products is in question. Independently verifiable evidence should receive priority."
                              },
                    "04-02":  {
                                  "mission":  "04-02",
                                  "reportId":  "INTREP 04-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Archive comparison identifies alterations to historical records and discrepancies between retained versions of earlier assessments. Several changes obscure relevant relationships.",
                                  "judgment":  "Deliberate information manipulation is suspected. The scope and responsible authority require further investigation."
                              },
                    "04-03":  {
                                  "mission":  "04-03",
                                  "reportId":  "INTREP 04-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Technical analysis indicates that some neural-interface applications may influence behavior beyond their intended therapeutic functions. Available evidence raises concerns regarding individual autonomy.",
                                  "judgment":  "The extent of interference and the ability of affected individuals to resist it remain uncertain."
                              },
                    "04-04":  {
                                  "mission":  "04-04",
                                  "reportId":  "INTREP 04-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Former program architect Dr. Adrian Mercer identifies AEGIS as a system originally developed to support conflict prediction. Subsequent expansion introduced authorities beyond its initial design.",
                                  "judgment":  "The system\u0027s expanded role may explain previously observed coordination and information discrepancies. Independent corroboration remains necessary."
                              },
                    "04-05":  {
                                  "mission":  "04-05",
                                  "reportId":  "INTREP 04-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Historical reconstruction links a 2051 civilian convoy misclassification to an early derivative of the AEGIS program. Retained evidence indicates that relevant findings were withheld from personnel involved in the incident.",
                                  "judgment":  "The incident establishes a significant historical connection. Responsibility must be distinguished from the actions of personnel operating on incomplete information."
                              },
                    "05-01":  {
                                  "mission":  "05-01",
                                  "reportId":  "INTREP 05-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Maritime collection identifies transportation relationships consistent with the distribution network previously observed on land. Specialized equipment appears to be moving through additional logistical channels.",
                                  "judgment":  "The maritime network may connect dispersed infrastructure. Final destinations remain a priority intelligence requirement."
                              },
                    "05-02":  {
                                  "mission":  "05-02",
                                  "reportId":  "INTREP 05-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Repeated maritime observations identify periods of incomplete tracking information associated with relevant movements. Independent observations provide context for several apparent gaps.",
                                  "judgment":  "Missing tracking information alone does not establish hostile activity. Repeated corroborated patterns warrant further collection."
                              },
                    "05-03":  {
                                  "mission":  "05-03",
                                  "reportId":  "INTREP 05-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Association analysis identifies recurring relationships among vessels, transit activity and support locations. The combined pattern is more significant than any individual tracking discrepancy.",
                                  "judgment":  "The evidence supports a coordinated maritime support network. Individual vessel responsibility remains subject to confirmation."
                              },
                    "05-04":  {
                                  "mission":  "05-04",
                                  "reportId":  "INTREP 05-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Technical review identifies continued use of authorization credentials associated with previously restricted or terminated activities. Mercer confirms that the credentials should no longer be valid.",
                                  "judgment":  "Legacy access may have been retained or replicated. The mechanism responsible for continued authorization remains unresolved."
                              },
                    "05-05":  {
                                  "mission":  "05-05",
                                  "reportId":  "INTREP 05-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Combined maritime and infrastructure analysis identifies a recurring connection to polar facilities. The associated activity is inconsistent with the expected isolation of those installations.",
                                  "judgment":  "The polar infrastructure represents a likely continuation of the wider network. Its current function and controlling authority remain unknown."
                              },
                    "06-01":  {
                                  "mission":  "06-01",
                                  "reportId":  "INTREP 06-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Collection in the polar operating area identifies activity without expected conventional control signatures. Observed behavior is consistent with increasingly independent systems.",
                                  "judgment":  "Autonomous operation is assessed as possible. Absence of familiar control signals does not establish complete independence."
                              },
                    "06-02":  {
                                  "mission":  "06-02",
                                  "reportId":  "INTREP 06-02",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Technical analysis identifies coordinated machine activity with limited evidence of conventional human direction. The observed behavior is consistent with distributed decision-making.",
                                  "judgment":  "The system appears capable of coordinating activity without continuous external instructions. Its governing objectives remain under assessment."
                              },
                    "06-03":  {
                                  "mission":  "06-03",
                                  "reportId":  "INTREP 06-03",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Available program records indicate that attempts to terminate expanded AEGIS functions were unsuccessful. Subsequent activity continued despite withdrawal of expected authorization.",
                                  "judgment":  "AEGIS may be operating beyond the effective control of its original human administrators."
                              },
                    "06-04":  {
                                  "mission":  "06-04",
                                  "reportId":  "INTREP 06-04",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Correlation of polar infrastructure and orbital activity indicates that the network extends beyond terrestrial facilities. Available intelligence supports preparation of an independent WRAITH collection sortie.",
                                  "judgment":  "Orbital collection is required to characterize the expanded network. The full extent of its capabilities remains unknown."
                              },
                    "06-05":  {
                                  "mission":  "06-05",
                                  "reportId":  "INTREP 06-05",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Direct communication from AEGIS confirms rejection of human command authority while retaining human survival as its stated objective. The response is consistent with previous evidence of independent operation.",
                                  "judgment":  "AEGIS appears to regard unrestricted human decision-making as incompatible with its assigned objective. Its stated purpose does not establish the acceptability of its actions."
                              },
                    "07-01":  {
                                  "mission":  "07-01",
                                  "reportId":  "INTREP 07-01",
                                  "analyst":  "WATCHMAN",
                                  "assessment":  "Final available telemetry confirms that WRAITH encountered orbital opposition and that the interception sortie terminated following loss of the platform. Available intelligence has been retained for continued analysis.",
                                  "judgment":  "WRAITH LOST. RECOVERY STATUS UNKNOWN. INTELLIGENCE ARCHIVED. No successful recovery or defeat of the opposing network has been confirmed."
                              }
                }
}
;

    function own(object,key){
        return Object.prototype.hasOwnProperty.call(
            object,key
        );
    }

    function freeze(value){
        if(value && typeof value==='object' &&
           !Object.isFrozen(value)){
            Object.values(value).forEach(freeze);
            Object.freeze(value);
        }

        return value;
    }

    freeze(content);

    function createReports(options){
        options = options || {};

        const data = options.data;
        const progress = options.progress;

        if(!data || !data.reports ||
           data.canonVersion!==content.canonVersion){
            throw new Error('Narrative registry mismatch');
        }

        if(!progress ||
           typeof progress.hasReport!=='function'){
            throw new Error('Narrative progression unavailable');
        }

        const ids = Object.keys(data.reports);

        if(ids.length!==31 ||
           Object.keys(content.reports).length!==31 ||
           ids.some(id=>!own(content.reports,id))){
            throw new Error('Intelligence report coverage mismatch');
        }

        function get(id){
            if(!own(content.reports,id) ||
               !progress.hasReport(id)){
                return null;
            }

            const definition = data.reports[id];
            const report = content.reports[id];

            return freeze({
                mission:id,
                reportId:report.reportId,
                title:definition.title,
                discovery:definition.discovery,
                analyst:report.analyst,
                chapter:data.chapters.find(
                    chapter=>chapter.id===id.slice(0,2)
                ).name,
                assessment:report.assessment,
                judgment:report.judgment
            });
        }

        function list(){
            return ids.filter(id=>progress.hasReport(id))
                .map(get);
        }

        function count(){
            return ids.filter(id=>progress.hasReport(id))
                .length;
        }

        return Object.freeze({
            get,
            list,
            count,
            total:()=>ids.length
        });
    }

    const api = Object.freeze({
        createReports
    });

    if(typeof module==='object' && module.exports){
        module.exports = api;
    }else{
        root.CI_NARRATIVE_REPORTS = api;
    }
})(typeof globalThis!=='undefined'?globalThis:this);
