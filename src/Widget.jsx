import { LiFiWidget } from '@lifi/widget';

const config = {
  variant: "compact",
  subvariant: "default",
  appearance: "light",
  theme: {
    colorSchemes: {
      light: {
        palette: {
          primary: { main: "#006Eff" },
          secondary: { main: "#FFC800" },
          background: { default: "#ffffff", paper: "#f8f8fa" },
          text: { primary: "#00070F", secondary: "#6A7481" },
          grey: {
            200: "#EEEFF2",
            300: "#D5DAE1",
            700: "#555B62",
            800: "#373F48"
          },
          playground: { main: "#f3f5f8" }
        }
      }
    },
    shape: {
      borderRadius: 12,
      borderRadiusSecondary: 12,
      borderRadiusTertiary: 24
    },
    typography: { fontFamily: "Inter, sans-serif" },
    container: {
      boxShadow: "0px 8px 32px rgba(0, 0, 0, 0.08)",
      borderRadius: "16px"
    },
    components: {
      MuiCard: { defaultProps: { variant: "filled" } },
      MuiNavigationTabs: {
        styleOverrides: {
          root: { ".MuiTabs-indicator": { backgroundColor: "#f8f8fa" } }
        }
      }
    }
  }
};

export default function Widget() {
  return (
    <div style={{ height: 600 }}>
      <LiFiWidget
        integrator="higherio-widget"
        config={config}
        fromChain={8453}
        toChain={8453}
        fromToken="0x833589fCD6EDb6E08f4c7C32D4f71b54bdA02913"   // USDC on Base
        toToken="0x0578d8A44db98B23BF096A382e016e29a5Ce0ffe"   // HIGHer on Base
        fromAmount="10"                                  // 10 USDC (6 decimals)
      />
    </div>
  );
}
