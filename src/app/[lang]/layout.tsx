
import { I18nProvider } from '@/context/i18n-provider';
import { getDictionary } from '@/get-dictionary';
import { i18n, type Locale } from '@/i18n-config';
import { SidebarProvider } from '@/components/ui/sidebar';

export async function generateStaticParams() {
  return i18n.locales.map(locale => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const dictionary = await getDictionary(params.lang);
  return (
    <I18nProvider dictionary={dictionary} lang={params.lang}>
      <SidebarProvider>
        {children}
      </SidebarProvider>
    </I18nProvider>
  );
}
