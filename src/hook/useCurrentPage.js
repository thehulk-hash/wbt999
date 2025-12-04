
import { useLocation } from "react-router-dom";

const useCurrentPage = () => {
  const location = useLocation();
  
  const getCurrentPageName = () => {
    const path = location.pathname;
    
    switch(path) {
      case '/inplay':
        return 'IN PLAY';
      case '/upcomming-matches':
        return 'UPCOMING';
      case '/tournament':
        return 'TOURNAMENT';
      case '/rules':
        return 'RULES';
      case '/ledger':
        return 'LEDGER';
      case '/change-password':
        return 'PASSWORD';
      case '/search-result':
        return 'SEARCH RESULTS';
      case '/setting':
        return 'SETTINGS';
         case '/ledger-details':
        return 'LEDGER';
      case '/casino-games':
        return 'CASINO GAMES';
      case '/aviator':
        return 'AVIATOR';
      case '/dashboard':
      default:
        return ''; 
    }
  };

  const getCurrentPagePath = () => {
    const path = location.pathname;
    
    switch(path) {
      case '/inplay':
        return '/inplay';
      case '/upcomming-matches':
        return '/upcomming-matches';
      case '/tournament':
        return '/tournament';
      case '/rules':
        return '/rules';
      case '/ledger':
        return '/ledger';
      case '/change-password':
        return '/change-password';
      case '/search-result':
        return '/search-result';
      case '/setting':
        return '/setting';
      case '/casino-games':
        return '/casino-games';
      case '/aviator':
        return '/aviator';
      case '/ledger-details':
        return 'ledger-details'
      case '/dashboard':
      default:
        return ''; 
    }
  };

   // ✅ Additional property to check if we should show the button
  const shouldShowButton = () => {
    const path = location.pathname;
    // In pages par button nahi dikhana
    const hideButtonPages = ['/dashboard'];
    return !hideButtonPages.includes(path);
  };

  return {
    currentPageName: getCurrentPageName(),
    currentPagePath: getCurrentPagePath(),
    currentPath: location.pathname,
    shouldShowButton: shouldShowButton() // ✅ New property
  };
};
export default useCurrentPage;
