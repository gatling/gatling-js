import { logger } from "./log";
import { versions } from "./dependencies";
import { RunJavaProcessOptions, runJavaProcess } from "./java";

export interface RunSimulationOptions extends RunJavaProcessOptions {
  simulation: string;
  bundleFile: string;
  resourcesFolder: string;
  protoTargetFolder: string;
  resultsFolder: string;
  /**
   * The jars of the JVM dependencies of the project, from its JVM libraries folder and declared in package.json
   */
  jvmDependencies: string[];
  memory?: number;
  runParameters: Record<string, string>;
}

export interface RunRecorderOptions extends RunJavaProcessOptions {
  sourcesFolder: string;
  typescript: boolean;
  resourcesFolder: string;
}

export interface RunBrowserRecorderOptions extends RunJavaProcessOptions {
  sourcesFolder: string;
  resourcesFolder: string;
  typescript: boolean;
  url?: string;
  name?: string;
  /**
   * The browser recorder's other options, passed as is after the ones above
   */
  recorderArgs: string[];
}

export const runSimulation = async (options: RunSimulationOptions): Promise<void> => {
  logger.info(`Running a Gatling simulation with options:
 - simulation: ${options.simulation}
 - bundleFile: ${options.bundleFile}
 - resourcesFolder: ${options.resourcesFolder}
 - resultsFolder: ${options.resultsFolder}`);

  const additionalClasspathElements = {
    beforeBundle: [options.resourcesFolder, options.protoTargetFolder],
    afterBundle: options.jvmDependencies
  };
  const jitTuningArgs = ["-XX:JVMCINativeLibraryThreadFraction=0.8", "-Djdk.graal.MethodInlineBailoutLimit=500"];
  const memoryArgs = options.memory !== undefined ? [`-Xms${options.memory}M`, `-Xmx${options.memory}M`] : [];
  const javaArgs = [
    ...Object.entries(options.runParameters).map(([key, value]) => `-D${key}=${value}`),
    "--add-opens=java.base/java.lang=ALL-UNNAMED",
    "--enable-native-access=ALL-UNNAMED",
    "--sun-misc-unsafe-memory-access=allow",
    `-Dgatling.js.bundle.filePath=${options.bundleFile}`,
    `-Dgatling.js.simulation=${options.simulation}`,
    "-Dpolyglot.engine.WarnVirtualThreadSupport=false",
    ...jitTuningArgs,
    ...memoryArgs
  ];
  const simulationArgs = [
    "--results-folder",
    options.resultsFolder,
    "--simulation",
    "io.gatling.js.JsSimulation",
    "--launcher",
    "gatling-js-cli",
    "--build-tool-version",
    versions.gatling.jsAdapter
  ];

  return runJavaProcess(options, "io.gatling.app.Gatling", additionalClasspathElements, javaArgs, simulationArgs);
};

export const runRecorder = async (options: RunRecorderOptions): Promise<void> => {
  logger.info(`Running the Gatling Recorder with options:
 - sourcesFolder: ${options.sourcesFolder}
 - resourcesFolder: ${options.resourcesFolder}
 - typescript: ${options.typescript}`);

  const recorderArgs = [
    "--simulations-folder",
    options.sourcesFolder,
    "--resources-folder",
    options.resourcesFolder,
    "--format",
    options.typescript ? "typescript" : "javascript"
  ];

  return runJavaProcess(options, "io.gatling.recorder.GatlingRecorder", { beforeBundle: [] }, [], recorderArgs);
};

export const runBrowserRecorder = async (options: RunBrowserRecorderOptions): Promise<void> => {
  logger.info(`Running the Gatling Browser Recorder with options:
 - sourcesFolder: ${options.sourcesFolder}
 - resourcesFolder: ${options.resourcesFolder}
 - typescript: ${options.typescript}`);

  const recorderArgs = [
    "--project",
    process.cwd(),
    "--language",
    options.typescript ? "typescript" : "javascript",
    "--sources",
    options.sourcesFolder,
    "--resources",
    options.resourcesFolder,
    ...(options.url !== undefined ? ["--url", options.url] : []),
    ...(options.name !== undefined ? ["--name", options.name] : []),
    ...options.recorderArgs
  ];

  // Ctrl+C also reaches the recorder, which then stops the browser, saves the recording and generates the code: wait for it
  const waitForRecorder = (): void => {};
  process.on("SIGINT", waitForRecorder);
  try {
    // The resources folder first: the project's logback.xml applies
    await runJavaProcess(
      options,
      "io.gatling.browser.recorder.BrowserRecorder",
      { beforeBundle: [options.resourcesFolder] },
      [],
      recorderArgs
    );
  } finally {
    process.off("SIGINT", waitForRecorder);
  }
};
