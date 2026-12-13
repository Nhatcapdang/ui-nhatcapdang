import { SlideCommit } from "./buttons/slide-commit"
import CardComp from "./card-component/card-comp"

export default function Test() {
  return (
    // min 1 column and max 3 columns
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      {Array.from({ length: 10 }).map((_, index) => (
        <CardComp key={index}>
          <SlideCommit />
        </CardComp>
      ))}
    </div>
  )
}
