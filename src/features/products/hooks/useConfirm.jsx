import { useState } from "react";

function useConfirm() {
    const [target, setTarget] = useState(null);
    const ask = (item) => {
    setTarget(item);
    };
    const cancel = () => {
    setTarget(null);
    };
    const confirm = () => {
    const item = target;
    setTarget(null);
    return item;
};
    return {
        target,
        ask,
    cancel,
    confirm,
    };
}

export default useConfirm;