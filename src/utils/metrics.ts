interface MetricSink {
  increment(name: string, tags?: Record<string, string>): void;
  observe(name: string, value: number, tags?: Record<string, string>): void;
}

class ConsoleSink implements MetricSink {
  increment(name: string, tags?: Record<string, string>): void {
    // eslint-disable-next-line no-console
    console.log(JSON.stringify({ metric: name, type: "counter", tags: tags || {} }));
  }
  observe(name: string, value: number, tags?: Record<string, string>): void {
    // eslint-disable-next-line no-console
    console.log(JSON.stringify({ metric: name, type: "histogram", value, tags: tags || {} }));
  }
}

// TODO: replace ConsoleSink with Prometheus/OpenTelemetry exporter for real deployments.
const sink: MetricSink = new ConsoleSink();

export const metrics = {
  increment: sink.increment.bind(sink),
  observe: sink.observe.bind(sink),
};



