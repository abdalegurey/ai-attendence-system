import router from "./authroute"

import routerEmployeeRoles from "./employeeRoles.route"
import employeeRouter from "./employee.register.route"
import attendenceRouter from "./attendance.routes"
import aichat from "./ai.routes"
router.use("/auth",router)

router.use("/employeeRoles",routerEmployeeRoles)

router.use("/employee",employeeRouter)
router.use("/attendence",attendenceRouter)

router.use("/chat",aichat)


export default router