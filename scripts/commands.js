import { world, system } from "@minecraft/server";
import { CONFIG } from "./config.js";

export function registerCommands() {
    world.beforeEvents.chatSend.subscribe((event) => {
        const message = event.message;
        const player = event.sender;

        // Kiểm tra nếu tin nhắn bắt đầu bằng dấu tiền tố (!)
        if (message.startsWith(CONFIG.prefix)) {
            event.cancel = true; // Ẩn lệnh khỏi khung chat chung
            const command = message.slice(CONFIG.prefix.length).trim().toLowerCase();

            // Lệnh !heal: Hồi máu
            if (command === "heal") {
                system.run(() => {
                    const health = player.getComponent("minecraft:health");
                    health.resetToMaxValue();
                    player.sendMessage("§eBạn đã được hồi đầy máu!");
                });
            }
        }
    });
}
