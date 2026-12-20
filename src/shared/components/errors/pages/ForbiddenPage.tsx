import { Button } from 'antd';
import { Link } from 'react-router-dom';
import { HOME_PATH } from '@/app/config';
import { ErrorState } from '@/shared/components/feedback/ErrorState';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';

export function ForbiddenPage() {
  useDocumentTitle('No access');

  return (
    <ErrorState
      code="403"
      title="You don't have access to this page"
      description="Your account doesn't have permission to view this. If you think it should, ask an administrator to grant it."
      actions={
        <Link to={HOME_PATH}>
          <Button type="primary">Back to dashboard</Button>
        </Link>
      }
    />
  );
}