import { PORTFOLIO_CONTENT } from "@/constants/i18n";
import type { Locale, LocalizedPortfolioContent } from "@/types/i18n";

export function getPortfolioContent(locale: Locale): LocalizedPortfolioContent {
  return PORTFOLIO_CONTENT[locale];
}
