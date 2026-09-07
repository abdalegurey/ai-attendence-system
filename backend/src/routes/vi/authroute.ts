
import { Router } from "express";
import { RegisterUser } from "../../controllers/authcontroller";
import { authcontroller } from "../../controllers";
import { loginSchema, registerSchema } from "../../validators/auth.validator";
import { validate } from "../../middleware/validation.middleware";
import { authenticate } from "@/src/middleware/auth.middleware";

const router=Router();

router.post("/register",validate(registerSchema), authcontroller.RegisterUser)


router.post("/login", validate(loginSchema), authcontroller.login)
router.get('/me',authenticate, authcontroller.getCurrentUser)
// router.get('/me',authenticate, authController.getCurrentUser)

 router.post('/refresh-token', authcontroller.refreshToken)
router.post('/logout', authenticate, authcontroller.logout)


  
  

    export default router


