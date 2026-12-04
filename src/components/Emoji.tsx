import like from "../assets/like.webp"
import bulleye from "../assets/bulleye.webp"
import meh from "../assets/meh.webp"
import { Image, type ImageProps,  } from "@chakra-ui/react";

interface Props {
    rating: number;
}

const Emopji = ({ rating }: Props) => {
const emojiMap : {[key: number]: ImageProps} = {
    3: { src: meh, alt: "Meh" },
    4: { src: like, alt: "Recommended" },
    5: { src: bulleye, alt: "exceptional" }
}
  return (
    <Image {...emojiMap[rating]} boxSize="20px" marginTop={1} />   
  )
}

export default Emopji