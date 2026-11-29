import { registerEvents } from "./events.js";
import { registerCommands } from "./commands.js";

// Khởi chạy các module
registerEvents();
registerCommands();

console.warn("[Script] Da tai thanh cong tat ca cac file!");
