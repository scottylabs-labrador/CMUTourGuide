import React from 'react';
import ArrowLeft from 'bootstrap-icons/icons/arrow-left.svg';
import ArrowRepeat from 'bootstrap-icons/icons/arrow-repeat.svg';
import ArrowUpRight from 'bootstrap-icons/icons/arrow-up-right.svg';
import ArrowsFullscreen from 'bootstrap-icons/icons/arrows-fullscreen.svg';
import Book from 'bootstrap-icons/icons/book.svg';
import BoxArrowUpRight from 'bootstrap-icons/icons/box-arrow-up-right.svg';
import Bug from 'bootstrap-icons/icons/bug.svg';
import Building from 'bootstrap-icons/icons/building.svg';
import BuildingFill from 'bootstrap-icons/icons/building-fill.svg';
import Camera from 'bootstrap-icons/icons/camera.svg';
import CameraFill from 'bootstrap-icons/icons/camera-fill.svg';
import ChatDots from 'bootstrap-icons/icons/chat-dots.svg';
import ChatDotsFill from 'bootstrap-icons/icons/chat-dots-fill.svg';
import CheckCircleFill from 'bootstrap-icons/icons/check-circle-fill.svg';
import ChevronRight from 'bootstrap-icons/icons/chevron-right.svg';
import Crosshair from 'bootstrap-icons/icons/crosshair.svg';
import Envelope from 'bootstrap-icons/icons/envelope.svg';
import Eye from 'bootstrap-icons/icons/eye.svg';
import GeoAlt from 'bootstrap-icons/icons/geo-alt.svg';
import House from 'bootstrap-icons/icons/house.svg';
import HouseFill from 'bootstrap-icons/icons/house-fill.svg';
import InfoCircle from 'bootstrap-icons/icons/info-circle.svg';
import List from 'bootstrap-icons/icons/list.svg';
import LockFill from 'bootstrap-icons/icons/lock-fill.svg';
import Map from 'bootstrap-icons/icons/map.svg';
import Newspaper from 'bootstrap-icons/icons/newspaper.svg';
import PeopleFill from 'bootstrap-icons/icons/people-fill.svg';
import Person from 'bootstrap-icons/icons/person.svg';
import PersonFill from 'bootstrap-icons/icons/person-fill.svg';
import PersonWalking from 'bootstrap-icons/icons/person-walking.svg';
import PlusLg from 'bootstrap-icons/icons/plus-lg.svg';
import SendFill from 'bootstrap-icons/icons/send-fill.svg';
import ShieldCheck from 'bootstrap-icons/icons/shield-check.svg';
import SignpostSplit from 'bootstrap-icons/icons/signpost-split.svg';
import StarFill from 'bootstrap-icons/icons/star-fill.svg';
import Stars from 'bootstrap-icons/icons/stars.svg';
import ThreeDots from 'bootstrap-icons/icons/three-dots.svg';
import Trash3 from 'bootstrap-icons/icons/trash3.svg';
import Trophy from 'bootstrap-icons/icons/trophy.svg';
import Unlock from 'bootstrap-icons/icons/unlock.svg';
import XLg from 'bootstrap-icons/icons/x-lg.svg';
import { palette } from '../../constants/theme';

// Keys match the names on icons.getbootstrap.com
const ICONS = {
  'arrow-left': ArrowLeft,
  'arrow-repeat': ArrowRepeat,
  'arrow-up-right': ArrowUpRight,
  'arrows-fullscreen': ArrowsFullscreen,
  book: Book,
  'box-arrow-up-right': BoxArrowUpRight,
  bug: Bug,
  building: Building,
  'building-fill': BuildingFill,
  camera: Camera,
  'camera-fill': CameraFill,
  'chat-dots': ChatDots,
  'chat-dots-fill': ChatDotsFill,
  'check-circle-fill': CheckCircleFill,
  'chevron-right': ChevronRight,
  crosshair: Crosshair,
  envelope: Envelope,
  eye: Eye,
  'geo-alt': GeoAlt,
  house: House,
  'house-fill': HouseFill,
  'info-circle': InfoCircle,
  list: List,
  'lock-fill': LockFill,
  map: Map,
  newspaper: Newspaper,
  'people-fill': PeopleFill,
  person: Person,
  'person-fill': PersonFill,
  'person-walking': PersonWalking,
  'plus-lg': PlusLg,
  'send-fill': SendFill,
  'shield-check': ShieldCheck,
  'signpost-split': SignpostSplit,
  'star-fill': StarFill,
  stars: Stars,
  'three-dots': ThreeDots,
  trash3: Trash3,
  trophy: Trophy,
  unlock: Unlock,
  'x-lg': XLg,
};

export type IconName = keyof typeof ICONS;

type Props = { name: IconName; size?: number; color?: string; label?: string };

export default function Icon({ name, size = 24, color = palette.black, label }: Props) {
  const Svg = ICONS[name];
  // Decorative unless labeled, so screen readers skip it
  const a11y = label
    ? { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: label }
    : { accessibilityElementsHidden: true, importantForAccessibility: 'no-hide-descendants' as const };
  return <Svg width={size} height={size} color={color} {...a11y} />;
}
