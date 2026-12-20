import { useEffect, useState } from "react";

const usePagination = (items, pageSize, resetKey) => {
    const [page, setPage] = useState(1);
    const pageCount = Math.max(1, Math.ceil(items.length / pageSize));

    useEffect(() => {
        setPage(1);
    }, [resetKey]);

    useEffect(() => {
        if (page > pageCount) {
            setPage(pageCount);
        }
    }, [page, pageCount]);

    const startIndex = (page - 1) * pageSize;

    return {
        page,
        pageCount,
        pageItems: items.slice(startIndex, startIndex + pageSize),
        startIndex,
        setPage,
    };
};

export default usePagination;
