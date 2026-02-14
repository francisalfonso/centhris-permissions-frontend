<script setup lang="ts">
import { permissionState } from "../stores/permissionStore"
import { usePermission } from "../composables/usePermission"

const { can, canAny, canAll } = usePermission()

// Example functions for button actions
const viewEmployee = () => {
  alert("Viewing employee details")
}

const editEmployee = () => {
  alert("Editing employee")
}

const payrollView = () => {
  alert("Viewing payroll")
}
</script>

<template>
  <div style="padding: 20px;">
    <h1>Employee Page</h1>

    <button v-if="can('employee.view')" @click="viewEmployee">View Employee</button>
    <button v-if="can('employee.update')" @click="editEmployee">Edit Employee</button>
    <button v-if="can('payroll.view')" @click="payrollView">Payroll View</button>

    <div v-if="canAny(['employee.update', 'payroll.view'])" style="color: green;">
        You can modify employee records
    </div>

    <div v-if="canAll(['employee.view', 'employee.update'])" style="color: blue;">
        You have full employee access
    </div>

    <h3>Current Permissions:</h3>
    <ul>
      <li v-for="perm in permissionState.permissions" :key="perm">{{ perm }}</li>
    </ul>
  </div>
</template>
