import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { LoginForm } from "./LoginForm"
import { RegistrationForm } from "./RegistrationForm"

export function AuthTabs() {
  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="register">Register</TabsTrigger>
      </TabsList>
      <TabsContent value="login">
          <LoginForm />
      </TabsContent>
      <TabsContent value="register">
        <RegistrationForm />
      </TabsContent>
    </Tabs>
  )
}
