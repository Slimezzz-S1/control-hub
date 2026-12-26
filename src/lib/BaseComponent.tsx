import { ComponentProps, ElementType } from "react"

type BaseComponent<T extends ElementType> = ComponentProps<T> & {
	overrideClassName? : boolean
	overrideStyle? : boolean
}

export default BaseComponent