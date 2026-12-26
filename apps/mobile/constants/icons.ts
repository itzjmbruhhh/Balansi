import homeFilled from '@/assets/icons/filled/home-filled.svg';
import homeOutlined from '@/assets/icons/outlined/home-outlined.svg';
import categoryFilled from '@/assets/icons/filled/category-filled.svg';
import categoryOutlined from '@/assets/icons/outlined/category-outlined.svg';
import settingsFilled from '@/assets/icons/filled/settings-filled.svg';
import settingsOutlined from '@/assets/icons/outlined/settings-outlined.svg';
import walletFilled from '@/assets/icons/filled/wallet-filled.svg';
import walletOutlined from '@/assets/icons/outlined/wallet-outlined.svg';
import addFilled from '@/assets/icons/filled/add-filled.svg';
import calendarOutlined from '@/assets/icons/outlined/calendar-outlined.svg';
import piggyBankFilled from '@/assets/icons/filled/piggy-bank-filled.svg';
import arrowForwardFilled from '@/assets/icons/filled/arrow-forward-filled.svg';
import greenArrowUpwardFilled from '@/assets/icons/filled/green-arrow_upward-filled.svg';
import redArrowDownwardFilled from '@/assets/icons/filled/red-arrow-downward-filled.svg';
import insightsOutlined from '@/assets/icons/outlined/arrow-trend-up-outlined.svg';
import goalsOutlined from '@/assets/icons/outlined/list-check-solid-outlined.svg';
import subscriptionsOutlined from '@/assets/icons/outlined/credit-card-outlined.svg';
import AIOutlined from '@/assets/icons/outlined/question-solid-outlined.svg';
import receiptOutlined from '@/assets/icons/outlined/receipt-outlined.svg';
import assignmentFilled from '@/assets/icons/filled/assignment-filled.svg';
import assignmentOutlined from '@/assets/icons/outlined/assignment-outlined.svg';

export const icons = {
  homeFilled,
  homeOutlined,
  categoryFilled,
  categoryOutlined,
  assignmentFilled,
  assignmentOutlined,
  settingsFilled,
  settingsOutlined,
  walletFilled,
  walletOutlined,
  addFilled,
  calendarOutlined,
  piggyBankFilled,
  arrowForwardFilled,
  greenArrowUpwardFilled,
  redArrowDownwardFilled,
  insightsOutlined,
  goalsOutlined,
  subscriptionsOutlined,
  AIOutlined,
  receiptOutlined,
} as const;

export type IconKey = keyof typeof icons;