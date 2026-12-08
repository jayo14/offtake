import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  BarChart3,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  CircleDot,
  ClipboardList,
  Clock,
  Contrast,
  Edit,
  Factory,
  FileEdit,
  FileText,
  FilterX,
  FlaskConical,
  Handshake,
  HelpCircle,
  Home,
  Info,
  Landmark,
  Lock,
  LogOut,
  Moon,
  Network,
  PiggyBank,
  Play,
  PlusCircle,
  Printer,
  Recycle,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  account_balance: Landmark,
  add_circle: PlusCircle,
  analytics: BarChart3,
  arrow_back: ArrowLeft,
  arrow_forward: ArrowRight,
  arrow_right: ArrowRight,
  assignment: ClipboardList,
  bolt: Zap,
  bookmark_add: BookmarkPlus,
  check: Check,
  check_circle: CheckCircle2,
  close: X,
  contrast: Contrast,
  dark_mode: Moon,
  delete_sweep: Trash2,
  description: FileText,
  edit: Edit,
  edit_note: FileEdit,
  electric_bolt: Zap,
  engineering: Wrench,
  error: AlertCircle,
  fact_check: BadgeCheck,
  factory: Factory,
  filter_list_off: FilterX,
  gpp_maybe: ShieldAlert,
  handshake: Handshake,
  help: HelpCircle,
  home: Home,
  hub: Network,
  info: Info,
  keyboard_arrow_down: ChevronDown,
  keyboard_arrow_up: ChevronUp,
  light_mode: Sun,
  lock: Lock,
  logout: LogOut,
  looks_one: CircleDot,
  looks_two: CircleDot,
  looks_3: CircleDot,
  monitoring: Activity,
  offline_bolt: Zap,
  payments: Banknote,
  play_arrow: Play,
  print: Printer,
  publish: Upload,
  radio_button_checked: CircleDot,
  radio_button_unchecked: Circle,
  recycling: Recycle,
  refresh: RefreshCw,
  savings: PiggyBank,
  schedule: Clock,
  science: FlaskConical,
  sync: RefreshCw,
  unfold_more: ChevronDown,
  verified: BadgeCheck,
  verified_user: ShieldCheck,
  warning: AlertTriangle,
};

interface MaterialIconProps {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}

export function MaterialIcon({
  name,
  className,
  filled = false,
  size = 20,
}: MaterialIconProps) {
  const IconComponent = ICON_MAP[name] ?? Info;
  return (
    <IconComponent
      aria-hidden="true"
      size={size}
      strokeWidth={filled ? 2.25 : 1.9}
      className={cn("inline-flex shrink-0 select-none", className)}
    />
  );
}
