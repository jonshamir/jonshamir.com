"use client";

import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "../../../components/Button";
import { Outlink } from "../../../components/Outlink";
import editClip from "./clips/edit.mp4";
import scaleClip from "./clips/scale.mp4";
import searchClip from "./clips/search.mp4";
import shareClip from "./clips/share.mp4";
import { type Feature, Features } from "./Features";
import { HeroScreenshot } from "./HeroScreenshot";
import styles from "./page.module.css";
import scaleImage from "./scale.webp";

const features: Feature[] = [
  {
    id: "recipes-as-documents",
    title: "Recipes as documents",
    src: editClip,
    label:
      "Typing “2.5 cloves garlic” at the end of an ingredient list; it becomes “2½ cloves garlic” with the amount in bold",
    content: (
      <>
        <p>
          Most recipe apps split a recipe into separate fields, which is easy
          for a computer but annoying for the person typing. In Prepbook a
          recipe is one document - you can write it yourself or import it from a
          link, a video or a photo. The structure is read from the text. The
          parsing is layered: regular expressions and classic parsing where the
          text is predictable, small purpose-trained neural networks, and an LLM
          for the cases those can&apos;t resolve.
        </p>
        <p>
          The editor was the most challenging part. We wanted a page that reads
          like a finished recipe and is fully editable in place, with no
          separate edit mode. The one we built has amount chips, timers and
          ingredient links all inline with the text. It also keeps a version
          history, so you can experiment with a recipe and keep an organized
          log.
        </p>
      </>
    )
  },
  {
    id: "scaling",
    title: "Scaling",
    src: scaleClip,
    label:
      "Tapping an amount opens the Scale Recipe dial; turning it rescales every ingredient in the list",
    content: (
      <>
        <p>
          Prepbook knows where every amount sits in the text, so you can pick
          any ingredient and scale the whole recipe from it. Recipe calls for 3
          eggs but you only have 2 left? Scale the eggs and everything else
          follows in the same ratio, updating live in the text as you drag.
        </p>
        <p>
          Other recipe apps usually give you a slider or a few buttons, which
          are limited or unintuitive. For Prepbook I designed a dial inspired by
          vintage kitchen scales. Because a dial is circular it never runs out,
          you can keep turning from zero up to any amount. Amounts snap as you
          drag, with a haptic tick on phones.
        </p>
        <figure className={styles.scaleFigure}>
          <Image
            src={scaleImage}
            alt="A vintage kitchen scale with a bowl of onions"
            className={styles.scaleImage}
          />
        </figure>
      </>
    )
  },
  {
    id: "sharing",
    title: "Sharing",
    src: shareClip,
    label:
      "Opening a recipe’s menu, choosing Share and copying its prepbook.app link",
    content: (
      <>
        <p>
          Sending a recipe to a friend shouldn&apos;t require them to download
          an app or sign up. A recipe is shared as a link that just opens in the
          browser. The other person gets the full recipe - they can scale it,
          use the timers, and save it to their own Prepbook if they have one.
          The link stays up to date when you edit the recipe.{" "}
          <Outlink href="https://prepbook.app/s/fa3ad6b9">Try one</Outlink>
        </p>
      </>
    )
  },
  {
    id: "search",
    title: "Search",
    src: searchClip,
    label:
      "Searching “Italian”: three title matches appear, then more Italian dishes such as Spaghetti all’Amatriciana and Stracciatella Soup",
    content: (
      <>
        <p>
          When working on search I wanted something intuitive - searching for
          “Italian” should bring up gnocchi, pasta and pizza, even if the word
          isn&apos;t in the recipe. Prepbook has no tags or categories, so
          search runs on vector embeddings that understand what a recipe is
          about. You can just describe what you&apos;re looking for - an
          ingredient you have, a dish you&apos;re in the mood for, a
          half-remembered name. Exact words like a title or an ingredient still
          match, and it all works across languages.
        </p>
      </>
    )
  }
];

export default function Page() {
  return (
    <>
      <h1>Prepbook</h1>
      <p className="description">Minimal recipe manager</p>

      <p>
        Prepbook is a clean and minimal recipe manager built around text. A
        recipe is a plain document: nothing to fill in, nothing to tag - it
        reads the structure from what you write. It&apos;s available as a web
        application, plus native iOS and Android apps.
      </p>

      <p>
        <ButtonLink
          href="https://prepbook.app"
          target="_blank"
          variant="opaque"
          rel="noreferrer"
        >
          Visit Project <span className="arrow">↗</span>
        </ButtonLink>
      </p>

      <figure className="grid-wide">
        <HeroScreenshot />
      </figure>

      <p>
        Prepbook started as a side project in 2024. My recipes were split
        between dedicated recipe apps and Google Docs, and I wanted the
        simplicity of a text document with the features of a recipe app. I
        designed the product and built it with my friend Jordan, using it to
        organize our recipes along the way.
      </p>

      <Features features={features} />

      {/* <figure className="grid-wide">
        platform still: iOS, Android, web, and a shared link in a plain browser tab
      </figure> */}
      <h2>And the rest</h2>
      <p>
        Prepbook shipped as a full product: App Store and Play Store, a free
        tier and a subscription, 20 languages. A few other things I care about:
      </p>
      <ul>
        <li>Import from a link, a video, or a photo of a cookbook page.</li>
        <li>Offline first, with sync across devices and platforms.</li>
        <li>Light and dark mode</li>
        <li>
          A selected set of typographic styles, including{" "}
          <Link href="/writing/font-edit/">
            a font modified specifically for this project
          </Link>
          .
        </li>
      </ul>

      <p className={styles.cta}>
        <ButtonLink
          href="https://prepbook.app"
          target="_blank"
          variant="opaque"
          rel="noreferrer"
        >
          Visit Prepbook <span className="arrow">↗</span>
        </ButtonLink>
      </p>
    </>
  );
}
