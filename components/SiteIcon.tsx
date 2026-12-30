import type { Icon as PhosphorIcon, IconProps } from "@phosphor-icons/react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/csr/ArrowRight";
import { ArrowLeftIcon } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { ArrowsClockwiseIcon } from "@phosphor-icons/react/dist/csr/ArrowsClockwise";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/csr/CalendarBlank";
import { CalendarCheckIcon } from "@phosphor-icons/react/dist/csr/CalendarCheck";
import { CaretLeftIcon } from "@phosphor-icons/react/dist/csr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/csr/CaretRight";
import { CarIcon } from "@phosphor-icons/react/dist/csr/Car";
import { ChartLineUpIcon } from "@phosphor-icons/react/dist/csr/ChartLineUp";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/csr/ChatCircleDots";
import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { ClipboardTextIcon } from "@phosphor-icons/react/dist/csr/ClipboardText";
import { ClockIcon } from "@phosphor-icons/react/dist/csr/Clock";
import { CoffeeIcon } from "@phosphor-icons/react/dist/csr/Coffee";
import { CubeIcon } from "@phosphor-icons/react/dist/csr/Cube";
import { DotsThreeIcon } from "@phosphor-icons/react/dist/csr/DotsThree";
import { BarbellIcon } from "@phosphor-icons/react/dist/csr/Barbell";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/csr/EnvelopeSimple";
import { EyeIcon } from "@phosphor-icons/react/dist/csr/Eye";
import { FlowArrowIcon } from "@phosphor-icons/react/dist/csr/FlowArrow";
import { CirclesFourIcon } from "@phosphor-icons/react/dist/csr/CirclesFour";
import { GiftIcon } from "@phosphor-icons/react/dist/csr/Gift";
import { GlobeIcon } from "@phosphor-icons/react/dist/csr/Globe";
import { HandWavingIcon } from "@phosphor-icons/react/dist/csr/HandWaving";
import { IdentificationCardIcon } from "@phosphor-icons/react/dist/csr/IdentificationCard";
import { LinkIcon } from "@phosphor-icons/react/dist/csr/Link";
import { ListIcon } from "@phosphor-icons/react/dist/csr/List";
import { MapPinIcon } from "@phosphor-icons/react/dist/csr/MapPin";
import { MedalIcon } from "@phosphor-icons/react/dist/csr/Medal";
import { MinusIcon } from "@phosphor-icons/react/dist/csr/Minus";
import { MoonIcon } from "@phosphor-icons/react/dist/csr/Moon";
import { PaletteIcon } from "@phosphor-icons/react/dist/csr/Palette";
import { PawPrintIcon } from "@phosphor-icons/react/dist/csr/PawPrint";
import { PhoneIcon } from "@phosphor-icons/react/dist/csr/Phone";
import { PlusIcon } from "@phosphor-icons/react/dist/csr/Plus";
import { QrCodeIcon } from "@phosphor-icons/react/dist/csr/QrCode";
import { RobotIcon } from "@phosphor-icons/react/dist/csr/Robot";
import { RocketLaunchIcon } from "@phosphor-icons/react/dist/csr/RocketLaunch";
import { ScissorsIcon } from "@phosphor-icons/react/dist/csr/Scissors";
import { SignInIcon } from "@phosphor-icons/react/dist/csr/SignIn";
import { SlidersHorizontalIcon } from "@phosphor-icons/react/dist/csr/SlidersHorizontal";
import { StackIcon } from "@phosphor-icons/react/dist/csr/Stack";
import { StarIcon } from "@phosphor-icons/react/dist/csr/Star";
import { StorefrontIcon } from "@phosphor-icons/react/dist/csr/Storefront";
import { SunIcon } from "@phosphor-icons/react/dist/csr/Sun";
import { TagIcon } from "@phosphor-icons/react/dist/csr/Tag";
import { TennisBallIcon } from "@phosphor-icons/react/dist/csr/TennisBall";
import { TicketIcon } from "@phosphor-icons/react/dist/csr/Ticket";
import { TimerIcon } from "@phosphor-icons/react/dist/csr/Timer";
import { TreeStructureIcon } from "@phosphor-icons/react/dist/csr/TreeStructure";
import { UserCircleIcon } from "@phosphor-icons/react/dist/csr/UserCircle";
import { UsersIcon } from "@phosphor-icons/react/dist/csr/Users";
import { VideoCameraIcon } from "@phosphor-icons/react/dist/csr/VideoCamera";
import { WalletIcon } from "@phosphor-icons/react/dist/csr/Wallet";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { FlowerLotusIcon } from "@phosphor-icons/react/dist/csr/FlowerLotus";
import { LockOpenIcon } from "@phosphor-icons/react/dist/csr/LockOpen";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/csr/SquaresFour";
import { PiggyBankIcon } from "@phosphor-icons/react/dist/csr/PiggyBank";
import { LightningIcon } from "@phosphor-icons/react/dist/csr/Lightning";
import { CurrencyCircleDollarIcon } from "@phosphor-icons/react/dist/csr/CurrencyCircleDollar";
import { SealCheckIcon } from "@phosphor-icons/react/dist/csr/SealCheck";

// One visual family across the landing and the existing product pages.
// Legacy names keep the content data independent from the icon library.
const icons: Record<string, PhosphorIcon> = {
  arrow: ArrowRightIcon,
  arrow_forward: ArrowRightIcon,
  arrow_back: ArrowLeftIcon,
  check: CheckIcon,
  check_circle: CheckCircleIcon,
  box: CubeIcon,
  grid: SquaresFourIcon,
  receipt: ClipboardTextIcon,
  wallet: WalletIcon,
  layers: StackIcon,
  spark: CirclesFourIcon,
  route: TreeStructureIcon,
  plus: PlusIcon,
  add: PlusIcon,
  add_circle: PlusIcon,
  remove: MinusIcon,
  menu: ListIcon,
  close: XIcon,
  chevron: CaretRightIcon,
  chevron_right: CaretRightIcon,
  chevron_left: CaretLeftIcon,
  clock: ClockIcon,
  schedule: ClockIcon,
  link: LinkIcon,
  chat: ChatCircleDotsIcon,
  mail: EnvelopeSimpleIcon,
  phone: PhoneIcon,
  whatsapp: WhatsappLogoIcon,
  wave: HandWavingIcon,
  loyalty: TagIcon,
  confirmation_number: TicketIcon,
  stars: StarIcon,
  phone_iphone: PhoneIcon,
  insights: ChartLineUpIcon,
  settings_suggest: SlidersHorizontalIcon,
  hub: FlowArrowIcon,
  smart_toy: RobotIcon,
  visibility: EyeIcon,
  payments: CurrencyCircleDollarIcon,
  storefront: StorefrontIcon,
  location_on: MapPinIcon,
  calendar_month: CalendarBlankIcon,
  language: GlobeIcon,
  public: GlobeIcon,
  event_available: CalendarCheckIcon,
  rocket_launch: RocketLaunchIcon,
  repeat: ArrowsClockwiseIcon,
  support_agent: ChatCircleDotsIcon,
  fact_check: ClipboardTextIcon,
  account_circle: UserCircleIcon,
  videocam: VideoCameraIcon,
  content_cut: ScissorsIcon,
  coffee: CoffeeIcon,
  local_cafe: CoffeeIcon,
  lock_open: LockOpenIcon,
  palette: PaletteIcon,
  qr_code_2: QrCodeIcon,
  approval: SealCheckIcon,
  redeem: GiftIcon,
  fitness_center: BarbellIcon,
  sports_tennis: TennisBallIcon,
  spa: FlowerLotusIcon,
  pets: PawPrintIcon,
  local_car_wash: CarIcon,
  group: UsersIcon,
  bolt: LightningIcon,
  workspace_premium: MedalIcon,
  savings: PiggyBankIcon,
  tune: SlidersHorizontalIcon,
  light_mode: SunIcon,
  dark_mode: MoonIcon,
  login: SignInIcon,
  timer: TimerIcon,
  card: IdentificationCardIcon,
};

export type SiteIconProps = Omit<IconProps, "name"> & { name: string };

export function SiteIcon({
  name,
  className = "",
  weight = "duotone",
  ...props
}: SiteIconProps) {
  const Glyph = icons[name] ?? DotsThreeIcon;
  return (
    <Glyph
      size="1em"
      weight={weight}
      className={`site-icon ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}
