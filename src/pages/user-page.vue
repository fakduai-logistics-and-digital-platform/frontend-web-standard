<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onMounted, ref } from 'vue'
import { useUserStore } from '@/stores/use-user-store'
import { useSEO } from '@/composables/useSEO'

// Configure SEO for this page
useSEO({
  title: 'Users Management',
  description: 'Manage user accounts, roles, and permissions in your admin dashboard',
  keywords: ['users', 'management', 'admin', 'accounts', 'roles'],
  noIndex: true, // Admin page - don't index in search engines
})

const headers = [
  { title: 'ID', key: 'ID' },
  { title: 'Username', key: 'Username' },
  { title: 'Email', key: 'Email' },
  { title: 'Role', key: 'RoleID' },
  { title: 'Action', key: 'CreatedAt' },
]

const limit = ref(50)
const page = ref(1)
const totalRows = ref(0)
const userStore = useUserStore()
const isProcessing = ref(false)

function updateOptions(options: any) {
  page.value = options.page
  limit.value = options.itemsPerPage
}

const { getUserParam, dataUsers } = storeToRefs(userStore)

async function loadData() {
  isProcessing.value = true
  getUserParam.value.pageSize = limit.value
  getUserParam.value.page = page.value

  await userStore.userGers()

  totalRows.value = dataUsers.value?.totalRows ?? 0
  isProcessing.value = false
}

onMounted(async () => {
  await loadData()
})
</script>

<template>
  <div>
    <VCard
      class="mb-6"
      title="Users Management"
    >
      <VCardtext>
        <BaseTable
          :headers="headers" :items="dataUsers?.users ?? []" :total-items="totalRows"
          :items-per-page="limit" :page="page" :is-loading="isProcessing" @update:options="updateOptions"
        >
          <!-- eslint-disable-next-line vue/valid-v-slot -->
          <template #item.Username="{ item }">
            <div class="text-h6">
              {{ item.Username }}
            </div>
          </template>

          <!-- eslint-disable-next-line vue/valid-v-slot -->
          <template #item.CreatedAt>
            <IconBtn size="small">
              <VTooltip activator="parent" location="top">
                Edit User
              </VTooltip>
              <VIcon icon="ri-pencil-line" />
            </IconBtn>
          </template>
        </BaseTable>
      </VCardtext>
    </VCard>
  </div>
</template>
