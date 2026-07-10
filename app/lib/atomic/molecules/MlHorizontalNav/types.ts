import { User } from "~/store/loginStore";

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
}

// export interface User {
//   id: string;
//   name: string;
//   email: string;
//   avatar: string;
//   role: string;
//   company: string;
// }

export interface MlHorizontalNavProps {
  icon: string;
  label: string;
}
