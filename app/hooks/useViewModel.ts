import { useEffect, useState, useRef } from 'react';
import { ViewModel } from '../viewmodels/base/ViewModel';

export function useViewModel<T extends ViewModel<any>>(
  viewModelFactory: () => T,
  deps: any[] = []
): T {
  const viewModelRef = useRef<T>();
  const [, setStateVersion] = useState(0);
  
  if (!viewModelRef.current) {
    viewModelRef.current = viewModelFactory();
  }
  
  useEffect(() => {
    const vm = viewModelRef.current!;
    const unsubscribe = vm.subscribe(() => {
      setStateVersion(v => v + 1);
    });
    
    return () => {
      unsubscribe();
      vm.dispose();
    };
  }, []);
  
  return viewModelRef.current;
}