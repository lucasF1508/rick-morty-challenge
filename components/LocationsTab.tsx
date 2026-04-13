import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { fetchLocations } from "@/lib/api";

// ─── Styled Components ────────────────────────────────────────────────────────

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`;

const Card = styled.div`
  background: #1e2130;
  border: 1px solid #2d3148;
  border-radius: 8px;
  padding: 20px;
  transition: border-color 0.2s;

  &:hover {
    border-color: #818cf8;
  }
`;

const LocationName = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 8px;
`;

const TypeBadge = styled.span`
  display: inline-block;
  font-size: 12px;
  background: #2d3148;
  color: #818cf8;
  padding: 2px 8px;
  border-radius: 4px;
`;

const Message = styled.p`
  color: #94a3b8;
  padding: 24px 0;
`;

// ─── Component ────────────────────────────────────────────────────────────────

export default function LocationsTab() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["locations"],
    queryFn: fetchLocations,
  });

  if (isLoading) return <Message>Loading locations…</Message>;
  if (isError) return <Message>Failed to load locations.</Message>;

  return (
    <Grid>
      {data?.map((location) => (
        <Card key={location.id}>
          <LocationName>{location.name}</LocationName>
          <TypeBadge>{location.type || "Unknown"}</TypeBadge>
        </Card>
      ))}
    </Grid>
  );
}
