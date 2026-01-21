<script setup>
import { ref } from "vue";
import {
  DialogRoot,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "radix-vue";
// Giả định bro đã install @iconify/vue hoặc đã có component Icon global
import { Icon } from "@iconify/vue";
import { useClipboard } from "@vueuse/core";

const open = ref(false);

const form = ref({ 
  name: "",
  type: "knockout",
  players: 16,
  startDate: "",
});

const handleSubmit = () => {
  console.log("Tạo giải đấu:", form.value);
  open.value = false;
};

const { copy, copied, isSupported } = useClipboard();
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger
      class="inline-flex !bg-[#151829] items-center gap-2 border border-blue-500/20 rounded-lg px-3 py-2 text-white !text-sm my-2 transition-all duration-300 ease-out hover:border-blue-500/50 hover:bg-[#1c213a] hover:scale-[1.02] hover:shadow-[0_0_15px_rgba(59,130,246,0.2)] active:scale-[0.98] group cursor-pointer"
    >
      <Icon
        icon="lucide:plus-circle"
        class="w-4 h-4 text-blue-400 group-hover:rotate-90 transition-transform duration-300"
      />
      <span>Tạo giải đấu mới</span>
    </DialogTrigger>

    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm animate-fade-in"
      />

      <DialogContent
        class="fixed left-[50%] top-[50%] z-[101] w-[95%] max-w-lg translate-x-[-50%] translate-y-[-50%] bg-[#0B1224] border border-blue-900/30 rounded-2xl shadow-2xl outline-none overflow-hidden animate-zoom-in"
      >
        <div
          class="p-4 border-b border-blue-900/20 bg-gradient-to-r from-blue-900/10 to-transparent flex justify-between items-center"
        >
          <div class="flex items-center gap-3">
            <div
              class="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20"
            >
              <Icon icon="lucide:trophy" class="w-5 h-5 text-blue-400" />
            </div>
            <div class="flex flex-col gap-0.5">
              <div class="flex items-center gap-2">
                <DialogTitle
                  class="text-base font-black text-white uppercase tracking-tight"
                >
                  Thiết lập giải đấu
                </DialogTitle>
              </div>

              <DialogDescription
                class="text-[9px] text-slate-500 uppercase tracking-[0.2em] font-bold"
              >
                Tournament Management System
              </DialogDescription>
            </div>
          </div>
          <DialogClose
            class="p-1 hover:bg-white/5 rounded-md text-slate-500 hover:text-white transition-all"
          >
            <Icon icon="lucide:x" class="w-5 h-5" />
          </DialogClose>
        </div>

        <form @submit.prevent="handleSubmit" class="p-4 space-y-4">
          <div class="space-y-1.5">
            <label
              class="text-[9px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-1.5"
            >
              <Icon icon="lucide:target" class="w-3 h-3" /> Tên giải đấu
            </label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Vd: World Cup Hanoi 2026..."
              class="w-full bg-[#151829] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 transition-all placeholder:text-slate-700"
              required
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label
                class="text-[9px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-1.5"
              >
                <Icon icon="lucide:rocket" class="w-3 h-3" /> Thể thức
              </label>
              <div class="relative">
                <select
                  v-model="form.type"
                  class="w-full bg-[#151829] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 appearance-none cursor-pointer"
                >
                  <option value="knockout">Knockout</option>
                  <option value="roundrobin">Vòng tròn</option>
                  <option value="double">Nhánh thắng/thua</option>
                </select>
                <Icon
                  icon="lucide:chevron-down"
                  class="absolute right-3 top-2.5 w-4 h-4 text-slate-500 pointer-events-none"
                />
              </div>
            </div>

            <div class="space-y-1.5">
              <label
                class="text-[9px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-1.5"
              >
                <Icon icon="lucide:users" class="w-3 h-3" /> Số lượng
              </label>
              <input
                v-model="form.players"
                type="number"
                class="w-full bg-[#151829] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label
              class="text-[9px] font-black text-blue-500 uppercase tracking-widest flex items-center gap-1.5"
            >
              <Icon icon="lucide:calendar" class="w-3 h-3" /> Ngày khởi tranh
            </label>
            <input
              v-model="form.startDate"
              type="date"
              class="w-full bg-[#151829] border border-slate-800 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-blue-500/50 [color-scheme:dark]"
              required
            />
          </div>

          <div class="flex items-center gap-1.5 px-1 opacity-70">
            <Icon icon="lucide:info" class="w-3 h-3 text-blue-400" />
            <span class="text-[9px] text-slate-500 italic font-medium">
              Tất cả thông tin trên đều có thể thay đổi sau khi giải đấu được
              tạo.
            </span>
          </div>

          <div class="pt-2 flex gap-3">
            <DialogClose as-child>
              <button
                type="button"
                class="flex-1 px-4 py-2 rounded-lg border border-slate-800 text-slate-500 text-[10px] font-black hover:bg-white/5 transition-all uppercase"
              >
                Hủy
              </button>
            </DialogClose>
            <button
              type="submit"
              class="flex-[2] px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black rounded-lg shadow-lg shadow-blue-900/40 transition-all uppercase tracking-widest"
            >
              Xác nhận tạo giải
            </button>
          </div>
        </form>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<!-- uôn -->
