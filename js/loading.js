export function showSkeleton(count = 8) {
    plant_section.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const skeleton = document.createElement("article");
        skeleton.className = "card bg-white rounded-2xl overflow-hidden flex flex-col animate-pulse";
        skeleton.innerHTML = `
            <div class="h-48 bg-[#e6ebe8]"></div>
            <div class="p-5 flex-1 flex flex-col">
                <div class="flex items-start justify-between gap-2">
                    <div class="space-y-2 flex-1">
                        <div class="h-4 bg-[#e6ebe8] rounded w-3/4"></div>
                        <div class="h-3 bg-[#e6ebe8] rounded w-1/2"></div>
                    </div>
                    <div class="h-4 w-8 bg-[#e6ebe8] rounded"></div>
                </div>
                <div class="border-t border-(--line) my-4"></div>
                <div class="flex items-center justify-between">
                    <div class="h-3 bg-[#e6ebe8] rounded w-1/3"></div>
                    <div class="h-4 bg-[#e6ebe8] rounded w-1/4"></div>
                </div>
                <div class="flex items-center justify-between mt-4 pt-1">
                    <div class="h-3 bg-[#e6ebe8] rounded w-1/4"></div>
                    <div class="flex items-center gap-2.5">
                        <div class="w-5 h-5 bg-[#e6ebe8] rounded"></div>
                        <div class="w-5 h-5 bg-[#e6ebe8] rounded"></div>
                    </div>
                </div>
            </div>
        `;
        plant_section.append(skeleton);
    }
}
