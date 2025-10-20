import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/example", "routes/example.tsx"),
  route("/test", "routes/test.tsx"),
  route("/list", "routes/list.tsx"),
  route("/memohook", "routes/memohook.tsx"),
  route("/main", "routes/main.tsx"),
  route("/login", "routes/login.tsx"),
  route("/userForm", "routes/userForm.tsx"),
  route("/profile", "routes/profile.tsx"),
] satisfies RouteConfig;
