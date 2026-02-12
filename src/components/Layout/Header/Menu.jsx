import {
  Users,
  UserRoundCog,
  Group,
} from "lucide-react";

export const menu = [
  {
    Icon: Users,
    title: "Users",
    to: "/users",
    permission: "",
    disabled: false,
  },
  {
    Icon: Group,
    title: "Roles",
    to: "/roles",
    permission: "",
    disabled: false,
  },
  {
    Icon: UserRoundCog,
    title: "Permissions",
    to: "/permissions",
    permission: "",
    disabled: false,
  },
];
