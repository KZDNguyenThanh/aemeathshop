const FALLBACK_IMAGE =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";

type ImageSource =
  | string
  | {
      url?: string;
      asset?: {
        url?: string;
        _ref?: string;
      };
    }
  | null
  | undefined;

function resolveImageUrl(source: ImageSource) {
  if (!source) return FALLBACK_IMAGE;
  if (typeof source === "string") return source;
  if (typeof source.url === "string") return source.url;
  if (typeof source.asset?.url === "string") return source.asset.url;
  if (typeof source.asset?._ref === "string") return source.asset._ref;
  return FALLBACK_IMAGE;
}

export const urlFor = (source: ImageSource) => {
  const currentUrl = resolveImageUrl(source);

  return {
    width() {
      return this;
    },
    url() {
      return currentUrl;
    },
  };
};
