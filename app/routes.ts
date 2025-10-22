import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/example", "routes/example.tsx"),
  route("/test", "routes/test.tsx"),
  route("/list", "routes/list.tsx"),
  route("/memohook", "routes/memohook.tsx"),
  route("/main", "routes/main.tsx"),
  route("/login", "routes/login.tsx"),
  route("/forms", "routes/forms/index.tsx", [
    index("routes/forms/Profile.tsx"),
    route("payment", "routes/forms/payment.tsx"),
    route("userForm", "routes/forms/userForm.tsx"),
    route("zod/:id", "routes/forms/zodForm.tsx"),
  ]),
] satisfies RouteConfig;


// import { route, index } from "@react-router/dev/routes";

// export default [
//   route("/", "routes/layout.tsx", [
//     index("routes/home.tsx"),
//     route("/about", "routes/about.tsx"),
//     route("/users", "routes/users.tsx", [
//       route(":id", "routes/user-detail.tsx"),
//     ]),
//   ]),
// ] satisfies RouteConfig;