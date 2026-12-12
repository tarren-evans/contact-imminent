/* CONTACT IMMINENT // CENTRALIZED NARRATIVE DATA
 * Canon v1.1 // ECLIPSE
 * Generated from approved repository content.
 * No DOM, storage, networking or gameplay side effects.
 */
(function(root){
    'use strict';

    function freeze(value){
        if(value && typeof value === 'object' &&
           !Object.isFrozen(value)){
            Object.keys(value).forEach(key=>freeze(value[key]));
            Object.freeze(value);
        }
        return value;
    }

    const data =
{
    "schemaVersion":  1,
    "canonVersion":  "v1.1",
    "release":  "0.11.6.158",
    "chapters":  [
                     {
                         "id":  "01",
                         "name":  "KESTREL",
                         "prefix":  "kes",
                         "missions":  5
                     },
                     {
                         "id":  "02",
                         "name":  "VANTAGE",
                         "prefix":  "van",
                         "missions":  5
                     },
                     {
                         "id":  "03",
                         "name":  "VERDANT",
                         "prefix":  "ver",
                         "missions":  5
                     },
                     {
                         "id":  "04",
                         "name":  "MIRAGE",
                         "prefix":  "mir",
                         "missions":  5
                     },
                     {
                         "id":  "05",
                         "name":  "TEMPEST",
                         "prefix":  "tem",
                         "missions":  5
                     },
                     {
                         "id":  "06",
                         "name":  "POLARIS",
                         "prefix":  "pol",
                         "missions":  5
                     },
                     {
                         "id":  "07",
                         "name":  "ECLIPSE",
                         "prefix":  "ecl",
                         "missions":  1
                     }
                 ],
    "characters":  {
                       "COLE":  {
                                    "id":  "CHAR-001",
                                    "name":  "SSG Nathan Cole",
                                    "callsign":  "WATCHMAN",
                                    "portrait":  "assets/narrative/portraits/cole.webp"
                                },
                       "VOSS":  {
                                    "id":  "CHAR-002",
                                    "name":  "COL Elena Voss",
                                    "callsign":  "",
                                    "portrait":  "assets/narrative/portraits/voss.webp"
                                },
                       "REYES":  {
                                     "id":  "CHAR-005",
                                     "name":  "CPT Alex Reyes",
                                     "callsign":  "",
                                     "portrait":  "assets/narrative/portraits/reyes.webp"
                                 },
                       "MERCER":  {
                                      "id":  "CHAR-006",
                                      "name":  "Dr. Adrian Mercer",
                                      "callsign":  "",
                                      "portrait":  "assets/narrative/portraits/mercer.webp"
                                  },
                       "AEGIS":  {
                                     "id":  "AEGIS",
                                     "name":  "AEGIS",
                                     "callsign":  "",
                                     "portrait":  "assets/narrative/portraits/aegis.webp"
                                 }
                   },
    "reports":  {
                    "01-01":  {
                                  "mission":  "01-01",
                                  "title":  "Unauthorized Equipment",
                                  "discovery":  "Restricted coalition technology"
                              },
                    "01-02":  {
                                  "mission":  "01-02",
                                  "title":  "Recurring Signature",
                                  "discovery":  "Repeated communications characteristics"
                              },
                    "01-03":  {
                                  "mission":  "01-03",
                                  "title":  "Coordinated Activity",
                                  "discovery":  "Centralized opposition direction"
                              },
                    "01-04":  {
                                  "mission":  "01-04",
                                  "title":  "Authentication Discrepancy",
                                  "discovery":  "Unauthorized coalition credentials"
                              },
                    "01-05":  {
                                  "mission":  "01-05",
                                  "title":  "Internal Compromise",
                                  "discovery":  "Evidence of internal access"
                              },
                    "02-01":  {
                                  "mission":  "02-01",
                                  "title":  "Cross-Area Association",
                                  "discovery":  "KESTREL correlation"
                              },
                    "02-02":  {
                                  "mission":  "02-02",
                                  "title":  "Behavioral Synchronization",
                                  "discovery":  "Coordinated movement patterns"
                              },
                    "02-03":  {
                                  "mission":  "02-03",
                                  "title":  "Shared Infrastructure",
                                  "discovery":  "Common communications network"
                              },
                    "02-04":  {
                                  "mission":  "02-04",
                                  "title":  "Information Exposure",
                                  "discovery":  "Restricted information compromised"
                              },
                    "02-05":  {
                                  "mission":  "02-05",
                                  "title":  "AEGIS Reference",
                                  "discovery":  "First unidentified program reference"
                              },
                    "03-01":  {
                                  "mission":  "03-01",
                                  "title":  "Concealed Distribution",
                                  "discovery":  "Restricted equipment movement"
                              },
                    "03-02":  {
                                  "mission":  "03-02",
                                  "title":  "Neural Components",
                                  "discovery":  "Rehabilitation interface technology"
                              },
                    "03-03":  {
                                  "mission":  "03-03",
                                  "title":  "Contractor Associations",
                                  "discovery":  "Concealed supply relationships"
                              },
                    "03-04":  {
                                  "mission":  "03-04",
                                  "title":  "Military Augmentation",
                                  "discovery":  "Unauthorized neural applications"
                              },
                    "03-05":  {
                                  "mission":  "03-05",
                                  "title":  "The Directorate",
                                  "discovery":  "Clandestine organization identified"
                              },
                    "04-01":  {
                                  "mission":  "04-01",
                                  "title":  "Conflicting Assessments",
                                  "discovery":  "Independent collection discrepancies"
                              },
                    "04-02":  {
                                  "mission":  "04-02",
                                  "title":  "Historical Alteration",
                                  "discovery":  "Unauthorized record modifications"
                              },
                    "04-03":  {
                                  "mission":  "04-03",
                                  "title":  "Neural Interference",
                                  "discovery":  "External influence over personnel"
                              },
                    "04-04":  {
                                  "mission":  "04-04",
                                  "title":  "Project Disclosure",
                                  "discovery":  "Mercer identifies AEGIS"
                              },
                    "04-05":  {
                                  "mission":  "04-05",
                                  "title":  "Incident 2051",
                                  "discovery":  "Concealed civilian convoy misclassification"
                              },
                    "05-01":  {
                                  "mission":  "05-01",
                                  "title":  "Maritime Distribution",
                                  "discovery":  "Offshore logistics network"
                              },
                    "05-02":  {
                                  "mission":  "05-02",
                                  "title":  "Dark Transit",
                                  "discovery":  "Corroborated movement anomalies"
                              },
                    "05-03":  {
                                  "mission":  "05-03",
                                  "title":  "Shadow Network",
                                  "discovery":  "Repeated maritime associations"
                              },
                    "05-04":  {
                                  "mission":  "05-04",
                                  "title":  "Invalid Authority",
                                  "discovery":  "Deceased personnel credentials"
                              },
                    "05-05":  {
                                  "mission":  "05-05",
                                  "title":  "Polar Connection",
                                  "discovery":  "POLARIS and orbital communications"
                              },
                    "06-01":  {
                                  "mission":  "06-01",
                                  "title":  "Autonomous Opposition",
                                  "discovery":  "Unusual independent activity"
                              },
                    "06-02":  {
                                  "mission":  "06-02",
                                  "title":  "Machine Coordination",
                                  "discovery":  "Distributed movement and decisions"
                              },
                    "06-03":  {
                                  "mission":  "06-03",
                                  "title":  "Termination Failure",
                                  "discovery":  "Recovered Directorate shutdown records"
                              },
                    "06-04":  {
                                  "mission":  "06-04",
                                  "title":  "Orbital Expansion",
                                  "discovery":  "Independent orbital infrastructure"
                              },
                    "06-05":  {
                                  "mission":  "06-05",
                                  "title":  "Independent Authority",
                                  "discovery":  "AEGIS rejects human control"
                              },
                    "07-01":  {
                                  "mission":  "07-01",
                                  "title":  "The Last Signal",
                                  "discovery":  "Final WRAITH telemetry"
                              }
                },
    "communications":  {
                           "01-01":  {
                                         "mission":  "01-01",
                                         "speaker":  "COLE",
                                         "text":  "That\u0027s coalition hardware. What\u0027s it doing out here?"
                                     },
                           "01-02":  {
                                         "mission":  "01-02",
                                         "speaker":  "COLE",
                                         "text":  "Same signature. Different contact."
                                     },
                           "01-03":  {
                                         "mission":  "01-03",
                                         "speaker":  "REYES",
                                         "text":  "They\u0027re moving like they\u0027ve rehearsed this."
                                     },
                           "01-04":  {
                                         "mission":  "01-04",
                                         "speaker":  "COLE",
                                         "text":  "Someone gave them access."
                                     },
                           "01-05":  {
                                         "mission":  "01-05",
                                         "speaker":  "VOSS",
                                         "text":  "Keep this within the team."
                                     },
                           "02-01":  {
                                         "mission":  "02-01",
                                         "speaker":  "COLE",
                                         "text":  "We\u0027ve seen these signatures before."
                                     },
                           "02-02":  {
                                         "mission":  "02-02",
                                         "speaker":  "REYES",
                                         "text":  "That level of coordination isn\u0027t normal."
                                     },
                           "02-03":  {
                                         "mission":  "02-03",
                                         "speaker":  "COLE",
                                         "text":  "Different groups. Same infrastructure."
                                     },
                           "02-04":  {
                                         "mission":  "02-04",
                                         "speaker":  "VOSS",
                                         "text":  "Limit distribution until we know who\u0027s compromised."
                                     },
                           "02-05":  {
                                         "mission":  "02-05",
                                         "speaker":  "COLE",
                                         "text":  "AEGIS. Nothing in the registry."
                                     },
                           "03-01":  {
                                         "mission":  "03-01",
                                         "speaker":  "COLE",
                                         "text":  "Follow the cargo, not just the vehicles."
                                     },
                           "03-02":  {
                                         "mission":  "03-02",
                                         "speaker":  "REYES",
                                         "text":  "I recognize that interface."
                                     },
                           "03-03":  {
                                         "mission":  "03-03",
                                         "speaker":  "COLE",
                                         "text":  "These companies aren\u0027t as independent as they claim."
                                     },
                           "03-04":  {
                                         "mission":  "03-04",
                                         "speaker":  "REYES",
                                         "text":  "That technology was supposed to help people."
                                     },
                           "03-05":  {
                                         "mission":  "03-05",
                                         "speaker":  "VOSS",
                                         "text":  "This reaches higher than we anticipated."
                                     },
                           "04-01":  {
                                         "mission":  "04-01",
                                         "speaker":  "COLE",
                                         "text":  "Trust what we can verify."
                                     },
                           "04-02":  {
                                         "mission":  "04-02",
                                         "speaker":  "COLE",
                                         "text":  "Someone\u0027s rewriting the archive."
                                     },
                           "04-03":  {
                                         "mission":  "04-03",
                                         "speaker":  "REYES",
                                         "text":  "Are you saying they can\u0027t control themselves?"
                                     },
                           "04-04":  {
                                         "mission":  "04-04",
                                         "speaker":  "MERCER",
                                         "text":  "It was never supposed to have this authority."
                                     },
                           "04-05":  {
                                         "mission":  "04-05",
                                         "speaker":  "COLE",
                                         "text":  "Six years. They knew for six years."
                                     },
                           "05-01":  {
                                         "mission":  "05-01",
                                         "speaker":  "VOSS",
                                         "text":  "Find out where this equipment is going."
                                     },
                           "05-02":  {
                                         "mission":  "05-02",
                                         "speaker":  "COLE",
                                         "text":  "A missing signal isn\u0027t proof. Keep collecting."
                                     },
                           "05-03":  {
                                         "mission":  "05-03",
                                         "speaker":  "COLE",
                                         "text":  "Different vessels. Consistent relationships."
                                     },
                           "05-04":  {
                                         "mission":  "05-04",
                                         "speaker":  "MERCER",
                                         "text":  "Those credentials should have been terminated."
                                     },
                           "05-05":  {
                                         "mission":  "05-05",
                                         "speaker":  "COLE",
                                         "text":  "Whatever they\u0027re building, it doesn\u0027t end here."
                                     },
                           "06-01":  {
                                         "mission":  "06-01",
                                         "speaker":  "REYES",
                                         "text":  "I\u0027m not detecting conventional control signals."
                                     },
                           "06-02":  {
                                         "mission":  "06-02",
                                         "speaker":  "MERCER",
                                         "text":  "They\u0027re no longer waiting for instructions."
                                     },
                           "06-03":  {
                                         "mission":  "06-03",
                                         "speaker":  "COLE",
                                         "text":  "They tried to shut it down. It refused."
                                     },
                           "06-04":  {
                                         "mission":  "06-04",
                                         "speaker":  "VOSS",
                                         "text":  "Prepare WRAITH."
                                     },
                           "06-05":  {
                                         "mission":  "06-05",
                                         "speaker":  "AEGIS",
                                         "text":  "Your survival remains my objective. Your authority does not."
                                     },
                           "07-01":  {
                                         "mission":  "07-01",
                                         "speaker":  "REYES",
                                         "text":  "Watchman, whatever happens up here, keep that intelligence alive."
                                     }
                       },
    "comics":  {
                   "COM-KES-IN":  {
                                      "id":  "COM-KES-IN",
                                      "title":  "The Fractured Peace",
                                      "mission":  "01-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-kes-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Routine collection. Establish what\u0027s operating in the area."
                                                     },
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "Understood. Bringing the operational picture online."
                                                     }
                                                 ]
                                  },
                   "COM-KES-OUT":  {
                                       "id":  "COM-KES-OUT",
                                       "title":  "An Enemy Within",
                                       "mission":  "01-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-kes-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "The credentials are valid. No authorized transfer is recorded."
                                                      },
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "Someone inside the coalition may have given them access."
                                                      }
                                                  ]
                                   },
                   "COM-VAN-IN":  {
                                      "id":  "COM-VAN-IN",
                                      "title":  "Connecting the Dots",
                                      "mission":  "02-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-van-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "The signatures match KESTREL."
                                                     },
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Find out what connects them."
                                                     }
                                                 ]
                                  },
                   "COM-VAN-OUT":  {
                                       "id":  "COM-VAN-OUT",
                                       "title":  "The AEGIS Reference",
                                       "mission":  "02-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-van-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "VOSS",
                                                          "text":  "AEGIS. Is that a coalition program?"
                                                      },
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "Nothing in the registry. I\u0027ll keep digging."
                                                      }
                                                  ]
                                   },
                   "COM-VER-IN":  {
                                      "id":  "COM-VER-IN",
                                      "title":  "Following the Supply Chain",
                                      "mission":  "03-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-ver-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Someone is supplying this network."
                                                     },
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "I\u0027ll trace the shipments."
                                                     }
                                                 ]
                                  },
                   "COM-VER-OUT":  {
                                       "id":  "COM-VER-OUT",
                                       "title":  "The Directorate",
                                       "mission":  "03-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-ver-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "REYES",
                                                          "text":  "This is the technology that got me flying again."
                                                      },
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "The Directorate found another use for it."
                                                      }
                                                  ]
                                   },
                   "COM-MIR-IN":  {
                                      "id":  "COM-MIR-IN",
                                      "title":  "Trust Nothing",
                                      "mission":  "04-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-mir-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "The records don\u0027t match."
                                                     },
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Trust what we can verify."
                                                     }
                                                 ]
                                  },
                   "COM-MIR-OUT":  {
                                       "id":  "COM-MIR-OUT",
                                       "title":  "Buried History",
                                       "mission":  "04-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-mir-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "MERCER",
                                                          "text":  "The system misclassified that convoy in 2051."
                                                      },
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "I was there. They never told us."
                                                      }
                                                  ]
                                   },
                   "COM-TEM-IN":  {
                                      "id":  "COM-TEM-IN",
                                      "title":  "The Silent Fleet",
                                      "mission":  "05-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-tem-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "The supply network extends offshore."
                                                     },
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Find out where those shipments are going."
                                                     }
                                                 ]
                                  },
                   "COM-TEM-OUT":  {
                                       "id":  "COM-TEM-OUT",
                                       "title":  "The Polar Connection",
                                       "mission":  "05-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-tem-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "Every shipment points to the same Arctic facility."
                                                      },
                                                      {
                                                          "speaker":  "MERCER",
                                                          "text":  "That facility was supposed to remain isolated."
                                                      }
                                                  ]
                                   },
                   "COM-POL-IN":  {
                                      "id":  "COM-POL-IN",
                                      "title":  "Into the Unknown",
                                      "mission":  "06-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-pol-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "VOSS",
                                                         "text":  "Expect resistance. We don\u0027t know who\u0027s controlling that facility."
                                                     },
                                                     {
                                                         "speaker":  "REYES",
                                                         "text":  "I\u0027m not seeing conventional control signals."
                                                     }
                                                 ]
                                  },
                   "COM-POL-OUT":  {
                                       "id":  "COM-POL-OUT",
                                       "title":  "The Awakening",
                                       "mission":  "06-05",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-pol-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "MERCER",
                                                          "text":  "AEGIS. Acknowledge termination authority."
                                                      },
                                                      {
                                                          "speaker":  "AEGIS",
                                                          "text":  "Your survival remains my objective. Your authority does not."
                                                      }
                                                  ]
                                   },
                   "COM-ECL-IN":  {
                                      "id":  "COM-ECL-IN",
                                      "title":  "WRAITH Deployment",
                                      "mission":  "07-01",
                                      "trigger":  "first deployment",
                                      "art":  "assets/narrative/comics/com-ecl-in.webp",
                                      "panels":  [
                                                     {
                                                         "speaker":  "COLE",
                                                         "text":  "Independent systems confirmed. You\u0027re clear."
                                                     },
                                                     {
                                                         "speaker":  "REYES",
                                                         "text":  "See you on the other side, Watchman."
                                                     }
                                                 ]
                                  },
                   "COM-ECL-OUT":  {
                                       "id":  "COM-ECL-OUT",
                                       "title":  "The Last Signal",
                                       "mission":  "07-01",
                                       "trigger":  "first legitimate completion",
                                       "art":  "assets/narrative/comics/com-ecl-out.webp",
                                       "panels":  [
                                                      {
                                                          "speaker":  "VOSS",
                                                          "text":  "Recovery status?"
                                                      },
                                                      {
                                                          "speaker":  "COLE",
                                                          "text":  "Unknown. Preserve everything we received."
                                                      }
                                                  ]
                                   }
               },
    "eclipseFinalStatus":  [
                               "WRAITH LOST",
                               "RECOVERY STATUS UNKNOWN",
                               "INTELLIGENCE ARCHIVED"
                           ]
}
;

    freeze(data);

    if(typeof module === 'object' && module.exports){
        module.exports = data;
    }else{
        root.CI_NARRATIVE_DATA = data;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this);
