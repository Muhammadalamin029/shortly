import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Home from "./pages/Home";
import Redirect from "./pages/Redirect";
import { Toaster } from "react-hot-toast";
import AllLinks from "./pages/AllLinks";

// Create a client
const queryClient = new QueryClient();

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/googled0c1b37e113bccb6.html",
      element: <pre>google-site-verification: googled0c1b37e113bccb6.html</pre>,
    },
    {
      path: "/all-links",
      element: <AllLinks />,
    },
    {
      path: "/:id",
      element: <Redirect />,
    },
  ]);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
