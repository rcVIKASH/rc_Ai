"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchThreads } from "@/store/asyncThunk/threadThunk";

function ThreadLoader() {
  const dispatch = useDispatch();
  const { threads, error } = useSelector((state) => state.thread);
  const loading = useSelector((state) => state.thread.loading.fetchThreads);

  useEffect(() => {
    if (threads.length === 0 && !loading && !error) {
      dispatch(fetchThreads());
    }
  }, [dispatch, threads, loading, error]);

  return null; // This component does not render anything, it just loads data
}

export default ThreadLoader;
