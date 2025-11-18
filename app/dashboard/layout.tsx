import { ReactNode } from "react"
import NavB from "../components/NavB"

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div>
        <NavB/>
        {children}
    </div>
  )
}

export default DashboardLayout