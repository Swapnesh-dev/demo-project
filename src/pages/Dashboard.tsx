import { BookFilters } from '@/components/global/BookFilter'
import { Button } from '@/components/ui/button'
import RoutesConfig from '@/Routes/Routes.Config'
import { useNavigate } from 'react-router-dom'


const Dashboard = () => {
    const navigate = useNavigate()
  return (
    <div>
      <BookFilters />
      <div className="flex justify-end items-center">
        <Button
          onClick={() => navigate(RoutesConfig.AddBook)}
          className="btn btn-primary"
        >
          Add Book
        </Button>
      </div>
    </div>
  );
}

export default Dashboard