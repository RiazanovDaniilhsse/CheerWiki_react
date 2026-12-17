import type { Meta, StoryObj } from "@storybook/react";
import { Gallery, type GalleryItem } from "./Gallery";

const meta: Meta<typeof Gallery> = {
  title: "UI/Gallery",
  component: Gallery,
};
export default meta;

const images: GalleryItem[] = [
  { type: "image", src: "https://picsum.photos/800/450?random=1" },
  { type: "image", src: "https://picsum.photos/800/450?random=2" },
  { type: "image", src: "https://picsum.photos/800/450?random=3" },
];

export const MultipleImages: StoryObj<typeof Gallery> = {
  args: { items: images, title: "Либерти" },
};

export const SingleImage: StoryObj<typeof Gallery> = {
  args: { items: [images[0]], title: "Либерти" },
};

export const WithVideo: StoryObj<typeof Gallery> = {
  args: {
    items: [
      { type: "image", src: "https://picsum.photos/800/450?random=4" },
      { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    ],
    title: "Либерти",
  },
};
