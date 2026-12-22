# When two providers share one failure point

A payment service can have two contracts and still depend on one cloud site. An incident lead needs to know which business services depend on that site, how much time each response could consume and which earlier approvals relied on a different risk picture.

The [Basel Committee operational resilience principles](https://www.bis.org/bcbs/publ/d516.htm) address mapping dependencies for critical operations, third parties and continuity. The [Financial Stability Board toolkit](https://www.fsb.org/2023/12/final-report-on-enhancing-third-party-risk-management-and-oversight-a-toolkit-for-financial-institutions-and-financial-authorities/) describes third-party risk management across the service lifecycle and the challenge of systemic dependencies. These sources motivate the exercise. They do not validate its assumptions or certify compliance.

## Selected Marketplace comparisons

| Product | Publicly described use | AFTER SHOCK emphasis |
|---|---|---|
| [LinkMap](https://marketplace.atlassian.com/apps/1216384/linkmap-dependency-graph-blockers-schedule-conflicts) | Jira dependency chains, blockers and scheduling conflicts | Paths from financial services through providers to common infrastructure, including standby dependencies |
| [Risk Register](https://marketplace.atlassian.com/apps/1213146/risk-register) | Identify, record and assess risks inside Jira | Follow one incident through residual exposure, USD assumptions, historical settlement review and recovery evidence |

This limited comparison uses listing descriptions, without product testing or claims of exclusivity. The prototype's differentiator is keeping these decisions on a single incident and separating service exposure, cost, transaction value and authorization. A useful pilot would measure time to identify the shared site, correct interpretation of excluded volume and unjustified recovery decisions against a documented baseline. No adoption, savings or effectiveness figures are available.
