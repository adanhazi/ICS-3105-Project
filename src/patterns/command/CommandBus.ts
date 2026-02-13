import { Command } from "./Command";

export class CommandBus {
  public async run<T>(cmd: Command<T>): Promise<T> {
    return cmd.execute();
  }
}
