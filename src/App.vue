<script setup lang="ts">
import EmployeePage from "./views/EmployeePage.vue"
import { onMounted } from "vue"
import { setPermissions } from "./stores/permissionStore"

onMounted(() => {
  // Simulate API permissions from backend
  // comment a line to test permissions on EmpPage vue
  setPermissions([
    "employee.view",
    "employee.update",
    "payroll.view"
  ])
})
</script>

<template>
  <EmployeePage />
</template>
