import { logger } from "./utils/logger.js";
import { OutreachWorkflow } from "./workflows/outreach.workflow.js";

async function main(): Promise<void> {

logger.info(
"LinkedIn Automation Started"
);

const workflow =
new OutreachWorkflow();

await workflow.run();

logger.info(
"LinkedIn Automation Finished"
);
}

main().catch(error => {

console.error(error);

process.exit(1);
});
