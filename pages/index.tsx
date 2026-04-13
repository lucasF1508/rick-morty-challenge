import { useState } from "react";
import styled from "styled-components";
import CharactersTab from "@/components/CharactersTab";
import LocationsTab from "@/components/LocationsTab";

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = "characters" | "locations";

// ─── Styled Components ────────────────────────────────────────────────────────

const Page = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: 40px 24px;
`;

const Header = styled.header`
  margin-bottom: 32px;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 4px;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #64748b;
`;

const TabList = styled.nav`
  display: flex;
  gap: 4px;
  border-bottom: 1px solid #2d3148;
  margin-bottom: 28px;
`;

const TabButton = styled.button<{ $active: boolean }>`
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({ $active }) => ($active ? "#f1f5f9" : "#64748b")};
  border-bottom: 2px solid
    ${({ $active }) => ($active ? "#818cf8" : "transparent")};
  margin-bottom: -1px;
  transition: color 0.15s, border-color 0.15s;

  &:hover {
    color: #f1f5f9;
  }
`;

const TabPanel = styled.div<{ $visible: boolean }>`
  display: ${({ $visible }) => ($visible ? "block" : "none")};
`;

// ─── Page Component ───────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string }[] = [
  { id: "characters", label: "Characters" },
  { id: "locations", label: "Locations" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<Tab>("characters");

  return (
    <Page>
      <Header>
        <Title>Rick &amp; Morty Dashboard</Title>
        <Subtitle>Browse characters and locations from the show</Subtitle>
      </Header>

      <TabList role="tablist">
        {TABS.map((tab) => (
          <TabButton
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            $active={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </TabButton>
        ))}
      </TabList>

      <TabPanel $visible={activeTab === "characters"} role="tabpanel">
        <CharactersTab />
      </TabPanel>

      <TabPanel $visible={activeTab === "locations"} role="tabpanel">
        <LocationsTab />
      </TabPanel>
    </Page>
  );
}
