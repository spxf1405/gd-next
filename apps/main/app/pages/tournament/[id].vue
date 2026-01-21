<script setup lang="ts">
definePageMeta({
  title: "Chi tiết giải đấu - Tournament",
  ssr: false,
});

import StatRow from "~/components/features/tournaments/startrow.vue";
import { Icon } from "@iconify/vue";
import { ref } from "vue";

// State tab hiện tại
const currentTab = ref("overview");
</script>

<template>
  <div
    class="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-blue-600/30"
  >
    <header class="bg-[#0B1224] border-b border-blue-900/20 pt-12 pb-8">
      <div class="max-w-7xl mx-auto px-8">
        <div
          class="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8"
        >
          <div class="flex items-start gap-6">
            <div class="relative group">
              <div
                class="absolute inset-0 bg-blue-600/20 blur-2xl group-hover:bg-blue-600/40 transition-all"
              />
              <div
                class="relative p-5 bg-[#0d152b] border border-blue-500/30 rounded-2xl"
              >
                <Icon icon="lucide:trophy" class="w-12 h-12 text-blue-400" />
              </div>
            </div>

            <div class="space-y-3">
              <div class="flex items-center gap-2">
                <span
                  class="px-2 py-0.5 bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[9px] font-black uppercase tracking-[0.2em] rounded"
                  >Professional</span
                >
                <div
                  class="flex items-center gap-1.5 text-green-500 text-[9px] font-black uppercase tracking-widest ml-2"
                >
                  <span
                    class="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"
                  />
                  Đang diễn ra
                </div>
              </div>
              <h1
                class="text-4xl font-black text-white uppercase tracking-tighter leading-none"
              >
                Hanoi Championship 2026
              </h1>
              <div
                class="flex items-center gap-5 text-slate-400 text-[10px] font-bold uppercase tracking-widest"
              >
                <div
                  class="flex items-center gap-2 hover:text-blue-400 transition-colors cursor-pointer"
                >
                  <Icon
                    icon="lucide:map-pin"
                    class="w-3.5 h-3.5 text-blue-500"
                  />
                  Hanoi, VN
                </div>
                <div class="flex items-center gap-2">
                  <Icon icon="lucide:users" class="w-3.5 h-3.5 text-blue-500" />
                  64 Players
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3 w-full lg:w-auto">
            <button
              class="flex-1 lg:flex-none px-6 py-3 bg-[#151829] border border-slate-800 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:border-blue-500/50 transition-all group"
            >
              <Icon
                icon="lucide:share-2"
                class="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors"
              />
            </button>
            <button
              class="flex-1 lg:flex-none px-10 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(37,99,235,0.3)] hover:bg-blue-500 transition-all flex items-center gap-3"
            >
              <span>Tham gia ngay</span>
              <Icon icon="lucide:arrow-right" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-8 py-10">
      <TabsRoot v-model="currentTab" class="flex flex-col gap-10">
        <TabsList class="flex items-center gap-4 border-b border-white/5">
          <TabsTrigger
            v-for="tab in [
              {
                id: 'overview',
                label: 'Tổng quan',
                icon: 'lucide:layout-dashboard',
              },
              { id: 'bracket', label: 'Nhánh đấu', icon: 'lucide:layers' },
              { id: 'results', label: 'Kết quả', icon: 'lucide:swords' },
              { id: 'admin', label: 'Quản trị', icon: 'lucide:settings' },
            ]"
            :key="tab.id"
            :value="tab.id"
            class="flex items-center gap-2.5 px-2 py-4 text-[10px] font-black uppercase tracking-[0.2em] transition-all outline-none border-b-2 border-transparent text-slate-500 data-[state=active]:text-blue-400 data-[state=active]:border-blue-500"
          >
            <Icon :icon="tab.icon" class="w-4 h-4" />
            {{ tab.label }}
          </TabsTrigger>
        </TabsList>

        <div class="grid grid-cols-12 gap-10">
          <div class="col-span-12 lg:col-span-8 space-y-8">
            <TabsContent
              value="overview"
              class="space-y-8 animate-in fade-in duration-500 outline-none"
            >
              <div
                class="p-8 bg-[#0B1224] border border-blue-900/20 rounded-[2rem] space-y-6"
              >
                <div class="flex items-center gap-3">
                  <div class="w-1 h-4 bg-blue-600 rounded-full" />
                  <h3
                    class="text-xs font-black text-white uppercase tracking-widest"
                  >
                    Chi tiết giải đấu
                  </h3>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                  <StatRow
                    icon="lucide:target"
                    label="Thể thức"
                    value="Double Elimination"
                    iconClass="text-blue-400"
                  />
                  <StatRow
                    icon="lucide:users"
                    label="Quy mô"
                    value="64 Cơ thủ"
                    iconClass="text-purple-400"
                  />
                  <StatRow
                    icon="lucide:calendar"
                    label="Khởi tranh"
                    value="20.01.2026"
                    iconClass="text-orange-400"
                  />
                  <StatRow
                    icon="lucide:dollar-sign"
                    label="Lệ phí"
                    value="500,000 VND"
                    iconClass="text-emerald-400"
                  />
                  <StatRow
                    icon="lucide:shield-check"
                    label="Trình độ"
                    value="Hạng C, D"
                    iconClass="text-red-400"
                  />
                  <StatRow
                    icon="lucide:info"
                    label="Bàn thi đấu"
                    value="Aileex King 2024"
                    iconClass="text-blue-500"
                  />
                </div>
              </div>

              <div
                class="p-8 bg-[#0B1224] border border-blue-900/20 rounded-[2rem] h-[300px] flex flex-col items-center justify-center border-dashed"
              >
                <Icon
                  icon="lucide:layers"
                  class="w-12 h-12 text-slate-800 mb-4"
                />
                <p
                  class="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]"
                >
                  Cấu trúc nhánh đấu đang được khởi tạo
                </p>
              </div>
            </TabsContent>

            <TabsContent
              value="bracket"
              class="min-h-[500px] bg-[#070b16] rounded-[2rem] border border-blue-900/20 p-10 outline-none"
            >
            </TabsContent>
          </div>

          <aside class="col-span-12 lg:col-span-4 space-y-8">
            <div
              class="p-8 bg-gradient-to-br from-blue-600 to-blue-900 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/40 relative overflow-hidden group"
            >
              <Icon
                icon="lucide:banknote"
                class="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 -rotate-12 transition-transform duration-700 group-hover:scale-110"
              />

              <div class="relative z-10 space-y-6">
                <div>
                  <p
                    class="text-[10px] font-black uppercase tracking-[0.3em] opacity-70 mb-2"
                  >
                    Total Prize
                  </p>
                  <h2 class="text-4xl font-black tracking-tighter leading-none">
                    50.000.000 <span class="text-xs">VND</span>
                  </h2>
                </div>

                <div class="space-y-3">
                  <div
                    v-for="(p, i) in ['25.000.000', '15.000.000', '5.000.000']"
                    :key="i"
                    class="flex justify-between items-center p-4 bg-black/20 rounded-2xl border border-white/5 backdrop-blur-md"
                  >
                    <div class="flex items-center gap-3">
                      <span
                        :class="[
                          'w-2 h-2 rounded-full',
                          i === 0 ? 'bg-yellow-400' : 'bg-slate-400',
                        ]"
                      />
                      <span
                        class="text-[10px] font-black uppercase tracking-widest"
                        >Hạng {{ i + 1 }}</span
                      >
                    </div>
                    <span class="text-xs font-black">{{ p }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              class="p-8 bg-[#0B1224] border border-blue-900/20 rounded-[2rem] space-y-6"
            >
              <h3
                class="text-[10px] font-black text-slate-500 uppercase tracking-widest"
              >
                Ban tổ chức
              </h3>
              <div
                class="flex items-center gap-4 p-4 bg-white/[0.02] rounded-2xl border border-white/5"
              >
                <div
                  class="w-10 h-10 bg-blue-600/20 rounded-full border border-blue-500/20 flex items-center justify-center font-black text-blue-400 text-xs"
                >
                  BP
                </div>
                <div>
                  <p
                    class="text-[11px] font-black text-white uppercase tracking-tight"
                  >
                    Billiard Pro Center
                  </p>
                  <p
                    class="text-[9px] text-slate-500 font-bold uppercase tracking-widest"
                  >
                    Official Organizer
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </TabsRoot>
    </main>
  </div>
</template>

<style scoped>
/* No italic, focusing on sharp, bold typography */
.custom-scrollbar-h::-webkit-scrollbar {
  height: 2px;
}
.custom-scrollbar-h::-webkit-scrollbar-thumb {
  background: #1e293b;
  border-radius: 10px;
}
</style>




