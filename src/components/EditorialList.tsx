import { FC } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { EditorialCard, EditorialCardProps } from './EditorialCard';

interface EditorialListProps {
  articles: EditorialCardProps[];
}

export const EditorialList: FC<EditorialListProps> = ({ articles }) => (
  <Container className="py-5">
    <Row className="g-4">
      {articles.map(article => (
        <Col key={article.id} xs={12} md={6} lg={4}>
          <EditorialCard {...article} />
        </Col>
      ))}
    </Row>
    {/* Aquí podrías añadir un <Pagination /> de React-Bootstrap */}
  </Container>
);
