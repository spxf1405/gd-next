import {
  ArrowRight,
  Check,
  CheckIcon,
  Copy,
  DollarSign,
  Globe,
  Info,
  Layers,
  LayoutDashboard,
  Save,
  Settings,
  Shield,
  ShieldCheck,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { Checkbox, Dialog, Tabs } from "radix-ui";
import { SettingBrackets } from "./brackets";
import RoundSelect from "./round-select";
import { FeeTable } from "./fee-table";

export const Setting = () => {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button className="inline-flex !bg-[#151829] items-center gap-2 border border-blue-500/20 rounded-lg px-3 py-2 text-white text-sm hover:border-blue-500/50 transition-all group cursor-pointer">
          <Settings className="w-4 h-4 text-blue-400 group-hover:rotate-90 transition-transform duration-300" />
          Cài đặt giải đấu
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-500" />

        <Dialog.Content className="fixed left-1/2 top-1/2 z-[101] w-[95vw] max-w-[75%] h-[85vh] -translate-x-1/2 -translate-y-1/2 bg-[#0B1224] border border-blue-900/30 rounded-2xl shadow-2xl flex flex-col focus:outline-none overflow-hidden animate-in zoom-in-95 duration-300">
          {/* Header Area */}
          <div className="shrink-0 p-5 border-b border-blue-900/20 bg-[#0d152b] flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-blue-600/10 rounded-xl border border-blue-500/30">
                <Trophy className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <Dialog.Title className="text-lg font-black text-white uppercase tracking-tight">
                  Tournament Settings
                </Dialog.Title>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Info className="w-3 h-3 text-blue-500" />
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                    Cài đặt thông tin trận đấu
                  </span>
                </div>
              </div>
            </div>
            <Dialog.Close
              className="p-1 rounded-lg hover:bg-white/5 text-slate-500 hover:text-white transition-all"
              asChild
            >
              <X className="w-6 h-6 text-white stroke-[4] hover:cursor-pointer" />
            </Dialog.Close>
          </div>

          {/* Main Content với Vertical Tabs */}
          <Tabs.Root
            defaultValue="general"
            className="flex flex-1 min-h-0 dark"
          >
            {/* Tab List bên trái */}
            <Tabs.List className="w-[260px] border-r border-blue-900/10 bg-[#080e1d]/50 p-2 flex flex-col gap-1 shrink-0">
              <p className="px-3 py-2 text-[8px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1 opacity-50">
                Hệ thống
              </p>

              {[
                {
                  id: "general",
                  label: "Thông tin chung",
                  icon: LayoutDashboard,
                },
                { id: "bracket", label: "Nhánh đấu và thể thức", icon: Layers },
                { id: "payment", label: "Lệ phí giải", icon: DollarSign },
                { id: "privacy", label: "Quyền hiển thị", icon: Shield },
                { id: "users", label: "Danh sách cơ thủ", icon: Users },
              ].map((tab) => (
                <Tabs.Trigger
                  key={tab.id}
                  value={tab.id}
                  className="
                    relative flex items-center gap-2.5 px-4 py-2.5 rounded-lg
                    text-sm transition-all duration-200 outline-none group
                    
                    text-slate-400 bg-blue-500/[0.03] border border-blue-500/10
                    hover:bg-blue-500/10 hover:text-blue-300
                    
                    data-[state=active]:bg-blue-600 
                    data-[state=active]:text-white 
                    data-[state=active]:border-blue-400 
                    data-[state=active]:shadow-[0_0_20px_rgba(37,99,235,0.4)]
                    data-[state=active]:scale-[1.02]
                  "
                  asChild
                >
                  {/* Vạch sáng cạnh trái khi Active */}
                  <div
                    className="
                      rounded-full bg-blue-500 
                      transition-all duration-300
                      group-data-[state=active]:h-4 group-data-[state=active]:shadow-[0_0_8px_rgba(59,130,246,0.8)]
                    "
                  >
                    <tab.icon className="w-3.5 h-3.5 transition-colors group-data-[state=active]:text-blue-400" />
                    <span className="truncate">{tab.label}</span>
                  </div>
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            {/* Content Area bên phải */}
            <div className="flex-1 overflow-y-auto custom-scrollbar bg-[#0B1224]/30">
              {/* Content: Thông tin chung */}
              <Tabs.Content
                value="general"
                className="p-10 space-y-8 animate-in fade-in slide-in-from-right-2 outline-none"
              >
                <div className="space-y-6">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-600 rounded-full" /> Thông
                    tin cơ bản
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                        Tên giải đấu
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 bg-[#151829] border border-slate-800 rounded-lg text-sm text-white focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-700"
                        placeholder="Nhập tên giải..."
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                          Ngày khởi tranh
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-3 bg-[#151829] border border-slate-800 rounded-lg text-sm text-white [color-scheme:dark]"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                          Địa điểm
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-[#151829] border border-slate-800 rounded-lg text-sm text-white placeholder:text-slate-700"
                          placeholder="Vd: Hà Nội..."
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                        Link giải đấu
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-[#151829] border border-slate-800 rounded-lg text-sm text-white focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-700"
                          placeholder="Nhập tên giải..."
                          value="https://google.com"
                        />
                        <button className="inline-flex !bg-[#151829] items-center gap-2 border border-accent-blue/20 rounded-lg px-3 py-2 text-white !text-sm">
                          <Copy className="h-4 w-4" /> Copy
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Tabs.Content>

              {/* Content: Nhánh đấu */}
              <Tabs.Content
                value="bracket"
                className="p-8 space-y-6 animate-in fade-in slide-in-from-right-2 outline-none h-full flex flex-col"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-600 rounded-full" /> Thể
                    thức
                  </h3>
                </div>
                <div className="bg-[#070b16] border border-blue-900/20 rounded-xl overflow-x-auto thin-scroll relative py-2 px-4 text-white">
                  Nhánh thắng nhánh thua - <RoundSelect /> loại trực tiếp
                </div>
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-600 rounded-full" /> Cấu
                    trúc nhánh đấu
                  </h3>
                  <span className="text-[9px] font-black text-blue-400 bg-blue-600/10 px-2 py-1 rounded border border-blue-500/20 uppercase">
                    Double Elim - 8 Teams
                  </span>
                </div>
                <div className="flex-1 bg-[#070b16] border border-blue-900/20 rounded-xl p-6 overflow-x-auto thin-scroll relative">
                  <SettingBrackets />
                </div>
              </Tabs.Content>

              {/* Tab 3: Payment */}
              <Tabs.Content
                value="payment"
                className="p-10 animate-in fade-in slide-in-from-right-2 outline-none"
              >
                <div className="space-y-6">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-600 rounded-full" /> Tài
                    chính & Lệ phí
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest">
                        Mức phí tham gia (VNĐ)
                      </label>
                      <input
                        type="number"
                        className="w-full px-4 py-3 bg-[#151829] border border-slate-800 rounded-lg text-sm text-white outline-none focus:border-blue-500/50"
                        placeholder="500,000"
                      />
                    </div>
                    <div className="grid gap-3">
                      {[
                        {
                          id: "p1",
                          label: "Quản lý lệ phí tự động",
                          desc: "Khi chọn tính năng này, GDVN sẽ kiểm soát lệ phí giúp cho bạn thông qua MoMo . ",
                        },
                        {
                          id: "p2",
                          label: "Ưu tiên đóng phí trước",
                          desc: "Ưu tiên suất thi đấu cho cơ thủ hoàn thành phí sớm.",
                        },
                      ].map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 p-4 bg-slate-900/40 border border-slate-800 rounded-xl hover:border-blue-500/20 transition-all"
                        >
                          <Checkbox.Root
                            className="flex size-[20px] appearance-none items-center justify-center rounded bg-white shadow-[0_2px_10px] shadow-blackA4 outline-none hover:bg-violet3 focus:shadow-[0_0_0_2px_black]"
                            defaultChecked
                            asChild
                            id={item.id}
                          >
                            <Checkbox.Indicator className="text-violet11">
                              <CheckIcon className="w-4 h-4 stroke-[3] text-blue-600" />
                            </Checkbox.Indicator>
                          </Checkbox.Root>
                          <label htmlFor={item.id} className="cursor-pointer">
                            <p className="text-[11px] font-black text-white uppercase tracking-tight">
                              {item.label}
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1 font-medium">
                              {item.desc}
                            </p>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Tabs.Content>

              {/* Tab 4: Privacy */}
              <Tabs.Content
                value="privacy"
                className="p-10 animate-in fade-in slide-in-from-right-2 outline-none"
              >
                <div className="space-y-6">
                  <h3 className="text-xs font-black text-blue-500 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1 h-3 bg-blue-600 rounded-full" /> Quyền
                    hiển thị
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        id: "v1",
                        label: "Riêng tư (Private)",
                        desc: "Chỉ admin có quyền xem và quản lý.",
                        icon: ShieldCheck,
                      },
                      {
                        id: "v2",
                        label: "Nội bộ (Internal)",
                        desc: "Ban tổ chức và cơ thủ tham gia mới có quyền xem nhánh.",
                        icon: Users,
                      },
                      {
                        id: "v3",
                        label: "Công khai (Public)",
                        desc: "Hiển thị công khai với tất cả mọi người.",
                        icon: Globe,
                      },
                    ].map((item) => (
                      <div key={item.id} className="relative group">
                        <input
                          type="radio"
                          name="vis-v"
                          id={item.id}
                          className="peer hidden"
                          defaultChecked={item.id === "v3"}
                        />
                        <label
                          htmlFor={item.id}
                          className="flex items-center gap-5 p-4 rounded-xl border border-slate-800 bg-[#151829] cursor-pointer peer-checked:border-blue-600/50 peer-checked:bg-blue-600/5 transition-all"
                        >
                          <item.icon className="w-5 h-5 text-slate-500 peer-checked:text-blue-500" />
                          <div>
                            <p className="text-[11px] font-black text-white uppercase tracking-tight">
                              {item.label}
                            </p>
                            <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                              {item.desc}
                            </p>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </Tabs.Content>
              <Tabs.Content
                value="users"
                className="p-10 animate-in fade-in slide-in-from-right-2 outline-none"
              >
                <FeeTable />
              </Tabs.Content>
            </div>
          </Tabs.Root>

          {/* Footer */}
          <div className="shrink-0 p-4 bg-[#0a0a0d] border-t border-blue-900/20 flex justify-end items-center gap-4 px-8">
            <Dialog.Close
              className="px-6 py-2 text-[10px] font-black uppercase text-slate-500 hover:text-white transition-all tracking-widest"
              asChild
            >
              Hủy
            </Dialog.Close>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 !bg-blue-600 hover:bg-blue-500 text-white !text-sm font-black rounded-lg shadow-lg shadow-blue-900/40 transition-all"
            >
              <Save className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              <span>Lưu thay đổi</span>
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
