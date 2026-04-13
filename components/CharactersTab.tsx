import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { fetchCharacters } from "@/lib/api";
import type { Character } from "@/types/api";

// ─── Styled Components ────────────────────────────────────────────────────────

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
`;

const Card = styled.div`
  background: #1e2130;
  border: 1px solid #2d3148;
  border-radius: 8px;
  overflow: hidden;
  transition: border-color 0.2s;

  &:hover {
    border-color: #4ade80;
  }
`;

const CardImage = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  display: block;
`;

const CardBody = styled.div`
  padding: 12px;
`;

const CharacterName = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Meta = styled.p`
  font-size: 12px;
  color: #94a3b8;
`;

const StatusBadge = styled.span<{ $status: Character["status"] }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: ${({ $status }) =>
    $status === "Alive" ? "#4ade80" : $status === "Dead" ? "#f87171" : "#94a3b8"};

  &::before {
    content: "";
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }
`;

const Message = styled.p`
  color: #94a3b8;
  padding: 24px 0;
`;

// ─── Component ────────────────────────────────────────────────────────────────

export default function CharactersTab() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["characters"],
    queryFn: fetchCharacters,
  });

  if (isLoading) return <Message>Loading characters…</Message>;
  if (isError) return <Message>Failed to load characters.</Message>;

  return (
    <Grid>
      {data?.map((character) => (
        <Card key={character.id}>
          <CardImage src={character.image} alt={character.name} loading="lazy" />
          <CardBody>
            <CharacterName title={character.name}>{character.name}</CharacterName>
            <StatusBadge $status={character.status}>{character.status}</StatusBadge>
            <Meta>{character.species}</Meta>
          </CardBody>
        </Card>
      ))}
    </Grid>
  );
}
