// In-memory store for admin overrides.
// Note: As there is no database in this architecture, this will reset on serverless cold starts.
class AdminService {
  private overrides: Record<string, any> = {};

  getOverrides() {
    return this.overrides;
  }

  updateOverride(toolId: string, changes: any) {
    this.overrides[toolId] = {
      ...this.overrides[toolId],
      ...changes
    };
  }
}

export const adminService = new AdminService();
