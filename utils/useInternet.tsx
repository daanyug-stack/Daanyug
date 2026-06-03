import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';

const useInternet = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const connected =
        state.isConnected === true &&
        state.isInternetReachable !== false;

      setIsConnected(connected);
    });

    // Initial check
    NetInfo.fetch().then(state => {
      const connected =
        state.isConnected === true &&
        state.isInternetReachable !== false;

      setIsConnected(connected);
    });

    return () => unsubscribe();
  }, []);

  return isConnected;
};

export default useInternet;
