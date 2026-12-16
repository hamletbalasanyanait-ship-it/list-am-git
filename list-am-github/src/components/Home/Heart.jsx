import { useImagesStore } from '../../data/Heart.js'

export default function SingleImageToggle() {
  const imageUrl = useImagesStore((state) => state.imageUrl)
  const toggleImage = useImagesStore((state) => state.toggleImage)

  return (
    <img
      src={imageUrl}
      alt="toggle"
      onClick={toggleImage}
      className="cursor-pointer"
    />
  )
}