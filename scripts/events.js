import { world, ItemStack } from "@minecraft/server";
import { CONFIG } from "./config.js";

export function registerEvents() {
    world.afterEvents.playerSpawn.subscribe((event) => {
        const player = event.player;
        
        // Chỉ chạy khi người chơi mới vào server/thế giới lần đầu
        if (event.initialSpawn) {
            player.sendMessage(CONFIG.welcomeMessage);
            
            // Tặng đồ tân thủ
            const inventory = player.getComponent("minecraft:inventory").container;
            for (const item of CONFIG.starterItems) {
                inventory.addItem(new ItemStack(item.id, item.amount));
            }
        }
    });
}
