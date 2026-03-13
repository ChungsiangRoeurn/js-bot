import { registerStart } from "./bot/commands/start.js";
import { registerMessageHandler } from "./bot/handlers/message.js";

registerStart();
registerMessageHandler();
