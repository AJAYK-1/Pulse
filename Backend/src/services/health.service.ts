export class HealthService {
  private message = "The App is running...";

  getHealthStatus = () => {
    return {
      success: true,
      message: this.message,
      timestamp: new Date().toLocaleString(),
    };
  };
}
