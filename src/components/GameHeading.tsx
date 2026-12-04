import { Heading } from "@chakra-ui/react"
import type { GameQuery } from "../App"

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
    const heading = `${gameQuery.genre?.name || ""} ${gameQuery.platform?.name || ""} Games`
  return (
    <Heading as="h1" fontSize="5xl" marginY={5}>
      {heading}
    </Heading>
  )
}

export default GameHeading