<script setup lang="ts">
import { useUserStore } from "@/stores/use-user-store";
import { storeToRefs } from "pinia";
import { onMounted, ref } from 'vue';

const headers = [
  { title: "ID", key: "ID" },
  { title: "Username", key: "Username" },
  { title: "Email", key: "Email",},
  { title: "Role", key: "RoleID" },
  { title: "Action", key: "CreatedAt" },
];

const limit = ref(50)
const page = ref(1)
const totalRows = ref(0)
const userStore = useUserStore();

const updateOptions = (options: any) => {
  page.value = options.page;
  limit.value = options.itemsPerPage;
};

const { getUserParam, dataUsers, errorGetUsers } = storeToRefs(userStore)

const loadData = (async () => {  
  getUserParam.value.pageSize = limit.value
  getUserParam.value.page = page.value

  await userStore.userGers()

  totalRows.value = dataUsers.value.totalRows
})

onMounted(async () => {
  await loadData();
})
</script>

<template>
  <div>
    <VCard
      class="mb-6"
      title="Users Management"
    >
      <VCardtext>
        <BaseTable :headers="headers" :items="dataUsers.users" :total-items="totalRows"
      :items-per-page="limit" :page="page" @update:options="updateOptions">
      <template #item.Username="{ item }">
        <div class="text-h6">
          {{ item.Username }}
        </div>
      </template>

      <template #item.CreatedAt="{ item }">
        <IconBtn size="small" >
          <VTooltip activator="parent" location="top"> Edit User </VTooltip>
          <VIcon icon="ri-pencil-line" />
        </IconBtn>
      </template>
    </BaseTable>
      </VCardtext>
    </VCard>
  </div>
</template>
