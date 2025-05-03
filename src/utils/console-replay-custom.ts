import { EventType, IncrementalSource, Replayer } from 'rrweb'; // Adjust this import according to your setup

const PLUGIN_NAME = 'rrweb/console@1';

interface LogData {
  level: string;
  payload: string[];
}

interface AlertConfig {
  level: string[];
}

class AlertReplayPlugin {
  private config: AlertConfig;

  constructor(config?: Partial<AlertConfig>) {
    this.config = {
      level: ['log', 'warn', 'error'], // Default log levels
      ...config,
    };
  }

  showAlert(data: LogData): void {
    const message = data.payload.map(s => JSON.parse(s)).join(' ');
    window.alert(`[${data.level.toUpperCase()}]: ${message}`);
  }
}

const getReplayAlertPlugin = (options?: Partial<AlertConfig>) => {
  const alertInstance = new AlertReplayPlugin(options);

  return {
    handler: (event: any, _isSync: boolean, context: { replayer: Replayer }) => {
      let logData: LogData | null = null;

      if (event.type === EventType.IncrementalSnapshot && event.data.source === IncrementalSource.Log) {

        logData = event.data;
      } else if (event.type === EventType.Plugin && event.data.plugin === PLUGIN_NAME) {
        logData = event.data.payload;
      }

      // try {
      //   console.log("logData", logData);
      // } catch (error) {
      //   if (context.replayer.config.showWarning) {
      //     console.warn('Alert plugin error:', error);
      //   }
      // }
    },
  };
};

export { getReplayAlertPlugin };
