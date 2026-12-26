import icon from "@/lib/Icon"
import { lazy, ReactNode } from "react"
import HomeIcon from "@/assets/icons/pages/akar-icons--home-alt1.svg?react"
import CreditsIcon from "@/assets/icons/pages/akar-icons--paper.svg?react"
import CipherIcon from "@/assets/icons/pages/biskit--convert-shape.svg?react"
import CalculatorIcon from "@/assets/icons/pages/akar-icons--calculator.svg?react"

import HomePage from "@/pages/Home"
import CipherPage from "@/pages/Cipher"
import CalculatorPage from "@/pages/Calculator"
const CreditsPage = lazy(() => import("@/pages/Credits"))
const NotFoundPage =  lazy(() => import("@/pages/NotFound"))

export interface BasePage {
	type : "base"
	route : string
	label? : string
	name : string
	description? : string
	Icon? : icon
	Component : ReactNode
}

export interface MainPage extends Omit<BasePage, "route" | "type"> {
	type : "main"
}

export interface NotFoundPage extends Omit<BasePage, "route" | "label" | "type" | "name" | "label"> {
	type : "not-found"
}

export type Page = BasePage | MainPage | NotFoundPage

export type PageType = Page["type"]

const pages : Page[] = [
	{
		type : "main",
		label : "home",
		name : "home",
		Icon : HomeIcon,
		Component : <HomePage />
	},
	{
		type : "not-found",
		Component : <NotFoundPage />
	},
	{
		type : "base",
		route : "/credits",
		label : "Credits",
		name : "credits",
		Icon : CreditsIcon,
		Component : <CreditsPage />
	},
	{
		type : "base",
		route : "/cipher",
		label : "Cipher",
		name : "cipher",
		Icon : CipherIcon,
		Component : <CipherPage />
	},
	{
		type : "base",
		route : "/calculator",
		label : "Calculator",
		name : "calculator",
		Icon : CalculatorIcon,
		Component : <CalculatorPage />
	}
] as const

export default pages
