import {
  memo,
  useEffect,
  useState,
  useId,
  useRef,
  forwardRef,
  useCallback,
  useImperativeHandle,
  useTransition,
  useDeferredValue,
  useMemo,
  Suspense,
  lazy,
} from "react";
import { useQuery } from "@tanstack/react-query";
import {
  List as VirtualizedList,
  CellMeasurer,
  WindowScroller,
  CellMeasurerCache,
  InfiniteLoader,
} from "react-virtualized";
import LazyImage from "../components/LazyImage";
import { useProducts } from "~/hooks/useProducts";
import { useUsers } from "~/hooks/useUsers";
import {
  useProducts as useProductsFromStore,
  useUsers as useUsersFromStore,
} from "~/stores/useAppStore";
// import { debounce } from "lodash";
// import { DialogExample as LazyDialogExample } from "~/components/DialogExample";
// Lazy load the DialogExample component
const LazyDialogExample = lazy(() =>
  import("~/components/DialogExample").then((module) => ({
    default: module.DialogExample,
  }))
);

// const initialState = {
//   count: 0,
//   list: [],
// };

const cache = new CellMeasurerCache({
  fixedWidth: true,
  defaultHeight: 310,
});

const List = () => {
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  // Fetch products data using useInfiniteQuery
  const {
    data: productsList,
    error: productsError,
    isLoading: productsLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
  } = useProducts(20);
  const { products, productIds, productsData, setProductsData } =
    useProductsFromStore();
  console.log("products ", products);
  console.log("productIds ", productIds);
  console.log("productsData ", productsData);
  console.log("setProductsData ", setProductsData);

  // Fetch users data using useQuery
  const {
    data: usersList,
    error: usersError,
    isLoading: usersLoading,
  } = useUsers();

  console.log("usersList ", usersList);
  console.log("usersError ", usersError);
  console.log("usersLoading ", usersLoading);

  const { usersData = {}, setUsersData } = useUsersFromStore();
  console.log("usersData ", usersData);
  console.log("setUsersData ", setUsersData);

  const list = useMemo(
    () => productsList?.pages.flatMap((page) => page.products) || [],
    [productsList]
  );
  const users = useMemo(() => usersList?.users || [], [usersList]);
  console.log("users ", users);

  // setProducts(list);
  // const [filtered, setFiltered] = useState(list);
  // const deferredQuery = useDeferredValue(query);
  // const isRowLoaded = useCallback(({ index }: { index: number }) => !!filtered[index], [filtered]);
  const isRowLoaded = useCallback(
    ({ index }: { index: number }) => !!productIds[index],
    [productIds]
  );

  const loadMoreRows = useCallback(async () => {
    if (!hasNextPage || isFetchingNextPage) return Promise.resolve();

    return fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const listRef = useRef(null);
  const [scrollIndex, setScrollIndex] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    startTransition(() => {
      const results = list.filter((item: any) =>
        item.description.toLowerCase().includes(value.toLowerCase())
      );
    });
  };

  // const filtered2 = list.filter((item) =>
  //   item.title.toLowerCase().includes(deferredQuery.toLowerCase())
  // );

  const itemsRef = useRef<HTMLDivElement[]>([]);
  const modalRef = useRef<{ open: () => void; close: () => void }>(null);

  // Update filtered list when products data changes
  useEffect(() => {
    if (list.length > 0 && list.length !== products.length) {
      setProductsData(list);
    }
  }, [list.length, products.length]); // Added products.length to prevent unnecessary updates

  useEffect(() => {
    if (users.length > 0 && users.length !== Object.keys(usersData).length) {
      console.log("Setting users data:", users);
      setUsersData(users);
    }
  }, [users.length]); // Removed usersData from deps to prevent infinite loop

  const handleFetchList = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const scrollToItem = (index: number) => {
    itemsRef.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const setItemRef = useCallback((itemId: number) => {
    return (el: HTMLDivElement | null) => {
      if (el) itemsRef.current[itemId] = el;
    };
  }, []);

  // Show loading state
  if (productsLoading || usersLoading) {
    return <div>Loading...</div>;
  }

  // Show error state
  if (productsError || usersError) {
    return (
      <div>
        Error loading data: {productsError?.message || usersError?.message}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <button onClick={handleFetchList}>Load More Products</button>
      <button
        className="border-2 border-gray-300 p-2 rounded-md"
        onClick={() => setScrollIndex(15)}
      >
        Scroll to Item 15
      </button>
      <input
        value={query}
        onChange={handleChange}
        className="border-2 border-gray-300 p-2 rounded-md"
      />
      {isFetchingNextPage
        ? "Loading..."
        : hasNextPage
          ? "Load more"
          : "No more"}
      {isPending && <p>Filtering...</p>}
      <InfiniteLoader
        isRowLoaded={isRowLoaded}
        loadMoreRows={loadMoreRows}
        rowCount={hasNextPage ? productIds.length + 1 : productIds.length}
        minimumBatchSize={1}
        threshold={1}
      >
        {({ onRowsRendered, registerChild }) => (
          <WindowScroller>
            {({ height, isScrolling, onChildScroll, scrollTop }) => (
              <div style={{ height }}>
                <VirtualizedList
                  ref={registerChild}
                  autoHeight={true}
                  width={500}
                  height={height}
                  scrollTop={scrollTop}
                  isScrolling={isScrolling}
                  rowCount={productIds.length}
                  rowHeight={cache.rowHeight}
                  deferredMeasurementCache={cache}
                  overscanRowCount={1}
                  onRowsRendered={onRowsRendered}
                  rowRenderer={({ index, key, style, parent }) => {
                    const id = productIds[index];
                    const item = productsData[id];
                    const middleIndex = Math.floor(productIds.length / 2);

                    // Render lazy-loaded component in the middle of the list
                    if (index === middleIndex && productIds.length > 0) {
                      return (
                        <CellMeasurer
                          key={key}
                          cache={cache}
                          columnIndex={0}
                          rowIndex={index}
                          parent={parent}
                        >
                          {({ measure }) => (
                            <div key={key} style={style}>
                              <div className="flex flex-col items-center justify-center gap-4 border-4 border-blue-500 p-4 rounded-md bg-blue-50 min-h-[200px]">
                                <h3 className="text-xl font-bold text-blue-700">
                                  🚀 Lazy Loaded Component (Index {index})
                                </h3>
                                <p className="text-sm text-gray-600">
                                  This component is loaded on-demand using
                                  React.lazy()
                                </p>
                                <Suspense
                                  fallback={
                                    <div className="p-4 border-2 border-gray-300 rounded-md">
                                      <p className="text-sm">
                                        Loading lazy component...
                                      </p>
                                    </div>
                                  }
                                >
                                  <LazyDialogExample />
                                </Suspense>
                              </div>
                            </div>
                          )}
                        </CellMeasurer>
                      );
                    }

                    return (
                      <CellMeasurer
                        key={key}
                        cache={cache}
                        columnIndex={0}
                        rowIndex={index}
                        parent={parent}
                      >
                        {({ measure }) => (
                          <div key={key} style={style}>
                            {item ? (
                              <Item
                                item={item}
                                itemRef={setItemRef(index)}
                                user={item && usersData[item.userId as string]}
                                measure={measure}
                              />
                            ) : (
                              <div>Loading...</div>
                            )}
                          </div>
                        )}
                      </CellMeasurer>
                    );
                  }}
                  scrollToIndex={10}
                  scrollToAlignment="start"
                />
              </div>
            )}
          </WindowScroller>
        )}
      </InfiniteLoader>
    </div>
  );
};

const Item = memo(
  ({
    item,
    itemRef,
    user,
    measure,
  }: {
    item: any;
    itemRef: (el: HTMLDivElement | null) => void;
    user: any;
    measure: () => void;
  }) => {
    return (
      <>
        <div
          ref={itemRef}
          className="flex flex-col items-left justify-center gap-2 border-2 border-gray-300 p-2 rounded-md"
        >
          <h2 className="text-2xl font-bold">
            {item.id} - {item.title}
          </h2>
          {/* <p className="line-clamp-2">{item.description}</p> */}

          <p>{item.description}</p>
          {/* <img
            className="w-30 h-30"
            src={item.images[0]}
            alt={item.title}
            onLoad={measure}
          /> */}
          <LazyImage src={item.images[0]} alt={item.title} onLoad={measure} />
          <div className="flex items-center justify-between gap-2">
            {user && (
              <div className="flex items-center gap-2 w-1/2">
                <img
                  className="w-7 h-7 rounded-full"
                  src={user.image}
                  alt={user.firstName}
                  onLoad={measure}
                />
                <p className="text-sm">
                  {user.firstName} {user.lastName}
                </p>
              </div>
            )}
            {user && user.id % 3 === 0 ? (
              <button className="border-2 border-green-500 p-2 rounded-md text-sm">
                Like
              </button>
            ) : (
              <button className="border-2 border-gray-300 p-2 rounded-md text-sm">
                Unlike
              </button>
            )}
          </div>
        </div>
      </>
    );
  },
  (prevProps, nextProps) => {
    // console.log("prevProps ", prevProps);
    // console.log("nextProps ", nextProps);
    return prevProps.item.id === nextProps.item.id;
  }
);

export default List;

// function NameField() {
//   const id = useId();
//   return (
//     <>
//       <label htmlFor={id}>Name:</label>
//       <input
//         id={id}
//         className="border-2 border-gray-300 p-2 rounded-md"
//         type="text"
//       />
//     </>
//   );
// }

// // no memo: 46.35ms

// function ButtonTurning() {
//   const redButtonRef = useRef<HTMLButtonElement>(null);
//   const changeColor = () => {
//     if (redButtonRef.current) {
//       redButtonRef.current.style.color = "red";
//     }
//   };

//   const triggerRedButton = () => {
//     if (redButtonRef.current) {
//       redButtonRef.current.click();
//     }
//   };
//   return (
//     <>
//       <button
//         onClick={triggerRedButton}
//         className="bg-blue-500 text-white p-2 rounded-md"
//       >
//         Trigger Red Button
//       </button>
//       <button
//         ref={redButtonRef}
//         onClick={changeColor}
//         className="bg-sky-300 text-white p-2 rounded-md"
//       >
//         Red Button
//       </button>
//     </>
//   );
// }

// function RAFAnimation() {
//   const [position, setPosition] = useState(0); // UI state
//   const frameRef = useRef<number | null>(null); // store frame id
//   const lastTimeRef = useRef<number | null>(null); // store last timestamp
//   const startTimeRef = useRef<number | null>(null); // store start timestamp

//   useEffect(() => {
//     const animate = (time: number) => {
//       if (!startTimeRef.current) {
//         startTimeRef.current = time;
//       }

//       const elapsed = time - startTimeRef.current!;

//       if (lastTimeRef.current != null) {
//         const delta = time - lastTimeRef.current;
//         setPosition((prev) => prev + delta * 0.1);
//       }

//       lastTimeRef.current = time!;

//       if (elapsed < 2000) {
//         frameRef.current = requestAnimationFrame(animate);
//       } else {
//         cancelAnimationFrame(frameRef.current!);
//       }
//     };
//     frameRef.current = requestAnimationFrame(animate);

//     // cleanup if component unmounts before 2s
//     return () => {
//       if (frameRef.current) {
//         cancelAnimationFrame(frameRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div>
//       <h2>requestAnimationFrame with useRef (2s limit)</h2>
//       <div
//         style={{
//           width: 50,
//           height: 50,
//           background: "tomato",
//           position: "relative",
//           left: position,
//         }}
//       />
//     </div>
//   );
// }

// function Counter({ value }: { value: number }) {
//   const prevValue = useRef<number | null>(null);

//   useEffect(() => {
//     prevValue.current = value;
//   }, [value]);

//   return (
//     <p>
//       Now: {value}, before: {prevValue.current}
//     </p>
//   );
// }

// const CustomInput = forwardRef((props, ref) => {
//   const inputRef = useRef<HTMLInputElement>(null);

//   useImperativeHandle(ref, () => ({
//     focus: () => inputRef.current?.focus(),
//     clear: () => (inputRef.current!.value = ""),
//   }));

//   return <input ref={inputRef} {...props} />;
// });

// const Modal = forwardRef((_, ref) => {
//   const [open, setOpen] = useState(false);

//   useImperativeHandle(
//     ref,
//     () => ({
//       open: () => setOpen(true),
//       close: () => setOpen(false),
//       toggle: () => setOpen((prev) => !prev),
//     }),
//     []
//   );

//   return (
//     open && (
//       <div className="modal">
//         <p>Modal Content</p>
//       </div>
//     )
//   );
// });

// function useTimer() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const id = setInterval(() => setCount((c) => c + 1), 1000);
//     return () => clearInterval(id);
//   }, []);

//   return count;
// }

// function Timer() {
//   const count = useTimer();
//   return <p>Count: {count}</p>;
// }

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       console.log("Element is visible!");
//     }
//   });
// }, {
//   root: null,        // viewport
//   rootMargin: "0px", // margin around root
//   threshold: 0.1     // % of element visible
// });

// observer.observe(document.querySelector("#target"));
