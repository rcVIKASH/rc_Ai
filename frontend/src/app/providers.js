"use client";

import { Toaster } from "react-hot-toast";
import store from "@/store";
import { Provider } from "react-redux";
import ThreadLoader from "@/components/ThreadLoader";

function Providers({ children }) {
  return (
    <Provider store={store}>
      <ThreadLoader />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#404040", // Tailwind's gray-800
            color: "#ffffff", // White text
          },
        }}
      />
      {children}
    </Provider>
  );
}

export default Providers;
