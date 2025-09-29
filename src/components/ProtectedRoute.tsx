import { useAuth } from '@/contexts/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  allowedRoles?: string[];
}

export function ProtectedRoute({ 
  children, 
  requireAuth = true, 
  allowedRoles = [] 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, isValidating, user, validateAuth } = useAuth();
  const [hasValidated, setHasValidated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // If we have a token but haven't validated yet, validate it
    if (isAuthenticated && !hasValidated && !isValidating) {
      validateAuth().then(() => setHasValidated(true));
    } else if (!isAuthenticated) {
      setHasValidated(true);
    }
  }, [isAuthenticated, hasValidated, isValidating, validateAuth]);

  // Show loading while checking auth
  if (isLoading || isValidating || (isAuthenticated && !hasValidated)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
          <p>Verifying authentication...</p>
        </div>
      </div>
    );
  }

  // Check if authentication is required
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role-based access
  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}