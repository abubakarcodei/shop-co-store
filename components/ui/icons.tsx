"use client";

import React from "react";
import { HugeiconsIcon, HugeiconsProps } from "@hugeicons/react";
import {
  Search01Icon,
  ShoppingCart02Icon,
  UserIcon as HugeUserIcon,
  Menu01Icon,
  ChevronDownIcon as HugeChevronDownIcon,
  ChevronRightIcon as HugeChevronRightIcon,
  ChevronUpIcon as HugeChevronUpIcon,
  Cancel01Icon,
  Mail01Icon,
  Delete02Icon,
  MinusSignIcon,
  PlusSignIcon,
  DiscountTag01Icon,
  SlidersHorizontalIcon,
  MoreVerticalIcon as HugeMoreVerticalIcon,
  StarIcon as HugeStarIcon,
  CheckmarkCircle02Icon,
  Tick02Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  PauseIcon as HugePauseIcon,
  PlayIcon as HugePlayIcon,
  TwitterIcon as HugeTwitterIcon,
  Facebook02Icon,
  InstagramIcon as HugeInstagramIcon,
  GithubIcon as HugeGithubIcon,
} from "@hugeicons/core-free-icons";

export type IconProps = Omit<HugeiconsProps, "icon">;

type IconData = NonNullable<HugeiconsProps["icon"]>;

function createHugeIcon(icon: IconData, name: string) {
  const Component = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => {
    return <HugeiconsIcon ref={ref} icon={icon} {...props} />;
  });
  Component.displayName = name;
  return Component;
}

export const SearchIcon = createHugeIcon(Search01Icon, "SearchIcon");
export const ShoppingCartIcon = createHugeIcon(ShoppingCart02Icon, "ShoppingCartIcon");
export const UserIcon = createHugeIcon(HugeUserIcon, "UserIcon");
export const MenuIcon = createHugeIcon(Menu01Icon, "MenuIcon");
export const ChevronDownIcon = createHugeIcon(HugeChevronDownIcon, "ChevronDownIcon");
export const ChevronRightIcon = createHugeIcon(HugeChevronRightIcon, "ChevronRightIcon");
export const ChevronUpIcon = createHugeIcon(HugeChevronUpIcon, "ChevronUpIcon");
export const CloseIcon = createHugeIcon(Cancel01Icon, "CloseIcon");
export const MailIcon = createHugeIcon(Mail01Icon, "MailIcon");
export const TrashIcon = createHugeIcon(Delete02Icon, "TrashIcon");
export const MinusIcon = createHugeIcon(MinusSignIcon, "MinusIcon");
export const PlusIcon = createHugeIcon(PlusSignIcon, "PlusIcon");
export const TagIcon = createHugeIcon(DiscountTag01Icon, "TagIcon");
export const SlidersIcon = createHugeIcon(SlidersHorizontalIcon, "SlidersIcon");
export const MoreVerticalIcon = createHugeIcon(HugeMoreVerticalIcon, "MoreVerticalIcon");
export const StarIcon = createHugeIcon(HugeStarIcon, "StarIcon");
export const VerifiedIcon = createHugeIcon(CheckmarkCircle02Icon, "VerifiedIcon");
export const CheckIcon = createHugeIcon(Tick02Icon, "CheckIcon");
export const ArrowLeftIcon = createHugeIcon(ArrowLeft01Icon, "ArrowLeftIcon");
export const ArrowRightIcon = createHugeIcon(ArrowRight01Icon, "ArrowRightIcon");
export const PauseIcon = createHugeIcon(HugePauseIcon, "PauseIcon");
export const PlayIcon = createHugeIcon(HugePlayIcon, "PlayIcon");

export const TwitterIcon = createHugeIcon(HugeTwitterIcon, "TwitterIcon");
export const FacebookIcon = createHugeIcon(Facebook02Icon, "FacebookIcon");
export const InstagramIcon = createHugeIcon(HugeInstagramIcon, "InstagramIcon");
export const GithubIcon = createHugeIcon(HugeGithubIcon, "GithubIcon");

// Convenience drop-in aliases matching previously used icon identifiers
export const Search = SearchIcon;
export const ShoppingCart = ShoppingCartIcon;
export const User = UserIcon;
export const Menu = MenuIcon;
export const ChevronDown = ChevronDownIcon;
export const ChevronRight = ChevronRightIcon;
export const ChevronUp = ChevronUpIcon;
export const X = CloseIcon;
export const Mail = MailIcon;
export const Trash2 = TrashIcon;
export const Minus = MinusIcon;
export const Plus = PlusIcon;
export const Tag = TagIcon;
export const SlidersHorizontal = SlidersIcon;
export const MoreVertical = MoreVerticalIcon;
export const Star = StarIcon;
export const CheckCircle2 = VerifiedIcon;
export const Check = CheckIcon;
export const ArrowLeft = ArrowLeftIcon;
export const ArrowRight = ArrowRightIcon;
export const Pause = PauseIcon;
export const Play = PlayIcon;
