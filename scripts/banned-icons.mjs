// Thư viện icon bị cấm: dự án chỉ dùng Kubai Icons (https://icons.kubai.design/), kiểu Layered cho icon nhận diện
// và kiểu Line cho icon tiện ích; không dùng kiểu Two-tone.
// Dùng chung cho eslint.config.mjs (no-restricted-imports) và scripts/check-icons.mjs.

export const ICON_MESSAGE =
  "Use Kubai Icons only (https://icons.kubai.design/): Layered for identity icons, Line for utility icons, never Two-tone";

/** Tên gói bị cấm trong package.json (khớp đúng tên hoặc tiền tố kết thúc bằng "*"). */
export const BANNED_PACKAGES = [
  "lucide*",
  "@lucide/*",
  "hl-icons*",
  "@hl-icons/*",
  "@heroicons/*",
  "heroicons*",
  "react-icons",
  "@fortawesome/*",
  "font-awesome*",
  "@mui/icons-material",
  "material-icons",
  "material-symbols",
  "@material-symbols/*",
  "@material-design-icons/*",
  "@phosphor-icons/*",
  "phosphor-react",
  "@tabler/icons*",
  "@radix-ui/react-icons",
  "react-feather",
  "feather-icons",
  "@iconify/*",
  "@iconify-icon/*",
  "@hugeicons/*",
  "hugeicons*",
  "remixicon*",
  "@remixicon/*",
  "bootstrap-icons",
  "ionicons",
  "@ionic/icons",
  "@primer/octicons*",
  "@carbon/icons*",
  "@ant-design/icons",
  "@mdi/*",
];

/** Đường dẫn import bị cấm (cú pháp gitignore của ESLint), gồm cả style Two-tone của Kubai. */
export const BANNED_IMPORT_PATTERNS = [
  ...BANNED_PACKAGES.flatMap((p) => (p.endsWith("*") ? [p, `${p}/**`] : [p, `${p}/**`])),
  "kubai-icons-react/duotone",
  "kubai-icons-react/duotone/**",
  "kubai-icons/duotone",
  "kubai-icons/duotone/**",
];

/** Chuỗi bị cấm khi quét file nguồn (import, require, link CDN, tên bộ icon cũ). */
export const BANNED_SOURCE_RE =
  /(["'`/])(lucide[\w-]*|@lucide\/|hl-icons|@heroicons\/|heroicons|react-icons|@fortawesome\/|font-awesome|@mui\/icons-material|material-icons|material-symbols|@phosphor-icons\/|phosphor-react|@tabler\/icons|@radix-ui\/react-icons|react-feather|feather-icons|@iconify|@hugeicons\/|hugeicons|remixicon|bootstrap-icons|ionicons|octicons|@carbon\/icons|@ant-design\/icons|@mdi\/|kubai-icons(?:-react)?\/duotone)\b/i;
