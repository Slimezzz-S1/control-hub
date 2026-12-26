import { useCallback } from "react"
import type { Ref, RefCallback } from "react"

export default function useMergedRefs<T>(refs: (Ref<T> | undefined)[]): RefCallback<T> {
    return useCallback((node: T | null) => {
        const cleanups = refs.map((ref) => {
            if (typeof ref === "function") return ref(node)
            if (ref) ref.current = node
        })

        return () => {
            cleanups.forEach((cleanup, i) => {
                if (typeof cleanup === "function") return cleanup()

                const ref = refs[i]
                if (typeof ref === "function") ref(null)
                else if (ref) ref.current = null
            })
        }
    }, refs)
}