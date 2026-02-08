import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faHome,
  faUser,
  faSearch,
  faBars,
  faTimes,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faLinkedin,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const iconMap: Record<string, IconDefinition> = {
  home: faHome,
  user: faUser,
  shop: faShoppingCart,
  search: faSearch,
  bars: faBars,
  times: faTimes,
  facebook: faFacebook,
  twitter: faTwitter,
  instagram: faInstagram,
  linkedin: faLinkedin,
  youtube: faYoutube,
};

export const socialIcons: { icon: IconDefinition; link: string }[] = [
  {
    icon: faInstagram,
    link: "",
  },
  {
    icon: faTwitter,
    link: "",
  },
  {
    icon: faLinkedin,
    link: "",
  },
  {
    icon: faYoutube,
    link: "",
  },
];

export const getIcon = (iconName: string): IconDefinition | null => {
  return iconMap[iconName] || null;
};
