import { Newsreader } from "next/font/google";

// The specimen sets body copy in Newsreader 400; EvaShell only loads 600/700
// (enough for the components), so the playground loads the text weight itself.
export const newsreaderText = Newsreader({ variable: "--eva-serif", subsets: ["latin"], weight: ["400"], style: ["normal", "italic"] });
