import { SheetsService } from "../services/sheets.service.js";
import { LinkedinService } from "../services/linkedin.service.js";
import { OpenRouterService } from "../services/openrouter.service.js";
import { logger } from "../utils/logger.js";

export class OutreachWorkflow {

async run(): Promise<void> {


const sheets =
  new SheetsService();

const linkedin =
  new LinkedinService();

const openrouter =
  new OpenRouterService();

await linkedin.initialize();

const profiles =
  await sheets.getPendingProfiles();

logger.info(
  `Found ${profiles.length} profiles`
);

for (const row of profiles) {

  try {

    logger.info(
      `Processing ${row.linkedinUrl}`
    );

    const profile =
      await linkedin.scrapeProfile(
        row.linkedinUrl
      );

    const note =
      await openrouter.generateNote(
        profile
      );

    await sheets.updateProcessedProfile(
      row.rowNumber,
      profile.name,
      profile.headline,
      profile.location,
      note
    );

   logger.info(
  `Completed ${
    profile.name ||
    row.linkedinUrl
  }`
);

  } 
  
 catch (error) {

  logger.error(
    `Failed ${row.linkedinUrl}`
  );

  console.error(error);
}
}

await linkedin.close();


}
}
