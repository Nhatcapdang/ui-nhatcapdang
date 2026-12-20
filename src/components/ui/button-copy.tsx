import { useClipboard } from "@mantine/hooks"
import { CheckIcon, CopyIcon } from "lucide-react"
import { Button } from "./button"
import { ButtonGroup } from "./button-group"

export default function ButtonCopy({ value }: { value: string }) {
  const { copied, copy } = useClipboard({
    timeout: 2000,
  })

  return (
    <ButtonGroup>
      <Button variant="ghost" size="icon" onClick={() => copy(value)}>
        {copied ? <CheckIcon /> : <CopyIcon />}
      </Button>
    </ButtonGroup>
  )
}
