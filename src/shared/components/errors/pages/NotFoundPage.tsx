import { Button } from 'antd';
import { Link } from 'react-router-dom';
import { HOME_PATH } from '@/app/config';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <ErrorState
      code="404"
      title="Page not found"
      description="The page you're looking for doesn't exist or has moved. Check the address, or head back to the dashboard."
      actions={
        <Link to={HOME_PATH}>
          <Button type="primary">Back to dashboard</Button>
        </Link>
      }
    />
  );
}