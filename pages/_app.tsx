import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { FlagsmithProvider } from "flagsmith/react";
import flagsmithClient from "@/utils/flagsmith/client";
import NoSSRWrapper from "@/components/no-ssr";
import { TripsProvider } from "@/utils/contexts/TripContext";
import { LoginProvider } from "@/utils/contexts/login";
import KeyboardNavigation from "@/components/KeyboardNavigation";
import Head from "next/head";
import { PersonaProvider } from "@/components/personacontext";
import { QuickCommandDialog } from "@/components/quickcommand";

// Identity + traits iniciales, equivalente al "context" de LaunchDarkly.
const identity = "user-key-123abcde";
const traits = { email: "biz@face.dev" };

function AppWrapper({ Component, pageProps }: AppProps) {
  // Nota: Flagsmith no tiene un equivalente directo al evento custom
  // `ldClient.track(eventKey)` de LaunchDarkly (no hay API de tracking
  // de eventos arbitrarios en el SDK). Se elimina esa llamada.

  return (
    <NoSSRWrapper>
      <PersonaProvider>
        <LoginProvider>
          <QuickCommandDialog>
            <TripsProvider>
              <KeyboardNavigation />
              <Head>
                <meta
                  name="viewport"
                  content="width=device-width, initial-scale=1.0, maximum-scale=1.0,user-scalable=0"
                />
                <link rel="apple-touch-icon" href="/apple-icon.png" />
              </Head>
              <Component {...pageProps} />
            </TripsProvider>
          </QuickCommandDialog>
        </LoginProvider>
      </PersonaProvider>
    </NoSSRWrapper>
  );
}

export default function MyApp(props: AppProps) {
  return (
    <FlagsmithProvider
      flagsmith={flagsmithClient}
      options={{
        environmentID: process.env.NEXT_PUBLIC_FLAGSMITH_ENV_KEY || "",
        identity,
        traits,
      }}
    >
      <AppWrapper {...props} />
    </FlagsmithProvider>
  );
}