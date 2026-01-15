<script setup lang="tsx">
import { Icon } from "@iconify/vue";
import {
  AllCommunityModule,
  ModuleRegistry,
  themeQuartz,
  type ColDef,
  type DomLayoutType,
  type GridReadyEvent,
  type ICellRendererParams,
} from "ag-grid-community";
import { AgGridVue } from "ag-grid-vue3";
import { ref } from "vue";
import CreateTournamentButton from "~/components/features/tournaments/create-tournament-button.vue";

ModuleRegistry.registerModules([AllCommunityModule]);

interface Car {
  make: string;
  model: string;
  price: number;
}

const rowData = ref([
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
  {
    make: "Toyota",
    model: "Celica",
    price: 35000,
  },
  { make: "Ford", model: "Mondeo", price: 32000 },
  { make: "Porsche", model: "Boxster", price: 72000 },
]);

const ActionCell = defineComponent({
  props: {
    params: {
      type: Object as PropType<ICellRendererParams<Car>>,
      required: true,
    },
  },
  setup(props) {
    const data = props.params.data;
    if (!data) return null;

    const edit = () => alert(`Edit ${data.make}`);
    const remove = () => alert(`Delete ${data.make}`);
    return { edit, remove };
  },
  render() {
    return (
      <div class="flex py-2 justify-between">
        <button class="px-2 bg-blue-500 text-white rounded" onClick={this.edit}>
          Edit
        </button>
        <button
          class="px-2 bg-red-500 text-white rounded"
          onClick={this.remove}
        >
          Delete
        </button>
      </div>
    );
  },
});

const columnDefs = ref<ColDef<Car>[]>([
  { field: "make", flex: 1 },
  { field: "model", flex: 1 },
  { field: "price", flex: 1, resizable: false },
  {
    colId: "actions",
    headerName: "Actions",
    cellRenderer: ActionCell,
    resizable: false,
    suppressMovable: true,
    autoHeight: true,
    lockPosition: "right",
  },
]);

const myTheme = themeQuartz.withParams({
  headerBackgroundColor: "transparent",
});

definePageMeta({
  title: "Elite Gamer - Tournament",
  ssr: false,
  layout: false,
});

const domLayout = ref<DomLayoutType>("autoHeight");

const onGridReady = (params: GridReadyEvent<Car>) => {
  params.api.autoSizeColumns(["actions"]);
  if (rowData.value.length > 30) {
    domLayout.value = "normal";
  }
};

const handleLogin = async () => {
  const id = await userClient.getUserByID({ id: 1 });
  console.log("id", id);
};
</script>

<template>
  <NuxtLayout name="admin">
    <!-- <button
      v-on:click=""
      class="inline-flex !bg-[#151829] items-center gap-2 border border-accent-blue/20 rounded-lg px-3 py-2 text-white !text-sm my-2 hover:cursor-pointer"
    >
      <Icon icon="lucide:users" class="h-4 w-4" /> Tạo giải đấu mới
    </button> -->
    <CreateTournamentButton />
    <AgGridVue
      class="w-full h-full"
      :rowData="rowData"
      :columnDefs="columnDefs"
      :theme="myTheme"
      :col-resize-default="'shift'"
      :dom-layout="domLayout"
      @grid-ready="onGridReady"
    />
  </NuxtLayout>
</template>
