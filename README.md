Technical Exam Frontend Developer

Permission-Based UI Rendering 

Scenario: 
CentHRIS uses role-based access. 
Example permission API response: 
{ "permissions": ["employee.view", "employee.update","payroll.view"] } 

Requirement: 
Create a Composable named usePermission() that exposes: 
• can(permissionName: string): boolean 
• canAny(list: string[]): boolean 
• canAll(list: string[]): boolean 

Expected Output: 
• Reusable logic 
• Clean design 
• Should work globally in any component
