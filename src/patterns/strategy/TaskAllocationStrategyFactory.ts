import { TaskAllocationStrategy } from "./TaskAllocationStrategy";
import { ManualAllocationStrategy } from "./ManualAllocationStrategy";
import { WorkloadBasedAllocationStrategy } from "./WorkloadBasedAllocationStrategy";

export type AllocationStrategyName = "MANUAL" | "WORKLOAD";

export class TaskAllocationStrategyFactory {
  public static create(
    name: AllocationStrategyName,
    deps: { getLoad: (userId: string) => number }
  ): TaskAllocationStrategy {
    switch (name) {
      case "MANUAL":
        return new ManualAllocationStrategy();
      case "WORKLOAD":
        return new WorkloadBasedAllocationStrategy(deps.getLoad);
      default: {
        const _exhaustive: never = name;
        return _exhaustive;
      }
    }
  }
}
