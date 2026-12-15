import { Command, Option } from "commander";

import {
  gatlingHomeOption,
  gatlingHomeOptionValueWithDefaults,
  resourcesFolderOption,
  resourcesFolderOptionValue,
  sourcesFolderOption,
  sourcesFolderOptionValue,
  typescriptOption,
  typescriptOptionValueWithDefaults
} from "./options";
import { findSimulations } from "../simulations";
import { resolveBundle } from "../dependencies";
import { logger } from "../log";
import { runBrowserRecorder } from "../run";

const urlOption = new Option("--url <value>", "The URL the recording starts from");
const nameOption = new Option("--name <value>", "The name of the recording and of the generated simulation");

export default (program: Command): void => {
  program
    .command("browser-recorder")
    .description("Run the Gatling browser recorder: record a flow in a browser and generate a browser simulation")
    .addOption(gatlingHomeOption)
    .addOption(sourcesFolderOption)
    .addOption(typescriptOption)
    .addOption(resourcesFolderOption)
    .addOption(urlOption)
    .addOption(nameOption)
    .argument("[recorderArgs...]", "Other browser recorder options, after --, e.g. -- --from 3")
    .action(async (recorderArgs: string[], options) => {
      const gatlingHome: string = gatlingHomeOptionValueWithDefaults(options);
      const sourcesFolder: string = sourcesFolderOptionValue(options);
      const resourcesFolder: string = resourcesFolderOptionValue(options);

      const simulations = await findSimulations(sourcesFolder);
      const typescript = typescriptOptionValueWithDefaults(options, simulations);

      const { graalvmHome, jvmClasspath } = await resolveBundle({ gatlingHome });
      logger.debug(`graalvmHome=${graalvmHome}`);
      logger.debug(`jvmClasspath=${jvmClasspath}`);

      await runBrowserRecorder({
        graalvmHome,
        jvmClasspath,
        sourcesFolder,
        resourcesFolder,
        typescript,
        url: options.url,
        name: options.name,
        recorderArgs
      });
    });
};
