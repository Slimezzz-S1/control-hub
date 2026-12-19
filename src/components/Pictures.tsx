import { useState } from "react"

export default function Pictures() {
	const [pictures, setPictures] = useState<string[]>([])
	const [isLoading, setIsLoading] = useState<boolean>(false)

	const handleFetchImages = () => {
		setIsLoading(true)

		window.api.loadPictures().then((pics) => {
			setPictures(pics)
			setIsLoading(false)
		})
	}

	return (
		<div>
			<button onClick={handleFetchImages} className="border">
				load pictures
			</button>

			{isLoading && (
				<div>
					Loading
				</div>
			)}

			{!pictures ? (
				<div>
					no images
				</div>
			) : (
				<div>
					{pictures.map((name, index) => (
						<img 
							key={index}
							src={`pic://local/${encodeURIComponent(name)}`}
							alt=""
							loading="lazy"
						/>
					))}
				</div>
			)}
		</div>
	)
}