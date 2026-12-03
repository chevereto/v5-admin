# Semantics

`/dashboard/settings/semantics`

Semantics allows you to define the nouns used for content to customize your content driven experience. For example, a photography community can call images `Photo` and `Photos`, and albums `Gallery` and `Galleries`.

## How semantics work

Each field replaces one word in the website's interface text. Leave a field empty to keep the default word.

- **Empty fields** use the default word, translated to the visitor's language.
- **Custom values** replace the word in every language. If you set `Image` to `Photo`, visitors browsing in Spanish see `Photo` too, not `Imagen`.
- **Lowercase** is handled for you. Setting `Image` to `Photo` also turns `image` into `photo`.
- **Counts** such as "1 album" and "5 albums" use the singular and plural pair. Set both words of a pair, otherwise counts keep the default words.
- **Only the word itself** is replaced. Interface text where the word is part of a longer sentence keeps its original wording.
- **URLs aren't affected.** To change the paths used in links, see [Routing](routing.md).

Values can contain only letters (`A-Z`, `a-z`) and numbers, optionally joined by single hyphens, like `Photo` or `Photo-Set`. Spaces, accented letters and other symbols aren't accepted.

## Album

Replaces the singular `Album`.

| Type   | Default |
| ------ | ------- |
| String | Album   |

## Albums

Replaces the plural `Albums`.

| Type   | Default |
| ------ | ------- |
| String | Albums  |

## Image

Replaces the singular `Image`.

| Type   | Default |
| ------ | ------- |
| String | Image   |

## Images

Replaces the plural `Images`.

| Type   | Default |
| ------ | ------- |
| String | Images  |

## Video

Replaces the singular `Video`.

| Type   | Default |
| ------ | ------- |
| String | Video   |

## Videos

Replaces the plural `Videos`.

| Type   | Default |
| ------ | ------- |
| String | Videos  |

## File

Replaces the singular `File`, the generic word for any uploaded content regardless of its type.

| Type   | Default |
| ------ | ------- |
| String | File    |

## Files

Replaces the plural `Files`.

| Type   | Default |
| ------ | ------- |
| String | Files   |

## Tag

Replaces the singular `Tag`.

| Type   | Default |
| ------ | ------- |
| String | Tag     |

## Tags

Replaces the plural `Tags`.

| Type   | Default |
| ------ | ------- |
| String | Tags    |

## User

Replaces the singular `User`.

| Type   | Default |
| ------ | ------- |
| String | User    |

## Users

Replaces the plural `Users`.

| Type   | Default |
| ------ | ------- |
| String | Users   |

## Category

Replaces the singular `Category`.

| Type   | Default  |
| ------ | -------- |
| String | Category |

## Categories

Replaces the plural `Categories`.

| Type   | Default    |
| ------ | ---------- |
| String | Categories |

## Explore

Replaces `Explore`, the name of the explore section. It's used in the top bar button and in the explore page titles.

| Type   | Default |
| ------ | ------- |
| String | Explore |

## Discovery

Replaces `Discovery`, the heading shown in the explore menu.

| Type   | Default   |
| ------ | --------- |
| String | Discovery |
